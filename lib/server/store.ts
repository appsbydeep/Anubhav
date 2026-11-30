import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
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
export function db() {
  if (connection) return connection;
  mkdirSync(path.join(directory(), "audio"), { recursive: true, mode: 0o700 });
  const database = new DatabaseSync(path.join(directory(), "anubhav.sqlite"));
  database.exec(`
    PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS interviews (
      id TEXT PRIMARY KEY, stage TEXT NOT NULL, revision INTEGER NOT NULL, content TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS audio (id TEXT PRIMARY KEY, mime TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS usage (at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS usage_at ON usage(at);
  `);
  connection = database;
  return database;
}
export function readInterview(id: string): Interview | undefined {
  const row = db().prepare("SELECT content FROM interviews WHERE id=?").get(id);
  return row && JSON.parse(String(row.content));
}
export function libraryRecords(): Knowledge[] {
  return db()
    .prepare(
      "SELECT content FROM interviews WHERE stage='saved' ORDER BY rowid DESC",
    )
    .all()
    .map((row) => (JSON.parse(String(row.content)) as Interview).record);
}
export function createInterview(i: Interview) {
  db()
    .prepare("INSERT INTO interviews VALUES(?,?,?,?)")
    .run(i.record.id, i.stage, i.revision, JSON.stringify(i));
}
export function updateInterview(i: Interview, previous: number) {
  const changed = db()
    .prepare(
      "UPDATE interviews SET stage=?, revision=?, content=? WHERE id=? AND revision=?",
    )
    .run(i.stage, i.revision, JSON.stringify(i), i.record.id, previous).changes;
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
