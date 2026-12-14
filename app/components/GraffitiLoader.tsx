"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GraffitiCycler } from "./GraffitiStickers";

/** Full-screen loader: graffiti stickers slapped down one after another. */
export default function GraffitiLoader({ leaving = false }: { leaving?: boolean }) {
  const reduce = useReducedMotion();

  // Hide the page's scrollbar and stop scrolling while the loader covers it;
  // let go as soon as it starts sliding away.
  useEffect(() => {
    if (leaving) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [leaving]);

  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-white transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving
          ? reduce
            ? "pointer-events-none opacity-0"
            : "pointer-events-none -translate-y-full"
          : ""
      }`}
    >
      <GraffitiCycler className="aspect-[400/260] w-[min(78vw,420px)]" />

      <p className="font-caveat relative mt-6 flex items-end gap-1 text-xl text-[#141619]/70 sm:text-2xl">
        warming up the pixels
        <span aria-hidden="true" className="flex gap-1 pb-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block h-1.5 w-1.5 rounded-full bg-[#DC4A20]"
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
            />
          ))}
        </span>
      </p>
    </div>
  );
}
