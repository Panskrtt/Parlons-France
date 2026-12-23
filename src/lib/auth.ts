import crypto from "node:crypto";
import { cookies } from "next/headers";
import { mutateDb, queryDb, toPublicUser, type PublicUser } from "@/lib/store";

const SESSION_COOKIE = "parlons_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string, secure = false): Promise<void> {
  const token = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

  await mutateDb((db) => {
    // Prune expired sessions occasionally
    const nowIso = now.toISOString();
    db.sessions = db.sessions.filter((s) => s.expiresAt > nowIso);
    db.sessions.push({
      tokenHash,
      userId,
      expiresAt: expiresAt.toISOString(),
      createdAt: nowIso,
    });
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
    secure,
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    const tokenHash = hashToken(token);
    await mutateDb((db) => {
      db.sessions = db.sessions.filter((s) => s.tokenHash !== tokenHash);
    });
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const tokenHash = hashToken(token);
  const nowIso = new Date().toISOString();

  return queryDb((db) => {
    const session = db.sessions.find((s) => s.tokenHash === tokenHash && s.expiresAt > nowIso);
    if (!session) return null;
    const user = db.users.find((u) => u.id === session.userId);
    return user ? toPublicUser(user) : null;
  });
}
