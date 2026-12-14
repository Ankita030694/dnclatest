"use client";

import Image from "next/image";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import BlurText from "./BlurText";
import { Blocky, Moss, Puff, Sunny, Zip } from "./Doodles";
import { PopSticker, ShipItSticker } from "./GraffitiStickers";
import { TESTIMONIALS, type Testimonial } from "../lib/testimonials";

export type { Testimonial };

export interface TestimonialStat {
  figure: string;
  suffix: string;
  label: string;
}

const DEFAULT_STATS: TestimonialStat[] = [
  { figure: "100", suffix: "+", label: "Projects Delivered" },
  { figure: "50", suffix: "+", label: "Brands Trust Us" },
  { figure: "5.0", suffix: "★", label: "Google Rating" },
];

// From lg up the reviews are fanned out like a hand of cards, up to FAN_SIZE at
// a time. Each card is a colour slab from the studio palette with a doodle riding
// its top edge.
const FAN_SIZE = 5;

const SLABS = [
  { bg: "#263BBF", fg: "#FFFFFF", accent: "#FFD23F" },
  { bg: "#F2A7C8", fg: "#141619", accent: "#263BBF" },
  { bg: "#D8E66B", fg: "#143728", accent: "#CF3F18" },
  { bg: "#CF3F18", fg: "#FFFFFF", accent: "#FFD23F" },
  { bg: "#143728", fg: "#D8E66B", accent: "#F2A7C8" },
];

// Doodle for each fan slot; sizes are w/h in px at lg.
const RIDERS = [
  { Doodle: Puff, box: "left-6 h-[60px] w-[60px]" },
  { Doodle: Blocky, box: "right-6 h-[62px] w-[57px]" },
  { Doodle: Moss, box: "left-1/2 -ml-[31px] h-[66px] w-[61px]" },
  { Doodle: Zip, box: "left-7 h-[60px] w-[60px]" },
  { Doodle: Sunny, box: "right-7 h-[54px] w-[54px]" },
];

// Stats are slapped on as tilted stickers in the studio palette.
const STAT_STICKERS = [
  { bg: "#DC4A20", fg: "#FFFFFF", suffix: "#FFD23F", tilt: -4 },
  { bg: "#D8E66B", fg: "#143728", suffix: "#DC4A20", tilt: 3 },
  { bg: "#FFD23F", fg: "#141619", suffix: "#263BBF", tilt: -2 },
];

const LINE_OPACITIES = [0.08, 0.18, 0.3, 0.42, 0.55, 0.65, 0.55, 0.42, 0.3, 0.18, 0.08];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function QuoteGlyph({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 24"
      className="h-6 w-8 md:h-5 md:w-7 lg:h-6 lg:w-8"
      fill={color}
    >
      <path d="M0 24V14.4C0 6.4 4.27 1.6 12.8 0l1.47 3.2C9.6 4.53 7.33 7.2 7.07 11.2H13.6V24H0Zm18.4 0V14.4C18.4 6.4 22.67 1.6 31.2 0l1.47 3.2c-4.67 1.33-6.94 4-7.2 8h6.53V24H18.4Z" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

/** Counts a stat up from zero the first time it scrolls into view. */
function StatFigure({ figure }: { figure: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const target = Number.parseFloat(figure);
  const decimals = figure.includes(".") ? figure.split(".")[1].length : 0;
  const animatable = Number.isFinite(target) && !reduceMotion;

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || !animatable) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (value) => {
        node.textContent = value.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, animatable, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {/* Server render and no-JS show the real value; the count-up overwrites it. */}
      {figure}
    </span>
  );
}

/** Round sticker button for paging the fan of review cards. */
function PagerButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const next = direction === "next";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={next ? "Next reviews" : "Previous reviews"}
      className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-[3px] border-[#141619] text-xl font-bold shadow-[3px_4px_0_#141619] transition-[translate,rotate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[5px_6px_0_#141619] active:translate-y-0.5 active:shadow-[1px_2px_0_#141619] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC4A20] ${
        next ? "rotate-3 bg-[#D8E66B] hover:rotate-6" : "-rotate-3 bg-[#FFD23F] hover:-rotate-6"
      }`}
    >
      <span aria-hidden="true">{next ? "→" : "←"}</span>
    </button>
  );
}

interface TestimonialSectionProps {
  titleLines?: string[];
  testimonials?: Testimonial[];
  stats?: TestimonialStat[];
}

export default function TestimonialSection({
  titleLines = ["Where ambitious brands", "build their digital future"],
  testimonials = TESTIMONIALS,
  stats = DEFAULT_STATS,
}: TestimonialSectionProps) {
  const cards = testimonials;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // From lg up the cards are fanned out FAN_SIZE at a time; with more reviews
  // than that, the fan pages through them (on its own, pausing on hover).
  const pageCount = Math.max(1, Math.ceil(cards.length / FAN_SIZE));
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const goToPage = (next: number) => setPage(((next % pageCount) + pageCount) % pageCount);

  useEffect(() => {
    if (pageCount < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => setPage((p) => (p + 1) % pageCount), 7000);
    return () => window.clearInterval(timer);
  }, [pageCount, paused]);

  // Phones: work out which card sits closest to the centre of the swipe row.
  const syncActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const centre = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centre);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    setActiveIdx(best);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncActive);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [syncActive]);

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    const card = track?.children[idx] as HTMLElement | undefined;
    if (!track || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Client testimonials"
        className="relative w-full overflow-hidden bg-[#FFFFFF] pt-16 pb-8 text-slate-950 sm:pt-20 sm:pb-10"
      >
        {/* Graffiti stickers slapped on the wall either side of the heading (large screens) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.3 }}
          className="pointer-events-none absolute top-10 left-[5%] hidden aspect-[400/260] w-[170px] lg:block xl:left-[9%] xl:w-[200px]"
        >
          <div className="h-full w-full animate-[sticker-float_5s_ease-in-out_infinite] motion-reduce:animate-none">
            <PopSticker />
          </div>
        </motion.div>
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.4, rotate: 30 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 9 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.45 }}
          className="pointer-events-none absolute top-16 right-[4%] hidden aspect-[400/260] w-[190px] lg:block xl:right-[8%] xl:w-[220px]"
        >
          <div className="h-full w-full animate-[sticker-float_6s_ease-in-out_infinite_0.8s] motion-reduce:animate-none">
            <ShipItSticker />
          </div>
        </motion.div>

        {/* Handwritten tag with a little arrow pointing at the heading */}
        <motion.p
          initial={{ opacity: 0, y: 10, rotate: -10 }}
          whileInView={{ opacity: 1, y: 0, rotate: -6 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
          className="font-caveat mx-auto mb-3 flex w-fit items-center gap-1.5 text-2xl text-[#DC4A20] sm:text-[28px]"
        >
          love notes from our clients
          <svg aria-hidden="true" viewBox="0 0 40 32" className="h-6 w-8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6 C 16 4, 30 10, 30 26" />
            <path d="M23 20 l7 7 l5 -8" />
          </svg>
        </motion.p>

        <h2 className="relative px-4 text-center text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.035em]">
          {titleLines.map((line) => (
            <BlurText
              key={line}
              as="span"
              text={line}
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={70}
              stepDuration={0.35}
              blur={8}
              distance={26}
              className="justify-center"
            />
          ))}
          {/* Marker scribble under the second line, drawn in on scroll */}
          <svg
            aria-hidden="true"
            viewBox="0 0 520 24"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-3 left-1/2 h-4 w-[min(78%,560px)] -translate-x-1/2 overflow-visible sm:-bottom-4 sm:h-5"
          >
            <motion.path
              d="M6 14 C 80 4, 150 22, 230 12 S 380 4, 450 14 S 500 18, 514 8"
              fill="none"
              stroke="#DC4A20"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.9, delay: 0.5, ease: EASE_OUT }}
            />
          </svg>
        </h2>

        <div className="relative mt-6 lg:mt-8">
          {/* Accent lines running behind the cards, drawn in from the centre */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-[7px]"
          >
            {LINE_OPACITIES.map((opacity, idx) => (
              <motion.span
                key={idx}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 1.1,
                  delay: Math.abs(idx - 5) * 0.05,
                  ease: EASE_OUT,
                }}
                className="block h-px w-full origin-center bg-[#DC4A20]"
                style={{ opacity }}
              />
            ))}
          </div>

          {/* Cards: swipeable row on phones and tablets, fanned out from lg up */}
          <div
            ref={trackRef}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-140px)] pt-16 pb-10 [scrollbar-width:none] lg:snap-none lg:items-start lg:justify-center lg:gap-0 lg:overflow-visible lg:px-4 lg:pt-20 lg:pb-16 [&::-webkit-scrollbar]:hidden"
          >
            {cards.map((item, idx) => {
              // Phones and tablets show every card in the swipe row; from lg up only this page's fan.
              const onPage = Math.floor(idx / FAN_SIZE) === page;
              const slot = idx % FAN_SIZE;
              const inFan = Math.min(FAN_SIZE, cards.length - page * FAN_SIZE);
              // Position from the middle of the fan: tilt outward and drop into an arc.
              const fromMid = slot - (inFan - 1) / 2;
              const theme = SLABS[idx % SLABS.length];
              const rider = RIDERS[slot];
              const fan = {
                "--fan-rot": `${fromMid * 6.5}deg`,
                "--fan-y": `${fromMid * fromMid * 11}px`,
                "--slab-accent": theme.accent,
              } as CSSProperties;
              const fanPose =
                "lg:translate-y-(--fan-y) lg:rotate-(--fan-rot) group-hover:-translate-y-4 group-hover:scale-[1.06] group-hover:rotate-0 group-focus-within:-translate-y-4 group-focus-within:scale-[1.06] group-focus-within:rotate-0";
              return (
                <motion.div
                  key={item.author}
                  initial={{ opacity: 0, x: -fromMid * 70, y: 50 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ type: "spring", stiffness: 120, damping: 15, delay: slot * 0.07 }}
                  whileHover={{
                    rotate: [0, -2.5, 2, -1, 0],
                    transition: { duration: 0.6, ease: "easeInOut" },
                  }}
                  style={{ ...fan, zIndex: slot + 1 }}
                  className={`group relative w-[280px] shrink-0 snap-center hover:!z-20 focus-within:!z-20 lg:w-[232px] xl:w-[262px] ${
                    slot > 0 ? "lg:-ml-5 xl:-ml-4" : ""
                  } ${onPage ? "" : "lg:hidden"}`}
                >
                  {/* Doodle riding the card's top edge; follows the card's pose and hops on hover. */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-10 transition-[translate,scale,rotate] duration-500 ease-out motion-reduce:transition-none ${fanPose}`}
                  >
                    <div
                      className={`absolute -top-[52px] transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-4 lg:-top-[56px] ${rider.box}`}
                    >
                      <rider.Doodle delay={idx * 0.45} className="h-full w-full" />
                    </div>
                  </div>

                  <figure
                    style={{ background: theme.bg, color: theme.fg }}
                    className={`relative flex h-[430px] flex-col items-center overflow-hidden rounded-[24px] border-[3px] border-[#141619] px-6 pt-8 pb-6 text-center shadow-[6px_8px_0_#141619] transition-[translate,scale,rotate,box-shadow] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:shadow-[12px_16px_0_#141619] motion-reduce:transition-none lg:h-[420px] lg:px-5 lg:pt-7 xl:h-[440px] xl:px-6 ${fanPose}`}
                  >
                    {/* Halftone dots in the corner, like a printed sticker */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 opacity-25"
                      style={{
                        backgroundImage: "radial-gradient(currentColor 2px, transparent 2.5px)",
                        backgroundSize: "11px 11px",
                        maskImage: "radial-gradient(circle at 100% 100%, black 30%, transparent 72%)",
                        WebkitMaskImage: "radial-gradient(circle at 100% 100%, black 30%, transparent 72%)",
                      }}
                    />
                    {/* Sparkle in the corner that spins on hover */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 40 40"
                      className="absolute top-3 right-3 h-7 w-7 transition-[rotate,scale] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 group-hover:rotate-[200deg]"
                    >
                      <path
                        d="M20 2 Q23 17 38 20 Q23 23 20 38 Q17 23 2 20 Q17 17 20 2 Z"
                        fill={theme.accent}
                        stroke="#141619"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {/* Sheen that sweeps across on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-[left] duration-1000 ease-out group-hover:left-[150%] motion-reduce:hidden"
                    />

                    <div className="relative h-[118px] w-[118px] shrink-0 rotate-[-4deg] rounded-full border-[3px] border-[#141619] bg-white shadow-[3px_4px_0_#141619] transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-[6deg] lg:h-[104px] lg:w-[104px] xl:h-[116px] xl:w-[116px]">
                      <div className="relative h-full w-full overflow-hidden rounded-full">
                        <Image
                          src={item.image}
                          alt={`${item.brand} logo`}
                          fill
                          sizes="120px"
                          className="object-contain p-4"
                          style={item.logoZoom ? { scale: item.logoZoom } : undefined}
                        />
                      </div>
                    </div>

                    <blockquote className="relative my-auto flex flex-col items-center gap-3 text-[18px] leading-[1.28] font-semibold tracking-[-0.02em] text-balance lg:gap-2 lg:text-[16px] xl:text-[17px]">
                      <QuoteGlyph color={theme.accent} />
                      <p>{item.quote}</p>
                    </blockquote>

                    <figcaption
                      className="relative flex w-full flex-col items-center border-t-2 border-dashed pt-4"
                      style={{ borderColor: `color-mix(in srgb, ${theme.fg} 35%, transparent)` }}
                    >
                      <p className="text-sm font-bold">{item.author}</p>
                      <p className="mt-0.5 text-xs opacity-75">{item.role}</p>
                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${item.website.replace(/^https?:\/\//, "")} (opens in a new tab)`}
                          className="group/link mt-2.5 inline-flex items-center gap-1 rounded-full border-2 border-current px-3 py-1 text-[11px] font-bold transition-colors hover:border-[#141619] hover:bg-(--slab-accent) hover:text-[#141619] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                        >
                          {item.website.replace(/^https?:\/\/(www\.)?/, "")}
                          <ArrowUpRight />
                        </a>
                      )}
                    </figcaption>
                  </figure>
                </motion.div>
              );
            })}
          </div>

          {/* Pager for the swipe row on phones */}
          {cards.length > 1 && (
            <div className="relative -mt-4 mb-4 flex justify-center gap-2 lg:hidden">
              {cards.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Show testimonial from ${item.author}`}
                  aria-current={idx === activeIdx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIdx
                      ? "w-6 bg-[#DC4A20]"
                      : "w-2 bg-slate-950/20 hover:bg-slate-950/40"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Pager for the fan (lg and up), only when there are more reviews than fit in one fan */}
          {pageCount > 1 && (
            <div className="relative -mt-4 mb-2 hidden items-center justify-center gap-4 lg:flex">
              <PagerButton direction="prev" onClick={() => goToPage(page - 1)} />
              <span className="font-caveat min-w-[64px] text-center text-xl text-[#141619]/70" aria-live="polite">
                {page + 1} / {pageCount}
              </span>
              <PagerButton direction="next" onClick={() => goToPage(page + 1)} />
            </div>
          )}
        </div>

        <dl className="mx-auto mt-6 flex max-w-[720px] flex-wrap items-start justify-center gap-3 px-4 text-center sm:gap-5">
          {stats.map((stat, idx) => {
            const sticker = STAT_STICKERS[idx % STAT_STICKERS.length];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24, scale: 0.6, rotate: sticker.tilt * 3 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: sticker.tilt }}
                whileHover={{
                  scale: 1.08,
                  rotate: [sticker.tilt, -sticker.tilt * 2, sticker.tilt * 1.5, sticker.tilt],
                  transition: { duration: 0.5 },
                }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: idx * 0.12 }}
                style={{ background: sticker.bg, color: sticker.fg }}
                className="flex min-w-[96px] flex-1 basis-0 flex-col-reverse rounded-2xl border-[3px] border-[#141619] px-3 py-3 shadow-[5px_6px_0_#141619] sm:min-w-[150px] sm:px-6 sm:py-4"
              >
                <dt className="mt-1 text-[11px] font-semibold opacity-80 sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-semibold tracking-[-0.03em] sm:text-[42px] sm:leading-none">
                  <StatFigure figure={stat.figure} />
                  <span className="ml-0.5 text-[0.55em]" style={{ color: sticker.suffix }}>
                    {stat.suffix}
                  </span>
                </dd>
              </motion.div>
            );
          })}
        </dl>
      </section>
    </MotionConfig>
  );
}
