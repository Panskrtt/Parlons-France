import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { buildHistorySummary, mutateDb, queryDb } from "@/lib/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const summary = await queryDb((db) => buildHistorySummary(db, user.id));
  return NextResponse.json({ user, ...summary });
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await mutateDb((db) => {
    db.lessonAttempts = db.lessonAttempts.filter((a) => a.userId !== user.id);
    db.customQuizAttempts = db.customQuizAttempts.filter((a) => a.userId !== user.id);
    db.vocabProgress[user.id] = {};
  });

  return NextResponse.json({ ok: true });
}
