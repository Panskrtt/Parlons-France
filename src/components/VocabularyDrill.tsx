"use client";

import { useMemo, useState } from "react";
import SpeakButton from "@/components/SpeakButton";

type Word = { fr: string; en: string };

export default function VocabularyDrill({ words }: { words: Word[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [known, setKnown] = useState<string[]>([]);

  const current = words[index];
  const progress = words.length ? ((index + 1) / words.length) * 100 : 0;
  const remaining = useMemo(() => words.filter((word) => !known.includes(word.fr)).length, [known, words]);

  if (!current) return null;

  function mark(isKnown: boolean) {
    if (isKnown) setKnown((items) => [...new Set([...items, current.fr])]);
    setRevealed(false);
    setIndex((value) => (value + 1) < words.length ? value + 1 : 0);
  }

  return (
    <section className="vocab-drill" aria-labelledby="drill-heading">
      <div className="drill-heading">
        <div>
          <span className="section-kicker">Vocabulary practice</span>
          <h2 id="drill-heading">Repeat until it feels natural</h2>
        </div>
        <strong>{known.length}/{words.length} mastered</strong>
      </div>
      <div className="drill-progress"><span style={{ width: `${progress}%` }} /></div>
      <div className="drill-card">
        <div>
          <span>{index + 1} / {words.length}</span>
          <h3>{revealed ? current.fr : current.en}</h3>
          {revealed && <p>{current.en}</p>}
        </div>
        <SpeakButton text={current.fr} />
      </div>
      <div className="drill-actions">
        {!revealed ? (
          <button type="button" className="primary-button" onClick={() => setRevealed(true)}>Reveal answer</button>
        ) : (
          <>
            <button type="button" className="secondary-button" onClick={() => mark(false)}>Still learning</button>
            <button type="button" className="primary-button" onClick={() => mark(true)}>I know this</button>
          </>
        )}
      </div>
      {remaining === 0 && known.length > 0 && <p className="drill-complete">You’ve mastered all the vocabulary in this lesson. Come back and review it tomorrow.</p>}
    </section>
  );
}
