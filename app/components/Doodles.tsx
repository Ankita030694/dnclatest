"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/*
 * The studio's doodle crew: small, flat, hand-made-feeling creatures in the
 * site palette. Each one bobs, blinks and follows the pointer with its eyes.
 * Every creature is an SVG standing on the bottom edge of its viewBox, so a
 * row of them lines up on the same "floor".
 */

const INK = "#141619";

/** Moves every [data-pupil] inside the container toward the pointer. */
function useEyeTracking(maxReach: number) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const look = (e: PointerEvent) => {
      ref.current?.querySelectorAll<SVGElement>("[data-eye]").forEach((eye) => {
        const r = eye.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        // Reach is in viewBox units, converted to screen pixels for this eye.
        const scale = r.width / Number(eye.dataset.size || 1);
        const reach = Math.min(maxReach, d * 0.05) * scale;
        eye
          .querySelector<SVGElement>("[data-pupil]")
          ?.style.setProperty("transform", `translate(${(dx / d) * reach}px, ${(dy / d) * reach}px)`);
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [maxReach]);
  return ref;
}

function Eye({
  cx,
  cy,
  r,
  pupil,
  blinkDelay = 0,
}: {
  cx: number;
  cy: number;
  r: number;
  pupil: number;
  blinkDelay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.g
      data-eye
      data-size={r * 2}
      style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
      animate={reduce ? undefined : { scaleY: [1, 1, 0.08, 1] }}
      transition={{ duration: 4.2, times: [0, 0.93, 0.96, 1], repeat: Infinity, delay: blinkDelay }}
    >
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" />
      <circle
        data-pupil
        cx={cx}
        cy={cy}
        r={pupil}
        fill={INK}
        style={{ transition: "transform 140ms ease-out" }}
      />
    </motion.g>
  );
}

/** Wobbly, furry edge for the fluffy creatures. */
function Fur({ id }: { id: string }) {
  return (
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="7" />
    </filter>
  );
}

interface CreatureProps {
  className?: string;
  /** Seconds; staggers bobbing/blinking so a crew does not move in unison. */
  delay?: number;
  title?: string;
}

function Creature({
  viewBox,
  className,
  delay = 0,
  bob = 4,
  children,
  title,
}: CreatureProps & { viewBox: string; bob?: number; children: (ref: string) => ReactNode }) {
  const ref = useEyeTracking(5);
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  return (
    <motion.svg
      ref={ref}
      viewBox={viewBox}
      className={`overflow-visible ${className ?? ""}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      animate={reduce ? undefined : { y: [0, -bob, 0] }}
      transition={{ duration: 2.4 + (delay % 1), repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children(uid)}
    </motion.svg>
  );
}

/** Pink fluffball with tiny feet. */
export function Puff(props: CreatureProps) {
  return (
    <Creature viewBox="0 0 120 120" {...props}>
      {(id) => (
        <>
          <defs>
            <Fur id={`${id}-fur`} />
          </defs>
          <ellipse cx="44" cy="114" rx="11" ry="6" fill="#C2417A" />
          <ellipse cx="76" cy="114" rx="11" ry="6" fill="#C2417A" />
          <circle cx="60" cy="66" r="46" fill="#F2A7C8" filter={`url(#${id}-fur)`} />
          <ellipse cx="34" cy="80" rx="7" ry="4" fill="#E86FA3" opacity="0.7" />
          <ellipse cx="86" cy="80" rx="7" ry="4" fill="#E86FA3" opacity="0.7" />
          <Eye cx={45} cy={62} r={12} pupil={5.5} blinkDelay={(props.delay ?? 0) + 0.3} />
          <Eye cx={75} cy={62} r={12} pupil={5.5} blinkDelay={(props.delay ?? 0) + 0.3} />
          <ellipse cx="60" cy="84" rx="5" ry="6" fill={INK} />
        </>
      )}
    </Creature>
  );
}

/** Tall lime noodle with one eye up on a stalk and waving arms. */
export function Noodle(props: CreatureProps) {
  const reduce = useReducedMotion();
  return (
    <Creature viewBox="0 0 120 170" bob={3} {...props}>
      {() => (
        <>
          <path d="M60 46 C 58 34, 64 26, 60 16" stroke="#B6C44A" strokeWidth="6" strokeLinecap="round" fill="none" />
          <motion.path
            d="M40 92 C 26 86, 20 74, 14 62"
            stroke="#B6C44A"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            style={{ transformBox: "view-box", transformOrigin: "40px 92px" }}
            animate={reduce ? undefined : { rotate: [0, -22, 0, -12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.4 }}
          />
          <path d="M80 96 C 92 102, 98 112, 102 122" stroke="#B6C44A" strokeWidth="7" strokeLinecap="round" fill="none" />
          <rect x="38" y="44" width="44" height="122" rx="22" fill="#D8E66B" />
          <Eye cx={60} cy={13} r={13} pupil={6} blinkDelay={(props.delay ?? 0) + 1.1} />
          <path d="M50 76 q10 9 20 0" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="52" cy="112" r="3" fill="#B6C44A" />
          <circle cx="66" cy="128" r="4" fill="#B6C44A" />
          <circle cx="56" cy="146" r="2.5" fill="#B6C44A" />
        </>
      )}
    </Creature>
  );
}

/** Blue box with a toothy grin. */
export function Blocky(props: CreatureProps) {
  return (
    <Creature viewBox="0 0 120 130" bob={2.5} {...props}>
      {() => (
        <>
          <rect x="34" y="112" width="14" height="16" rx="5" fill="#1B2C96" />
          <rect x="72" y="112" width="14" height="16" rx="5" fill="#1B2C96" />
          <rect x="14" y="28" width="92" height="88" rx="20" fill="#263BBF" />
          <rect x="14" y="28" width="92" height="20" rx="10" fill="#3B52D9" />
          <Eye cx={42} cy={62} r={13} pupil={6} blinkDelay={(props.delay ?? 0) + 2} />
          <Eye cx={78} cy={62} r={13} pupil={6} blinkDelay={(props.delay ?? 0) + 2} />
          <path d="M34 88 h52 v8 a10 10 0 0 1 -10 10 h-32 a10 10 0 0 1 -10 -10 Z" fill={INK} />
          <path d="M38 88 l5 7 l5 -7 l5 7 l5 -7 l5 7 l5 -7 l5 7 l5 -7 l5 7 l2 -7" fill="#FFFFFF" />
        </>
      )}
    </Creature>
  );
}

/** Orange bug with springy antennae. */
export function Zip(props: CreatureProps) {
  const reduce = useReducedMotion();
  return (
    <Creature viewBox="0 0 120 120" bob={5} {...props}>
      {() => (
        <>
          {[-1, 1].map((side) => (
            <motion.g
              key={side}
              style={{ transformBox: "view-box", transformOrigin: `${60 + side * 8}px 46px` }}
              animate={reduce ? undefined : { rotate: [0, side * 14, 0, side * -6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.6, delay: side > 0 ? 0.15 : 0 }}
            >
              <path
                d={`M${60 + side * 8} 46 C ${60 + side * 12} 30, ${60 + side * 24} 22, ${60 + side * 28} 12`}
                stroke={INK}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx={60 + side * 28} cy="11" r="7" fill="#FFD23F" />
            </motion.g>
          ))}
          <path d="M44 104 l-8 12 M76 104 l8 12 M54 108 l-2 10 M66 108 l2 10" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="94" rx="30" ry="18" fill="#A82F10" />
          <circle cx="60" cy="66" r="26" fill="#CF3F18" />
          <Eye cx={50} cy={64} r={9} pupil={4.5} blinkDelay={(props.delay ?? 0) + 0.7} />
          <Eye cx={70} cy={64} r={9} pupil={4.5} blinkDelay={(props.delay ?? 0) + 0.7} />
          <path d="M54 80 q6 5 12 0" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}
    </Creature>
  );
}

/** Mossy green fuzzball with a swaying sprout. */
export function Moss(props: CreatureProps) {
  const reduce = useReducedMotion();
  return (
    <Creature viewBox="0 0 120 130" bob={3} {...props}>
      {(id) => (
        <>
          <defs>
            <Fur id={`${id}-fur`} />
          </defs>
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "60px 40px" }}
            animate={reduce ? undefined : { rotate: [-10, 10, -10] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M60 40 V18" stroke="#6E8B2E" strokeWidth="5" strokeLinecap="round" />
            <path d="M60 22 C 48 8, 34 12, 32 18 C 42 24, 54 26, 60 22 Z" fill="#D8E66B" />
            <path d="M60 18 C 70 4, 84 6, 88 12 C 78 20, 66 22, 60 18 Z" fill="#D8E66B" />
          </motion.g>
          <ellipse cx="60" cy="84" rx="50" ry="44" fill="#1F5A3A" filter={`url(#${id}-fur)`} />
          <Eye cx={44} cy={80} r={11} pupil={5} blinkDelay={(props.delay ?? 0) + 1.6} />
          <Eye cx={76} cy={80} r={11} pupil={5} blinkDelay={(props.delay ?? 0) + 1.6} />
          <path d="M52 102 q8 6 16 0" stroke="#0E2A1B" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      )}
    </Creature>
  );
}

/** Yellow star buddy. */
export function Sunny(props: CreatureProps) {
  return (
    <Creature viewBox="0 0 120 120" bob={6} {...props}>
      {() => (
        <>
          <path
            d="M60 6 L73 40 L110 42 L81 64 L92 100 L60 80 L28 100 L39 64 L10 42 L47 40 Z"
            fill="#FFD23F"
            stroke="#E8B20F"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <Eye cx={50} cy={54} r={8} pupil={4} blinkDelay={(props.delay ?? 0) + 2.4} />
          <Eye cx={70} cy={54} r={8} pupil={4} blinkDelay={(props.delay ?? 0) + 2.4} />
          <path d="M53 68 q7 6 14 0" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}
    </Creature>
  );
}

/**
 * Blue blob that sits on a ledge, hands gripping the edge and legs dangling.
 * The ledge is at y=96 of the 150-unit viewBox: align that line with the edge.
 */
export function Perch(props: CreatureProps) {
  const reduce = useReducedMotion();
  return (
    <Creature viewBox="0 0 120 150" bob={0} {...props}>
      {() => (
        <>
          {[
            { x: 46, swing: [8, -14, 8], delay: 0 },
            { x: 74, swing: [-14, 8, -14], delay: 0 },
          ].map((leg) => (
            <motion.g
              key={leg.x}
              style={{ transformBox: "view-box", transformOrigin: `${leg.x}px 94px` }}
              animate={reduce ? undefined : { rotate: leg.swing }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d={`M${leg.x} 94 V132`} stroke="#1B2C96" strokeWidth="9" strokeLinecap="round" />
              <ellipse cx={leg.x + 3} cy="136" rx="9" ry="6" fill={INK} />
            </motion.g>
          ))}
          <rect x="20" y="22" width="80" height="78" rx="30" fill="#263BBF" />
          <rect x="20" y="22" width="80" height="22" rx="11" fill="#3B52D9" />
          <ellipse cx="18" cy="96" rx="8" ry="6" fill="#1B2C96" />
          <ellipse cx="102" cy="96" rx="8" ry="6" fill="#1B2C96" />
          <Eye cx={47} cy={58} r={11} pupil={5} blinkDelay={(props.delay ?? 0) + 1.3} />
          <Eye cx={73} cy={58} r={11} pupil={5} blinkDelay={(props.delay ?? 0) + 1.3} />
          <path d="M52 78 q8 7 16 0" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      )}
    </Creature>
  );
}
