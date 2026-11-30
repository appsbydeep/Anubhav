import { readFile } from "node:fs/promises";
import path from "node:path";
import { directory, readAudioMeta } from "@/lib/server/store";
import { readSessionId } from "@/lib/server/session";
export const runtime = "nodejs";
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}$/.test(id)) return new Response(null, { status: 404 });
  const sessionId = await readSessionId();
  const row = readAudioMeta(id, sessionId);
  if (!row) return new Response(null, { status: 404 });
  let data: Buffer;
  try {
    data = await readFile(path.join(directory(), "audio", id));
  } catch {
    return new Response(null, { status: 404 });
  }
  const headers = {
    "Content-Type": String(row.mime),
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  const range = req.headers.get("range");
  if (!range) return new Response(new Uint8Array(data), { headers });
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2]))
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + data.length },
    });
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, data.length - Number(match[2]));
  const end =
    match[1] && match[2]
      ? Math.min(data.length - 1, Number(match[2]))
      : data.length - 1;
  if (start > end || start >= data.length)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + data.length },
    });
  return new Response(new Uint8Array(data.subarray(start, end + 1)), {
    status: 206,
    headers: {
      ...headers,
      "Content-Range": `bytes ${start}-${end}/${data.length}`,
      "Content-Length": String(end - start + 1),
    },
  });
}
