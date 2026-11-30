import { createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "anubhav_session";
const UUID_V4 =
  /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

let cachedSecret: Buffer | undefined;

function dataDirectory() {
  return path.resolve(
    /*turbopackIgnore: true*/ process.env.ANUBHAV_DATA_DIR || "data",
  );
}

function sessionSecret(): Buffer {
  if (cachedSecret) return cachedSecret;
  const configured = process.env.ANUBHAV_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    cachedSecret = Buffer.from(configured, "utf8");
    return cachedSecret;
  }
  const secretPath = path.join(dataDirectory(), ".session-secret");
  try {
    mkdirSync(dataDirectory(), { recursive: true, mode: 0o700 });
    const generated = randomBytes(32).toString("hex");
    try {
      writeFileSync(secretPath, generated, { mode: 0o600, flag: "wx" });
      cachedSecret = Buffer.from(generated, "hex");
    } catch {
      const existing = readFileSync(secretPath, "utf8").trim();
      cachedSecret =
        existing.length >= 32
          ? Buffer.from(existing, "utf8")
          : randomBytes(32);
    }
  } catch {
    cachedSecret = randomBytes(32);
  }
  return cachedSecret;
}

function sign(id: string): string {
  return createHmac("sha256", sessionSecret())
    .update(id)
    .digest("base64url");
}

export function verifySessionToken(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const dot = raw.indexOf(".");
  if (dot <= 0) return undefined;
  const id = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  if (!UUID_V4.test(id) || !sig) return undefined;
  const expected = sign(id);
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return undefined;
  return timingSafeEqual(a, b) ? id : undefined;
}

export async function readSessionId(): Promise<string | undefined> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export function newSessionId(): string {
  return randomUUID();
}

export function isSecureRequest(req: Request): boolean {
  if (process.env.ANUBHAV_COOKIE_SECURE === "true") return true;
  const proto = req.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  if (proto === "https") return true;
  if (proto === "http") return false;
  return req.url.startsWith("https://");
}

export function buildSessionCookie(id: string, req: Request): string {
  const value = `${id}.${sign(id)}`;
  const parts = [
    `${SESSION_COOKIE}=${value}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=2592000",
  ];
  if (isSecureRequest(req)) parts.push("Secure");
  return parts.join("; ");
}
