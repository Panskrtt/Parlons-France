"use client";

import { useId, useState } from "react";

function findFrenchVoice(voices: SpeechSynthesisVoice[]) {
  return voices.find((voice) => voice.lang.toLocaleLowerCase() === "fr-fr")
    ?? voices.find((voice) => voice.lang.toLocaleLowerCase().startsWith("fr-"))
    ?? voices.find((voice) => voice.lang.toLocaleLowerCase() === "fr")
    ?? null;
}

function waitForFrenchVoice(synthesis: SpeechSynthesis): Promise<SpeechSynthesisVoice | null> {
  const availableVoice = findFrenchVoice(synthesis.getVoices());
  if (availableVoice) return Promise.resolve(availableVoice);

  return new Promise((resolve) => {
    let timeoutId: number;
    const finish = (voice: SpeechSynthesisVoice | null) => {
      window.clearTimeout(timeoutId);
      synthesis.removeEventListener("voiceschanged", checkVoices);
      resolve(voice);
    };
    const checkVoices = () => {
      const voice = findFrenchVoice(synthesis.getVoices());
      if (voice) finish(voice);
    };

    synthesis.addEventListener("voiceschanged", checkVoices);
    timeoutId = window.setTimeout(() => {
      finish(findFrenchVoice(synthesis.getVoices()));
    }, 1200);
  });
}

export default function SpeakButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState("");
  const noticeId = useId();

  async function speak() {
    if (!("speechSynthesis" in window)) {
      setNotice("Speech playback is not supported by this browser.");
      return;
    }
    const synthesis = window.speechSynthesis;
    const voice = await waitForFrenchVoice(synthesis);
    if (!voice) {
      setNotice("No French voice is available. Enable one in your device settings.");
      setSpeaking(false);
      return;
    }

    setNotice("");
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.85;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synthesis.cancel();
    synthesis.speak(u);
  }

  return (
    <span className="speak-control">
      <button
        type="button"
        className={`speak-button ${speaking ? "is-speaking" : ""}`}
        onClick={speak}
        aria-label={`Listen to ${text} in French`}
        aria-describedby={notice ? noticeId : undefined}
        title={notice || `Listen to ${text} in French`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Zm4.5 3.1a1 1 0 0 1 1.4 0 6.7 6.7 0 0 1 0 7.8 1 1 0 1 1-1.4-1.4 4.7 4.7 0 0 0 0-5 1 1 0 0 1 0-1.4Zm2.8-2.8a1 1 0 0 1 1.4 0 10.7 10.7 0 0 1 0 13.4 1 1 0 1 1-1.4-1.4 8.7 8.7 0 0 0 0-10.6 1 1 0 0 1 0-1.4Z" />
        </svg>
      </button>
      {notice && (
        <span id={noticeId} className="speak-status" role="status">
          {notice}
        </span>
      )}
    </span>
  );
}
