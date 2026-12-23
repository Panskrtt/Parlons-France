"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Lessons", match: (p: string) => p === "/" || p.startsWith("/belajar/") },
  { href: "/kamus", label: "Dictionary", match: (p: string) => p.startsWith("/kamus") },
  { href: "/drilling", label: "Drill", match: (p: string) => p.startsWith("/drilling") },
  { href: "/kuis", label: "Quiz", match: (p: string) => p.startsWith("/kuis") },
  { href: "/riwayat", label: "History", match: (p: string) => p.startsWith("/riwayat") },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((item) => (
          <Link key={item.href} className={item.match(pathname) ? "active" : ""} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mobile-nav-wrap">
        <button
          type="button"
          className={`mobile-menu-btn ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>

        {open && (
          <div className="mobile-nav-drawer" id="mobile-nav-drawer" role="dialog" aria-label="Navigation menu">
            {links.map((item) => (
              <Link
                key={item.href}
                className={item.match(pathname) ? "active" : ""}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className="nav-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
