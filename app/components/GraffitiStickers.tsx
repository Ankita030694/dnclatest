"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/*
 * DesignnCode graffiti stickers: chunky retro lettering with an inked outline,
 * a 3D extrusion, drips and sparkles, drawn in the studio palette. Every
 * sticker is a 400 x 260 SVG so they can be swapped in the same spot.
 */

const INK = "#141619";
const ORANGE = "#DC4A20";
const FOREST = "#143728";
const BLUE = "#263BBF";
const LIME = "#D8E66B";
const YELLOW = "#FFD23F";
const PINK = "#F2A7C8";
const CREAM = "#EFECE4";

const GRAFFITI_FONT = "var(--font-shrikhand), 'Arial Black', sans-serif";

interface WordProps {
  text: string;
  x: number;
  y: number;
  /** Rendered width; the glyphs are stretched to fit so every word fills its slot. */
  width: number;
  size: number;
  fill: string;
  /** Lighter tone at the top of the letters. */
  shine: string;
  extrude: string;
  depth?: number;
  /** Direction of the 3D extrusion, per layer. */
  dx?: number;
  dy?: number;
}

/** Outlined, extruded word, stacked back to front like a spray-painted piece. */
function GraffitiWord({
  text,
  x,
  y,
  width,
  size,
  fill,
  shine,
  extrude,
  depth = 9,
  dx = 1.1,
  dy = 1.3,
}: WordProps) {
  const gradId = useId().replace(/:/g, "");
  const common = {
    x,
    y,
    textAnchor: "middle" as const,
    textLength: width,
    lengthAdjust: "spacingAndGlyphs" as const,
    fontSize: size,
    style: { fontFamily: GRAFFITI_FONT },
    strokeLinejoin: "round" as const,
    paintOrder: "stroke" as const,
  };
  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shine} />
          <stop offset="0.55" stopColor={fill} />
        </linearGradient>
      </defs>
      {/* Ink outline around the whole extrusion */}
      <text {...common} x={x + dx * depth} y={y + dy * depth} fill={INK} stroke={INK} strokeWidth={16}>
        {text}
      </text>
      {Array.from({ length: depth }, (_, i) => depth - i).map((step) => (
        <text
          key={step}
          {...common}
          x={x + dx * step}
          y={y + dy * step}
          fill={extrude}
          stroke={extrude}
          strokeWidth={8}
        >
          {text}
        </text>
      ))}
      {/* Face of the letters */}
      <text {...common} fill={`url(#${gradId})`} stroke={INK} strokeWidth={7}>
        {text}
      </text>
    </g>
  );
}

/** Four-point sparkle. */
function Sparkle({ x, y, r, fill = "#FFFFFF" }: { x: number; y: number; r: number; fill?: string }) {
  const k = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  );
}

/** A paint drip hanging from y, ending in a round drop. */
function Drip({ x, y, len, w, fill }: { x: number; y: number; len: number; w: number; fill: string }) {
  const h = w / 2;
  return (
    <path
      d={`M${x - h} ${y} V${y + len} a${h} ${h} 0 0 0 ${w} 0 V${y} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  );
}

/** Comic hatching lines, for the shadow side of a shape. */
function Hatch({ x, y, n, gap, len, angle = -35 }: { x: number; y: number; n: number; gap: number; len: number; angle?: number }) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`} stroke={INK} strokeWidth={3} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => (
        <line key={i} x1={x + i * gap} y1={y} x2={x + i * gap} y2={y + len} />
      ))}
    </g>
  );
}

function Sticker({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full overflow-visible" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** "Designn" in hot orange on a blue 3D block, crowned and dripping. */
export function DesignnSticker() {
  return (
    <Sticker label="Designn">
      <g transform="rotate(-7 200 130)">
        {/* Drips under the word */}
        <Drip x={112} y={156} len={46} w={16} fill={ORANGE} />
        <Drip x={236} y={158} len={62} w={14} fill={ORANGE} />
        <Drip x={300} y={156} len={34} w={12} fill={ORANGE} />
        <GraffitiWord
          text="Designn"
          x={196}
          y={162}
          width={330}
          size={104}
          fill={ORANGE}
          shine="#FF8A55"
          extrude={BLUE}
        />
        {/* Little crown on the D */}
        <path
          d="M52 70 L58 40 L72 58 L84 32 L94 58 L108 40 L110 72 Z"
          fill={YELLOW}
          stroke={INK}
          strokeWidth={4.5}
          strokeLinejoin="round"
          transform="translate(2 26) rotate(-14 80 56)"
        />
      </g>
      <Sparkle x={350} y={52} r={18} fill={YELLOW} />
      <Sparkle x={372} y={92} r={9} />
      <Sparkle x={34} y={198} r={12} fill={PINK} />
    </Sticker>
  );
}

/** "Code" in lime with forest-green depth, wrapped in pink braces. */
export function CodeSticker() {
  const reduce = useReducedMotion();
  return (
    <Sticker label="Code">
      <g transform="rotate(5 200 130)">
        <GraffitiWord text="{" x={38} y={170} width={46} size={128} fill={PINK} shine="#FFD3E6" extrude="#C2417A" depth={6} />
        <GraffitiWord text="}" x={360} y={170} width={46} size={128} fill={PINK} shine="#FFD3E6" extrude="#C2417A" depth={6} />
        <GraffitiWord
          text="Code"
          x={188}
          y={160}
          width={214}
          size={108}
          fill={LIME}
          shine="#F3FAB4"
          extrude={FOREST}
        />
        {/* Blinking text cursor */}
        <motion.rect
          x={312}
          y={96}
          width={12}
          height={66}
          rx={3}
          fill={ORANGE}
          stroke={INK}
          strokeWidth={3.5}
          animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.8, times: [0, 0.5, 0.5, 1], repeat: Infinity }}
        />
      </g>
      <Hatch x={86} y={206} n={6} gap={9} len={20} />
      <Sparkle x={354} y={44} r={14} fill={LIME} />
      <Sparkle x={40} y={56} r={10} fill={YELLOW} />
    </Sticker>
  );
}

/** "Ship it!" in yellow on a pink starburst. */
export function ShipItSticker() {
  // Starburst: alternating outer/inner points around the centre.
  const points = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = i % 2 === 0 ? 1 : 0.8;
    // Rounded so server and browser trig output render identical markup.
    const px = (200 + Math.cos(a) * 178 * r).toFixed(1);
    const py = (132 + Math.sin(a) * 112 * r).toFixed(1);
    return `${px},${py}`;
  }).join(" ");
  return (
    <Sticker label="Ship it!">
      <polygon points={points} fill={INK} transform="translate(8 10)" />
      <polygon points={points} fill={PINK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Hatch x={300} y={168} n={5} gap={10} len={26} angle={-30} />
      <g transform="rotate(-6 200 130)">
        <GraffitiWord
          text="Ship it!"
          x={194}
          y={160}
          width={290}
          size={92}
          fill={YELLOW}
          shine="#FFF1B0"
          extrude={ORANGE}
          depth={8}
        />
      </g>
      {/* Speed lines */}
      <g stroke={INK} strokeWidth={5} strokeLinecap="round">
        <line x1={8} y1={110} x2={40} y2={106} />
        <line x1={2} y1={134} x2={30} y2={132} />
        <line x1={10} y1={158} x2={38} y2={160} />
      </g>
      <Sparkle x={358} y={40} r={14} />
    </Sticker>
  );
}

/** "Pop!" bubble letters in pink with blue depth and a forest-green splat. */
export function PopSticker() {
  return (
    <Sticker label="Pop!">
      <path
        d="M78 70 C 92 26, 150 44, 172 30 C 204 8, 252 22, 262 52 C 300 40, 346 62, 334 104 C 374 124, 362 182, 318 188 C 312 230, 252 238, 226 214 C 196 246, 132 238, 122 204 C 78 214, 40 182, 58 148 C 18 124, 36 76, 78 70 Z"
        fill={FOREST}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <circle cx={360} cy={214} r={11} fill={FOREST} stroke={INK} strokeWidth={4} />
      <circle cx={34} cy={60} r={8} fill={FOREST} stroke={INK} strokeWidth={4} />
      <g transform="rotate(-8 200 130)">
        <GraffitiWord
          text="Pop!"
          x={198}
          y={168}
          width={222}
          size={116}
          fill={PINK}
          shine="#FFE0EE"
          extrude={BLUE}
        />
      </g>
      <Sparkle x={318} y={56} r={16} fill={YELLOW} />
      <Sparkle x={84} y={206} r={11} fill={CREAM} />
    </Sticker>
  );
}

const STICKERS = [DesignnSticker, CodeSticker, ShipItSticker, PopSticker];

/** Slaps the stickers down one after another in the same spot. */
export function GraffitiCycler({ interval = 420, className }: { interval?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setIdx((i) => (i + 1) % STICKERS.length), interval);
    return () => window.clearInterval(timer);
  }, [interval, reduce]);

  const Current = STICKERS[idx];
  // Each sticker lands at a slightly different tilt, like it was slapped on by hand.
  const tilt = [-4, 3, -2, 4][idx];

  return (
    <div className={`relative ${className ?? ""}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={idx}
          className="absolute inset-0"
          initial={reduce ? false : { scale: 0.45, rotate: tilt - 14, opacity: 0 }}
          animate={{ scale: 1, rotate: tilt, opacity: 1 }}
          exit={reduce ? undefined : { scale: 1.12, opacity: 0, transition: { duration: 0.14 } }}
          transition={{ type: "spring", stiffness: 520, damping: 17 }}
        >
          <Current />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
