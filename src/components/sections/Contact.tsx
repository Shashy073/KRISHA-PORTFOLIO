"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const CONTACT_SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919724403235",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
] as const;

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isChoiceOpen, setIsChoiceOpen] = useState(false);
  const [fields, setFields] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openGateway = (e: React.FormEvent) => {
    e.preventDefault();
    setIsChoiceOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsChoiceOpen(false);
    };

    if (isChoiceOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isChoiceOpen]);

  useGSAP(
    () => {
      const btn = buttonRef.current;
      if (!btn) return;

      const onMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.3;
        const dy = (e.clientY - cy) * 0.3;
        gsap.to(btn, { x: dx, y: dy, duration: 0.35, ease: "power3.out" });
      };

      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" });
      };

      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);

      return () => {
        btn.removeEventListener("mousemove", onMove);
        btn.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      gsap.from(".contact-headline", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-headline",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".contact-copy, .contact-cta-wrap", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-copy",
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      if (!isChoiceOpen) return;

      gsap.fromTo(
        ".contact-choice-overlay",
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: "power2.out" },
      );

      gsap.fromTo(
        ".contact-choice-panel",
        { y: 16, opacity: 0, scale: 0.985 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" },
      );

      gsap.fromTo(
        ".choice-option",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, stagger: 0.08, ease: "power3.out" },
      );
    },
    { scope: sectionRef, dependencies: [isChoiceOpen], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="border-t border-muted/10 bg-base-dark px-8 py-28 md:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-20 overflow-hidden">
          <h2 className="contact-headline font-heading text-[clamp(3rem,9vw,8rem)] font-black leading-[0.92] tracking-tight text-heading">
            LET&apos;S SHAPE
            <br />
            <span className="italic text-bronze">YOUR BRAND.</span>
          </h2>
        </div>

        <div className="grid gap-14 md:grid-cols-2 md:gap-24">
          <div className="contact-copy space-y-8">
            <p className="font-body max-w-[44ch] text-base leading-relaxed text-muted md:text-lg">
              Open to brand identity, packaging, and visual communication projects.
              Share your vision and choose the channel that fits your workflow.
            </p>

            <div className="space-y-4">
              <p className="font-body text-[10px] tracking-[0.3em] text-bronze uppercase">
                Direct Line
              </p>

              <a
                href="mailto:skrisha857@gmail.com"
                className="flex items-center gap-3 font-body text-sm tracking-wide text-heading/75 transition-colors hover:text-bronze"
                data-cursor-pointer
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-bronze" aria-hidden>
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>skrisha857@gmail.com</span>
              </a>

              <a
                href="tel:+919724403235"
                className="flex items-center gap-3 font-body text-sm tracking-wide text-heading/75 transition-colors hover:text-bronze"
                data-cursor-pointer
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-bronze" aria-hidden>
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                <span>+91 9724403235</span>
              </a>

              <p className="font-body text-sm tracking-wide text-heading/70">
                Surat, India. Remotely.
              </p>

              <div className="flex items-center gap-5 pt-1">
                {CONTACT_SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-bronze/75 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose"
                    data-cursor-pointer
                  >
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden>
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-cta-wrap">
            <form onSubmit={openGateway} className="flex flex-col gap-8" noValidate>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-body text-[9px] tracking-[0.3em] text-muted/60 uppercase"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fields.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="input-bronze font-body"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-body text-[9px] tracking-[0.3em] text-muted/60 uppercase"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={fields.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input-bronze font-body"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-body text-[9px] tracking-[0.3em] text-muted/60 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={fields.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="input-bronze font-body resize-none"
                />
              </div>

              <div className="flex justify-start">
                <button
                  ref={buttonRef}
                  type="submit"
                  data-cursor-pointer
                  className="font-body border border-bronze px-8 py-3 text-xs tracking-[0.25em] text-bronze uppercase transition-colors hover:bg-bronze hover:text-base-dark"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-24 px-1">
        <div className="h-px bg-muted/20" />
      </div>


      {isChoiceOpen && (
        <div
          className="contact-choice-overlay fixed inset-0 z-[120] grid place-items-center bg-black/68 px-6"
          onClick={() => setIsChoiceOpen(false)}
        >
          <div
            className="contact-choice-panel w-full max-w-md border border-bronze/30 bg-[#0A0A0A] p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-body mb-3 text-[10px] font-medium tracking-[0.3em] text-bronze uppercase">
              How would you like to connect?
            </p>
            <p className="font-body mb-7 text-sm leading-relaxed text-muted/80">
              Choose your preferred channel and continue instantly.
            </p>

            <div className="space-y-3">
              <a
                href="mailto:skrisha857@gmail.com"
                className="choice-option block border border-bronze/35 px-4 py-3 font-body text-xs tracking-[0.25em] text-[#D9C5B2] uppercase transition-colors hover:bg-bronze hover:text-base-dark"
                data-cursor-pointer
              >
                Send via Email
              </a>
              <a
                href="https://wa.me/919724403235"
                target="_blank"
                rel="noopener noreferrer"
                className="choice-option block border border-bronze/35 px-4 py-3 font-body text-xs tracking-[0.25em] text-[#D9C5B2] uppercase transition-colors hover:bg-bronze hover:text-base-dark"
                data-cursor-pointer
              >
                Message on WhatsApp
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsChoiceOpen(false)}
              className="choice-option mt-7 font-body text-[10px] tracking-[0.25em] text-muted/70 uppercase transition-colors hover:text-heading"
              data-cursor-pointer
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
