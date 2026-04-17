"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const PROJECTS = [
  {
    index: "01",
    category: "Packaging Design",
    title: "Glow Burst Foundation",
    client: "Lamior",
    description:
      "Crafted the complete packaging identity for Lamior's hero SKU. The visual language merges pharmaceutical precision with luxury cosmetics through restrained bronze and obsidian contrasts.",
    placeholders: ["project-lamior-1.jpg", "project-lamior-2.jpg", "project-lamior-3.jpg"],
    accent: "#b88e63",
    bg: "#161211",
  },
  {
    index: "02",
    category: "Brand Identity",
    title: "Building Trust",
    client: "Sangini",
    description:
      "A full identity system for Sangini with logo architecture, visual hierarchy, and implementation-ready brand guidelines across digital and print touchpoints.",
    placeholders: ["project-sangini-1.jpg", "project-sangini-2.jpg", "project-sangini-3.jpg"],
    accent: "#e8a2af",
    bg: "#100f0f",
  },
  {
    index: "03",
    category: "Social Media",
    title: "Stories & Posts",
    client: "Social 101",
    description:
      "Campaign-focused creative for launches and events with high-impact layouts designed for attention retention and brand consistency on short-form channels.",
    placeholders: ["project-social-1.jpg", "project-social-2.jpg", "project-social-3.jpg"],
    accent: "#b88e63",
    bg: "#0e0d0d",
  },
  {
    index: "04",
    category: "Illustration",
    title: "Mandala Series",
    client: "Personal",
    description:
      "A curated set of digital illustration and mandala studies focused on rhythm, balance, and geometric clarity that informs the broader brand work.",
    placeholders: ["project-art-1.jpg", "project-art-2.jpg", "project-art-3.jpg"],
    accent: "#e8a2af",
    bg: "#0d0c0c",
  },
] as const;

export default function PortfolioGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const cards = gsap.utils.toArray<HTMLElement>(".deck-card", stage);
      if (cards.length === 0) return;

      gsap.set(cards, {
        transformOrigin: "center center",
        willChange: "transform, filter, opacity",
      });

      cards.forEach((card, i) => {
        gsap.set(card, {
          zIndex: i + 1,
          yPercent: i === 0 ? 0 : 100,
          opacity: 1,
          filter: "brightness(1)",
          scale: 1,
        });
      });

      const deckTimeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: `+=${(cards.length - 1) * 115}%`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;

        const prev = cards[i - 1];
        const incomingMedia = card.querySelector<HTMLElement>(".card-media");
        const prevMedia = prev.querySelector<HTMLElement>(".card-media");
        const step = i - 1;

        deckTimeline.to(
          card,
          {
            yPercent: 0,
            duration: 1,
          },
          step,
        );

        deckTimeline.to(
          prev,
          {
            scale: 0.965,
            filter: "brightness(0.62)",
            duration: 1,
          },
          step,
        );

        if (incomingMedia) {
          deckTimeline.fromTo(
            incomingMedia,
            { yPercent: 8, scale: 1.04 },
            { yPercent: -6, scale: 1, duration: 1 },
            step,
          );
        }

        if (prevMedia) {
          deckTimeline.to(
            prevMedia,
            {
              yPercent: -10,
              scale: 1.03,
              duration: 1,
            },
            step,
          );
        }
      });

      cards.forEach((card) => {
        const textEls = card.querySelectorAll<HTMLElement>(".card-text");
        gsap.from(textEls, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 78%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Portfolio"
      className="relative bg-[#0A0A0A]"
    >
      <div className="pointer-events-none sticky top-0 z-20 flex items-center justify-between border-b border-muted/10 bg-base-dark/85 px-8 py-4 backdrop-blur-sm md:px-14 lg:px-20">
        <span className="font-body text-[10px] tracking-[0.35em] text-bronze uppercase">
          Selected Work
        </span>
        <span className="font-body text-[10px] tracking-[0.25em] text-muted/50 uppercase">
          2021 - 2025
        </span>
      </div>

      <div ref={stageRef} className="relative h-screen overflow-hidden">
        {PROJECTS.map((project) => (
          <article
            key={project.index}
            className="deck-card absolute inset-0"
            style={{ backgroundColor: project.bg }}
            data-cursor-expand
          >
            <div className="mx-auto grid h-full max-w-360 grid-cols-1 gap-10 px-8 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-14 lg:px-20">
              <div className="card-media relative overflow-hidden rounded-sm border border-white/5">
                <div className="grid h-full min-h-85 grid-cols-2 gap-2 p-2 md:min-h-115">
                  <div className="relative col-span-2 overflow-hidden rounded-sm bg-muted/10">
                    <div className="absolute inset-0 animate-pulse bg-linear-to-br from-white/9 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-body text-[9px] tracking-[0.2em] text-muted/35 uppercase">
                      {project.placeholders[0]}
                    </span>
                  </div>

                  {[project.placeholders[1], project.placeholders[2]].map((label) => (
                    <div key={label} className="relative overflow-hidden rounded-sm bg-muted/10">
                      <div className="absolute inset-0 animate-pulse bg-linear-to-br from-white/8 to-transparent" />
                      <span className="absolute bottom-2 left-2 font-body text-[9px] tracking-[0.2em] text-muted/35 uppercase">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <div className="card-text flex items-center gap-4">
                  <span className="font-body text-[11px] tracking-[0.3em] text-muted/55 uppercase">
                    {project.index}
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-body text-[11px] tracking-[0.28em] uppercase" style={{ color: project.accent }}>
                    {project.category}
                  </span>
                </div>

                <h2 className="card-text font-heading text-[clamp(2.6rem,6.3vw,5.4rem)] font-black leading-[0.98] tracking-tight text-heading">
                  {project.title}
                </h2>

                <p className="card-text font-body text-xs tracking-[0.22em] text-muted/60 uppercase">
                  {project.client}
                </p>

                <p className="card-text font-body max-w-[50ch] text-sm leading-relaxed text-muted md:text-base">
                  {project.description}
                </p>

                <div className="card-text h-0.5 w-18" style={{ backgroundColor: project.accent }} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
