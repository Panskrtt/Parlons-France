import { notFound } from "next/navigation";
import Link from "next/link";
import { getLesson, listLessons } from "@/lib/content";
import Quiz from "@/components/Quiz";
import SpeakButton from "@/components/SpeakButton";
import VocabularyDrill from "@/components/VocabularyDrill";

export default async function LessonPage({ params }: { params: Promise<{ level: string; lesson: string }> }) {
  const { level, lesson } = await params;
  const data = await getLesson(level, lesson);
  if (!data) notFound();
  const lessons = await listLessons();
  const index = lessons.findIndex((item) => item.level === level && item.slug === lesson);
  const previous = index > 0 ? lessons[index - 1] : null;
  const next = index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;

  return (
    <article className="lesson-page">
      <Link className="back-link" href="/">All lessons</Link>
      <header className="lesson-header">
        <div>
          <span className="eyebrow">{level.toUpperCase()} · LESSON {index + 1}</span>
          <h1>{data.title}</h1>
          <div className="lesson-meta-chips" aria-label="Lesson summary">
            <span>{data.grammar.length} rules</span>
            <span>{data.vocabulary.length} words</span>
            <span>{data.quiz.length} quiz items</span>
          </div>
        </div>
        <div className="lesson-progress" aria-label={`Posisi pelajaran ${index + 1} dari ${lessons.length}`}>
          <span>Lesson {index + 1} of {lessons.length}</span><div><i style={{ width: `${((index + 1) / lessons.length) * 100}%` }} /></div>
        </div>
      </header>

      <section className="content-section" aria-labelledby="grammar-heading">
        <div className="section-heading compact">
          <div><span className="section-kicker">Explanation</span><h2 id="grammar-heading">Rules and examples</h2></div>
        </div>
        {data.introduction && (
          <div className="lesson-introduction">
            {data.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
        <div className="grammar-grid">
          {data.grammar.map((grammar, index) => (
            <div className="grammar-card" key={grammar}><span>{index + 1}</span><p>{grammar}</p></div>
          ))}
        </div>
      </section>

      <section className="content-section" aria-labelledby="vocab-heading">
        <div className="section-heading compact">
          <div><span className="section-kicker">Listen and learn</span><h2 id="vocab-heading">Vocabulaire</h2></div>
        </div>
        <div className="vocab-grid">
          {data.vocabulary.map((word) => (
            <div className="vocab-card" key={word.fr}>
              <SpeakButton text={word.fr} />
              <div><strong className="fr">{word.fr}</strong><span>{word.id}</span></div>
            </div>
          ))}
        </div>
      </section>

      <VocabularyDrill words={data.vocabulary.map(({ fr, id }) => ({ fr, en: id }))} />

      <section className="quiz-section" aria-labelledby="quiz-heading">
        <div className="quiz-title">
          <span className="quiz-icon">✓</span>
          <div><span className="section-kicker">Time to practice</span><h2 id="quiz-heading">Quick quiz</h2></div>
        </div>
        {/* Keep answer keys on the server. */}
        <Quiz level={level} lesson={lesson} questions={data.quiz.map(({ question, options }) => ({ question, options }))} />
      </section>

      <nav className="lesson-navigation" aria-label="Lesson navigation">
        {previous ? (
          <Link href={`/belajar/${previous.level}/${previous.slug}`} className="lesson-nav previous">
            <span>Previous</span><strong>{previous.title}</strong>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/belajar/${next.level}/${next.slug}`} className="lesson-nav next">
            <span>Next</span><strong>{next.title}</strong>
          </Link>
        ) : (
          <Link href="/" className="lesson-nav next"><span>Finish</span><strong>Back to all lessons</strong></Link>
        )}
      </nav>
    </article>
  );
}
