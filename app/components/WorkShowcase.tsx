"use client";

import { useId, useRef, type CSSProperties } from "react";
import ProjectImage from "./ProjectImage";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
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
      className="relative block h-[78px] w-[78px] shrink-0 rounded-full transition-[scale,rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-115 group-hover:rotate-12 sm:h-[92px] sm:w-[92px]"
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
        className="absolute inset-0 flex items-center justify-center text-3xl font-semibold transition-[rotate] duration-500 group-hover:rotate-45 sm:text-4xl"
      >
        ↗
      </span>
    </Link>
  );
}

function ProjectCard({
  project,
  idx,
  total,
}: {
  project: FullProjectDetail;
  idx: number;
  total: number;
}) {
  const theme = SLABS[idx % SLABS.length];
  const frameRef = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const frameInView = useInView(frameRef, { once: true, amount: 0.3 });
  const href = `/work/${project.slug}`;
  const num = project.num || String(idx + 1).padStart(2, "0");
  const rightColumn = idx % 2 === 1;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 70, rotate: rightColumn ? 3 : -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay: rightColumn ? 0.1 : 0 }}
      // Hover: the slab hops up and tilts onto a hard ink shadow, like a sticker being peeled.
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -10,
              rotate: rightColumn ? 1.2 : -1.2,
              transition: { type: "spring", stiffness: 320, damping: 14 },
            }
      }
      style={{ background: theme.bg, color: theme.fg }}
      className={`group relative flex flex-col overflow-hidden rounded-[26px] p-4 pb-5 shadow-[0_0_0_#141619] transition-shadow duration-300 hover:shadow-[10px_12px_0_#141619] sm:rounded-[32px] sm:p-6 ${
        rightColumn ? "md:mt-20" : ""
      }`}
    >
      {/* Top rail: index, category, timeline */}
      <div className="flex items-center justify-between gap-3 text-[10px] font-bold tracking-[0.16em] uppercase sm:text-[11px]">
        <span>
          {num} / {String(total).padStart(2, "0")}
        </span>
        <span className="truncate">{project.tag}</span>
        <span className="hidden sm:inline">{project.timeline}</span>
      </div>
      <div className="mt-3 h-[2px] w-full" style={{ background: theme.fg, opacity: 0.85 }} />

      {/* Screenshot: fixed aspect, cropped to fill, never scaled on hover;
          instead the frame lifts onto a block of the card's accent colour. */}
      <Link
        ref={frameRef}
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        // The lift and accent block live here, not on the frame, because the
        // frame's clip-path reveal would clip its own shadow.
        className="mt-4 block rounded-[16px] shadow-[0_0_0_var(--frame-accent)] transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:shadow-[9px_9px_0_var(--frame-accent)] motion-reduce:transition-none"
        style={{ "--frame-accent": theme.accent } as CSSProperties}
      >
        <motion.div
          initial={reduceMotion ? false : { clipPath: "inset(100% 0% 0% 0% round 16px)" }}
          animate={frameInView || reduceMotion ? { clipPath: "inset(0% 0% 0% 0% round 16px)" } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border-[5px] sm:border-[6px]"
          style={{ borderColor: theme.fg, background: theme.fg }}
        >
          <ProjectImage
            trim
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 46vw"
            loading={idx < 2 ? "eager" : "lazy"}
            className="object-cover object-center"
          />
        </motion.div>
      </Link>

      {/* Words + sticker */}
      <div className="relative mt-5 flex flex-1 items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
            <Link
              href={href}
              className="decoration-wavy decoration-[3px] underline-offset-[7px] group-hover:underline"
              style={{ textDecorationColor: theme.accent }}
            >
              {project.title}
            </Link>
          </h2>
          <p className="font-caveat mt-2 text-[clamp(1.2rem,1.7vw,1.5rem)] leading-tight" style={{ color: theme.accent }}>
            {project.tagline}
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag, t) => (
              <li
                key={tag}
                className="rounded-full border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1"
                style={{
                  borderColor: theme.fg,
                  transform: `rotate(${t % 2 ? 2 : -2}deg)`,
                  transitionDelay: `${t * 50}ms`,
                }}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <SpinSticker
          href={href}
          label={`View ${project.title} project`}
          bg={theme.accent}
          fg={theme.bg}
        />
      </div>
    </motion.article>
  );
}

export default function WorkShowcase({ projects }: { projects: FullProjectDetail[] }) {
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
          {projects.length > 0 ? (
            <>
              <span className="font-caveat mr-1 text-2xl text-[#CF3F18]">
                {projects.length} launches,
              </span>
              each one built from scratch. Open any you like.
            </>
          ) : (
            "Fresh case studies are on the way. Check back soon."
          )}
        </p>
      </div>

      {/* Two cards per row; the right column sits a little lower for rhythm */}
      {projects.length > 0 && (
        <div className="mt-10 grid grid-cols-1 items-start gap-5 sm:mt-12 md:grid-cols-2 md:gap-7 lg:gap-9">
          {projects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} idx={idx} total={projects.length} />
          ))}
        </div>
      )}
    </div>
  );
}
