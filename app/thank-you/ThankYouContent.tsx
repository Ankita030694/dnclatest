"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  INQUIRY_RECEIPT_KEY,
  parseInquiryReceipt,
} from "../lib/inquiry-receipt";

const ORANGE = "#DC4A20";
const BLUE = "#263BBF";
const INK = "#111111";
const CREAM = "#F4F1EA";
const PAPER = "#FFFFFF";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Shape = "square" | "circle" | "quarter" | "half" | "triangle" | "none";

interface Tile {
  bg: string;
  fg: string;
  shape: Shape;
  rotate: number;
}

// A 3×3 Bauhaus-style "wax seal". The centre tile carries the tick.
// Every outer tile has a shape that looks different at each quarter turn,
// so the seal works as a rotation puzzle.
const TILES: Tile[] = [
  { bg: BLUE, fg: CREAM, shape: "quarter", rotate: 0 },
  { bg: CREAM, fg: INK, shape: "half", rotate: 180 },
  { bg: INK, fg: ORANGE, shape: "triangle", rotate: 90 },
  { bg: ORANGE, fg: INK, shape: "half", rotate: 90 },
  { bg: ORANGE, fg: ORANGE, shape: "none", rotate: 0 }, // centre seal
  { bg: CREAM, fg: BLUE, shape: "half", rotate: 270 },
  { bg: INK, fg: CREAM, shape: "quarter", rotate: 90 },
  { bg: PAPER, fg: BLUE, shape: "triangle", rotate: 0 },
  { bg: BLUE, fg: ORANGE, shape: "quarter", rotate: 180 },
];

const SEAL = 4;
const OUTER = TILES.map((_, idx) => idx).filter((idx) => idx !== SEAL);

// Quarter turns each tile is off by. Fixed for the first render so server and
// client agree; "Shuffle" scrambles randomly after that.
const START_TURNS = [1, 3, 2, 1, 0, 2, 3, 1, 2];

function randomTurns() {
  const turns = TILES.map((_, idx) =>
    idx === SEAL ? 0 : Math.floor(Math.random() * 4),
  );
  // Never hand back an already solved board.
  if (OUTER.every((idx) => turns[idx] === 0)) turns[OUTER[0]] = 1;
  return turns;
}

const STEPS = [
  {
    when: "Just now",
    title: "Received",
    body: "Your note landed safely in our inbox.",
  },
  {
    when: "Within hours",
    title: "Read properly",
    body: "Someone on the team reads every word, not a bot.",
  },
  {
    when: "Within 24h",
    title: "A real reply",
    body: "You hear back with first thoughts and questions.",
  },
  {
    when: "When you're ready",
    title: "Kick-off call",
    body: "We dig into goals, timelines and the fun parts.",
  },
];

function ShapeSvg({ shape, fg }: { shape: Shape; fg: string }) {
  switch (shape) {
    case "square":
      return <rect x="22" y="22" width="56" height="56" fill={fg} />;
    case "circle":
      return <circle cx="50" cy="50" r="34" fill={fg} />;
    case "quarter":
      return <path d="M0 0H100A100 100 0 0 1 0 100Z" fill={fg} />;
    case "half":
      return <path d="M0 100A50 50 0 0 1 100 100Z" fill={fg} />;
    case "triangle":
      return <path d="M0 100L100 0V100Z" fill={fg} />;
    default:
      return null;
  }
}

function SealTick({ sealed, placed }: { sealed: boolean; placed: number }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
      <circle cx="50" cy="50" r="38" fill={INK} />
      {sealed ? (
        <motion.path
          d="M32 51 L45 64 L69 38"
          fill="none"
          stroke={CREAM}
          strokeWidth="8"
          strokeLinecap="square"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.15, duration: 0.55, ease: EASE }}
        />
      ) : (
        <text
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="central"
          fill={CREAM}
          fontSize="22"
          fontWeight="700"
        >
          {placed}/{OUTER.length}
        </text>
      )}
    </svg>
  );
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function useReceipt() {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.sessionStorage.getItem(INQUIRY_RECEIPT_KEY);
      } catch {
        return null;
      }
    },
    () => null,
  );
  return useMemo(() => parseInquiryReceipt(raw), [raw]);
}

export default function ThankYouContent() {
  const receipt = useReceipt();
  const firstName = receipt?.name?.trim().split(/\s+/)[0];
  const service = receipt?.service?.trim();
  // Rotation puzzle: cumulative quarter turns per tile (they only ever turn
  // clockwise, so the animation never spins backwards).
  const [turns, setTurns] = useState(START_TURNS);
  const [moves, setMoves] = useState(0);
  const inPlace = (idx: number) => turns[idx] % 4 === 0;
  const placed = OUTER.filter(inPlace).length;
  const sealed = placed === OUTER.length;

  const turnTile = (idx: number) => {
    if (sealed || idx === SEAL) return;
    setTurns((prev) => prev.map((t, i) => (i === idx ? t + 1 : t)));
    setMoves((m) => m + 1);
  };

  const shuffle = () => {
    const next = randomTurns();
    // Keep counting up from the current angles so tiles keep turning forward.
    setTurns((prev) => prev.map((t, i) => t + ((next[i] - t) % 4 + 4) % 4));
    setMoves(0);
  };

  const stamp = receipt
    ? new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(receipt.submittedAt))
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto w-full max-w-[1280px] px-4 pt-28 pb-16 sm:px-6 sm:pt-36 lg:px-10 lg:pb-24">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Headline */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.18em] uppercase"
            >
              <span className="inline-block h-2.5 w-2.5 bg-[#DC4A20]" />
              Inquiry received
              {stamp && (
                <span className="font-medium tracking-[0.08em] text-[#111111]/55">
                  / {stamp}
                </span>
              )}
            </motion.p>

            <h1 className="mt-6 text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.86] font-semibold tracking-[-0.06em]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  Thank
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="flex items-baseline"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
                >
                  <span className="text-[#263BBF]">you</span>
                  {/* The full stop drops in like a stamp */}
                  <motion.span
                    aria-hidden="true"
                    className="ml-[0.04em] inline-block h-[0.2em] w-[0.2em] rounded-full bg-[#DC4A20]"
                    initial={{ y: "-3em", scale: 1 }}
                    animate={{
                      y: 0,
                      scaleY: [1, 1, 0.7, 1],
                      scaleX: [1, 1, 1.25, 1],
                    }}
                    transition={{
                      y: {
                        delay: 0.75,
                        type: "spring",
                        stiffness: 520,
                        damping: 18,
                      },
                      scaleY: {
                        delay: 0.75,
                        duration: 0.5,
                        times: [0, 0.45, 0.6, 1],
                      },
                      scaleX: {
                        delay: 0.75,
                        duration: 0.5,
                        times: [0, 0.45, 0.6, 1],
                      },
                    }}
                  />
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
              className="mt-8 max-w-xl border-l-4 border-[#111111] pl-5"
            >
              <p className="text-lg leading-snug font-medium tracking-[-0.01em] sm:text-xl">
                {firstName ? `${firstName}, your` : "Your"} message is with us
                {service ? (
                  <>
                    {" "}
                    and we&apos;re already curious about{" "}
                    <span className="bg-[#111111] px-1.5 text-[#F4F1EA]">
                      {service}
                    </span>
                  </>
                ) : null}
                . Expect a reply from a real person within 24 hours.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
            >
              <Link
                href="/"
                className="group inline-flex items-center gap-3 bg-[#111111] py-3.5 pr-4 pl-6 text-sm font-semibold text-[#F4F1EA] transition-colors hover:bg-[#DC4A20] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#263BBF]"
              >
                Back to home
                <span className="inline-flex h-7 w-7 items-center justify-center bg-[#F4F1EA] text-[#111111] transition-transform duration-300 group-hover:rotate-45">
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 12 12 4M5.5 4H12v6.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
              </Link>
              <Link
                href="/work"
                className="text-sm font-semibold underline decoration-2 underline-offset-[6px] transition-colors hover:text-[#DC4A20] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#263BBF]"
              >
                Browse our work while you wait
              </Link>
            </motion.div>
          </div>

          {/* Seal composition */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mr-0">
            <motion.div
              role="group"
              aria-label="Seal puzzle: turn every tile until the pattern lines up"
              className="grid grid-cols-3 gap-1 border-4 border-[#111111] bg-[#111111]"
              animate={sealed ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {TILES.map((tile, idx) => {
                const isSeal = idx === SEAL;
                const row = Math.floor(idx / 3);
                const col = idx % 3;
                return (
                  <motion.div
                    key={idx}
                    className="relative aspect-square"
                    style={{ backgroundColor: tile.bg }}
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: 0.25 + (row + col) * 0.09 + (isSeal ? 0.35 : 0),
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                    }}
                  >
                    {isSeal ? (
                      <SealTick sealed={sealed} placed={placed} />
                    ) : (
                      <motion.button
                        type="button"
                        onClick={() => turnTile(idx)}
                        disabled={sealed}
                        aria-label={`Turn tile ${idx < SEAL ? idx + 1 : idx}${inPlace(idx) ? " (lined up)" : ""}`}
                        className="absolute inset-0 h-full w-full cursor-pointer overflow-hidden focus-visible:z-10 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#DC4A20] disabled:cursor-default"
                        whileHover={sealed ? undefined : { scale: 0.94 }}
                        whileTap={sealed ? undefined : { scale: 0.88 }}
                      >
                        <motion.svg
                          viewBox="0 0 100 100"
                          className="absolute inset-0 h-full w-full"
                          initial={false}
                          animate={{ rotate: tile.rotate + turns[idx] * 90 }}
                          transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        >
                          <ShapeSvg shape={tile.shape} fg={tile.fg} />
                        </motion.svg>
                      </motion.button>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            <div className="mt-4 flex items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.14em] uppercase">
              <p aria-live="polite">
                {sealed
                  ? `Sealed in ${moves} ${moves === 1 ? "move" : "moves"}`
                  : "Tap tiles to turn them"}
              </p>
              <button
                type="button"
                onClick={shuffle}
                className="cursor-pointer underline decoration-2 underline-offset-4 transition-colors hover:text-[#DC4A20] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#263BBF]"
              >
                {sealed ? "Play again" : "Shuffle"}
              </button>
            </div>

            <motion.p
              aria-hidden="true"
              initial={{ opacity: 0, rotate: -8, y: 8 }}
              animate={{ opacity: 1, rotate: -6, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6, ease: EASE }}
              className="font-caveat absolute -bottom-12 -left-2 text-[28px] leading-none text-[#263BBF] sm:-left-10"
            >
              {sealed ? <>sealed &amp; delivered</> : "line them up!"}
              <svg
                aria-hidden="true"
                viewBox="0 0 60 40"
                className="absolute -top-9 left-24 h-9 w-14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 36C14 30 30 22 50 8" />
                <path d="M40 7l10 1-3 10" />
              </svg>
            </motion.p>
          </div>
        </div>

        {/* What happens next */}
        <div className="mt-28 sm:mt-32">
          <div className="flex items-end justify-between gap-6 border-b-4 border-[#111111] pb-4">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              What happens next
            </h2>
            <p className="font-caveat text-2xl text-[#DC4A20]">
              no waiting rooms
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => {
              const done = idx === 0;
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE }}
                  className="group relative border-b-2 border-[#111111]/15 py-8 sm:pr-8 lg:border-b-0 lg:border-l-2 lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center text-sm font-bold tabular-nums ${
                        done
                          ? "bg-[#DC4A20] text-[#F4F1EA]"
                          : "border-2 border-[#111111] text-[#111111] transition-colors group-hover:bg-[#111111] group-hover:text-[#F4F1EA]"
                      }`}
                    >
                      {done ? (
                        <svg
                          viewBox="0 0 16 16"
                          className="h-4 w-4"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 8.5 6.5 12 13 4.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                          />
                        </svg>
                      ) : (
                        `0${idx + 1}`
                      )}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#111111]/55 uppercase">
                      {step.when}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">
                    {step.title}
                    {done && <span className="sr-only"> (done)</span>}
                  </h3>
                  <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#111111]/70">
                    {step.body}
                  </p>
                </motion.li>
              );
            })}
          </ol>

          <p className="mt-6 text-sm text-[#111111]/60">
            Nothing in your inbox tomorrow? Peek in spam, or just{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#111111] underline decoration-[#DC4A20] decoration-2 underline-offset-4 hover:text-[#DC4A20]"
            >
              send another note
            </Link>
            .
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
