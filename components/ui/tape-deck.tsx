"use client";

import { useEffect, useRef, useState } from "react";

const INK = "#0B0C0E";
const CREAM = "#F4EFE6";
const BLUE = "#2747D9";
const SCREEN = "#141416";

/* viewBox is 220 x 200. The deck body sits at the bottom, the tape above it. */
const EQ_BARS = 14;
const EQ_LEFT = 44;
const EQ_STEP = 9.5;
const EQ_BASE = 156;
const EQ_MAX = 16;

/** Cassette reel: hub with six teeth, spun by CSS while playing. */
function Reel({ cx, cy, r, hub }: { cx: number; cy: number; r: number; hub: string }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g className="tape-reel">
        <circle r={r} fill={INK} />
        {[0, 60, 120].map((a) => (
          <rect
            key={a}
            x={-r * 0.78}
            y={-r * 0.16}
            width={r * 1.56}
            height={r * 0.32}
            rx={r * 0.12}
            fill={hub}
            transform={`rotate(${a})`}
          />
        ))}
        <circle r={r * 0.28} fill={INK} />
      </g>
    </g>
  );
}

export interface TapeDeckProps {
  src: string;
  /** Printed on the cassette label. */
  label?: string;
  /** Printed on the deck. */
  brand?: string;
  className?: string;
}

/** A tape sticking out of a little deck. Click it: the tape drops in and `src` plays. */
export function TapeDeck({
  src,
  label = "SIDE A · FRED AGAIN",
  brand = "DesignnCode™",
  className,
}: TapeDeckProps) {
  const [playing, setPlaying] = useState(false);

  const songRef = useRef<HTMLAudioElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const barsRef = useRef<SVGGElement>(null);

  /** Needs a user gesture, so it runs on the first click. */
  const connectAnalyser = () => {
    const song = songRef.current;
    if (!song || ctxRef.current) return;
    try {
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.75;
      ctx.createMediaElementSource(song).connect(analyser).connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      /* no Web Audio: the song still plays, the meter runs on a fixed beat */
    }
  };

  const toggle = () => {
    const song = songRef.current;
    if (!song) return;
    if (!song.paused) {
      song.pause();
      return;
    }
    connectAnalyser();
    void ctxRef.current?.resume();
    song.play().catch(() => setPlaying(false));
  };

  // Level meter on the screen, driven by the real audio while playing.
  useEffect(() => {
    if (!playing) return;
    const bars = barsRef.current?.children;
    if (!bars) return;
    const bins = new Uint8Array(64);
    let raf = 0;
    const draw = (now: number) => {
      const analyser = analyserRef.current;
      if (analyser) analyser.getByteFrequencyData(bins);
      else
        for (let i = 0; i < bins.length; i++)
          bins[i] = 80 + 150 * Math.abs(Math.sin(now / 240 + i * 1.3));
      for (let i = 0; i < bars.length; i++) {
        const h = 2 + (bins[1 + i * 2] / 255) * EQ_MAX;
        bars[i].setAttribute("y", (EQ_BASE - h).toFixed(1));
        bars[i].setAttribute("height", h.toFixed(1));
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause music" : "Play music"}
        data-playing={playing}
        className="tape-deck group flex w-full cursor-pointer flex-col items-start outline-none [-webkit-tap-highlight-color:transparent] focus-visible:[&_.tape-bubble]:ring-2 focus-visible:[&_.tape-bubble]:ring-[#2747D9]"
      >
        <span className="tape-bubble ml-[6%] inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-[#0B0C0E] bg-[#F4EFE6] px-2.5 py-0.5 text-[10px] font-bold text-[#0B0C0E] shadow-[2px_3px_0_#0B0C0E] transition-transform duration-200 group-hover:-translate-y-0.5 group-active:translate-y-0.5 sm:px-3.5 sm:py-1 sm:text-sm max-sm:[@media(max-height:800px)]:hidden">
          {playing ? "Now spinning" : "Pop the tape in"} <span aria-hidden="true">♪</span>
        </span>

        <svg
          viewBox="0 0 220 200"
          aria-hidden="true"
          className="-mt-1 block h-auto w-full overflow-visible"
        >
          <defs>
            <clipPath id="tape-deck-screen">
              <rect x={36} y={106} width={148} height={56} rx={10} />
            </clipPath>
          </defs>

          {/* The tape: tilted and bobbing above the slot, drops in on play */}
          <g transform="translate(62 40)">
            <g className="tape-bob">
              <g className="tape-cassette">
                <rect x={0} y={0} width={100} height={64} rx={6} fill={CREAM} stroke={INK} strokeWidth={3.5} />
                <rect x={7} y={6} width={86} height={14} rx={2.5} fill={BLUE} />
                <text
                  x={50}
                  y={16.2}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize={7.6}
                  fontWeight={800}
                  letterSpacing={0.3}
                >
                  {label}
                </text>
                <rect x={20} y={25} width={60} height={22} rx={11} fill={CREAM} stroke={INK} strokeWidth={2.8} />
                <path d="M36 44 H64" stroke={INK} strokeWidth={2} />
                <Reel cx={36} cy={36} r={8} hub={CREAM} />
                <Reel cx={64} cy={36} r={8} hub={CREAM} />
                <path d="M24 64 L29 53 H71 L76 64" fill="none" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
              </g>
            </g>
          </g>

          {/* Deck body, with a hard offset shadow */}
          <rect x={26} y={98} width={180} height={98} rx={16} fill={INK} />
          <rect
            x={20}
            y={92}
            width={180}
            height={98}
            rx={16}
            fill={BLUE}
            stroke={INK}
            strokeWidth={4}
            className="tape-body"
          />
          <rect x={64} y={88} width={92} height={9} rx={4.5} fill={INK} />
          <circle cx={190} cy={101} r={3} fill="#7F95FF" />

          {/* Screen */}
          <rect x={36} y={106} width={148} height={56} rx={10} fill={SCREEN} stroke={INK} strokeWidth={3} />
          <g clipPath="url(#tape-deck-screen)">
            <text x={110} y={139} textAnchor="middle" fill="#7F95FF" fontSize={9} fontWeight={800} letterSpacing={1.6} className="tape-idle-text">
              INSERT TAPE
            </text>

            <g className="tape-window">
              <path d="M78 147 H142" stroke="#5A3A22" strokeWidth={5} />
              <circle cx={78} cy={130} r={19} fill="#5A3A22" />
              <circle cx={142} cy={130} r={13} fill="#5A3A22" />
              <Reel cx={78} cy={130} r={11} hub="#E8E2D6" />
              <Reel cx={142} cy={130} r={11} hub="#E8E2D6" />
              <g ref={barsRef} fill="#7F95FF">
                {Array.from({ length: EQ_BARS }, (_, i) => (
                  <rect key={i} x={EQ_LEFT + i * EQ_STEP} y={EQ_BASE - 2} width={5.5} height={2} rx={1.5} />
                ))}
              </g>
            </g>

            {/* Glare */}
            <path d="M36 106 H118 L36 122 Z" fill="#fff" opacity={0.92} />
            <path d="M74 112 L58 162" stroke="#fff" strokeOpacity={0.22} strokeWidth={7} strokeLinecap="round" />
          </g>

          {/* Brand and transport keys */}
          <text x={36} y={180} fill={CREAM} fontSize={11.5} fontWeight={800} fontStyle="italic">
            {brand}
          </text>
          {[146, 162, 178].map((x, i) => (
            <rect
              key={x}
              x={x - 6}
              y={169}
              width={14}
              height={13}
              rx={3}
              fill={CREAM}
              stroke={INK}
              strokeWidth={2.6}
              className={i === 1 ? "tape-key-play" : undefined}
            />
          ))}
        </svg>
      </button>

      <audio
        ref={songRef}
        src={src}
        loop
        preload="none"
        onPlay={() => {
          void ctxRef.current?.resume();
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
      />
    </div>
  );
}

export default TapeDeck;
