"use client";

import dynamic from "next/dynamic";
import scrollData from "../../../public/lottie/scroll-indicator.json";

// Load Lottie client-side only (no SSR)
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function LottieScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Lottie
        animationData={scrollData}
        loop
        autoplay
        style={{ width: 48, height: 72 }}
      />
      <span className="font-body text-[10px] tracking-[0.25em] text-muted/60 uppercase">
        Scroll
      </span>
    </div>
  );
}
