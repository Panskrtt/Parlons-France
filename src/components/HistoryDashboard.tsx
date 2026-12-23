"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { quizTopics } from "@/lib/quiz";

type UserProfile = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

type LessonAttempt = {
  id: string;
  level: string;
  lesson: string;
  lessonTitle: string;
  score: number;
  total: number;
  createdAt: string;
};

type CustomQuizAttempt = {
  id: string;
  topics: string[];
  difficulty: string;
  score: number;
  total: number;
  weakTopics: string[];
  createdAt: string;
};

type VocabRecord = {
  state: "unknown" | "uncertain" | "known";
  reviews: number;
  lastSeen: number;
};

type HistoryData = {
  user: UserProfile;
  stats: {
    uniqueLessons: number;
    lessonAttemptsCount: number;
    customQuizCount: number;
    avgScore: number;
    vocabKnown: number;
    vocabUncertain: number;
    vocabUnknown: number;
    vocabReviews: number;
  };
  lessonAttempts: LessonAttempt[];
  customQuizAttempts: CustomQuizAttempt[];
  vocabProgress: Record<string, VocabRecord>;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function topicLabel(id: string) {
  if (id === "all") return "Mixed topics";
  return quizTopics.find((t) => t.id === id)?.label ?? id;
}

export default function HistoryDashboard() {
  const [data, setData] = useState<HistoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState<"all" | "lessons" | "quizzes" | "vocab">("all");
  const [confirmClear, setConfirmClear] = useState(false);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/history", { cache: "no-store" });
      if (!res.ok) {
        setData(null);
      } else {
        setData((await res.json()) as HistoryData);
      }
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  async function handleAuth(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload = authMode === "login" ? { email, password } : { name, email, password };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error ?? "Authentication failed.");
        return;
      }

      // Sync any guest localStorage vocabulary progress into the newly signed-in account
      try {
        const saved = localStorage.getItem("parlons-vocab-progress");
        if (saved) {
          const parsed = JSON.parse(saved) as Record<string, VocabRecord>;
          if (Object.keys(parsed).length > 0) {
            await fetch("/api/history/vocab", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ bulk: parsed }),
            });
          }
        }
      } catch {
        // Ignore invalid local storage
      }

      setName("");
      setEmail("");
      setPassword("");
      await loadHistory();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setData(null);
    setConfirmClear(false);
  }

  async function handleClearHistory() {
    const res = await fetch("/api/history", { method: "DELETE" });
    if (res.ok) {
      localStorage.removeItem("parlons-vocab-progress");
      setConfirmClear(false);
      await loadHistory();
    }
  }

  if (loading) {
    return (
      <div className="history-loading">
        <span className="loading-spinner" aria-hidden="true" />
        <p>Loading your history…</p>
      </div>
    );
  }

  if (!data) {
    return (
      <section className="auth-shell">
        <div className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Account access">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === "login"}
              className={authMode === "login" ? "active" : ""}
              onClick={() => { setAuthMode("login"); setError(null); }}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === "register"}
              className={authMode === "register" ? "active" : ""}
              onClick={() => { setAuthMode("register"); setError(null); }}
            >
              Create account
            </button>
          </div>

          <h2>{authMode === "login" ? "Welcome back." : "Start saving your progress."}</h2>
          <p className="auth-subtitle">
            {authMode === "login"
              ? "Sign in to access your lesson scores, custom quizzes, and flashcard mastery."
              : "Create your personal Parlons profile. Passwords are securely hashed with scrypt."}
          </p>

          <form className="auth-form" onSubmit={handleAuth}>
            {authMode === "register" && (
              <label>
                <span>Your name</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nadia"
                />
              </label>
            )}
            <label>
              <span>Email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
              />
            </label>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button type="submit" className="primary-button auth-submit" disabled={submitting}>
              {submitting ? "Please wait…" : authMode === "login" ? "Sign in →" : "Create account →"}
            </button>
          </form>
        </div>

        <aside className="auth-benefits">
          <span className="section-kicker">What gets saved</span>
          <h3>Every session stays neatly organized under your profile.</h3>
          <ul>
            <li><strong>Lesson quizzes</strong> — Track every attempt and score across A1–A2 lessons.</li>
            <li><strong>Custom quizzes</strong> — Save difficulty, topic mixes, and weak areas to revisit.</li>
            <li><strong>10,000-word drill</strong> — Remember which words you know, feel unsure about, or still need to learn.</li>
          </ul>
        </aside>
      </section>
    );
  }

  const vocabList = Object.entries(data.vocabProgress)
    .map(([word, rec]) => ({ word, ...rec }))
    .sort((a, b) => b.lastSeen - a.lastSeen);

  const combined = [
    ...data.lessonAttempts.map((a) => ({ kind: "lesson" as const, createdAt: a.createdAt, item: a })),
    ...data.customQuizAttempts.map((q) => ({ kind: "quiz" as const, createdAt: q.createdAt, item: q })),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="history-dashboard">
      <div className="history-user-bar">
        <div className="history-user-info">
          <span className="user-avatar" aria-hidden="true">
            {data.user.name.slice(0, 1).toUpperCase()}
          </span>
          <div>
            <strong>Bonjour, {data.user.name} !</strong>
            <span>{data.user.email}</span>
          </div>
        </div>
        <div className="history-user-actions">
          {!confirmClear ? (
            <button type="button" className="secondary-button btn-sm" onClick={() => setConfirmClear(true)}>
              Clear history
            </button>
          ) : (
            <div className="confirm-inline">
              <span>Reset all saved data?</span>
              <button type="button" className="btn-danger" onClick={handleClearHistory}>Yes, clear</button>
              <button type="button" className="secondary-button btn-sm" onClick={() => setConfirmClear(false)}>Cancel</button>
            </div>
          )}
          <button type="button" className="secondary-button btn-sm" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </div>

      <section className="history-stats-grid" aria-label="Progress summary">
        <div className="history-stat-card stat-bleu">
          <strong>{data.stats.uniqueLessons}</strong>
          <span>Lessons practiced</span>
          <small>{data.stats.lessonAttemptsCount} total attempts</small>
        </div>
        <div className="history-stat-card stat-or">
          <strong>{data.stats.customQuizCount}</strong>
          <span>Custom quizzes</span>
          <small>Saved quiz runs</small>
        </div>
        <div className="history-stat-card stat-rouge">
          <strong>{data.stats.avgScore}%</strong>
          <span>Average score</span>
          <small>Across all quizzes</small>
        </div>
        <div className="history-stat-card stat-sauge">
          <strong>{data.stats.vocabKnown.toLocaleString("en-US")}</strong>
          <span>Words mastered</span>
          <small>{data.stats.vocabReviews.toLocaleString("en-US")} total reviews</small>
        </div>
      </section>

      <div className="history-tabs" role="tablist" aria-label="History filters">
        <button type="button" className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>
          All activity ({combined.length})
        </button>
        <button type="button" className={tab === "lessons" ? "active" : ""} onClick={() => setTab("lessons")}>
          Lessons ({data.lessonAttempts.length})
        </button>
        <button type="button" className={tab === "quizzes" ? "active" : ""} onClick={() => setTab("quizzes")}>
          Custom quizzes ({data.customQuizAttempts.length})
        </button>
        <button type="button" className={tab === "vocab" ? "active" : ""} onClick={() => setTab("vocab")}>
          Vocabulary ({vocabList.length})
        </button>
      </div>

      {tab === "vocab" ? (
        vocabList.length === 0 ? (
          <div className="history-empty">
            <strong>No words reviewed yet</strong>
            <p>Start a 20-card flashcard session to track your vocabulary mastery here.</p>
            <Link className="primary-button" href="/drilling">Open vocabulary drill →</Link>
          </div>
        ) : (
          <div className="history-vocab-grid">
            {vocabList.slice(0, 120).map((entry) => (
              <div key={entry.word} className={`history-vocab-item state-${entry.state}`}>
                <div>
                  <strong>{entry.word}</strong>
                  <span>{entry.reviews} {entry.reviews === 1 ? "review" : "reviews"}</span>
                </div>
                <span className="vocab-state-badge">
                  {entry.state === "known" ? "Know it" : entry.state === "uncertain" ? "Unsure" : "Learning"}
                </span>
              </div>
            ))}
          </div>
        )
      ) : (
        (() => {
          const items =
            tab === "lessons"
              ? data.lessonAttempts.map((a) => ({ kind: "lesson" as const, createdAt: a.createdAt, item: a }))
              : tab === "quizzes"
                ? data.customQuizAttempts.map((q) => ({ kind: "quiz" as const, createdAt: q.createdAt, item: q }))
                : combined;

          if (items.length === 0) {
            return (
              <div className="history-empty">
                <strong>No activity recorded yet</strong>
                <p>Complete a lesson quiz or custom quiz and your results will automatically appear here.</p>
                <div className="history-empty-actions">
                  <Link className="primary-button" href="/">Browse lessons →</Link>
                  <Link className="secondary-button" href="/kuis">Build a quiz</Link>
                </div>
              </div>
            );
          }

          return (
            <div className="history-timeline">
              {items.map((entry) => {
                const pct = Math.round((entry.item.score / Math.max(entry.item.total, 1)) * 100);
                if (entry.kind === "lesson") {
                  return (
                    <article className="history-row" key={`lesson-${entry.item.id}`}>
                      <div className="history-row-main">
                        <span className="history-kind kind-lesson">{entry.item.level.toUpperCase()} · Lesson</span>
                        <Link href={`/belajar/${entry.item.level}/${entry.item.lesson}`} className="history-row-title">
                          {entry.item.lessonTitle}
                        </Link>
                        <small>{formatDate(entry.item.createdAt)}</small>
                      </div>
                      <div className={`history-score ${pct === 100 ? "is-perfect" : pct >= 70 ? "is-good" : "is-low"}`}>
                        <strong>{entry.item.score}/{entry.item.total}</strong>
                        <span>{pct}%</span>
                      </div>
                    </article>
                  );
                }

                return (
                  <article className="history-row" key={`quiz-${entry.item.id}`}>
                    <div className="history-row-main">
                      <span className="history-kind kind-quiz">Custom quiz · {entry.item.difficulty}</span>
                      <div className="history-row-title">
                        {entry.item.topics.map(topicLabel).join(" · ")}
                      </div>
                      <div className="history-row-meta">
                        <small>{formatDate(entry.item.createdAt)}</small>
                        {entry.item.weakTopics.length > 0 && (
                          <div className="weak-chips">
                            {entry.item.weakTopics.slice(0, 3).map((t) => (
                              <span key={t}>Review: {topicLabel(t)}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={`history-score ${pct === 100 ? "is-perfect" : pct >= 70 ? "is-good" : "is-low"}`}>
                      <strong>{entry.item.score}/{entry.item.total}</strong>
                      <span>{pct}%</span>
                    </div>
                  </article>
                );
              })}
            </div>
          );
        })()
      )}
    </div>
  );
}
