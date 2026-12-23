"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { submitQuiz } from "@/app/belajar/[level]/[lesson]/actions";

type Props = { level: string; lesson: string; questions: { question: string; options: string[] }[] };

export default function Quiz({ level, lesson, questions }: Props) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Awaited<ReturnType<typeof submitQuiz>>>();
  const [pending, start] = useTransition();
  const [current, setCurrent] = useState(0);
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);
  const complete = answers[current] !== undefined;

  return (
    <div className="quiz-form">
      {!finished ? (
        <div className="quiz-question" role="group" aria-label={`Question ${current + 1}: ${questions[current].question}`}>
          <div className="quiz-question-title"><span>{current + 1}</span><strong>{questions[current].question}</strong></div>
          {questions[current].options.map((option, j) => {
            const detail = checked ? result?.details[current] : undefined;
            const correct = detail?.correctIndex === j;
            const wrong = detail && detail.selected === j && !detail.correct;
            return (
            <label key={option} className={`option ${answers[current] === j ? "selected" : ""} ${checked && correct ? "correct" : ""} ${checked && wrong ? "wrong" : ""}`}>
              <input type="radio" name={`q${current}`} checked={answers[current] === j} disabled={checked}
                onChange={() => { setAnswers((a) => { const next = [...a]; next[current] = j; return next; }); }} />{" "}
              <span className="radio-mark" />
              <span>{option}</span>
            </label>
            );
          })}
          {checked && result && (
            <div className={`answer-feedback ${result.details[current].correct ? "correct" : "wrong"}`}>
              <strong>{result.details[current].correct ? "Correct." : "Not quite."}</strong>
              {result.details[current].correct
                ? <span>Your answer matches the pattern in this lesson.</span>
                : <span>The correct answer is <b>{result.details[current].correctOption}</b>. Review the grammar choice or word meaning in the lesson.</span>}
            </div>
          )}
        </div>
      ) : null}
      <div className="quiz-footer">
        {!checked ? (
          <button className="primary-button quiz-button" disabled={!complete || pending}
            onClick={() => start(async () => { setResult(await submitQuiz(level, lesson, answers)); setChecked(true); })}>
            {pending ? "Checking…" : "Check answer"}
          </button>
        ) : current < questions.length - 1 ? (
          <button className="primary-button quiz-button" onClick={() => { setCurrent((value) => value + 1); setChecked(false); }}>
            Next question
          </button>
        ) : (
          <button className="primary-button quiz-button" onClick={() => setFinished(true)}>
            View results
          </button>
        )}
      </div>
      {finished && result && (
        <div className={`quiz-result ${result.score === result.total ? "perfect" : ""}`} role="status">
          <strong>{result.score === result.total ? "Perfect!" : "Good effort!"}</strong>
          <span>
            Your score: {result.score}/{result.total}.{" "}
            {result.saved ? (
              <Link className="inline-history-link" href="/riwayat">Saved to history →</Link>
            ) : (
              <Link className="inline-history-link" href="/riwayat">Sign in to save history</Link>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
