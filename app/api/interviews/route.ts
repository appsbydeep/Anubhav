import { randomUUID } from "node:crypto";
import { writeFileSync, unlinkSync } from "node:fs";
import path from "node:path";
import {
  languages,
  prompts,
  categories,
  samples,
  type Knowledge,
  type Language,
  type Category,
} from "@/lib/knowledge";
import { maxAudioBytes, maxTurns, type Interview } from "@/lib/live";
import {
  db,
  directory,
  Problem,
  checkAudioStorageLimit,
  createInterview,
  readInterview,
  updateInterview,
  transaction,
} from "@/lib/server/store";
import {
  buildSessionCookie,
  newSessionId,
  readSessionId,
} from "@/lib/server/session";
import {
  aiStatus,
  interviewTurn,
  structure,
  transcribeQuestion,
  grounded,
  narrate,
  type Clip,
  type QAHistoryTurn,
} from "@/lib/server/gemini";

export const runtime = "nodejs";
const noStore = { "Cache-Control": "private, no-store", Vary: "Cookie" };
const respond = (
  value: unknown,
  status = 200,
  extraHeaders?: Record<string, string>,
) =>
  Response.json(value, {
    status,
    headers: extraHeaders ? { ...noStore, ...extraHeaders } : noStore,
  });
const uuid =
  /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
function field(form: FormData, key: string, max = 160) {
  const value = form.get(key);
  if (typeof value !== "string" || !value.trim() || value.length > max)
    throw new Problem(400, "Invalid " + key + ".");
  return value.trim();
}
async function formData(req: Request) {
  const type = req.headers.get("content-type") || "";
  if (!type.startsWith("multipart/form-data"))
    throw new Problem(415, "Expected a form with an optional audio recording.");
  const max = maxAudioBytes + 32768;
  if (Number(req.headers.get("content-length")) > max)
    throw new Problem(
      413,
      "This clip is too large. Record a shorter response (up to 8 MiB).",
    );
  const reader = req.body?.getReader();
  if (!reader) throw new Problem(400, "The request was empty.");
  let size = 0;
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) {
      await reader.cancel();
      throw new Problem(
        413,
        "This clip is too large. Record a shorter response (up to 8 MiB).",
      );
    }
    chunks.push(new Uint8Array(value));
  }
  try {
    return await new Response(new Blob(chunks), {
      headers: { "Content-Type": type },
    }).formData();
  } catch {
    throw new Problem(400, "The upload could not be read. Please retry.");
  }
}
async function audio(form: FormData): Promise<Clip> {
  if (form.get("consent") !== "yes")
    throw new Problem(400, "Please consent before sending audio to Gemini.");
  const file = form.get("audio");
  if (!(file instanceof File) || !file.size)
    throw new Problem(400, "Record an answer first.");
  if (file.size > maxAudioBytes)
    throw new Problem(413, "Record a shorter answer (up to 8 MiB).");
  const mime = file.type.split(";")[0].toLowerCase();
  if (
    ![
      "audio/webm",
      "audio/mp4",
      "audio/m4a",
      "audio/wav",
      "audio/ogg",
      "audio/mpeg",
      "audio/flac",
      "audio/aac",
    ].includes(mime)
  )
    throw new Problem(
      415,
      "This recording format is unsupported. Try another browser.",
    );
  const bytes = Buffer.from(await file.arrayBuffer());
  if (mime === "audio/wav" && bytes.toString("ascii", 8, 12) === "WAVE") {
    // RIFF files may include metadata or padding between fmt and data.
    let silenceByte: number | undefined;
    for (let offset = 12; offset + 8 <= bytes.length;) {
      const chunk = bytes.toString("ascii", offset, offset + 4);
      const size = bytes.readUInt32LE(offset + 4);
      const start = offset + 8;
      if (start + size > bytes.length)
        throw new Problem(422, "The WAV recording is incomplete.");
      if (chunk === "fmt " && size >= 16 && bytes.readUInt16LE(start) === 1)
        silenceByte = bytes.readUInt16LE(start + 14) === 8 ? 128 : 0;
      if (
        chunk === "data" &&
        silenceByte !== undefined &&
        bytes
          .subarray(start, start + size)
          .every((value) => value === silenceByte)
      )
        throw new Problem(
          422,
          "No audible speech was detected. Check your microphone and record again.",
        );
      offset = start + size + (size % 2);
    }
  }
  return { bytes, mime };
}
function parseLanguage(form: FormData, fallback: Language): Language {
  if (!form.has("language")) return fallback;
  const value = field(form, "language", 32) as Language;
  if (!languages.includes(value))
    throw new Problem(400, "Select a supported language.");
  return value;
}
function parseHistory(form: FormData): QAHistoryTurn[] {
  const raw = form.get("history");
  if (raw === null || raw === "") return [];
  if (typeof raw !== "string" || raw.length > 48000)
    throw new Problem(400, "Invalid conversation history.");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Problem(400, "Invalid conversation history.");
  }
  if (!Array.isArray(parsed))
    throw new Problem(400, "Invalid conversation history.");
  return parsed
    .slice(-10)
    .filter(
      (item): item is { question: string; answer: string } =>
        !!item &&
        typeof item === "object" &&
        typeof (item as { question?: unknown }).question === "string" &&
        typeof (item as { answer?: unknown }).answer === "string",
    )
    .map((item) => ({
      question: item.question.trim().slice(0, 1200),
      answer: item.answer.trim().slice(0, 4000),
    }))
    .filter((item) => item.question && item.answer);
}
function parseLocalRecord(id: string, form: FormData): Knowledge | undefined {
  const raw = form.get("record");
  if (typeof raw !== "string" || raw.length > 64000) return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return undefined;
  }
  if (!parsed || typeof parsed !== "object") return undefined;
  const r = parsed as Partial<Knowledge>;
  if (
    r.id !== id ||
    typeof r.title !== "string" ||
    typeof r.description !== "string" ||
    !languages.includes(r.language as Language) ||
    !categories.includes(r.category as Category) ||
    !Array.isArray(r.turns)
  )
    return undefined;
  return {
    id,
    title: r.title.slice(0, 200),
    description: r.description.slice(0, 2000),
    category: r.category as Category,
    language: r.language as Language,
    date: typeof r.date === "string" ? r.date : new Date().toISOString(),
    sample: false,
    sections: Array.isArray(r.sections) ? r.sections.slice(0, 25) : [],
    insights: Array.isArray(r.insights) ? r.insights.slice(0, 60) : [],
    missing: Array.isArray(r.missing) ? r.missing.slice(0, 60) : [],
    turns: r.turns
      .slice(0, maxTurns + 8)
      .filter((t) => t && typeof t.question === "string")
      .map((t) => ({
        question: t.question.slice(0, 1200),
        answer:
          typeof t.answer === "string" ? t.answer.slice(0, 12000) : undefined,
      })),
  };
}
function resolveKnowledgeRecord(
  id: string,
  form: FormData,
  sessionId?: string,
): Knowledge {
  if (id.startsWith("live-")) {
    if (!uuid.test(id.slice(5)))
      throw new Problem(400, "Invalid interview identifier.");
    const current = readInterview(id, sessionId);
    if (!current) throw new Problem(404, "This interview was not found.");
    if (current.stage !== "saved")
      throw new Problem(
        409,
        "Confirm the knowledge record before asking questions.",
      );
    return current.record;
  }
  const sample = samples.find((s) => s.id === id);
  if (sample) return sample;
  if (id.startsWith("local-") && uuid.test(id.slice(6))) {
    const local = parseLocalRecord(id, form);
    if (local) return local;
  }
  throw new Problem(404, "This knowledge record was not found.");
}
const busy = new Set<string>();
async function handle(req: Request) {
  const origin = req.headers.get("origin");
  const requestHost =
    req.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    req.headers.get("host");
  let originHost: string | undefined;
  if (origin) {
    try {
      originHost = new URL(origin).host;
    } catch {
      throw new Problem(403, "Invalid request origin.");
    }
  }
  if (
    (originHost && originHost !== requestHost) ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    throw new Problem(
      403,
      "Open Anubhav from its app origin to use this action.",
    );
  const form = await formData(req);
  const op = field(form, "action");
  if (op === "speech") {
    const bytes = await narrate(field(form, "text", 2400));
    return new Response(new Uint8Array(bytes), {
      headers: { ...noStore, "Content-Type": "audio/wav" },
    });
  }
  const sessionId = await readSessionId();
  const id = field(form, "id");
  if (op === "transcribe") {
    if (aiStatus()) throw new Problem(503, aiStatus());
    const record = resolveKnowledgeRecord(id, form, sessionId);
    const language = parseLanguage(form, record.language);
    const clip = await audio(form);
    return respond({ question: await transcribeQuestion(language, clip) });
  }
  if (op === "ask") {
    if (aiStatus()) throw new Problem(503, aiStatus());
    const record = resolveKnowledgeRecord(id, form, sessionId);
    const language = parseLanguage(form, record.language);
    const history = parseHistory(form);
    const clip = form.has("audio") ? await audio(form) : undefined;
    return respond(
      await grounded(record, clip ? "" : field(form, "question", 1200), {
        language,
        history,
        clip,
      }),
    );
  }
  if (!id.startsWith("live-") || !uuid.test(id.slice(5)))
    throw new Problem(400, "Invalid interview identifier.");
  const current = readInterview(id, sessionId);
  if (op === "start") {
    const language = field(form, "language") as Language;
    if (form.get("consent") !== "yes" || !languages.includes(language))
      throw new Problem(400, "Select a supported language and consent first.");
    if (aiStatus()) throw new Problem(503, aiStatus());
    if (current) return respond(current);
    const owner = sessionId ?? newSessionId();
    const cookieHeader = sessionId
      ? undefined
      : { "Set-Cookie": buildSessionCookie(owner, req) };
    const i: Interview = {
      record: {
        id,
        title: "My knowledge interview",
        description: "",
        language,
        category: "Personal",
        date: new Date().toISOString(),
        sample: false,
        sections: [],
        insights: [],
        missing: [],
        turns: [],
      },
      stage: "capture",
      revision: 0,
      question: prompts[language][0],
      lastRequest: "",
    };
    createInterview(i, owner);
    return respond(i, 201, cookieHeader);
  }
  if (!sessionId || !current)
    throw new Problem(404, "This interview was not found.");
  const requestId = field(form, "requestId");
  if (!uuid.test(requestId))
    throw new Problem(400, "Invalid request identifier.");
  if (current.lastRequest === requestId) return respond(current);
  if (Number(field(form, "revision")) !== current.revision)
    throw new Problem(
      409,
      "This interview has changed. Reload to continue with the latest version.",
    );
  if (busy.has(id))
    throw new Problem(
      409,
      "This interview is already processing. Please wait and retry.",
    );
  busy.add(id);
  const previous = current.revision;
  let clip: Clip | undefined;
  try {
    const record = current.record;
    if (op === "turn" && current.stage === "capture") {
      if (record.turns.length >= maxTurns)
        throw new Problem(
          409,
          "Finish this interview to review the knowledge.",
        );
      clip = await audio(form);
      checkAudioStorageLimit(clip.bytes.length);
      const result = await interviewTurn(
        record.language,
        record.turns,
        current.question,
        clip,
      );
      record.turns.push({ question: current.question, answer: result.answer });
      current.question = result.nextQuestion;
    } else if (
      op === "generate" &&
      current.stage === "capture" &&
      record.turns.length
    ) {
      Object.assign(record, (await structure(record)).fields);
      current.stage = "review";
    } else if (op === "correct" && current.stage === "review") {
      if (record.turns.length >= maxTurns + 8)
        throw new Problem(
          409,
          "The correction limit for this interview has been reached.",
        );
      clip = await audio(form);
      checkAudioStorageLimit(clip.bytes.length);
      const result = await structure(record, clip);
      Object.assign(record, result.fields);
      record.turns.push({
        question: "Voice correction",
        answer: result.correction,
      });
    } else if (op === "confirm" && current.stage === "review") {
      record.title = field(form, "title");
      record.description = field(form, "description", 2000);
      const category = field(form, "category") as Category;
      if (!categories.includes(category))
        throw new Problem(400, "Choose a valid category.");
      record.category = category;
      current.stage = "saved";
    } else
      throw new Problem(
        409,
        "That action is unavailable at this stage of the interview.",
      );
    current.revision++;
    current.lastRequest = requestId;
    const file = clip ? randomUUID() : undefined;
    const target = file ? path.join(directory(), "audio", file) : undefined;
    if (clip && file && target) {
      writeFileSync(target, clip.bytes, { mode: 0o600, flag: "wx" });
      record.turns[record.turns.length - 1].audio = "/api/audio/" + file;
    }
    try {
      transaction(() => {
        if (file && clip)
          db()
            .prepare("INSERT INTO audio(id, owner, mime) VALUES(?,?,?)")
            .run(file, sessionId, clip.mime);
        updateInterview(current, previous, sessionId);
      });
    } catch (err) {
      if (target) unlinkSync(target);
      throw err;
    }
    return respond(current);
  } finally {
    busy.delete(id);
  }
}
export async function POST(req: Request) {
  try {
    return await handle(req);
  } catch (error) {
    if (error instanceof Problem)
      return respond({ error: error.message }, error.status);
    const status = Number((error as { status?: number })?.status);
    if (status === 429)
      return respond(
        {
          error:
            "Google’s Gemini quota is exhausted. Your interview is intact. Wait for the provider quota to reset before retrying.",
        },
        429,
      );
    if (status === 401 || status === 403 || status === 402)
      return respond(
        {
          error:
            "Gemini denied this request. Check the key’s restrictions and free-tier eligibility in Google AI Studio.",
        },
        503,
      );
    if (status === 400)
      return respond(
        {
          error:
            "Gemini could not process this input. Check the API key and try a shorter, clear recording.",
        },
        422,
      );
    return respond(
      {
        error:
          "The operation could not finish. Check your network and local storage, then retry. Previously accepted turns are preserved.",
      },
      503,
    );
  }
}
