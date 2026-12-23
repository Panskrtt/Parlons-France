"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const RING_CIRCUMFERENCE = 2 * Math.PI * 19;

export default function PageMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const [ringOffset, setRingOffset] = useState(RING_CIRCUMFERENCE);

  useEffect(() => {
    const root = document.documentElement;
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("scroll-progress-bar");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    root.classList.add("page-enter");
    const enterTimer = window.setTimeout(() => {
      root.classList.remove("page-enter");
      measureLessonCards();
      updateScroll();
    }, 760);

    // Assign varied reveal flavors to semantic blocks (avoid nesting hidden containers)
    const ruleSet: Array<{ selector: string; variant: string; staggerStep?: number }> = [
      { selector: "[data-reveal]", variant: "auto" },
      { selector: "main .section-heading", variant: "fade-up" },
      { selector: "main .level-label", variant: "line-draw" },
      { selector: "main .journey-strip > div", variant: "fade-up", staggerStep: 75 },
      { selector: "main .feature-card:first-child", variant: "slide-left" },
      { selector: "main .feature-card:last-child", variant: "slide-right" },
      { selector: "main .custom-quiz-banner", variant: "slide-left" },
      { selector: "main .drill-banner", variant: "slide-right" },
      { selector: "main .lesson-header", variant: "scale-in" },
      { selector: "main .drilling-header", variant: "scale-in" },
      { selector: "main .custom-quiz-header", variant: "scale-in" },
      { selector: "main .dictionary-header", variant: "scale-in" },
      { selector: "main .lesson-introduction", variant: "fade-up" },
      { selector: "main .grammar-card", variant: "slide-left", staggerStep: 65 },
      { selector: "main .vocab-card", variant: "card-tilt", staggerStep: 35 },
      { selector: "main .vocab-drill", variant: "fade-up" },
      { selector: "main .quiz-section", variant: "fade-up" },
      { selector: "main .lesson-nav.previous", variant: "slide-left" },
      { selector: "main .lesson-nav.next", variant: "slide-right" },
      { selector: "main .anki-controls", variant: "fade-up" },
      { selector: "main .anki-session", variant: "scale-in" },
      { selector: "main .dictionary-tools", variant: "fade-up" },
      { selector: "main .hero-stats > div", variant: "fade-up", staggerStep: 70 },
    ];

    const observed = new Set<HTMLElement>();
    const toReveal: HTMLElement[] = [];

    ruleSet.forEach(({ selector, variant, staggerStep }) => {
      const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
      elements.forEach((el, idx) => {
        if (observed.has(el)) return;
        observed.add(el);

        const chosenVariant = variant === "auto" ? el.dataset.reveal || "fade-up" : variant;
        el.dataset.motion = chosenVariant;

        if (staggerStep && !el.style.getPropertyValue("--reveal-delay")) {
          // Wrap stagger inside rows so lower rows don't wait forever
          const delay = (idx % 6) * staggerStep;
          el.style.setProperty("--reveal-delay", `${delay}ms`);
        }

        toReveal.push(el);
      });
    });

    const parallaxTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".hero-art, .lesson-header, .drilling-header, .custom-quiz-header, .dictionary-header, .french-marquee",
      ),
    );

    const lessonCards = Array.from(document.querySelectorAll<HTMLElement>("main .lesson-card"));
    let cardBaseTops: number[] = [];

    const measureLessonCards = () => {
      if (lessonCards.length === 0) return;
      const scrollY = window.scrollY || window.pageYOffset;
      cardBaseTops = lessonCards.map((card) => {
        const prevY = card.style.getPropertyValue("--card-y");
        const prevScale = card.style.getPropertyValue("--card-scale");
        card.style.setProperty("--card-y", "0px");
        card.style.setProperty("--card-scale", "1");
        const top = card.getBoundingClientRect().top + scrollY;
        if (prevY) card.style.setProperty("--card-y", prevY);
        if (prevScale) card.style.setProperty("--card-scale", prevScale);
        return top;
      });
    };

    if (!reduceMotion && lessonCards.length > 0) {
      lessonCards.forEach((card) => card.classList.add("lesson-scroll-card"));
      measureLessonCards();
    } else {
      lessonCards.forEach((card) => {
        card.style.setProperty("--card-y", "0px");
        card.style.setProperty("--card-scale", "1");
        card.style.setProperty("--card-opacity", "1");
        card.style.setProperty("--card-rx", "0deg");
      });
    }

    const driftTargets = pathname.startsWith("/belajar/")
      ? Array.from(
          document.querySelectorAll<HTMLElement>(
            ".lesson-introduction, .grammar-card, .vocab-drill, .quiz-section",
          ),
        )
      : [];

    const settleTimers: number[] = [];
    const markVisible = (el: HTMLElement) => {
      if (el.classList.contains("motion-visible")) return;
      el.classList.add("motion-visible");
      const rawDelay = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
      const timer = window.setTimeout(() => el.classList.add("motion-settled"), rawDelay + 950);
      settleTimers.push(timer);
    };

    // Immediately show elements already inside the initial viewport
    const revealInView = () => {
      const vh = window.innerHeight;
      toReveal.forEach((el) => {
        if (el.classList.contains("motion-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > -20) {
          markVisible(el);
        }
      });
    };

    let observer: IntersectionObserver | undefined;
    if (!reduceMotion && "IntersectionObserver" in window) {
      toReveal.forEach((el) => el.classList.add("motion-ready"));

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              markVisible(target);
              observer?.unobserve(target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );

      toReveal.forEach((el) => observer?.observe(el));
      window.requestAnimationFrame(revealInView);
    } else {
      toReveal.forEach((el) => el.classList.add("motion-visible", "motion-settled"));
    }

    // Continuous scroll-linked transforms & progress indicators
    let rafId = 0;
    const updateScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (header) {
        header.dataset.scrolled = scrollY > 18 ? "true" : "false";
      }

      setShowTop(scrollY > 460);
      setRingOffset(RING_CIRCUMFERENCE * (1 - progress));

      if (!reduceMotion) {
        root.style.setProperty("--scroll-progress", progress.toFixed(4));
        root.style.setProperty("--parallax", `${Math.min(scrollY * 0.08, 42).toFixed(2)}px`);
        root.style.setProperty("--parallax-slow", `${Math.min(scrollY * 0.04, 24).toFixed(2)}px`);
        root.style.setProperty("--parallax-rev", `${Math.max(-scrollY * 0.06, -34).toFixed(2)}px`);
        root.style.setProperty("--scroll-rotate", `${Math.min(scrollY * 0.06, 55).toFixed(2)}deg`);

        const vh = window.innerHeight;
        parallaxTargets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const local = (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh;
          el.style.setProperty("--el-progress", Math.max(-1, Math.min(1, local)).toFixed(3));
        });

        driftTargets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const drift = Math.max(-10, Math.min(10, (vh * 0.5 - rect.top - rect.height * 0.5) * 0.018));
          el.style.setProperty("--scroll-drift", `${drift.toFixed(2)}px`);
        });

        // Continuous scroll-linked rise wave for lesson cards (re-animates both directions)
        if (lessonCards.length > 0 && cardBaseTops.length === lessonCards.length) {
          const isTwoCol = window.innerWidth > 920;
          const startRatio = 1.04;
          const endRatio = 0.66;
          lessonCards.forEach((card, idx) => {
            const colDelay = isTwoCol ? (idx % 2) * (vh * 0.06) : 0;
            const naturalTop = cardBaseTops[idx] - scrollY;
            const startY = vh * startRatio + colDelay;
            const endY = vh * endRatio + colDelay;
            const raw = (startY - naturalTop) / (startY - endY);
            const clamped = Math.max(0, Math.min(1, raw));
            const eased = 1 - Math.pow(1 - clamped, 3);

            card.style.setProperty("--card-y", `${((1 - eased) * 72).toFixed(2)}px`);
            card.style.setProperty("--card-scale", `${(0.9 + eased * 0.1).toFixed(4)}`);
            card.style.setProperty("--card-opacity", `${(0.08 + eased * 0.92).toFixed(3)}`);
            card.style.setProperty("--card-rx", `${((1 - eased) * 11).toFixed(2)}deg`);
          });
        }
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    const onResize = () => {
      measureLessonCards();
      onScroll();
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    const mainEl = document.querySelector("main");
    if (!reduceMotion && "ResizeObserver" in window && mainEl && lessonCards.length > 0) {
      resizeObserver = new ResizeObserver(() => {
        measureLessonCards();
        onScroll();
      });
      resizeObserver.observe(mainEl);
    }

    // Safety fallback so nothing ever stays invisible on short/tall jumps
    const safetyTimer = window.setTimeout(() => {
      revealInView();
      measureLessonCards();
      updateScroll();
    }, 600);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(safetyTimer);
      settleTimers.forEach((t) => window.clearTimeout(t));
      root.classList.remove("page-enter");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <>
      {children}
      <button
        type="button"
        className={`scroll-to-top ${showTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg className="scroll-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle className="scroll-ring-track" cx="22" cy="22" r="19" />
          <circle
            className="scroll-ring-fill"
            cx="22"
            cy="22"
            r="19"
            style={{
              strokeDasharray: RING_CIRCUMFERENCE,
              strokeDashoffset: ringOffset,
            }}
          />
        </svg>
        <span className="scroll-top-arrow" aria-hidden="true">↑</span>
      </button>
    </>
  );
}
