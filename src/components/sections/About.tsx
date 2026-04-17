"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const FACTS = [
  { label: "Education", value: "B.Com — K.P. Commerce College" },
  { label: "Languages", value: "English · Hindi · Gujarati" },
  { label: "Base", value: "Surat, India" },
  { label: "Available", value: "Freelance & Full-time" },
] as const;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-label", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-label",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".about-heading", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".about-copy", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-copy",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".about-fact", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-fact",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About"
      className="border-t border-muted/10 bg-surface px-8 py-28 md:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-16 md:grid-cols-[1fr_1.2fr] md:gap-24">
          {/* ── Left: Heading ── */}
          <div className="space-y-8">
            <p className="about-label font-body text-[10px] tracking-[0.35em] text-bronze uppercase">
              The Designer
            </p>
            <h2 className="about-heading font-heading text-[clamp(2.6rem,5.5vw,4.5rem)] font-black leading-tight tracking-tight text-heading">
              Where Commerce
              <br />
              Meets{" "}
              <span className="italic text-bronze">Craft.</span>
            </h2>

            {/* Facts grid */}
            <div className="grid grid-cols-2 gap-px border border-muted/10 bg-muted/10">
              {FACTS.map((f) => (
                <div
                  key={f.label}
                  className="about-fact flex flex-col gap-1 bg-surface p-5"
                >
                  <span className="font-body text-[9px] tracking-[0.28em] text-muted/50 uppercase">
                    {f.label}
                  </span>
                  <span className="font-body text-sm text-heading/80">
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Narrative ── */}
          <div className="flex flex-col justify-center gap-6">
            <p className="about-copy font-body text-base leading-[1.9] text-muted md:text-lg">
              My journey into design began with a{" "}
              <span className="text-heading/80">
                B.Com degree from K.P. Commerce College
              </span>{" "}
              — a foundation that instilled a business-driven approach to
              creativity. Where most designers see aesthetics, I see equity.
              Where others see colour palettes, I see market positioning.
            </p>
            <p className="about-copy font-body text-base leading-[1.9] text-muted md:text-lg">
              Over 4 years, I've shaped identities for brands across beauty,
              real estate, and retail — translating complex business briefs into
              visual languages that resonate. My multilingual fluency across{" "}
              <span className="text-heading/80">
                English, Hindi, and Gujarati
              </span>{" "}
              grants a Global Creative Perspective: the ability to read cultural
              nuance, adapt tone, and speak directly to diverse audiences.
            </p>
            <p className="about-copy font-body text-base leading-[1.9] text-muted md:text-lg">
              Design is not decoration. It is{" "}
              <em className="font-heading text-bronze not-italic">
                structured intent
              </em>{" "}
              — and every pixel I place is purposeful.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
