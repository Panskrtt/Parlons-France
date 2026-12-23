import { NextResponse } from "next/server";
import { createSession, verifyPassword } from "@/lib/auth";
import { queryDb, toPublicUser } from "@/lib/store";

function isHttpsRequest(req: Request): boolean {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.url.startsWith("https://");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const user = await queryDb((db) => db.users.find((u) => u.email === email) ?? null);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await createSession(user.id, isHttpsRequest(req));
    return NextResponse.json({ user: toPublicUser(user) });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Could not sign in." }, { status: 500 });
  }
}
