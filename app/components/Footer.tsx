"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import BlurText from "./BlurText";
import { SITE_LINKS } from "../lib/navigation";
import { Blocky, Moss, Noodle, Puff, Sunny, Zip } from "./Doodles";

// The doodle crew sits on top of the "DESIGNN" line of the wordmark. Heights
// are in em of the wordmark's font size, so the crew scales with the text;
// `ratio` is each creature's viewBox width / height so its box fits it exactly.
const CREW: {
  key: string;
  Creature: ComponentType<{ className?: string; delay?: number }>;
  ratio: string;
  size: string;
}[] = [
  { key: "moss", Creature: Moss, ratio: "120 / 130", size: "h-[0.63em]" },
  { key: "noodle", Creature: Noodle, ratio: "120 / 170", size: "h-[0.93em]" },
  { key: "puff", Creature: Puff, ratio: "1 / 1", size: "h-[0.6em]" },
  { key: "blocky", Creature: Blocky, ratio: "120 / 130", size: "h-[0.67em]" },
  { key: "zip", Creature: Zip, ratio: "1 / 1", size: "h-[0.51em]" },
  { key: "sunny", Creature: Sunny, ratio: "1 / 1", size: "h-[0.47em]" },
];

// A second crew standing on the footer's top edge, where the black section starts.
// Positions are left offsets across the footer; heights are phone / desktop.
const EDGE_CREW: {
  key: string;
  Creature: ComponentType<{ className?: string; delay?: number }>;
  ratio: string;
  place: string;
}[] = [
  { key: "blocky", Creature: Blocky, ratio: "120 / 130", place: "left-[6%] h-[48px] sm:h-[66px]" },
  { key: "sunny", Creature: Sunny, ratio: "1 / 1", place: "left-[31%] h-[40px] sm:h-[52px]" },
  // Moss rather than Noodle here: Noodle's white eye vanishes against the white page above.
  { key: "moss", Creature: Moss, ratio: "120 / 130", place: "left-[57%] h-[56px] sm:h-[76px]" },
  { key: "puff", Creature: Puff, ratio: "1 / 1", place: "left-[82%] h-[46px] sm:h-[62px]" },
];

const HELPFUL_LINKS = SITE_LINKS;

const SOCIAL_LINKS = [
  { label: "Youtube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Tiktok", href: "https://tiktok.com" },
];

export default function Footer() {
  return (
    // Clipped sideways only, so the edge crew can stand up above the top edge.
    <footer className="relative z-20 mt-[15px] w-full overflow-x-clip bg-[#111214] text-white">
      {/* Doodles standing on the top edge of the black section; hover or tap to make one hop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full">
        {EDGE_CREW.map(({ key, Creature, ratio, place }, i) => (
          <motion.div
            key={key}
            className={`pointer-events-auto absolute bottom-0 ${place}`}
            style={{ aspectRatio: ratio }}
            whileHover={{ y: -14 }}
            whileTap={{ y: -14 }}
            transition={{ type: "spring", stiffness: 420, damping: 11 }}
          >
            <Creature delay={0.2 + i * 0.45} className="h-full w-full" />
          </motion.div>
        ))}
      </div>

      {/* Subtle Dotted Swirl Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), radial-gradient(circle at 52% 44%, rgba(255,255,255,0.08) 0%, transparent 62%)",
          backgroundSize: "10px 10px, 100% 100%",
          maskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-14 pb-8 sm:px-8 sm:pt-16 lg:px-12 lg:pt-18 lg:pb-10">
        {/* Main Split Row */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          {/* Left: Giant Stacked Brand Wordmark, with the doodle crew standing on "DESIGNN" */}
          <div className="relative mt-[0.95em] w-fit lg:mt-[calc(0.86em+12px)] text-[clamp(3.75rem,12.5vw,10.75rem)]">
          {/* The wrapper is as wide as "DESIGNN" (the widest line), so the crew
              spreads across that word. Its bottom sits on the cap line: with
              Inter at leading 0.87 the capitals start ~0.07em below the line top.
              Hover or tap a doodle to make it hop. */}
          <div className="absolute right-0 bottom-[calc(100%-0.07em)] left-0 flex items-end justify-between px-[0.04em]">
            {CREW.map(({ key, Creature, ratio, size }, i) => (
              <motion.div
                key={key}
                className={`relative ${size}`}
                style={{ aspectRatio: ratio }}
                whileHover={{ y: -18 }}
                whileTap={{ y: -18 }}
                transition={{ type: "spring", stiffness: 420, damping: 11 }}
              >
                {key === "puff" && (
                  <Link
                    href="/contact"
                    className="font-caveat absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 -rotate-6 rounded-2xl rounded-bl-none bg-white px-2.5 py-0.5 text-sm leading-none whitespace-nowrap text-[#141619] sm:mb-2 sm:px-3 sm:py-1 sm:text-xl"
                  >
                    say hi!
                  </Link>
                )}
                <Creature delay={i * 0.35} className="h-full w-full" />
              </motion.div>
            ))}
          </div>
          <h2 className="leading-[0.87] font-semibold tracking-[-0.045em] text-white uppercase select-none">
            <BlurText
              as="span"
              text="DESIGNN"
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={55}
              stepDuration={0.35}
              blur={10}
              distance={40}
            />
            <BlurText
              as="span"
              text="CODE"
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={65}
              stepDuration={0.35}
              blur={10}
              distance={40}
            />
          </h2>
          </div>

          {/* Right: Cream Info Card with Blue Looping Scribble, and a bug sitting on top */}
          <div className="relative w-full max-w-[380px] shrink-0 lg:mt-3 lg:w-[360px]">
          <Zip
            delay={0.4}
            className="pointer-events-none absolute -top-[46px] left-8 z-20 h-[54px] w-[54px]"
          />
          <div className="relative w-full overflow-hidden rounded-2xl bg-[#EFECE4] p-7 text-[#141619] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-9">
            {/* Top-Right Blue Looping Spiral SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 170"
              fill="none"
              className="pointer-events-none -top-2 -right-2 absolute h-40 w-44 text-[#263BBF]"
            >
              <path
                d="M36 -10 C 32 52, 84 96, 126 68 C 156 48, 136 -6, 98 12 C 66 28, 92 104, 152 96 C 186 92, 188 46, 156 44 C 126 42, 132 118, 188 136"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10">
              <div>
                <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase">
                  HELPFUL SECTIONS
                </p>
                <ul className="space-y-1.5">
                  {HELPFUL_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[15px] font-medium text-slate-900 transition-colors hover:text-[#263BBF]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase">
                  SOCIAL MEDIA
                </p>
                <ul className="space-y-1.5">
                  {SOCIAL_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] font-medium text-slate-900 transition-colors hover:text-[#263BBF]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-4 text-xs text-white/45 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© 2026 DesignnCode Studio. Crafted with obsession &amp; soul.</p>
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white/80"
            >
              Privacy Policy
            </Link>
          </div>
          <a
            href="#top"
            className="w-fit transition-colors hover:text-white/80"
          >
            Back to the sky ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
