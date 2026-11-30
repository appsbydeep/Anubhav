import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import type { Interview } from "../live";
import type { Knowledge } from "../knowledge";

export class Problem extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export const directory = () =>
  path.resolve(/*turbopackIgnore: true*/ process.env.ANUBHAV_DATA_DIR || "data");
let connection: DatabaseSync | undefined;
function ensureOwnerColumn(database: DatabaseSync, table: "interviews" | "audio") {
  const cols = database.prepare(`PRAGMA table_info(${table})`).all() as {
    name?: string;
  }[];
  if (!cols.some((c) => c.name === "owner")) {
    database.exec(
      `ALTER TABLE ${table} ADD COLUMN owner TEXT NOT NULL DEFAULT ''`,
    );
  }
}
export function db() {
  if (connection) return connection;
  mkdirSync(path.join(directory(), "audio"), { recursive: true, mode: 0o700 });
  const database = new DatabaseSync(path.join(directory(), "anubhav.sqlite"));
  database.exec(`
    PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS interviews (
      id TEXT PRIMARY KEY,
      owner TEXT NOT NULL DEFAULT '',
      stage TEXT NOT NULL,
      revision INTEGER NOT NULL,
      content TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS audio (
      id TEXT PRIMARY KEY,
      owner TEXT NOT NULL DEFAULT '',
      mime TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS usage (at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS usage_at ON usage(at);
  `);
  ensureOwnerColumn(database, "interviews");
  ensureOwnerColumn(database, "audio");
  database.exec(
    "CREATE INDEX IF NOT EXISTS interviews_owner_stage ON interviews(owner, stage);",
  );
  connection = database;
  return database;
}
export function readInterview(
  id: string,
  owner?: string,
): Interview | undefined {
  if (!owner) return undefined;
  const row = db()
    .prepare("SELECT content FROM interviews WHERE id=? AND owner=?")
    .get(id, owner);
  return row && JSON.parse(String(row.content));
}
export function libraryRecords(owner?: string): Knowledge[] {
  if (!owner) return [];
  return db()
    .prepare(
      "SELECT content FROM interviews WHERE owner=? AND stage='saved' ORDER BY rowid DESC",
    )
    .all(owner)
    .map((row) => (JSON.parse(String(row.content)) as Interview).record);
}
export function readAudioMeta(
  id: string,
  owner?: string,
): { mime: string } | undefined {
  if (!owner) return undefined;
  const row = db()
    .prepare("SELECT mime FROM audio WHERE id=? AND owner=?")
    .get(id, owner);
  return row ? { mime: String(row.mime) } : undefined;
}
export function checkAudioStorageLimit(incomingBytes: number) {
  if (incomingBytes <= 0) return;
  const maxAudioMb = limit("ANUBHAV_MAX_STORAGE_MB", 512);
  const audioDir = path.join(directory(), "audio");
  let total = incomingBytes;
  try {
    for (const name of readdirSync(audioDir)) {
      try {
        total += statSync(path.join(audioDir, name)).size;
      } catch {
        // Ignore concurrent removals.
      }
    }
  } catch {
    // Directory is created lazily by db().
  }
  if (total > maxAudioMb * 1024 * 1024) {
    throw new Problem(
      507,
      "Demo audio storage capacity is full. Try again later.",
    );
  }
}
export function createInterview(i: Interview, owner: string) {
  const maxSessions = limit("ANUBHAV_MAX_SESSION_INTERVIEWS", 25);
  const row = db()
    .prepare("SELECT COUNT(*) AS count FROM interviews WHERE owner=?")
    .get(owner);
  if (Number(row?.count ?? 0) >= maxSessions) {
    throw new Problem(
      429,
      "This browser session has reached the maximum number of interviews.",
    );
  }
  db()
    .prepare(
      "INSERT INTO interviews(id, owner, stage, revision, content) VALUES(?,?,?,?,?)",
    )
    .run(i.record.id, owner, i.stage, i.revision, JSON.stringify(i));
}
export function updateInterview(
  i: Interview,
  previous: number,
  owner: string,
) {
  const changed = db()
    .prepare(
      "UPDATE interviews SET stage=?, revision=?, content=? WHERE id=? AND owner=? AND revision=?",
    )
    .run(
      i.stage,
      i.revision,
      JSON.stringify(i),
      i.record.id,
      owner,
      previous,
    ).changes;
  if (!changed)
    throw new Problem(
      409,
      "This interview changed in another request. Reload to get the latest version.",
    );
}
export function transaction<T>(fn: () => T) {
  const database = db();
  database.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    database.exec("COMMIT");
    return result;
  } catch (err) {
    database.exec("ROLLBACK");
    throw err;
  }
}
function limit(name: string, fallback: number) {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isSafeInteger(n) && n >= 0 ? Math.min(n, fallback) : fallback;
}
export function reserveGeneration(now = Date.now()) {
  transaction(() => {
    const database = db();
    database.prepare("DELETE FROM usage WHERE at<=?").run(now - 86400000);
    const counts = database
      .prepare(
        "SELECT COUNT(*) AS day, COUNT(CASE WHEN at>? THEN 1 END) AS minute FROM usage",
      )
      .get(now - 60000)!;
    if (Number(counts.day) >= limit("ANUBHAV_DAILY_LIMIT", 60))
      throw new Problem(
        429,
        "The local 24-hour AI allowance is exhausted. Your saved work is available. Try again later.",
      );
    if (Number(counts.minute) >= limit("ANUBHAV_MINUTE_LIMIT", 10))
      throw new Problem(
        429,
        "The local AI limit for this minute has been reached. Wait a minute and retry.",
      );
    database.prepare("INSERT INTO usage(at) VALUES(?)").run(now);
  });
}
