"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { customQuestions, quizTopics } from "@/lib/quiz";

type QuizDifficulty = "easy" | "medium" | "hard";
type DifficultyFilter = "all" | QuizDifficulty;

const difficultyOptions: {
  id: DifficultyFilter;
  label: string;
  description: string;
}[] = [
  { id: "all", label: "All", description: "Mixed difficulty" },
  { id: "easy", label: "Easy", description: "Basics & vocabulary" },
  { id: "medium", label: "Medium", description: "Conjugation & patterns" },
  { id: "hard", label: "Hard", description: "Combined rules & analysis" },
];

const easyTopics = ["alphabet", "articles", "numbers", "family", "everyday"];
const hardTopics = ["passe-compose", "cod", "coi", "imparfait", "futur-simple", "conditionnel", "relatifs", "y-en", "comparaison"];

function getQuestionDifficulty(question: typeof customQuestions[number]): QuizDifficulty {
  if (question.difficulty) return question.difficulty;
  if (hardTopics.includes(question.topic)) return "hard";
  if (easyTopics.includes(question.topic) && (question.type ?? "choice") === "choice") return "easy";
  return "medium";
}

export default function CustomQuiz() {
  const [topics, setTopics] = useState<string[]>(["all"]);
  const [count, setCount] = useState(10);
  const [questions, setQuestions] = useState<typeof customQuestions>([]);
  const [answers, setAnswers] = useState<unknown[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [current, setCurrent] = useState(0);
  const [checked, setChecked] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "guest">("idle");
  const savedRunRef = useRef(false);

  const questionsForTopics = useMemo(
    () => customQuestions.filter((question) => topics.includes("all") || topics.includes(question.topic)),
    [topics],
  );
  const difficultyCounts = useMemo(() => {
    const counts: Record<DifficultyFilter, number> = {
      all: questionsForTopics.length,
      easy: 0,
      medium: 0,
      hard: 0,
    };
    for (const question of questionsForTopics) {
      counts[getQuestionDifficulty(question)] += 1;
    }
    return counts;
  }, [questionsForTopics]);
  const available = useMemo(
    () => questionsForTopics.filter((question) =>
      difficulty === "all" || getQuestionDifficulty(question) === difficulty
    ),
    [questionsForTopics, difficulty],
  );

  function toggleTopic(topicId: string) {
    if (topicId === "all") {
      setTopics(["all"]);
      return;
    }
    setTopics((current) => {
      const withoutAll = current.filter((topic) => topic !== "all");
      return withoutAll.includes(topicId)
        ? withoutAll.filter((topic) => topic !== topicId)
        : [...withoutAll, topicId];
    });
  }

  function startQuiz() {
    const shuffled = [...available].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(count, shuffled.length));
    setQuestions(selected);
    setAnswers([]);
    setStarted(true);
    setFinished(false);
    setCurrent(0);
    setChecked(false);
    setSaveStatus("idle");
    savedRunRef.current = false;
  }

  function finishQuiz() {
    setFinished(true);
    if (savedRunRef.current) return;
    savedRunRef.current = true;
    const computedScore = questions.filter((question, index) => isCorrect(question, answers[index])).length;
    const computedWeak = Object.entries(
      questions.reduce<Record<string, number>>((counts, question, index) => {
        if (!isCorrect(question, answers[index])) {
          counts[question.topic] = (counts[question.topic] ?? 0) + 1;
        }
        return counts;
      }, {}),
    )
      .sort((a, b) => b[1] - a[1])
      .map(([topicId]) => topicId);

    setSaveStatus("saving");
    fetch("/api/history/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topics,
        difficulty,
        score: computedScore,
        total: questions.length,
        weakTopics: computedWeak,
      }),
    })
      .then(async (res) => {
        const data = (await res.json()) as { saved?: boolean };
        setSaveStatus(data.saved ? "saved" : "guest");
      })
      .catch(() => setSaveStatus("guest"));
  }

  const score = finished
    ? questions.filter((question, index) => isCorrect(question, answers[index])).length
    : 0;
  const weakList = finished
    ? Object.entries(
        questions.reduce<Record<string, number>>((counts, question, index) => {
          if (!isCorrect(question, answers[index])) {
            counts[question.topic] = (counts[question.topic] ?? 0) + 1;
          }
          return counts;
        }, {}),
      ).sort((a, b) => b[1] - a[1])
    : [];

  function isCorrect(question: typeof customQuestions[number], value: unknown) {
    const type = question.type ?? "choice";
    if (type === "choice") return question.answer === value;
    if (type === "fill") {
      const normalized = typeof value === "string"
        ? value.trim().toLocaleLowerCase().replace(/\s+/g, " ")
        : "";
      const expected = typeof question.answer === "string"
        ? question.answer.toLocaleLowerCase().replace(/\.\.\./g, "...")
        : "";
      if (expected.includes("...")) {
        return expected.split("...").every((part) => normalized.includes(part));
      }
      return normalized === expected;
    }
    if (type === "associate" || type === "sequence") {
      return JSON.stringify(value) === JSON.stringify(question.answer);
    }
    return false;
  }

  const currentAnswer = answers[current];
  const complete = (() => {
    if (!questions[current]) return false;
    const type = questions[current].type ?? "choice";
    if (type === "choice") return typeof currentAnswer === "number";
    if (type === "fill") return typeof currentAnswer === "string" && currentAnswer.trim().length > 0;
    if (type === "associate") return Array.isArray(currentAnswer) && currentAnswer.length === questions[current].pairs?.length;
    if (type === "sequence") return Array.isArray(currentAnswer) && currentAnswer.length === questions[current].options?.length;
    return false;
  })();

  return (
    <div className="custom-quiz">
      {!started ? (
        <div className="quiz-builder">
          <section>
            <span className="builder-label">1. Choose a focus</span>
            <p className="filter-help">Choose one or more topics. Select “Mixed” to include all A1 material.</p>
            <div className="topic-grid">
              {quizTopics.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`topic-card ${topics.includes(item.id) ? "selected" : ""}`}
                  onClick={() => toggleTopic(item.id)}
                  aria-pressed={topics.includes(item.id)}
                >
                  <strong>{item.label}</strong>
                  <span>{item.description}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="difficulty-section">
            <span className="builder-label">2. Choose a difficulty</span>
            <div className="difficulty-options">
              {difficultyOptions.map(({ id, label, description }) => (
                <button
                  type="button"
                  key={id}
                  className={difficulty === id ? "selected" : ""}
                  onClick={() => setDifficulty(id)}
                  aria-pressed={difficulty === id}
                  disabled={id !== "all" && difficultyCounts[id] === 0}
                >
                  <span>{label}</span>
                  <small>{description} · {difficultyCounts[id]} {difficultyCounts[id] === 1 ? "question" : "questions"}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="count-section">
            <span className="builder-label">3. Choose the number of questions</span>
            <div className="count-options">
              {[5, 10, 15, 20, 30].map((item) => (
                <button type="button" key={item} className={count === item ? "selected" : ""} onClick={() => setCount(item)}>
                  {item} questions
                </button>
              ))}
            </div>
          </section>

          <button className="primary-button start-quiz" type="button" onClick={startQuiz} disabled={available.length === 0}>
            Start quiz
          </button>
          {available.length === 0 && (
            <p className="availability" role="status">No questions match this focus and difficulty. Choose another topic or difficulty.</p>
          )}
          {available.length > 0 && available.length < count && (
            <p className="availability">This topic has {available.length} questions; the quiz will use all available questions.</p>
          )}
        </div>
      ) : (
        <div className="quiz-form">
          <div className="quiz-running-header">
            <div>
              <span className="section-kicker">
                {topics.includes("all")
                  ? "Mixed"
                  : topics.map((topicId) => quizTopics.find((item) => item.id === topicId)?.label).filter(Boolean).join(" · ")}
                {difficulty !== "all" ? ` · ${difficulty[0].toUpperCase()}${difficulty.slice(1)}` : ""}
              </span>
              <h2>{finished ? "Quiz results" : "Answer the question"}</h2>
            </div>
            <strong>{finished ? `${score}/${questions.length}` : `${current + 1}/${questions.length}`}</strong>
          </div>
          {!finished && questions[current] && (
            <div className="quiz-question" role="group" aria-label={`Question ${current + 1}: ${questions[current].question}`}>
              <div className="quiz-question-title"><span>{current + 1}</span><strong>{questions[current].question}</strong></div>
              {(questions[current].type ?? "choice") === "choice" &&
                questions[current].options?.map((option, optionIndex) => {
                  const selected = answers[current] === optionIndex;
                  const correct = checked && questions[current].answer === optionIndex;
                  const wrong = checked && selected && questions[current].answer !== optionIndex;
                  return (
                    <label className={`option ${selected ? "selected" : ""} ${correct ? "correct" : ""} ${wrong ? "wrong" : ""}`} key={option}>
                      <input type="radio" name={`custom-q-${current}`} checked={selected} disabled={checked}
                        onChange={() => setAnswers((values) => { const next = [...values]; next[current] = optionIndex; return next; })} />
                      <span className="radio-mark" />
                      <span>{option}</span>
                    </label>
                  );
                })}

              {(questions[current].type ?? "choice") === "fill" && (
                <div className="fill-answer">
                  <input
                    type="text"
                    value={typeof answers[current] === "string" ? answers[current] : ""}
                    disabled={checked}
                    placeholder="Type your French answer..."
                    onChange={(event) => setAnswers((values) => { const next = [...values]; next[current] = event.target.value; return next; })}
                  />
                </div>
              )}

              {(questions[current].type ?? "choice") === "associate" && questions[current].pairs && (
                <div className="associate-grid">
                  {questions[current].pairs!.map((pair, pairIndex) => {
                    const values = Array.isArray(answers[current]) ? answers[current] as string[] : [];
                    return (
                      <label className="associate-row" key={pair.left}>
                        <strong>{pair.left}</strong>
                        <select
                          disabled={checked}
                          value={values[pairIndex] ?? ""}
                          onChange={(event) => setAnswers((currentValues) => {
                            const next = [...currentValues];
                            const selected = Array.isArray(next[current]) ? [...next[current] as string[]] : [];
                            selected[pairIndex] = event.target.value;
                            next[current] = selected;
                            return next;
                          })}
                        >
                          <option value="">Choose a meaning</option>
                          {questions[current].pairs!.map((rightPair) => (
                            <option value={rightPair.right} key={rightPair.right}>{rightPair.right}</option>
                          ))}
                        </select>
                      </label>
                    );
                  })}
                </div>
              )}

              {(questions[current].type ?? "choice") === "sequence" && (
                <div className="sequence-answer">
                  <div className="sequence-built">
                    {(Array.isArray(answers[current]) ? answers[current] as string[] : []).join(" ") || "Build the sentence here"}
                  </div>
                  <div className="sequence-tiles">
                    {questions[current].options?.map((word) => (
                      <button type="button" key={word} disabled={checked}
                        onClick={() => setAnswers((values) => {
                          const next = [...values];
                          const selected = Array.isArray(next[current]) ? [...next[current] as string[]] : [];
                          if (!selected.includes(word)) selected.push(word);
                          next[current] = selected;
                          return next;
                        })}>{word}</button>
                    ))}
                  </div>
                  <button type="button" className="secondary-button" disabled={checked} onClick={() => setAnswers((values) => { const next = [...values]; next[current] = []; return next; })}>Clear sentence</button>
                </div>
              )}
              {checked && (
                <div className={`answer-feedback ${isCorrect(questions[current], answers[current]) ? "correct" : "wrong"}`}>
                  <strong>{isCorrect(questions[current], answers[current]) ? "Correct." : "Not quite."}</strong>
                  {isCorrect(questions[current], answers[current])
                    ? <span>{questions[current].explanation}</span>
                    : <span>The correct answer is <b>{Array.isArray(questions[current].answer)
                        ? questions[current].answer.join(" ")
                        : typeof questions[current].answer === "number"
                          ? questions[current].options?.[questions[current].answer as number]
                          : questions[current].answer}</b>. {questions[current].explanation}</span>}
                </div>
              )}
            </div>
          )}

          <div className="quiz-footer">
            {!finished ? (
              !checked ? (
                <button className="primary-button quiz-button" type="button" disabled={answers[current] === undefined} onClick={() => setChecked(true)}>
                  Check answer
                </button>
              ) : current < questions.length - 1 ? (
                <button className="primary-button quiz-button" type="button" onClick={() => { setCurrent((value) => value + 1); setChecked(false); }}>
                  Next question
                </button>
              ) : (
                <button className="primary-button quiz-button" type="button" onClick={finishQuiz}>
                  View results
                </button>
              )
            ) : (
              <div className="finished-actions">
                <button className="secondary-button" type="button" onClick={() => { setStarted(false); setFinished(false); }}>
                  Change settings
                </button>
                <button className="primary-button" type="button" onClick={startQuiz}>
                  New quiz <span aria-hidden="true">↻</span>
                </button>
              </div>
            )}
          </div>
          {finished && (
            <>
              <div className={`quiz-result ${score === questions.length ? "perfect" : ""}`} role="status">
                <strong>{score === questions.length ? "Perfect!" : score >= questions.length * 0.7 ? "Very good!" : "Good effort!"}</strong>
                <span>
                  {score} correct answers out of {questions.length} questions.{" "}
                  {saveStatus === "saved" ? (
                    <Link className="inline-history-link" href="/riwayat">Saved to history →</Link>
                  ) : saveStatus === "guest" ? (
                    <Link className="inline-history-link" href="/riwayat">Sign in to save history</Link>
                  ) : null}
                </span>
              </div>
              {weakList.length > 0 && (
                <section className="mistake-analysis" aria-labelledby="mistake-heading">
                  <span className="section-kicker">Mistake analysis</span>
                  <h3 id="mistake-heading">Topics to review</h3>
                  <p>You made the most mistakes in these topics. Review the lesson, then try five more questions.</p>
                  <div className="weak-topic-list">
                    {weakList.map(([topicId, count]) => {
                      const topic = quizTopics.find((item) => item.id === topicId);
                      return (
                        <button type="button" key={topicId} onClick={() => {
                          setTopics([topicId]);
                          setStarted(false);
                          setFinished(false);
                          setAnswers([]);
                          setCurrent(0);
                          setChecked(false);
                        }}>
                          <span>{topic?.label ?? topicId}</span>
                          <strong>{count} incorrect</strong>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
