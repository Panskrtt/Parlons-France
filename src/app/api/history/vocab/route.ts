import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { mutateDb, type MemoryState, type VocabRecord } from "@/lib/store";

const VALID_STATES = new Set<MemoryState>(["unknown", "uncertain", "known"]);

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ saved: false, reason: "guest" });
  }

  try {
    const body = (await req.json()) as {
      word?: unknown;
      state?: unknown;
      bulk?: unknown;
    };

    const updated = await mutateDb((db) => {
      const userMap = (db.vocabProgress[user.id] ??= {});

      if (body.bulk && typeof body.bulk === "object") {
        const entries = Object.entries(body.bulk as Record<string, unknown>).slice(0, 10000);
        for (const [word, raw] of entries) {
          if (!word || word.length > 120 || !raw || typeof raw !== "object") continue;
          const rec = raw as Partial<VocabRecord>;
          if (!rec.state || !VALID_STATES.has(rec.state)) continue;
          const prev = userMap[word];
          const incomingSeen = typeof rec.lastSeen === "number" ? rec.lastSeen : Date.now();
          if (!prev || incomingSeen >= prev.lastSeen) {
            userMap[word] = {
              state: rec.state,
              reviews: Math.max(prev?.reviews ?? 0, typeof rec.reviews === "number" ? Math.max(1, Math.floor(rec.reviews)) : 1),
              lastSeen: incomingSeen,
            };
          }
        }
        return userMap;
      }

      const word = typeof body.word === "string" ? body.word.trim() : "";
      const state = typeof body.state === "string" ? (body.state as MemoryState) : null;
      if (!word || word.length > 120 || !state || !VALID_STATES.has(state)) {
        return null;
      }

      const prev = userMap[word];
      userMap[word] = {
        state,
        reviews: (prev?.reviews ?? 0) + 1,
        lastSeen: Date.now(),
      };
      return userMap[word];
    });

    if (!updated) {
      return NextResponse.json({ saved: false, error: "Invalid vocabulary update." }, { status: 400 });
    }

    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("Save vocab progress error:", error);
    return NextResponse.json({ saved: false, error: "Could not save vocabulary progress." }, { status: 500 });
  }
}
