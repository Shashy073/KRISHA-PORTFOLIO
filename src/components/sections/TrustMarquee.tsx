"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const COMPANIES = [
  { name: "LAMIOR", role: "SR. DESIGNER" },
  { name: "SANGINI", role: "BRAND IDENTITY" },
  { name: "SOCIAL 101", role: "DIGITAL MEDIA" },
  { name: "PINKY'S STORE", role: "VISUAL DESIGN" },
] as const;

// Duplicate 3× so the loop looks seamless at any screen width
const ITEMS = [...COMPANIES, ...COMPANIES, ...COMPANIES];

export default function TrustMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      // Each "set" is 1/3rd of the total width
      const totalWidth = track.scrollWidth;
      const oneSet = totalWidth / 3;

      gsap.set(track, { x: 0 });

      gsap.to(track, {
        x: -oneSet,
        duration: 28,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x: number) => x % oneSet, "px"),
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Companies worked with"
      className="relative overflow-hidden border-y border-muted/10 bg-surface py-7"
    >
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />

      <div ref={trackRef} className="flex items-center whitespace-nowrap">
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-6 px-10"
          >
            {/* Company name */}
            <span className="font-heading text-xl font-black tracking-tight text-heading/80 md:text-2xl">
              {item.name}
            </span>
            {/* Role badge */}
            <span className="font-body text-[10px] tracking-[0.25em] text-bronze/70 uppercase">
              {item.role}
            </span>
            {/* Separator diamond */}
            <span
              aria-hidden
              className="h-1 w-1 shrink-0 rotate-45 bg-bronze/40"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
