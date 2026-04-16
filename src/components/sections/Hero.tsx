"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, useGSAP } from "@/lib/gsap";

const LottieScrollIndicator = dynamic(
  () => import("@/components/ui/LottieScrollIndicator"),
  { ssr: false, loading: () => <div className="h-[88px] w-12" /> },
);

const STATS = [
  "4+ Yrs Experience",
  "Beauty & Lifestyle Specialist",
  "Available for Collaboration",
] as const;

/** Wraps every character in a span for GSAP character-level animation */
function SplitChars({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span aria-label={text} className={className}>
      {text.split("").map((char, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span className="split-char inline-block">
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageColRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const chars = headingRef.current?.querySelectorAll(".split-char") ?? [];

      const tl = gsap.timeline({ delay: 0.2 });

      // Image column slides in from left
      tl.from(imageColRef.current, {
        xPercent: -6,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out",
      });

      // Eyebrow letter reveal
      tl.from(
        eyebrowRef.current,
        { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=1.0",
      );

      // Character stagger for heading
      tl.from(
        chars,
        {
          y: "110%",
          opacity: 0,
          duration: 0.9,
          stagger: 0.03,
          ease: "power3.out",
        },
        "-=0.5",
      );

      // Bio paragraph
      tl.from(
        bioRef.current,
        { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4",
      );

      // Stats bar
      tl.from(
        statsRef.current,
        { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4",
      );

      // Scroll indicator
      tl.from(
        scrollRef.current,
        { y: 16, opacity: 0, duration: 0.5, ease: "power3.out" },
        "-=0.2",
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full flex-col bg-base-dark md:flex-row"
    >
      {/* ── Left Column: Portrait ── */}
      <div
        ref={imageColRef}
        className="grain-overlay relative aspect-[3/4] w-full shrink-0 overflow-hidden md:aspect-auto md:h-screen md:w-[42%]"
        data-cursor-expand
      >
        {/* Skeleton loader */}
        <div className="absolute inset-0 animate-pulse bg-surface" />

        {/* Gradient fade at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-base-dark/70 via-base-dark/10 to-transparent" />

        {/* Placeholder label — remove when real portrait is placed */}
        <div className="absolute inset-0 flex items-end justify-start p-8 md:p-12">
          <span className="font-heading text-sm italic text-muted/30 select-none">
            portrait-placeholder.jpg
          </span>
        </div>

        {/* Decorative vertical label */}
        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 md:block">
          <span className="font-body text-[10px] tracking-[0.3em] text-bronze/60 uppercase whitespace-nowrap">
            Senior Graphic Designer
          </span>
        </div>
      </div>

      {/* ── Right Column: Content ── */}
      <div className="flex flex-1 flex-col justify-between px-8 py-16 md:px-14 md:py-20 lg:px-20">
        {/* Eyebrow */}
        <p
          ref={eyebrowRef}
          className="font-body text-xs tracking-[0.35em] text-bronze uppercase"
        >
          Visual Storyteller · Brand Architect
        </p>

        {/* Main heading + bio */}
        <div className="my-auto space-y-8 pt-10 pb-6">
          <h1
            ref={headingRef}
            className="font-heading text-[clamp(3rem,9vw,7.5rem)] font-black leading-[0.94] tracking-tight text-heading"
          >
            <SplitChars text="KRISHA" />
            <br />
            <SplitChars text="SHAH" className="text-bronze" />
          </h1>

          <p
            ref={bioRef}
            className="font-body max-w-[42ch] text-base leading-relaxed text-muted md:text-lg"
          >
            Senior Graphic Designer with a 4-year tenure in visual storytelling.
            From high-end cosmetics packaging for{" "}
            <em className="text-heading/80 not-italic">Lamior</em> to
            architectural branding for{" "}
            <em className="text-heading/80 not-italic">Sangini</em>, I translate
            complex brand values into visceral digital experiences.
          </p>
        </div>

        {/* Quick-Stats Bar */}
        <div
          ref={statsRef}
          className="flex flex-wrap border border-muted/15"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat}
              className={`shrink-0 px-5 py-3 font-body text-[11px] tracking-widest text-muted/70 uppercase ${
                i < STATS.length - 1
                  ? "border-r border-muted/15"
                  : ""
              }`}
            >
              {stat}
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div ref={scrollRef} className="mt-10">
          <LottieScrollIndicator />
        </div>
      </div>
    </section>
  );
}
