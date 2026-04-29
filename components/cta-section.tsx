"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="w-full py-24 px-4 bg-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2
          className="text-5xl sm:text-7xl font-black text-background mb-6 tracking-tighter"
          style={{ letterSpacing: "-0.03em" }}
        >
          READY FOR THE ULTIMATE EXPERIENCE?
        </h2>

        <p className="text-lg sm:text-xl text-background/80 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
          Don&apos;t just imagine incredible burgers. Come taste them. LE Patty
          is waiting.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
          <Link href="/menu">
            <button className="w-full sm:w-auto px-10 py-4 bg-background text-primary font-black text-lg tracking-widest rounded-xl hover:opacity-90 transition-opacity uppercase flex items-center justify-center gap-2 group">
              EXPLORE MENU
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </button>
          </Link>

          <Link href="/find-us">
            <button className="w-full sm:w-auto px-10 py-4 border-3 border-background text-background font-black text-lg tracking-widest rounded-xl hover:bg-background/10 transition-all uppercase">
              FIND US NOW
            </button>
          </Link>
        </div>

        <p className="mt-12 text-sm text-background/70 font-bold tracking-wide">
          OPEN NOW • READY TO SERVE • LET&apos;S GO
        </p>
      </div>
    </section>
  );
}
