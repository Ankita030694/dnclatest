"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import BlurText from "./BlurText";
import type { FullProjectDetail } from "../lib/projects-service";

// Site palette, one slab per project, repeated when there are more projects than colours.
const SLABS = [
  { bg: "#263BBF", fg: "#FFFFFF", accent: "#FFD23F" },
  { bg: "#F2A7C8", fg: "#141619", accent: "#263BBF" },
  { bg: "#D8E66B", fg: "#143728", accent: "#CF3F18" },
  { bg: "#CF3F18", fg: "#FFFFFF", accent: "#F2A7C8" },
  { bg: "#143728", fg: "#D8E66B", accent: "#F2A7C8" },
  { bg: "#FFD23F", fg: "#141619", accent: "#CF3F18" },
];
const EASE = [0.22, 1, 0.36, 1] as const;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

/** Round sticker with text running around its edge; the whole sticker is the link. */
function SpinSticker({
  href,
  label,
  bg,
  fg,
}: {
  href: string;
  label: string;
  bg: string;
  fg: string;
}) {
  const ring = "VIEW PROJECT ✺ VIEW PROJECT ✺ ";
  const ringId = useId();
  return (
    <Link
      href={href}
      aria-label={label}
      className="relative block h-[104px] w-[104px] shrink-0 rounded-full sm:h-[124px] sm:w-[124px]"
      style={{ background: bg, color: fg }}
    >
      <svg viewBox="0 0 120 120" className="brand-wheel-spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={ringId} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text fill="currentColor" fontSize="11.5" fontWeight="700" letterSpacing="2.2">
          <textPath href={`#${ringId}`}>{ring}</textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center text-3xl font-semibold sm:text-4xl"
      >
        ↗
      </span>
    </Link>
  );
}

function ProjectSlab({
  project,
  idx,
  total,
  desktop,
  stackProgress,
}: {
  project: FullProjectDetail;
  idx: number;
  total: number;
  desktop: boolean;
  stackProgress: MotionValue<number>;
}) {
  const theme = SLABS[idx % SLABS.length];
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const animate = desktop && !reduceMotion;
  const isLast = idx === total - 1;

  // Once later slabs start piling on, this one sinks back; the deeper it is, the smaller.
  const scale = useTransform(
    stackProgress,
    [idx / total, 1],
    [1, 1 - (total - 1 - idx) * 0.025],
  );

  // The screenshot straightens out as it scrolls into place.
  const { scrollYProgress: arrive } = useScroll({
    target: frameRef,
    offset: ["start end", "center center"],
  });
  const tilt = idx % 2 ? 7 : -7;
  const rotate = useTransform(arrive, [0, 1], [tilt, idx % 2 ? 1.5 : -1.5]);

  const frameInView = useInView(frameRef, { once: true, amount: 0.3 });
  const href = `/work/${project.slug}`;
  const num = project.num || String(idx + 1).padStart(2, "0");

  return (
      <motion.article
        style={{
          background: theme.bg,
          color: theme.fg,
          top: desktop ? 88 + idx * 14 : undefined,
          scale: animate && !isLast ? scale : 1,
          transformOrigin: "50% 0%",
        }}
        className="relative overflow-hidden rounded-[28px] px-5 pt-6 pb-12 sm:rounded-[36px] sm:px-8 sm:pt-8 md:sticky md:mb-[12vh] md:last:mb-0 md:flex md:h-[calc(100svh-120px)] md:min-h-[560px] md:flex-col md:px-10 md:pb-10 lg:px-14"
      >
        {/* Top rail: index, category, timeline */}
        <div className="flex items-center justify-between gap-4 text-[11px] font-bold tracking-[0.18em] uppercase sm:text-xs">
          <span>
            {num} / {String(total).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline">{project.tag}</span>
          <span>{project.timeline}</span>
        </div>
        <div className="mt-4 h-[2px] w-full" style={{ background: theme.fg, opacity: 0.85 }} />

        <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-8 md:mt-8 md:grid-cols-[1fr_1.15fr] md:gap-10 lg:gap-16">
          {/* Words */}
          <div className="relative flex flex-col">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-2 text-[clamp(6rem,15vw,13rem)] leading-none font-black tracking-[-0.06em] select-none sm:-top-12"
              style={{ color: "transparent", WebkitTextStroke: `2px ${theme.fg}`, opacity: 0.35 }}
            >
              {num}
            </span>

            <h2 className="relative text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
              <Link href={href}>
                <BlurText
                  as="span"
                  text={project.title}
                  effect="blur"
                  animateBy="letters"
                  direction="bottom"
                  trigger="view"
                  delay={40}
                  stepDuration={0.3}
                  blur={8}
                  distance={30}
                />
              </Link>
            </h2>

            <p className="font-caveat relative mt-3 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight" style={{ color: theme.accent }}>
              {project.tagline}
            </p>

            <p className="relative mt-4 max-w-[460px] text-sm leading-relaxed opacity-85 sm:text-[15px]">
              {project.description}
            </p>

            <div className="relative mt-6 flex items-end justify-between gap-6">
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag, t) => (
                  <li
                    key={tag}
                    className="rounded-full border-2 px-3 py-1 text-[10px] font-bold tracking-[0.1em] uppercase sm:text-[11px]"
                    style={{
                      borderColor: theme.fg,
                      transform: `rotate(${t % 2 ? 2.5 : -2.5}deg)`,
                    }}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <SpinSticker
                href={href}
                label={`View ${project.title} project`}
                bg={theme.accent}
                fg={theme.bg === "#FFFFFF" ? "#141619" : theme.bg}
              />
            </div>
          </div>

          {/* Screenshot: fixed aspect, cropped to fill, never scaled on hover */}
          <motion.div
            ref={frameRef}
            style={{ rotate: animate ? rotate : 0 }}
            className="relative"
          >
            <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
              <motion.div
                initial={reduceMotion ? false : { clipPath: "inset(100% 0% 0% 0% round 20px)" }}
                animate={
                  frameInView || reduceMotion
                    ? { clipPath: "inset(0% 0% 0% 0% round 20px)" }
                    : undefined
                }
                transition={{ duration: 1, ease: EASE }}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border-[6px] sm:border-[8px]"
                style={{ borderColor: theme.fg, background: theme.fg }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  loading={idx < 2 ? "eager" : "lazy"}
                  className="object-cover object-top"
                />
              </motion.div>
            </Link>
            {/* Hand-written margin note */}
            <span
              aria-hidden="true"
              className="font-caveat absolute -bottom-9 left-4 -rotate-3 text-xl sm:text-2xl"
            >
              ↑ live at {safeHost(project.websiteUrl)}
            </span>
          </motion.div>
        </div>
      </motion.article>
  );
}

function safeHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "the web";
  }
}

function Ribbon({
  row,
  bg,
  fg,
  dir,
  tilt,
}: {
  row: string[];
  bg: string;
  fg: string;
  dir: 1 | -1;
  tilt: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      className="absolute left-[-5%] w-[110%] overflow-hidden py-3 sm:py-4"
      style={{ background: bg, color: fg, transform: `rotate(${tilt}deg)` }}
    >
      <motion.div
        className="flex w-max gap-8 pr-8 whitespace-nowrap"
        animate={reduceMotion ? undefined : { x: dir === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 38, ease: "linear", repeat: Infinity }}
      >
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-8 text-xl font-semibold tracking-[-0.02em] uppercase sm:text-3xl">
            {n} <span aria-hidden="true">✺</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Two crossing ribbons of project names drifting in opposite directions. */
function NameRibbons({ names }: { names: string[] }) {
  const row = [...names, ...names];
  return (
    <div aria-hidden="true" className="relative h-[150px] overflow-hidden sm:h-[190px]">
      <div className="absolute inset-0 flex items-center">
        <Ribbon row={row} bg="#141619" fg="#D8E66B" dir={1} tilt={-4} />
      </div>
      <div className="absolute inset-0 flex items-center">
        <Ribbon row={row} bg="#F2A7C8" fg="#141619" dir={-1} tilt={3} />
      </div>
    </div>
  );
}

export default function WorkShowcase({ projects }: { projects: FullProjectDetail[] }) {
  const desktop = useIsDesktop();
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: stackProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="mx-auto w-full max-w-[1360px]">
      {/* Intro */}
      <div className="flex flex-col gap-6 px-1 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[clamp(2rem,4.4vw,3.65rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-slate-950 uppercase">
          <BlurText
            as="span"
            text="Selected work"
            effect="blur"
            animateBy="letters"
            direction="top"
            trigger="view"
            delay={45}
            stepDuration={0.3}
            blur={8}
            distance={24}
          />
        </h2>
        <p className="max-w-[340px] text-base leading-relaxed text-slate-600">
          <span className="font-caveat mr-1 text-2xl text-[#CF3F18]">{projects.length} launches,</span>
          each one built from scratch. Scroll the stack, open any you like.
        </p>
      </div>

      <div className="-mx-4 my-8 sm:-mx-6 sm:my-10 lg:-mx-10">
        <NameRibbons names={projects.map((p) => p.title)} />
      </div>

      {/* The stack */}
      <div ref={stackRef} className="flex flex-col gap-6 md:gap-0">
        {projects.map((project, idx) => (
          <ProjectSlab
            key={project.slug}
            project={project}
            idx={idx}
            total={projects.length}
            desktop={desktop}
            stackProgress={stackProgress}
          />
        ))}
      </div>
    </div>
  );
}
