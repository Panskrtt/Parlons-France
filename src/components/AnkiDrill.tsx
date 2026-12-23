"use client";

import { useEffect, useMemo, useState } from "react";
import SpeakButton from "@/components/SpeakButton";
import { DrillWord, vocabulary4000 } from "@/lib/vocabulary";

type MemoryState = "unknown" | "uncertain" | "known";
type Progress = Record<string, { state: MemoryState; reviews: number; lastSeen: number }>;

const SESSION_SIZE = 20;
const categoryLabels: Record<DrillWord["category"], string> = {
  Sapaan: "Greetings",
  Angka: "Numbers",
  Keluarga: "Family",
  Makan: "Food & drink",
  Perjalanan: "Travel",
  Rumah: "Home",
  "Kata kerja": "Verbs",
  Sifat: "Adjectives",
  Waktu: "Time",
  "Sekolah & kerja": "School & work",
  Umum: "Everyday words",
  "Vie courante": "Daily life",
  Ungkapan: "Useful phrases",
};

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

  useEffect(() => {
    const saved = localStorage.getItem("parlons-vocab-progress");
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(vocabulary4000.map((word) => word.category)))],
    [],
  );

  const weakWords = useMemo(
    () => vocabulary4000.filter((word) => progress[word.fr]?.state === "unknown" || progress[word.fr]?.state === "uncertain"),
    [progress],
  );

  function saveProgress(next: Progress) {
    setProgress(next);
    localStorage.setItem("parlons-vocab-progress", JSON.stringify(next));
  }

  function startSession() {
    const source = category === "All"
      ? vocabulary4000
      : vocabulary4000.filter((word) => word.category === category);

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
    // eslint-disable-next-line react-hooks-exhaustive-hooks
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
    const next = {
      ...progress,
      [current.fr]: {
        state,
        reviews: (previous?.reviews ?? 0) + 1,
        lastSeen: Date.now(),
      },
    };
    saveProgress(next);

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
      <section className="anki-controls">
        <div className="anki-progress-cards">
          <div><strong>{knownCount}</strong><span>Know it</span></div>
          <div><strong>{uncertainCount}</strong><span>Unsure</span></div>
          <div><strong>{unknownCount}</strong><span>Learning</span></div>
          <div><strong>{vocabulary4000.length.toLocaleString("en-US")}</strong><span>Total words</span></div>
        </div>
        <label>
          <span>Session topic</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option value={item} key={item}>{categoryLabels[item as DrillWord["category"]] ?? item}</option>)}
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
        <button type="button" className="primary-button" onClick={startSession}>New session · 20 words</button>
      </section>

      {!complete && current ? (
        <section className="anki-session" aria-live="polite">
          <div className="anki-meta">
            <span>{categoryLabels[current.category]}</span>
            <strong>{index + 1} / {queue.length}</strong>
          </div>
          <div className="anki-progress"><span style={{ width: `${((index + 1) / queue.length) * 100}%` }} /></div>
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
                  <span>{direction === "fr-id" ? "English" : "French"}</span>
                  <strong>{answer}</strong>
                </div>
              )}
            </div>
          </article>

          {!revealed ? (
            <button type="button" className="primary-button anki-show" onClick={() => setRevealed(true)}>
              {direction === "fr-id" ? "Reveal English meaning" : "Reveal French phrase"}
            </button>
          ) : (
            <div className="anki-rating" aria-label="Rate your recall">
              <button type="button" className="rating unknown" onClick={() => rate("unknown")}>
                <strong>Still learning</strong><span>Review it now</span>
              </button>
              <button type="button" className="rating uncertain" onClick={() => rate("uncertain")}>
                <strong>Unsure</strong><span>Review it soon</span>
              </button>
              <button type="button" className="rating known" onClick={() => rate("known")}>
                <strong>Know it</strong><span>Move to longer-term review</span>
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="anki-complete">
          <span className="section-kicker">Session complete</span>
          <h2>Great work. Your progress has been saved.</h2>
          <p>{retry.length > 0
            ? `${retry.length} words are ready for another review.`
            : "No words need another review this session."}</p>
          {retry.length > 0 && (
            <button type="button" className="primary-button" onClick={retryWeak}>Review {retry.length} words</button>
          )}
          <button type="button" className="secondary-button" onClick={startSession}>Start the next session</button>
        </section>
      )}
    </div>
  );
}
