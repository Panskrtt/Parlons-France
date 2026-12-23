"use client";

import { useMemo, useState } from "react";
import SpeakButton from "@/components/SpeakButton";

export type DictionaryWord = {
  fr: string;
  id: string;
  level: string;
  lesson: string;
  lessonTitle: string;
};

export default function Dictionary({ words }: { words: DictionaryWord[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return words.filter((word) => {
      const matchesLevel = level === "all" || word.level === level;
      const matchesText =
        !needle ||
        word.fr.toLocaleLowerCase().includes(needle) ||
        word.id.toLocaleLowerCase().includes(needle);
      return matchesLevel && matchesText;
    });
  }, [level, query, words]);

  return (
    <div className="dictionary">
      <div className="dictionary-tools">
        <label className="dictionary-search">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a French or English word..."
          />
        </label>
        <div className="dictionary-filter" aria-label="Filter by level">
          {[["all", "All"], ["a1", "A1"], ["a2", "A2"]].map(([id, label]) => (
            <button type="button" key={id} className={level === id ? "selected" : ""} onClick={() => setLevel(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="dictionary-summary">
        <strong>{filtered.length}</strong>
        <span>{filtered.length === 1 ? "word found" : "words found"}</span>
      </div>

      {filtered.length > 0 ? (
        <div className="dictionary-grid">
          {filtered.map((word) => (
            <article className="dictionary-card" key={`${word.fr}-${word.lesson}`}>
              <SpeakButton text={word.fr} />
              <div>
                <strong className="fr">{word.fr}</strong>
                <span>{word.id}</span>
                <a href={word.lesson === "quiz" ? "/kuis" : `/belajar/${word.level}/${word.lesson}`}>
                  {word.lesson === "quiz" ? "A1 · Quiz vocabulary" : `${word.level.toUpperCase()} · ${word.lessonTitle}`}
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="dictionary-empty">
          <strong>No results found</strong>
          <span>Try another word or change the level filter.</span>
        </div>
      )}
    </div>
  );
}
