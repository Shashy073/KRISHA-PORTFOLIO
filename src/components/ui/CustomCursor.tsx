"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    // Use quickTo for performant cursor following
    const xRing = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "none" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "none" });

    const onMove = (e: MouseEvent) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    // Expand cursor + invert when over image cards
    const onEnter = (e: Event) => {
      const target = (e.target as Element).closest("[data-cursor-expand]");
      if (!target) return;
      gsap.to(ring, {
        scale: 3,
        backgroundColor: "rgba(248,248,248,0.15)",
        borderColor: "#f5f5f5",
        duration: 0.35,
        ease: "power2.out",
      });
    };

    const onLeave = (e: Event) => {
      const target = (e.target as Element).closest("[data-cursor-expand]");
      if (!target) return;
      gsap.to(ring, {
        scale: 1,
        backgroundColor: "transparent",
        borderColor: "#b88e63",
        duration: 0.5,
        ease: "elastic.out(1, 0.4)",
      });
    };

    // Shrink on interactive elements (links, buttons)
    const onLinkEnter = (e: Event) => {
      const target = e.target as Element;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor-pointer]")
      ) {
        gsap.to(ring, { scale: 1.6, borderColor: "#b88e63", duration: 0.25 });
      }
    };

    const onLinkLeave = (e: Event) => {
      const target = e.target as Element;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor-pointer]")
      ) {
        gsap.to(ring, { scale: 1, borderColor: "#b88e63", duration: 0.4, ease: "elastic.out(1, 0.4)" });
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    document.addEventListener("mouseover", onLinkEnter);
    document.addEventListener("mouseout", onLinkLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("mouseover", onLinkEnter);
      document.removeEventListener("mouseout", onLinkLeave);
    };
  }, []);

  return (
    <>
      {/* Bronze ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-bronze md:block"
        style={{ willChange: "transform" }}
      />
      {/* Center dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bronze md:block"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
