import Link from "next/link";
import { listLessons } from "@/lib/content";
import { vocabulary10000 } from "@/lib/vocabulary";
import LevelJourney from "@/components/LevelJourney";
import LessonIllustration from "@/components/LessonIllustration";
import LessonScrollCard from "@/components/LessonScrollCard";

const marqueePhrases = [
  "Bonjour",
  "Merci beaucoup",
  "Enchanté",
  "S’il vous plaît",
  "C’est la vie",
  "À bientôt",
  "Très bien",
  "Bon appétit",
  "Pas à pas",
  "Bon courage",
];

export default async function Home() {
  const lessons = await listLessons();
  const levels = [...new Set(lessons.map((lesson) => lesson.level))];
  const vocabTotal = vocabulary10000.length.toLocaleString("en-US");

  return (
    <div className="home-page">
      <LevelJourney />

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow" data-reveal="fade-up">
            <span className="live-dot" /> Your complete {levels.map((l) => l.toUpperCase()).join("–")} journey
          </span>
          <h1 data-reveal="mask-up">
            Le français, <em>pas à pas.</em>
          </h1>
          <p data-reveal="fade-up">
            Build your French from the ground up: start with sounds and simple sentences, then move smoothly into grammar, listening, and confident everyday conversation.
          </p>
          <div className="hero-actions" data-reveal="fade-up">
            {lessons[0] && (
              <Link className="primary-button" href={`/belajar/${lessons[0].level}/${lessons[0].slug}`}>
                Start learning <span aria-hidden="true">→</span>
              </Link>
            )}
            <Link className="secondary-button hero-secondary" href="/drilling">
              Try vocabulary drill
            </Link>
          </div>

          <div className="hero-stats" aria-label="Course highlights">
            <div>
              <strong>{lessons.length}</strong>
              <span>Guided lessons</span>
            </div>
            <div>
              <strong>{vocabTotal}</strong>
              <span>Drill flashcards</span>
            </div>
            <div>
              <strong>fr-FR</strong>
              <span>Native audio</span>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-label="Illustration for learning French">
          <div className="hero-art-grid" aria-hidden="true" />
          <div className="art-sun" aria-hidden="true" />

          {/* Subtle Parisian Eiffel Tower editorial line-art silhouette */}
          <svg className="art-eiffel-svg" viewBox="0 0 180 260" fill="none" aria-hidden="true">
            <path
              d="M90 12 L90 28 M84 28 L96 28 M86 28 C85 68 80 112 66 156 C52 198 34 226 16 254 M94 28 C95 68 100 112 114 156 C128 198 146 226 164 254"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M52 254 C56 220 71 200 90 200 C109 200 124 220 128 254 M61 174 L119 174 M73 118 L107 118 M78 72 L102 72"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M66 156 L114 156 M68 140 L112 140 M75 96 L105 96 M84 48 L96 48"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle cx="90" cy="10" r="2.5" fill="currentColor" />
          </svg>

          <div className="paris-rose" aria-hidden="true">
            <span /><span />
          </div>

          <div className="art-card card-one">
            <small className="art-card-kicker">Greeting</small>
            <span>Bonjour</span>
            <small className="art-phonetic">/bɔ̃.ʒuʁ/ · Hello</small>
          </div>

          <div className="art-card card-two">
            <small className="art-card-kicker">Politeness</small>
            <span>Merci</span>
            <small className="art-phonetic">/mɛʁ.si/ · Thank you</small>
          </div>

          <div className="art-stamp" aria-hidden="true">
            <span>PARIS</span>
            <strong>FR</strong>
          </div>

          <div className="france-ribbon" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </section>

      <div className="french-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueePhrases, ...marqueePhrases].map((phrase, idx) => (
            <span className="marquee-item" key={`${phrase}-${idx}`}>
              <em>{phrase}</em>
              <i className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      <section className="journey-strip" aria-label="Course stages">
        <div>
          <span>01</span>
          <strong>Foundations</strong>
          <small>Alphabet, greetings, basic sentences</small>
        </div>
        <div>
          <span>02</span>
          <strong>Conversation</strong>
          <small>Introductions, activities, the past</small>
        </div>
        <div>
          <span>03</span>
          <strong>Building blocks</strong>
          <small>Plans, objects, past habits</small>
        </div>
        <div>
          <span>04</span>
          <strong>Grammar</strong>
          <small>Time, comparisons, fluency</small>
        </div>
      </section>

      <section className="learning-section" id="curriculum" aria-labelledby="course-heading">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Your curriculum</span>
            <h2 id="course-heading">Available lessons</h2>
          </div>
          <div className="curriculum-meta">
            <div className="level-jump" aria-label="Jump to level">
              {levels.map((level) => (
                <a key={level} href={`#level-${level}`}>{level.toUpperCase()}</a>
              ))}
            </div>
            <div className="lesson-count">{lessons.length} lessons</div>
          </div>
        </div>

        {levels.map((level) => {
          const levelLessons = lessons.filter((lesson) => lesson.level === level);
          return (
            <div className="level-block" id={`level-${level}`} key={level}>
              <div className="level-label">
                <span>{level.toUpperCase()} · {levelLessons.length} LESSONS</span>
                <div className="level-rule" />
              </div>
              <div className="lesson-grid">
                {levelLessons.map((lesson, index) => (
                  <LessonScrollCard key={`${lesson.level}/${lesson.slug}`} columnIndex={index % 2}>
                    <Link
                      className="lesson-card"
                      href={`/belajar/${lesson.level}/${lesson.slug}`}
                    >
                      <span className="lesson-number">{String(index + 1).padStart(2, "0")}</span>
                      <div className="lesson-card-copy">
                        <span className="lesson-type">{level.toUpperCase()} · Lesson {index + 1}</span>
                        <h3>{lesson.title}</h3>
                        <span className="lesson-action">
                          Explore lesson <b aria-hidden="true">→</b>
                        </span>
                      </div>
                      <span className="lesson-icon" aria-hidden="true">
                        <LessonIllustration slug={lesson.slug} title={lesson.title} />
                      </span>
                    </Link>
                  </LessonScrollCard>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="feature-bento" aria-label="Practice tools">
        <article className="feature-card feature-quiz">
          <div className="feature-glow" aria-hidden="true" />
          <div className="feature-top">
            <span className="section-kicker">Independent practice</span>
            <span className="feature-chip">5–20 questions</span>
          </div>
          <h2>Build a custom quiz tailored to your weak spots</h2>
          <p>Mix topics, pick your difficulty, and practice fill-in-the-blank, matching, and word-order exercises at your own pace.</p>
          <div className="feature-actions">
            <Link className="primary-button feature-btn" href="/kuis">
              Build a quiz <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>

        <article className="feature-card feature-drill">
          <div className="feature-glow" aria-hidden="true" />
          <div className="feature-top">
            <span className="section-kicker">Active recall</span>
            <span className="feature-chip">{vocabTotal} words</span>
          </div>
          <h2>Train everyday vocabulary with Anki-style sessions</h2>
          <p>Master single high-frequency French words in bite-sized 20-card decks with audio pronunciation and smart review queues.</p>
          <div className="feature-actions">
            <Link className="primary-button feature-btn" href="/drilling">
              Start drilling <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
