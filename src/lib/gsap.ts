/**
 * Central GSAP registration — import from here in all components.
 * Plugins must be registered once before any tween/ScrollTrigger is created.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
