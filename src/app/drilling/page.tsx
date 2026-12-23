import Link from "next/link";
import AnkiDrill from "@/components/AnkiDrill";
import { vocabulary10000 } from "@/lib/vocabulary";

export const metadata = { title: "Vocabulary Drill — Parlons" };

export default function VocabularyDrillPage() {
  return (
    <article className="drilling-page">
      <Link className="back-link" href="/">All lessons</Link>
      <header className="drilling-header">
        <div>
          <span className="eyebrow">Révision quotidienne</span>
          <h1>Vocabulary drill.</h1>
          <p>{vocabulary10000.length.toLocaleString("en-US")} single French words with English meanings in quick 20-card sessions. Words you don’t know or feel unsure about are queued for review.</p>
        </div>
        <div className="drilling-badge"><strong>20</strong><span>words / session</span></div>
      </header>
      <AnkiDrill />
    </article>
  );
}
