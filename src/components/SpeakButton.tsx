"use client";

import { useState } from "react";

export default function SpeakButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);

  function speak() {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = 0.85;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    window.setTimeout(() => setSpeaking(false), 2600);
  }

  return (
    <button
      type="button"
      className={`speak-button ${speaking ? "is-speaking" : ""}`}
      onClick={speak}
      aria-label={`Dengarkan ${text}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 3.1a1 1 0 0 1 1.4 0 6.7 6.7 0 0 1 0 7.8 1 1 0 1 1-1.4-1.4 4.7 4.7 0 0 0 0-5 1 1 0 0 1 0-1.4Zm2.8-2.8a1 1 0 0 1 1.4 0 10.7 10.7 0 0 1 0 13.4 1 1 0 1 1-1.4-1.4 8.7 8.7 0 0 0 0-10.6 1 1 0 0 1 0-1.4Z" />
      </svg>
    </button>
  );
}
