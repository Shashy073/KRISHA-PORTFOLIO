"use client";

import dynamic from "next/dynamic";
import successData from "../../../public/lottie/success-pulse.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function LottieSuccess() {
  return (
    <Lottie
      animationData={successData}
      loop={false}
      autoplay
      style={{ width: 120, height: 120 }}
    />
  );
}
