import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { mutateDb } from "@/lib/store";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ saved: false, reason: "guest" });
  }

  try {
    const body = (await req.json()) as {
      topics?: unknown;
      difficulty?: unknown;
      score?: unknown;
      total?: unknown;
      weakTopics?: unknown;
    };

    const topics = Array.isArray(body.topics)
      ? body.topics.filter((t): t is string => typeof t === "string").slice(0, 20)
      : ["all"];
    const difficulty = typeof body.difficulty === "string" ? body.difficulty.slice(0, 20) : "all";
    const score = typeof body.score === "number" && Number.isFinite(body.score) ? Math.max(0, Math.floor(body.score)) : 0;
    const total = typeof body.total === "number" && Number.isFinite(body.total) ? Math.max(1, Math.floor(body.total)) : 1;
    const weakTopics = Array.isArray(body.weakTopics)
      ? body.weakTopics.filter((t): t is string => typeof t === "string").slice(0, 20)
      : [];

    const entry = await mutateDb((db) => {
      const attempt = {
        id: crypto.randomUUID(),
        userId: user.id,
        topics,
        difficulty,
        score: Math.min(score, total),
        total,
        weakTopics,
        createdAt: new Date().toISOString(),
      };
      db.customQuizAttempts.push(attempt);
      return attempt;
    });

    return NextResponse.json({ saved: true, attempt: entry }, { status: 201 });
  } catch (error) {
    console.error("Save quiz attempt error:", error);
    return NextResponse.json({ saved: false, error: "Could not save quiz attempt." }, { status: 500 });
  }
}
