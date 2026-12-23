"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import SpeakButton from "@/components/SpeakButton";
import { DrillWord, vocabulary10000 } from "@/lib/vocabulary";

type MemoryState = "unknown" | "uncertain" | "known";
type Progress = Record<string, { state: MemoryState; reviews: number; lastSeen: number }>;

const SESSION_SIZE = 20;

function shuffleWords(words: DrillWord[]) {
  const shuffled = [...words];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export default function AnkiDrill() {
  const [category, setCategory] = useState<string>("All");
  const [progress, setProgress] = useState<Progress>({});
  const [queue, setQueue] = useState<DrillWord[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [retry, setRetry] = useState<DrillWord[]>([]);
  const [complete, setComplete] = useState(false);
  const [mode, setMode] = useState<"fr-id" | "id-fr" | "mix">("fr-id");
  const [userName, setUserName] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<"loading" | "synced" | "guest">("loading");

  useEffect(() => {
    let localProgress: Progress = {};
    try {
      const saved = localStorage.getItem("parlons-vocab-progress");
      if (saved) localProgress = JSON.parse(saved);
    } catch {
      localProgress = {};
    }
    setProgress(localProgress);

    let cancelled = false;
    fetch("/api/history", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) {
          if (!cancelled) setSyncState("guest");
          return;
        }
        const data = (await res.json()) as {
          user?: { name: string };
          vocabProgress?: Progress;
        };
        if (cancelled) return;
        const remoteProgress = data.vocabProgress ?? {};
        const merged: Progress = { ...localProgress };
        for (const [word, rec] of Object.entries(remoteProgress)) {
          const localRec = merged[word];
          if (!localRec || rec.lastSeen >= localRec.lastSeen) {
            merged[word] = rec;
          }
        }
        setProgress(merged);
        localStorage.setItem("parlons-vocab-progress", JSON.stringify(merged));
        setUserName(data.user?.name ?? null);
        setSyncState("synced");

        // Sync any local guest progress up to the user's account
        if (Object.keys(localProgress).length > 0) {
          fetch("/api/history/vocab", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ bulk: localProgress }),
          }).catch(() => undefined);
        }
      })
      .catch(() => {
        if (!cancelled) setSyncState("guest");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(vocabulary10000.map((word) => word.category)))],
    [],
  );

  const weakWords = useMemo(
    () =>
      vocabulary10000.filter(
        (word) => progress[word.fr]?.state === "unknown" || progress[word.fr]?.state === "uncertain",
      ),
    [progress],
  );

  function saveProgress(next: Progress, ratedWord?: string, ratedState?: MemoryState) {
    setProgress(next);
    localStorage.setItem("parlons-vocab-progress", JSON.stringify(next));
    if (syncState === "synced" && ratedWord && ratedState) {
      fetch("/api/history/vocab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: ratedWord, state: ratedState }),
      }).catch(() => undefined);
    }
  }

  function startSession() {
    const source =
      category === "All"
        ? vocabulary10000
        : vocabulary10000.filter((word) => word.category === category);

    const weakKeys = new Set(weakWords.map((word) => word.fr));
    const prioritized = [
      ...shuffleWords(source.filter((word) => weakKeys.has(word.fr))),
      ...shuffleWords(source.filter((word) => !weakKeys.has(word.fr))),
    ];
    const chosen = prioritized.slice(0, SESSION_SIZE);
    setQueue(chosen);
    setIndex(0);
    setRetry([]);
    setComplete(false);
    setRevealed(false);
  }

  useEffect(() => {
    if (queue.length === 0) startSession();
    // eslint-disable-next-line react-hooks/exhaustive-hooks
  }, []);

  const current = queue[index];
  const direction = mode === "mix" ? (index % 2 === 0 ? "fr-id" : "id-fr") : mode;
  const prompt = direction === "fr-id" ? current?.fr : current?.id;
  const answer = direction === "fr-id" ? current?.id : current?.fr;
  const unknownCount = Object.values(progress).filter((item) => item.state === "unknown").length;
  const uncertainCount = Object.values(progress).filter((item) => item.state === "uncertain").length;
  const knownCount = Object.values(progress).filter((item) => item.state === "known").length;

  function rate(state: MemoryState) {
    if (!current) return;
    const previous = progress[current.fr];
    const next: Progress = {
      ...progress,
      [current.fr]: {
        state,
        reviews: (previous?.reviews ?? 0) + 1,
        lastSeen: Date.now(),
      },
    };
    saveProgress(next, current.fr, state);

    if (state !== "known") {
      setRetry((items) => {
        const exists = items.some((word) => word.fr === current.fr);
        return exists ? items : [...items, current];
      });
    }

    setRevealed(false);
    if (index + 1 < queue.length) {
      setIndex((value) => value + 1);
    } else {
      setComplete(true);
    }
  }

  function retryWeak() {
    if (retry.length === 0) return;
    setQueue(retry);
    setIndex(0);
    setRetry([]);
    setComplete(false);
  }

  return (
    <div className="anki-page">
      <div className="sync-status-bar">
        {syncState === "synced" ? (
          <span className="sync-pill is-synced">
            <i aria-hidden="true" /> Synced to <strong>{userName ?? "your account"}</strong> · <Link href="/riwayat">View history</Link>
          </span>
        ) : syncState === "guest" ? (
          <span className="sync-pill is-guest">
            Saved on this device only · <Link href="/riwayat">Sign in to sync across sessions →</Link>
          </span>
        ) : null}
      </div>

      <section className="anki-controls">
        <div className="anki-progress-cards">
          <div>
            <strong>{knownCount.toLocaleString("en-US")}</strong>
            <span>Know it</span>
          </div>
          <div>
            <strong>{uncertainCount.toLocaleString("en-US")}</strong>
            <span>Unsure</span>
          </div>
          <div>
            <strong>{unknownCount.toLocaleString("en-US")}</strong>
            <span>Learning</span>
          </div>
          <div>
            <strong>{vocabulary10000.length.toLocaleString("en-US")}</strong>
            <span>Total words</span>
          </div>
        </div>

        <div className="anki-control-row">
          <label>
            <span>Session topic</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => (
                <option value={item} key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Practice direction</span>
            <select value={mode} onChange={(event) => setMode(event.target.value as "fr-id" | "id-fr" | "mix")}>
              <option value="fr-id">French to English</option>
              <option value="id-fr">English to French</option>
              <option value="mix">Mixed directions</option>
            </select>
          </label>
          <button type="button" className="primary-button" onClick={startSession}>
            New session · 20 words
          </button>
        </div>
      </section>

      {!complete && current ? (
        <section className="anki-session" aria-live="polite">
          <div className="anki-meta">
            <span>{current.category}</span>
            <strong>{index + 1} / {queue.length}</strong>
          </div>
          <div className="anki-progress">
            <span style={{ width: `${((index + 1) / queue.length) * 100}%` }} />
          </div>
          <article className="anki-card" key={`${current.fr}-${direction}-${revealed}`}>
            <div className="anki-card-head">
              <span>{direction === "fr-id" ? "French" : "English"}</span>
              {revealed && direction === "id-fr" && <SpeakButton text={current.fr} />}
              {direction === "fr-id" && <SpeakButton text={current.fr} />}
            </div>
            <div className="anki-card-body">
              <h2>{prompt}</h2>
              {revealed && (
                <div className="anki-reveal">
                  <div className="anki-definition">
                    <span>Definition</span>
                    <p>{current.id}</p>
                  </div>
                  {direction === "id-fr" && (
                    <div className="anki-definition">
                      <span>French word</span>
                      <p>{answer}</p>
                    </div>
                  )}
                  <div className="anki-example">
                    <span>Example</span>
                    <p className="anki-example-fr" lang="fr">{current.exampleFr}</p>
                    <p className="anki-example-en">{current.exampleEn}</p>
                  </div>
                </div>
              )}
            </div>
          </article>

          {!revealed ? (
            <button type="button" className="primary-button anki-show" onClick={() => setRevealed(true)}>
              Reveal answer, definition & example
            </button>
          ) : (
            <div className="anki-rating" aria-label="Memory rating">
              <button type="button" className="rating unknown" onClick={() => rate("unknown")}>
                <strong>Still learning</strong>
                <span>Review it now</span>
              </button>
              <button type="button" className="rating uncertain" onClick={() => rate("uncertain")}>
                <strong>Unsure</strong>
                <span>Review it soon</span>
              </button>
              <button type="button" className="rating known" onClick={() => rate("known")}>
                <strong>Know it</strong>
                <span>Move to longer-term review</span>
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="anki-complete">
          <span className="section-kicker">Session complete</span>
          <h2>Great work. Your progress has been saved.</h2>
          <p>
            {retry.length > 0
              ? `${retry.length} words are ready for another review.`
              : "No words need another review this session."}
          </p>
          {retry.length > 0 && (
            <button type="button" className="primary-button" onClick={retryWeak}>
              Review {retry.length} words
            </button>
          )}
          <button type="button" className="secondary-button" onClick={startSession}>
            Start the next session
          </button>
        </section>
      )}
    </div>
  );
}
