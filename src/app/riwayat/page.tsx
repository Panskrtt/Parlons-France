import Link from "next/link";
import HistoryDashboard from "@/components/HistoryDashboard";

export const metadata = {
  title: "My History & Account — Parlons",
};

export default function HistoryPage() {
  return (
    <article className="history-page">
      <Link className="back-link" href="/">All lessons</Link>
      <header className="history-header">
        <div>
          <span className="eyebrow">Tableau de bord</span>
          <h1>Your learning history.</h1>
          <p>Sign in to save every lesson quiz, custom quiz score, and flashcard mastery rating across sessions — each user gets their own private history.</p>
        </div>
      </header>
      <HistoryDashboard />
    </article>
  );
}
