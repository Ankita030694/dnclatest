"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import BlurText from "./BlurText";
import { Blocky, Moss, Noodle, Puff, Sunny, Zip } from "./Doodles";

// The doodle crew lined up along the footer floor. Heights are phone / desktop;
// `ratio` is each creature's viewBox width / height so its box fits it exactly.
const CREW: {
  key: string;
  Creature: ComponentType<{ className?: string; delay?: number }>;
  ratio: string;
  size: string;
  hideOnPhone?: boolean;
}[] = [
  { key: "moss", Creature: Moss, ratio: "120 / 130", size: "h-[68px] sm:h-[108px]" },
  { key: "noodle", Creature: Noodle, ratio: "120 / 170", size: "h-[104px] sm:h-[160px]" },
  { key: "puff", Creature: Puff, ratio: "1 / 1", size: "h-[66px] sm:h-[104px]" },
  { key: "blocky", Creature: Blocky, ratio: "120 / 130", size: "h-[74px] sm:h-[116px]" },
  { key: "zip", Creature: Zip, ratio: "1 / 1", size: "h-[58px] sm:h-[88px]", hideOnPhone: true },
  { key: "sunny", Creature: Sunny, ratio: "1 / 1", size: "h-[52px] sm:h-[80px]" },
];

const HELPFUL_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "#insights" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Youtube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Tiktok", href: "https://tiktok.com" },
];

export default function Footer() {
  return (
    <footer className="relative z-20 mt-[15px] w-full overflow-hidden bg-[#111214] text-white">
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
          {/* Left: Giant Stacked Brand Wordmark */}
          <h2 className="text-[clamp(3.75rem,12.5vw,10.75rem)] leading-[0.87] font-semibold tracking-[-0.045em] text-white uppercase select-none">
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
            <span className="flex items-start">
              <BlurText
                as="span"
                text="STUDIO"
                effect="blur"
                animateBy="letters"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={75}
                stepDuration={0.35}
                blur={10}
                distance={40}
              />
              <sup className="mt-[0.14em] ml-1.5 text-[0.38em] leading-none font-semibold tracking-tight">
                TM
              </sup>
            </span>
          </h2>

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

        {/* The doodle crew, standing on the footer floor. Hover or tap one to make it hop. */}
        <div className="mt-16 flex items-end justify-center gap-2.5 border-b-2 border-white/20 sm:mt-20 sm:gap-6 lg:justify-end lg:gap-8">
          {CREW.map(({ key, Creature, ratio, size, hideOnPhone }, i) => (
            <motion.div
              key={key}
              className={`relative ${size} ${hideOnPhone ? "hidden sm:block" : ""}`}
              style={{ aspectRatio: ratio }}
              whileHover={{ y: -18 }}
              whileTap={{ y: -18 }}
              transition={{ type: "spring", stiffness: 420, damping: 11 }}
            >
              {key === "puff" && (
                <Link
                  href="/contact"
                  className="font-caveat absolute -top-11 left-1/2 z-10 -translate-x-1/2 -rotate-6 rounded-2xl rounded-bl-none bg-white px-3 py-1 text-lg leading-none whitespace-nowrap text-[#141619] sm:-top-12 sm:text-xl"
                >
                  say hi!
                </Link>
              )}
              <Creature delay={i * 0.35} className="h-full w-full" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-6 flex flex-col gap-3 pt-4 text-xs text-white/45 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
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
