"use client";

import Link from "next/link";
import {
  animate,
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SHORTCUTS = [
  { href: "/", label: "Home", note: "Start from the top" },
  { href: "/work", label: "Work", note: "Things we've shipped" },
  { href: "/services", label: "Services", note: "What we do" },
  { href: "/about", label: "About", note: "Who we are" },
  { href: "/blogs", label: "Blogs", note: "What we think" },
  { href: "/contact", label: "Contact", note: "Say hello" },
];

type Phase = "lost" | "returning" | "fixed";

export default function NotFoundStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("lost");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Rolling: the ball turns as it travels sideways.
  const rotate = useTransform(x, (v) => v * 0.9);

  // Roll in from beyond the right edge of the screen.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    x.set(window.innerWidth);
    const controls = animate(x, 0, { duration: 1.4, ease: EASE });
    return () => controls.stop();
  }, [x]);

  const putZeroBack = () => {
    const slot = slotRef.current?.getBoundingClientRect();
    const ball = ballRef.current?.getBoundingClientRect();
    if (!slot || !ball || phase !== "lost") return;
    setPhase("returning");
    const dx = slot.left + slot.width / 2 - (ball.left + ball.width / 2);
    const dy = slot.top + slot.height / 2 - (ball.top + ball.height / 2);
    const spring = { type: "spring" as const, stiffness: 180, damping: 18 };
    animate(y, y.get() + dy, spring);
    animate(x, x.get() + dx, {
      ...spring,
      onComplete: () => setPhase("fixed"),
    });
  };

  const onDragEnd = () => {
    const slot = slotRef.current?.getBoundingClientRect();
    const ball = ballRef.current?.getBoundingClientRect();
    if (!slot || !ball) return;
    const distance = Math.hypot(
      slot.left + slot.width / 2 - (ball.left + ball.width / 2),
      slot.top + slot.height / 2 - (ball.top + ball.height / 2),
    );
    if (distance < slot.width * 0.6) putZeroBack();
  };

  const fixed = phase === "fixed";

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto w-full max-w-[1280px] overflow-x-clip px-4 pt-28 pb-16 sm:px-6 sm:pt-36 lg:px-10 lg:pb-24">
        <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] uppercase">
          <span className="inline-block h-2.5 w-2.5 bg-[#263BBF]" />
          Error 404 / Page not found
        </p>

        {/* The stage: 4 _ 4, with the zero rolling loose */}
        <div
          ref={stageRef}
          className="relative mt-4 pb-[0.55em] text-[clamp(8.5rem,30vw,24rem)] leading-[0.8] font-semibold tracking-[-0.07em] select-none"
        >
          <h1 className="flex items-end">
            <span aria-hidden="true">4</span>
            <span
              ref={slotRef}
              aria-hidden="true"
              className="relative mx-[0.04em] mb-[0.02em] inline-block h-[0.7em] w-[0.7em] shrink-0"
            >
              <span
                className={`absolute inset-0 rounded-full border-[0.035em] border-dashed border-[#111111] transition-opacity duration-300 ${
                  fixed ? "opacity-0" : "opacity-100"
                }`}
              />
              <AnimatePresence>
                {fixed && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-[#DC4A20]"
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  >
                    <span className="absolute top-[22%] left-[22%] h-[14%] w-[14%] rounded-full bg-[#F4F1EA]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span aria-hidden="true">4</span>
            <span className="sr-only">404: page not found</span>
          </h1>

          {!fixed && (
            <motion.div
              ref={ballRef}
              aria-hidden="true"
              drag={phase === "lost"}
              dragConstraints={stageRef}
              dragElastic={0.15}
              dragMomentum={false}
              onDragEnd={onDragEnd}
              whileDrag={{ scale: 1.06, cursor: "grabbing" }}
              style={{ x, y, rotate }}
              className="absolute right-[2%] bottom-0 h-[0.7em] w-[0.7em] cursor-grab touch-none rounded-full bg-[#DC4A20] sm:right-[6%]"
            >
              {/* A highlight so the roll reads as a roll */}
              <span className="absolute top-[22%] left-[22%] h-[14%] w-[14%] rounded-full bg-[#F4F1EA]" />
            </motion.div>
          )}

          {!fixed && phase === "lost" && (
            <motion.p
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="font-caveat absolute right-[calc(2%+0.75em)] bottom-[0.1em] text-[clamp(1.3rem,2.2vw,1.9rem)] leading-none tracking-normal text-[#263BBF] sm:right-[calc(6%+0.75em)]"
            >
              <svg
                viewBox="0 0 60 40"
                className="absolute -top-10 right-0 h-9 w-14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 36C18 34 34 26 52 8" />
                <path d="M42 7l10 1-2 10" />
              </svg>
              psst, drag me back
            </motion.p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-10 border-t-4 border-[#111111] pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={fixed ? "fixed" : "lost"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                  {fixed ? "Fixed it. Sort of." : "This page rolled away."}
                </h2>
                <p className="mt-3 max-w-md text-base leading-relaxed text-[#111111]/70">
                  {fixed
                    ? "The 404 is whole again, but the page you wanted still doesn't exist. These ones do."
                    : "The link may be mistyped, or the page has moved. Drag the zero back where it belongs, or take a shortcut."}
                </p>
              </motion.div>
            </AnimatePresence>

            {!fixed && (
              <button
                type="button"
                onClick={putZeroBack}
                disabled={phase !== "lost"}
                className="mt-6 cursor-pointer border-2 border-[#111111] px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#111111] hover:text-[#F4F1EA] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#263BBF] disabled:cursor-default"
              >
                Put the zero back for me
              </button>
            )}
          </div>

          <nav aria-label="Shortcuts" className="lg:col-span-7">
            <ul>
              {SHORTCUTS.map((item, idx) => (
                <li
                  key={item.href}
                  className="border-b-2 border-[#111111]/15 first:border-t-2 lg:first:border-t-0"
                >
                  <Link
                    href={item.href}
                    className="group relative flex items-center gap-5 overflow-hidden py-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#263BBF]"
                  >
                    {/* Flat orange wipe on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 origin-left scale-x-0 bg-[#DC4A20] transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="relative w-8 pl-2 text-xs font-bold tabular-nums text-[#111111]/45 transition-colors group-hover:text-[#F4F1EA]">
                      0{idx + 1}
                    </span>
                    <span className="relative text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-[#F4F1EA] sm:text-3xl">
                      {item.label}
                    </span>
                    <span className="relative ml-auto hidden text-sm text-[#111111]/55 transition-colors group-hover:text-[#F4F1EA] sm:block">
                      {item.note}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="relative mr-3 ml-auto h-4 w-4 shrink-0 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-[#F4F1EA] sm:ml-0"
                    >
                      <path
                        d="M2 8h11M9 4l4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </MotionConfig>
  );
}
