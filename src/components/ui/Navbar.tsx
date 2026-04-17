"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const NAV_ITEMS = [
  { label: "Home",    href: "#hero" },
  { label: "Work",    href: "#work" },
  { label: "Skills",  href: "#skills" },
  { label: "About",   href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const nav = navRef.current;
    if (!nav) return;

    /* ── Start hidden above viewport ── */
    gsap.set(nav, { y: -88, opacity: 0 });
    nav.classList.add("pointer-events-none");

    ScrollTrigger.create({
      trigger: "#work",
      /* remains hidden in Hero, appears when entering Work/Skills flow */
      start: "top 92%",
      onEnter: () => {
        nav.classList.remove("pointer-events-none");
        gsap.to(nav, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      },
      onLeaveBack: () => {
        gsap.to(nav, {
          y: -88,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
          onComplete: () => nav.classList.add("pointer-events-none"),
        });
      },
    });
  });

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-8 py-5 md:px-14 lg:px-20"
      style={{
        background: "rgba(10,10,10,0.72)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(161,161,170,0.07)",
      }}
    >
      {/* Wordmark */}
      <span className="font-heading text-sm font-black tracking-tight text-heading/80 select-none">
        KRISHA SHAH
      </span>

      {/* Nav links */}
      <ul className="hidden items-center gap-8 md:flex" role="list">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="font-body text-[11px] tracking-[0.25em] text-muted/65 uppercase transition-colors duration-200 hover:text-bronze"
              data-cursor-pointer
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        className="font-body hidden text-[11px] tracking-[0.2em] text-bronze uppercase transition-opacity duration-200 hover:opacity-60 md:block"
        data-cursor-pointer
      >
        Hire Me ↗
      </a>
    </nav>
  );
}
