"use client";

import { Flame } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/burger.mp4" // put your video in public/videos/
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay (important for text visibility) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center"></div>
    </section>
  );
}
