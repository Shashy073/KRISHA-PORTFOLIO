"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type IconKey =
  | "pen"
  | "layers"
  | "bezier"
  | "film"
  | "target"
  | "star"
  | "layout"
  | "play"
  | "type"
  | "drop"
  | "screen"
  | "box"
  | "badge"
  | "social"
  | "web"
  | "portrait"
  | "mandala"
  | "frame"
  | "standee"
  | "users"
  | "spark"
  | "chat"
  | "clock"
  | "solve"
  | "heart"
  | "leaf";

const HARD_SKILLS: Array<{ name: string; icon: IconKey }> = [
  { name: "Illustration", icon: "pen" },
  { name: "Photoshop", icon: "layers" },
  { name: "CorelDRAW", icon: "bezier" },
  { name: "After Effects", icon: "film" },
  { name: "Branding", icon: "target" },
  { name: "Logo Design", icon: "star" },
  { name: "Graphic Design & Layout", icon: "layout" },
  { name: "Video Editing & Basic Animations", icon: "play" },
  { name: "Typography", icon: "type" },
  { name: "Colour Theory & Management", icon: "drop" },
  { name: "Multimedia Development & Presentation", icon: "screen" },
];

const INDUSTRY_SKILLS: Array<{ name: string; icon: IconKey }> = [
  { name: "Packing Design (Product Packaging)", icon: "box" },
  { name: "Brand Identity / Implementing Brand Guidelines", icon: "badge" },
  { name: "Social Media Graphics & Assets (Stories, Posts, Carousels)", icon: "social" },
  { name: "Website Layout Design", icon: "web" },
  { name: "Digital Illustration (Portraits)", icon: "portrait" },
  { name: "Mandala Art", icon: "mandala" },
  { name: "Frame Design", icon: "frame" },
  { name: "Standy Design", icon: "standee" },
  { name: "Client Relationship Management", icon: "users" },
];

const SOFT_SKILLS: Array<{ name: string; icon: IconKey }> = [
  { name: "Creativity", icon: "spark" },
  { name: "Communication", icon: "chat" },
  { name: "Time Management", icon: "clock" },
  { name: "Problem-Solving", icon: "solve" },
  { name: "Empathy", icon: "heart" },
  { name: "Patience", icon: "leaf" },
];

function SkillIcon({ icon, className }: { icon: IconKey; className: string }) {
  if (icon === "pen") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    );
  }

  if (icon === "layers") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  if (icon === "bezier") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M3 17C3 17 7 3 12 12C17 21 21 7 21 7" />
        <circle cx="3" cy="17" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="21" cy="7" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "film") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="2" y="2" width="20" height="20" rx="2" />
        <line x1="7" y1="2" x2="7" y2="22" />
        <line x1="17" y1="2" x2="17" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
      </svg>
    );
  }

  if (icon === "target") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    );
  }

  if (icon === "star") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    );
  }

  if (icon === "layout") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="18" height="7" rx="1" />
      </svg>
    );
  }

  if (icon === "play") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    );
  }

  if (icon === "type") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="9" y1="20" x2="15" y2="20" />
      </svg>
    );
  }

  if (icon === "drop") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    );
  }

  if (icon === "screen") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    );
  }

  if (icon === "box") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    );
  }

  if (icon === "badge") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M7 3h10v8a5 5 0 1 1-10 0V3z" />
        <path d="M9 21l3-2 3 2" />
      </svg>
    );
  }

  if (icon === "social") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    );
  }

  if (icon === "web") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="2" y1="9" x2="22" y2="9" />
        <line x1="8" y1="4" x2="8" y2="20" />
      </svg>
    );
  }

  if (icon === "portrait") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <circle cx="12" cy="10" r="3" />
        <path d="M8 17c1.2-2 2.5-3 4-3s2.8 1 4 3" />
      </svg>
    );
  }

  if (icon === "mandala") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <circle cx="12" cy="12" r="2" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    );
  }

  if (icon === "frame") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <rect x="7" y="7" width="10" height="10" rx="1" />
      </svg>
    );
  }

  if (icon === "standee") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M8 3h8l1 12H7L8 3z" />
        <path d="M9 15l-3 6M15 15l3 6" />
      </svg>
    );
  }

  if (icon === "users") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  if (icon === "spark") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M12 2l1.7 4.3L18 8l-4.3 1.7L12 14l-1.7-4.3L6 8l4.3-1.7L12 2z" />
        <path d="M5 17l.8 2.2L8 20l-2.2.8L5 23l-.8-2.2L2 20l2.2-.8L5 17z" />
      </svg>
    );
  }

  if (icon === "chat") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }

  if (icon === "clock") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }

  if (icon === "solve") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    );
  }

  if (icon === "heart") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 2c3 4 3 8 0 12" />
      <path d="M7 14c2 1 3 4 3 8" />
      <path d="M17 14c-2 1-3 4-3 8" />
    </svg>
  );
}

function SectionLabel({ id, label }: { id: string; label: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="font-body text-[10px] font-medium tracking-[0.25em] text-bronze/75 uppercase">
        {id}
      </span>
      <div className="h-px flex-1 bg-bronze/35" />
      <span className="font-body text-[10px] font-medium tracking-[0.25em] text-[#D9C5B2]/40 uppercase">
        {label}
      </span>
    </div>
  );
}

export default function SkillSet() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const spotlight = spotlightRef.current;
      if (!section || !spotlight) return;

      const xTo = gsap.quickTo(spotlight, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(spotlight, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      const onMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        xTo(e.clientX - rect.left - 260);
        yTo(e.clientY - rect.top - 260);
      };

      const onEnter = () => gsap.to(spotlight, { opacity: 1, duration: 0.35 });
      const onLeave = () => gsap.to(spotlight, { opacity: 0, duration: 0.6 });

      section.addEventListener("mousemove", onMove);
      section.addEventListener("mouseenter", onEnter);
      section.addEventListener("mouseleave", onLeave);

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        })
        .from(".hard-item", {
          y: 15,
          opacity: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out",
        })
        .from(
          ".industry-item",
          {
            y: 15,
            opacity: 0,
            duration: 0.8,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.25",
        )
        .from(
          ".soft-item",
          {
            y: 15,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.2",
        );

      return () => {
        section.removeEventListener("mousemove", onMove);
        section.removeEventListener("mouseenter", onEnter);
        section.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Expertise and Arsenal"
      className="relative overflow-hidden bg-[#0A0A0A] px-8 py-32 md:px-14 lg:px-20"
    >
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(184,142,99,0.10) 0%, rgba(184,142,99,0.04) 34%, transparent 72%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mb-16">
        <p className="font-body mb-4 text-[10px] font-medium tracking-[0.3em] text-bronze uppercase">
          Expertise & Arsenal
        </p>
        <h2 className="font-heading text-[clamp(2.1rem,4.6vw,4rem)] font-black leading-tight text-[#D9C5B2]">
          Designed With Discipline.
          <br />
          <span className="text-[#D9C5B2]/45">Executed With Precision.</span>
        </h2>
      </div>

      <div className="relative z-10">
        <SectionLabel id="01" label="Core Engine" />
        <div className="grid grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-4">
          {HARD_SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="hard-item group flex min-h-24 flex-col justify-center gap-3 px-3 py-4"
            >
              <SkillIcon
                icon={skill.icon}
                className="h-7 w-7 text-[#B88E63] transition-transform duration-300 group-hover:scale-110"
              />
              <p className="font-body text-[10px] font-medium tracking-[0.25em] text-[#D9C5B2]/55 uppercase transition-colors duration-300 group-hover:text-rose">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-16">
        <SectionLabel id="02" label="Industry Expertise" />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_SKILLS.map((skill) => (
            <article
              key={skill.name}
              className="industry-item group relative min-h-28 overflow-hidden px-5 py-5"
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden
              >
                <rect
                  x="1"
                  y="1"
                  width="98"
                  height="98"
                  rx="2"
                  fill="none"
                  stroke="#B88E63"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                  className="[stroke-dasharray:320] [stroke-dashoffset:320] transition-[stroke-dashoffset] duration-500 ease-out group-hover:[stroke-dashoffset:0]"
                />
              </svg>

              <div className="relative z-10 flex items-start gap-3">
                <SkillIcon
                  icon={skill.icon}
                  className="mt-[1px] h-6 w-6 shrink-0 text-[#B88E63] transition-transform duration-300 group-hover:scale-110"
                />
                <p className="font-body text-[10px] font-medium leading-relaxed tracking-[0.25em] text-[#D9C5B2]/58 uppercase transition-colors duration-300 group-hover:text-[#D9C5B2]">
                  {skill.name}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-16">
        <SectionLabel id="03" label="Soft Skills" />
        <div className="flex flex-wrap items-center gap-2">
          {SOFT_SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="soft-item group inline-flex items-center gap-2 px-3 py-2"
            >
              <SkillIcon
                icon={skill.icon}
                className="h-4 w-4 text-[#B88E63]/85 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="font-body text-xs font-medium tracking-[0.25em] text-[#D9C5B2]/58 uppercase transition-colors duration-300 group-hover:text-[#E8A2AF]">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
