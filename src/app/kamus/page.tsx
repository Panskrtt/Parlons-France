import Link from "next/link";
import Dictionary from "@/components/Dictionary";
import { listVocabulary } from "@/lib/content";

export const metadata = { title: "French Dictionary — Parlons" };

export default async function DictionaryPage() {
  const words = await listVocabulary();

  return (
    <article className="dictionary-page">
      <Link className="back-link" href="/">All lessons</Link>
      <header className="dictionary-header">
        <span className="eyebrow">Dictionnaire</span>
        <h1>Find a word.</h1>
        <p>Search French or English vocabulary, listen to its pronunciation, then open the lesson it comes from.</p>
      </header>
      <Dictionary words={words} />
    </article>
  );
}
