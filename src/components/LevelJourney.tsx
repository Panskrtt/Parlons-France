"use client";

import { useEffect, useState } from "react";

type Choice = {
  id: "beginner" | "a1";
  label: string;
  description: string;
  route: string;
};

const choices: Choice[] = [
  { id: "beginner", label: "Complete beginner", description: "I can’t yet introduce myself or read basic sentences.", route: "/belajar/a1/alfabet-pelafalan" },
  { id: "a1", label: "I know some A1 French", description: "I can greet people, introduce myself, and make simple sentences.", route: "/belajar/a1/passe-compose-pengenalan" },
];

export default function LevelJourney() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Choice["id"] | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("parlons-level");
    if (!saved) setOpen(true);
  }, []);

  function choose(choice: Choice) {
    setSelected(choice.id);
  }

  function start() {
    const choice = choices.find((item) => item.id === selected);
    if (!choice) return;
    window.localStorage.setItem("parlons-level", choice.id);
    window.location.assign(choice.route);
  }

  if (!open) return null;

  return (
    <div className="level-overlay" role="dialog" aria-modal="true" aria-labelledby="level-title">
      <div className="level-modal">
        <div className="level-modal-brand">
          <span>F</span>
          <strong>parlons.</strong>
        </div>
        <span className="eyebrow">Let’s get to know you</span>
        <h2 id="level-title">How much French do you know?</h2>
        <p>Choose the option that fits best. You can still start from the beginning and explore every lesson.</p>
        <div className="level-options">
          {choices.map((choice) => (
            <button
              type="button"
              key={choice.id}
              className={selected === choice.id ? "selected" : ""}
              onClick={() => choose(choice)}
              aria-pressed={selected === choice.id}
            >
              <span className="level-radio" />
              <span>
                <strong>{choice.label}</strong>
                <small>{choice.description}</small>
              </span>
            </button>
          ))}
        </div>
        <button type="button" className="primary-button level-start" onClick={start} disabled={!selected}>
          Start your journey
        </button>
      </div>
    </div>
  );
}
