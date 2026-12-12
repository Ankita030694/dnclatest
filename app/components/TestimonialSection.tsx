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

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
  website?: string;
  /** Brand colour used for the card's glow and accents. */
  accent?: string;
}

export interface TestimonialStat {
  figure: string;
  suffix: string;
  label: string;
}

const BRAND_ACCENT = "#DC4A20";

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They turned decades of industrial machinery expertise into a sharp, modern digital flagship.",
    author: "Mehul Chawla",
    role: "Founder, Xcel Stiro",
    image: "/Xcel%20logo%20image%202.webp",
    website: "https://www.xcelstiro.com",
    accent: "#E0532B",
  },
  {
    quote:
      "DesignnCode built our legal practice a digital presence rooted in clarity, trust, and speed.",
    author: "Adv. Anuj Anand Malik",
    role: "Founder, AMA Legal Solutions",
    image:
      "/LOGO%20DESIGNNCODE/WhatsApp_Image_2025-09-30_at_10.44.53_c9d9cf5d-removebg-preview%201.png",
    website: "https://www.amalegalsolutions.com",
    accent: "#C9A24A",
  },
  {
    quote:
      "They captured the warmth and vibrancy of our dining rooms in every single scroll.",
    author: "Dilpreen Kaur",
    role: "Founder, Delhi House Cafe",
    image:
      "/LOGO%20DESIGNNCODE/image_url__2Ftrans-removebg-preview%201.png",
    website: "https://www.delhihousecafe.com",
    accent: "#D9472F",
  },
];

const DEFAULT_STATS: TestimonialStat[] = [
  { figure: "100", suffix: "+", label: "Projects Delivered" },
  { figure: "50", suffix: "+", label: "Brands Trust Us" },
  { figure: "5.0", suffix: "★", label: "Google Rating" },
];

// Fan layout (md and up): left card tucks under the center, right card sits on top.
const CARD_LAYOUT = [
  {
    outer: "z-[1] md:mt-10 md:-mr-4 lg:-mr-2",
    inner: "md:-rotate-[13deg]",
    enterX: 90,
  },
  { outer: "z-[2]", inner: "", enterX: 0 },
  {
    outer: "z-[3] md:mt-6 md:-ml-4 lg:-ml-2",
    inner: "md:rotate-[9deg]",
    enterX: -90,
  },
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

interface TestimonialSectionProps {
  titleLines?: string[];
  testimonials?: Testimonial[];
  stats?: TestimonialStat[];
}

export default function TestimonialSection({
  titleLines = ["Where ambitious brands", "build their digital future"],
  testimonials = DEFAULT_TESTIMONIALS,
  stats = DEFAULT_STATS,
}: TestimonialSectionProps) {
  const cards = testimonials.slice(0, 3);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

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
        className="relative w-full overflow-hidden bg-[#FFFFFF] py-16 text-slate-950 sm:py-20"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-slate-950/10 bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-slate-700 uppercase shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC4A20] opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#DC4A20]" />
          </span>
          Client stories
        </motion.p>

        <h2 className="px-4 text-center text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.035em]">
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
        </h2>

        <div className="relative mt-6 md:mt-4">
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

          {/* Cards: swipeable row on phones, fanned out from md up */}
          <div
            ref={trackRef}
            className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-140px)] py-8 [scrollbar-width:none] md:snap-none md:items-start md:justify-center md:gap-0 md:overflow-visible md:px-0 md:py-14 [&::-webkit-scrollbar]:hidden"
          >
            {cards.map((item, idx) => {
              const layout = CARD_LAYOUT[idx];
              const accent = item.accent ?? BRAND_ACCENT;
              return (
                <motion.div
                  key={item.author}
                  initial={{ opacity: 0, x: layout.enterX, y: 40 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.08,
                    ease: EASE_OUT,
                  }}
                  className={`group relative w-[280px] shrink-0 snap-center focus-within:z-10 hover:z-10 md:w-[230px] lg:w-[300px] ${layout.outer}`}
                >
                  <figure
                    style={{ "--accent": accent } as CSSProperties}
                    className={`relative flex h-[440px] flex-col items-center overflow-hidden rounded-[20px] border-[3px] border-white bg-[#141619] px-6 pt-9 pb-6 text-center text-white shadow-[0_14px_40px_rgba(15,23,42,0.14)] transition-[transform,box-shadow] duration-500 ease-out group-focus-within:-translate-y-2 group-focus-within:scale-[1.04] group-focus-within:rotate-0 group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:rotate-0 group-hover:shadow-[0_28px_60px_-12px_color-mix(in_srgb,var(--accent)_45%,transparent)] motion-reduce:transition-none md:h-[400px] md:px-5 md:pt-7 lg:h-[460px] lg:px-7 lg:pt-10 ${layout.inner}`}
                  >
                    {/* Blurred backdrop of the same picture */}
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="300px"
                      className="scale-125 object-cover opacity-70 blur-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#141619]/55 via-[#141619]/80 to-[#141619]/95" />
                    {/* Brand-coloured glow that warms up on hover */}
                    <div
                      aria-hidden="true"
                      className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full opacity-35 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                      style={{ backgroundColor: accent }}
                    />
                    {/* Sheen that sweeps across on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-[left] duration-1000 ease-out group-hover:left-[150%] motion-reduce:hidden"
                    />

                    <div className="relative h-[148px] w-[148px] shrink-0 rounded-full bg-white p-1 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-105 md:h-[116px] md:w-[116px] lg:h-[156px] lg:w-[156px]">
                      <span
                        aria-hidden="true"
                        className="absolute -inset-[5px] rounded-full border opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                        style={{ borderColor: accent }}
                      />
                      <div className="relative h-full w-full overflow-hidden rounded-full">
                        <Image
                          src={item.image}
                          alt={`${item.role.split(",").pop()?.trim() ?? item.author} logo`}
                          fill
                          sizes="160px"
                          className="object-contain p-5 md:p-4 lg:p-5"
                        />
                      </div>
                    </div>

                    <blockquote className="relative my-auto flex flex-col items-center gap-3 text-[17px] leading-[1.32] font-medium tracking-[-0.02em] text-balance md:gap-2 md:text-[15px] lg:gap-3 lg:text-lg">
                      <QuoteGlyph color={accent} />
                      <p>{item.quote}</p>
                    </blockquote>

                    <figcaption className="relative flex w-full flex-col items-center border-t border-white/15 pt-4">
                      <p className="text-sm font-semibold">{item.author}</p>
                      <p className="mt-0.5 text-xs text-white/70">{item.role}</p>
                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${item.website.replace(/^https?:\/\//, "")} (opens in a new tab)`}
                          className="group/link mt-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/75 backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
            <div className="relative -mt-2 mb-4 flex justify-center gap-2 md:hidden">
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
        </div>

        <dl className="mx-auto mt-4 flex max-w-[640px] items-start justify-center divide-x divide-slate-950/10 px-4 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_OUT }}
              className="flex flex-1 flex-col-reverse px-2 sm:px-6"
            >
              <dt className="mt-1 text-xs text-slate-600 sm:text-sm">
                {stat.label}
              </dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em] sm:text-[42px] sm:leading-none">
                <StatFigure figure={stat.figure} />
                <span className="ml-0.5 text-[0.55em] text-[#DC4A20]">
                  {stat.suffix}
                </span>
              </dd>
            </motion.div>
          ))}
        </dl>
      </section>
    </MotionConfig>
  );
}
