import "./globals.css";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import PageMotion from "@/components/PageMotion";

export const metadata = {
  title: "Parlons — Learn French, pas à pas",
  description: "Build your French from the ground up with structured A1–A2 lessons, audio pronunciation, Anki-style vocabulary drilling, and custom quizzes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header" id="site-header">
          <div className="header-inner">
            <Link className="brand" href="/" aria-label="Parlons home">
              <span className="brand-mark">F</span>
              <span className="brand-word">parlons<span>.</span></span>
            </Link>
            <SiteNav />
            <div className="header-right">
              <span className="level-pill" title="CEFR level path">A1–A2</span>
            </div>
          </div>
          <div className="scroll-progress-track" aria-hidden="true">
            <div className="scroll-progress-bar" id="scroll-progress-bar" />
          </div>
        </header>

        <PageMotion>
          <main>{children}</main>
        </PageMotion>

        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <Link className="brand" href="/" aria-label="Parlons home">
                <span className="brand-mark">F</span>
                <span className="brand-word">parlons<span>.</span></span>
              </Link>
              <p>A calm, tactile French study space. Learn sounds, grammar, and real everyday phrases one step at a time.</p>
            </div>
            <div className="footer-links">
              <span className="footer-label">Explore</span>
              <Link href="/">All lessons</Link>
              <Link href="/kamus">Dictionary</Link>
              <Link href="/drilling">Vocabulary drill</Link>
              <Link href="/kuis">Custom quiz</Link>
              <Link href="/riwayat">My history</Link>
            </div>
            <div className="footer-signoff">
              <span className="footer-tricolor" aria-hidden="true"><i /><i /><i /></span>
              <em>Bon apprentissage !</em>
              <small>Parlons · French Study Atelier</small>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
