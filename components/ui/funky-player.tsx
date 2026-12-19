"use client";

import { useEffect, useRef, useState } from "react";

const INK = "#0B0C0E";
const CREAM = "#F4EFE6";
const YELLOW = "#E8BD24";
/** The body jumps to the next of these on a beat, every few seconds. */
const BODY_COLORS = ["#FF5FA8", "#FF6B2C", "#B7F23C", "#4CC9FF", "#A98BFF"];
const RAY_COLORS = ["#FFD02E", "#FF5FA8", "#4CC9FF", "#FF6B2C"];
const COLOR_HOLD_MS = 3200;

/* viewBox is 200 x 160; the body is drawn around its own 0,0. */
const CX = 100;
const CY = 90;
const BODY_RX = 46;
const BODY_RY = 42;
const BLOB_POINTS = 12;
const RAYS = 21;
const RAY_INNER = 64;
const RAY_MAX = 24;
const MOUTH_BARS = [-16, -8, 0, 8, 16];

/** Rays fan over the top of the body, from lower left to lower right. */
const rayAngle = (i: number) => ((165 + (210 * i) / (RAYS - 1)) * Math.PI) / 180;

/** Smooth closed outline; `bumps` pushes each point in or out. */
function blobPath(bumps: ArrayLike<number>) {
  const pts = Array.from({ length: BLOB_POINTS }, (_, i) => {
    const a = (i / BLOB_POINTS) * Math.PI * 2;
    const k = 1 + (bumps[i] ?? 0);
    return [Math.cos(a) * BODY_RX * k, Math.sin(a) * BODY_RY * k];
  });
  const at = (i: number) => pts[(i + BLOB_POINTS) % BLOB_POINTS];
  const n = (v: number) => v.toFixed(1);
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < BLOB_POINTS; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d + "Z";
}

const REST_PATH = blobPath([]);
const BAND = "M-46 -6 C-46 -62 46 -62 46 -6";

export interface FunkyPlayerProps {
  src: string;
  className?: string;
}

/** A blob in headphones. Click it to play `src`; it dances to the real audio. */
export function FunkyPlayer({ src, className }: FunkyPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [color, setColor] = useState(0);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const songRef = useRef<HTMLAudioElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const bodyRef = useRef<SVGGElement>(null);
  const haloRef = useRef<SVGPathElement>(null);
  const skinRef = useRef<SVGPathElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const raysRef = useRef<SVGGElement>(null);
  const mouthRef = useRef<SVGGElement>(null);
  const footLRef = useRef<SVGGElement>(null);
  const footRRef = useRef<SVGGElement>(null);

  /** Needs a user gesture, so it runs on the first click. */
  const connectAnalyser = () => {
    const song = songRef.current;
    if (!song || ctxRef.current) return;
    try {
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      ctx.createMediaElementSource(song).connect(analyser).connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      /* no Web Audio: the song still plays, the blob dances to a fixed beat */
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

  // Eyes follow the pointer while it is resting.
  useEffect(() => {
    if (playing) return;
    const look = (e: PointerEvent) => {
      const r = buttonRef.current?.getBoundingClientRect();
      if (!r || !pupilsRef.current) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const len = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, len / 120) * 4.5;
      pupilsRef.current.setAttribute(
        "transform",
        `translate(${((dx / len) * reach).toFixed(1)} ${((dy / len) * reach).toFixed(1)})`,
      );
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [playing]);

  // The dance. Runs while playing, then eases back to rest and stops.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bins = new Uint8Array(128);
    const bumps = new Float32Array(BLOB_POINTS);
    const rays = raysRef.current?.children;
    const bars = mouthRef.current?.children;
    let raf = 0;
    let last = performance.now();
    let energy = playing ? 0 : 1;
    let bassAvg = 0;
    let punch = 0;
    let beatAt = 0;
    let colorAt = last;
    let side = 1;
    let sway = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      energy += ((playing ? 1 : 0) - energy) * (1 - Math.exp(-dt * 7));

      const analyser = analyserRef.current;
      if (analyser) analyser.getByteFrequencyData(bins);
      else {
        const thump = Math.max(0, Math.sin((now / 1000) * Math.PI * 4));
        for (let i = 0; i < bins.length; i++)
          bins[i] = (90 + 110 * thump * Math.abs(Math.sin(i * 1.7 + now / 300))) * energy;
      }

      let bass = 0;
      for (let i = 1; i <= 4; i++) bass += bins[i] / 1020;
      bassAvg += (bass - bassAvg) * (1 - Math.exp(-dt * 2));
      if (playing && bass > 0.2 && bass > bassAvg * 1.08 && now - beatAt > 320) {
        beatAt = now;
        punch = 1;
        side = -side;
        if (now - colorAt > COLOR_HOLD_MS) {
          colorAt = now;
          setColor((c) => (c + 1) % BODY_COLORS.length);
        }
      }
      punch *= Math.exp(-dt * 7);
      sway += (side - sway) * (1 - Math.exp(-dt * 9));

      if (bars) {
        for (let i = 0; i < bars.length; i++) {
          const h = 2.5 + (bins[2 + i * 5] / 255) * 13 * energy;
          bars[i].setAttribute("y", (-h / 2).toFixed(1));
          bars[i].setAttribute("height", h.toFixed(1));
        }
      }

      if (!still) {
        for (let i = 0; i < BLOB_POINTS; i++) {
          const wave = Math.sin(now / 260 + i * 1.9) * 0.03;
          bumps[i] = (wave + (bins[3 + ((i * 5) % 24)] / 255) * 0.1) * energy;
        }
        const d = blobPath(bumps);
        haloRef.current?.setAttribute("d", d);
        skinRef.current?.setAttribute("d", d);

        const squash = punch * 0.12 * energy;
        bodyRef.current?.setAttribute(
          "transform",
          `translate(${(CX + sway * 4 * energy).toFixed(1)} ${(CY + punch * 5 * energy).toFixed(1)}) rotate(${(sway * 7 * energy).toFixed(1)}) scale(${(1 + squash).toFixed(3)} ${(1 - squash).toFixed(3)})`,
        );
        footLRef.current?.setAttribute(
          "transform",
          `translate(0 ${(-Math.max(0, sway) * 8 * energy).toFixed(1)})`,
        );
        footRRef.current?.setAttribute(
          "transform",
          `translate(0 ${(-Math.max(0, -sway) * 8 * energy).toFixed(1)})`,
        );
        if (rays) {
          const mid = (RAYS - 1) / 2;
          for (let i = 0; i < rays.length; i++) {
            const level = bins[2 + Math.round(Math.abs(i - mid) * 3)] / 255;
            const len = level * level * RAY_MAX * energy;
            const a = rayAngle(i);
            const r = RAY_INNER + len;
            rays[i].setAttribute("x2", (CX + Math.cos(a) * r).toFixed(1));
            rays[i].setAttribute("y2", (CY + Math.sin(a) * r).toFixed(1));
            (rays[i] as SVGLineElement).style.opacity = len > 1.5 ? "1" : "0";
          }
        }
      }

      if (playing || energy > 0.01) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div className={className}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Play music"
        data-playing={playing}
        className="funky-player group block w-full cursor-pointer rounded-3xl outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-[#E8BD24]"
      >
        <svg
          viewBox="0 0 200 160"
          aria-hidden="true"
          className="block h-auto w-full overflow-visible transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-active:scale-95"
        >
          {/* Sound burst */}
          <g ref={raysRef} strokeWidth={6} strokeLinecap="round">
            {Array.from({ length: RAYS }, (_, i) => {
              const a = rayAngle(i);
              const x = (CX + Math.cos(a) * RAY_INNER).toFixed(1);
              const y = (CY + Math.sin(a) * RAY_INNER).toFixed(1);
              return (
                <line
                  key={i}
                  x1={x}
                  y1={y}
                  x2={x}
                  y2={y}
                  stroke={RAY_COLORS[i % RAY_COLORS.length]}
                  style={{ opacity: 0 }}
                />
              );
            })}
          </g>

          {/* Sneakers */}
          {[
            { ref: footLRef, x: 80, flip: -1 },
            { ref: footRRef, x: 120, flip: 1 },
          ].map((f) => (
            <g key={f.x} ref={f.ref}>
              <g transform={`translate(${f.x} 140) scale(${f.flip} 1)`} strokeLinejoin="round">
                <path d="M-8 -12 H5 Q8 -3 17 -1 Q21 1 20 8 H-8 Z" fill={CREAM} stroke={CREAM} strokeWidth={11} />
                <path d="M-8 -12 H5 Q8 -3 17 -1 Q21 1 20 8 H-8 Z" fill="#E52421" stroke={INK} strokeWidth={4} />
                <path d="M-8 5.5 H20" stroke={CREAM} strokeWidth={3.4} />
              </g>
            </g>
          ))}

          <g ref={bodyRef} transform={`translate(${CX} ${CY})`}>
            <g className="funky-breathe">
              {/* White sticker edge, so it reads on dark and light pages */}
              <g fill={CREAM} stroke={CREAM} strokeLinejoin="round" strokeLinecap="round">
                <path ref={haloRef} d={REST_PATH} strokeWidth={12} />
                <path d={BAND} fill="none" strokeWidth={17} />
                <rect x={-60} y={-18} width={20} height={34} rx={9} strokeWidth={12} />
                <rect x={40} y={-18} width={20} height={34} rx={9} strokeWidth={12} />
              </g>

              <path
                ref={skinRef}
                d={REST_PATH}
                fill={BODY_COLORS[color]}
                stroke={INK}
                strokeWidth={4}
                style={{ transition: "fill 350ms" }}
              />
              <path d="M-31 14 Q-25 29 -10 34" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={4.5} strokeLinecap="round" />

              {/* Headphones */}
              <path d={BAND} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
              <path d={BAND} fill="none" stroke={YELLOW} strokeWidth={4} strokeLinecap="round" />
              {[-60, 40].map((x) => (
                <g key={x}>
                  <rect x={x} y={-18} width={20} height={34} rx={9} fill={YELLOW} stroke={INK} strokeWidth={4} />
                  <path d={`M${x + 10} -8 V6`} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
                </g>
              ))}

              {/* Eyes */}
              <g className="funky-blink">
                <circle cx={-14} cy={-8} r={11.5} fill="#fff" stroke={INK} strokeWidth={3.5} />
                <circle cx={14} cy={-8} r={11.5} fill="#fff" stroke={INK} strokeWidth={3.5} />
                <g ref={pupilsRef} fill={INK}>
                  <circle cx={-14} cy={-8} r={5.2} />
                  <circle cx={14} cy={-8} r={5.2} />
                </g>
              </g>

              {/* Smile at rest, equaliser grin while playing */}
              <path
                d="M-11 14 Q0 25 11 14"
                fill="none"
                stroke={INK}
                strokeWidth={4}
                strokeLinecap="round"
                style={{ opacity: playing ? 0 : 1, transition: "opacity 150ms" }}
              />
              <g transform="translate(0 19)" style={{ opacity: playing ? 1 : 0, transition: "opacity 150ms" }}>
                <rect x={-23} y={-10} width={46} height={20} rx={9} fill={INK} />
                <g ref={mouthRef}>
                  {MOUTH_BARS.map((x, i) => (
                    <rect key={x} x={x - 2.5} y={-1.25} width={5} height={2.5} rx={1.5} fill={RAY_COLORS[i % RAY_COLORS.length]} />
                  ))}
                </g>
              </g>

              {/* Shades drop in on play */}
              <g className="funky-shades">
                <path
                  d="M-34 -20 H34 L31 -7 Q28 4 17 4 Q6 4 3 -8 H-3 Q-6 4 -17 4 Q-28 4 -31 -7 Z"
                  fill={INK}
                  stroke={INK}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <path d="M-25 -14 L-17 -3 M-18 -14 L-13 -7 M10 -14 L18 -3 M17 -14 L22 -7" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" opacity={0.85} />
              </g>
            </g>
          </g>

          {/* Notes float off while playing */}
          {[
            { x: 34, y: 46, c: "#FF5FA8", delay: "0s" },
            { x: 164, y: 40, c: "#4CC9FF", delay: "0.8s" },
            { x: 176, y: 74, c: "#FFD02E", delay: "1.6s" },
          ].map((n) => (
            <g key={n.x} transform={`translate(${n.x} ${n.y})`}>
              <g className="funky-note" style={{ animationDelay: n.delay }}>
                <path
                  d="M-5 8 V-9 L9 -12 V5"
                  fill="none"
                  stroke={INK}
                  strokeWidth={7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx={-8} cy={8} r={6} fill={INK} />
                <circle cx={6} cy={5} r={6} fill={INK} />
                <path d="M-5 8 V-9 L9 -12 V5" fill="none" stroke={n.c} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={-8} cy={8} r={4} fill={n.c} />
                <circle cx={6} cy={5} r={4} fill={n.c} />
              </g>
            </g>
          ))}

          {/* Play / pause badge */}
          <g transform="translate(160 128)">
            <circle r={21} fill={CREAM} />
            <circle r={17} fill={YELLOW} stroke={INK} strokeWidth={4} />
            <path
              d={playing ? "M-4 -6 V6 M4 -6 V6" : "M-4 -7 L7 0 L-4 7 Z"}
              fill={INK}
              stroke={INK}
              strokeWidth={playing ? 4.5 : 2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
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

export default FunkyPlayer;
