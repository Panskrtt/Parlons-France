"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  columnIndex: number;
};

export default function LessonScrollCard({ children, columnIndex }: Props) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "waiting" | "visible">("idle");

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const vh = window.innerHeight;
    const rect = trigger.getBoundingClientRect();

    // Animate cards already visible on initial load; tuck below-fold cards down
    if (rect.top < vh * 0.9 && rect.bottom > 0) {
      setState("waiting");
      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => setState("visible"));
        trigger.dataset.raf2 = String(raf2);
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (trigger.dataset.raf2) window.cancelAnimationFrame(Number(trigger.dataset.raf2));
      };
    }

    setState("waiting");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState("visible");
          } else if (entry.boundingClientRect.top > window.innerHeight - 20) {
            // Card is now below the viewport — reset so next scroll-down rises again!
            setState("waiting");
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={triggerRef} className="lesson-card-trigger">
      <div
        className={`lesson-card-mover is-${state}`}
        style={{ "--slot-delay": `${columnIndex === 1 ? 110 : 0}ms` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
