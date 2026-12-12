/*
 * A shattered-glass overlay for the homepage logo punch.
 *
 * The crack pattern is generated once from a fixed seed (identical on server and
 * client, so hydration matches): jagged radial fractures leave the impact point,
 * fork into splinters, and are stitched together by concentric "spider-web"
 * rings. The glass facets between them catch light differently, the centre is
 * crushed, and a few chips fly off.
 *
 * Animation is driven by one CSS variable on the overlay, `--crack` (0..1):
 * fractures draw outward, rings appear only once the fractures have passed
 * their radius, and the chips fly out and fade. The page sets it every frame.
 */

const W = 1200;
const H = 800;
const CX = 600;
const CY = 400;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => Number(v.toFixed(1));
type Pt = [number, number];
const toPath = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join(" ");

const rand = seeded(20261212);
const RAYS = 15;
const REACH = 880;

// Radial fractures: jagged lines that drift a little as they travel outward.
const rays = Array.from({ length: RAYS }, (_, i) => {
  const base = (i / RAYS) * Math.PI * 2 + (rand() - 0.5) * 0.32;
  const reach = REACH * (0.55 + rand() * 0.45);
  const pts: Pt[] = [];
  let angle = base;
  const steps = 16;
  for (let s = 0; s <= steps; s++) {
    const r = 10 + (s / steps) ** 1.15 * reach;
    angle += (rand() - 0.5) * 0.09;
    pts.push([CX + Math.cos(angle) * r, CY + Math.sin(angle) * r]);
  }
  return { pts, reach, width: 1.4 + rand() * 1.5 };
});

// Splinters forking off the fractures.
const branches = rays.flatMap((ray) =>
  Array.from({ length: 2 }, () => {
    const at = 3 + Math.floor(rand() * (ray.pts.length - 6));
    const [x0, y0] = ray.pts[at];
    const [x1, y1] = ray.pts[at + 1];
    const dir = Math.atan2(y1 - y0, x1 - x0) + (rand() < 0.5 ? -1 : 1) * (0.45 + rand() * 0.5);
    const len = 40 + rand() * 120;
    const mid: Pt = [x0 + Math.cos(dir) * len * 0.5 + (rand() - 0.5) * 12, y0 + Math.sin(dir) * len * 0.5 + (rand() - 0.5) * 12];
    const end: Pt = [x0 + Math.cos(dir) * len, y0 + Math.sin(dir) * len];
    return { d: toPath([[x0, y0], mid, end]), start: Math.hypot(x0 - CX, y0 - CY) / REACH };
  }),
);

// Point on a fracture at a given distance from the centre.
function along(ray: (typeof rays)[number], radius: number): Pt | null {
  for (let i = 1; i < ray.pts.length; i++) {
    const [ax, ay] = ray.pts[i - 1];
    const [bx, by] = ray.pts[i];
    const ra = Math.hypot(ax - CX, ay - CY);
    const rb = Math.hypot(bx - CX, by - CY);
    if (radius >= ra && radius <= rb) {
      const t = (radius - ra) / Math.max(1, rb - ra);
      return [ax + (bx - ax) * t, ay + (by - ay) * t];
    }
  }
  return null;
}

// Spider-web rings: segments joining neighbouring fractures, sagging slightly inward.
const RING_RADII = [46, 104, 178, 270, 390];
const rings = RING_RADII.flatMap((radius, ringIdx) =>
  rays.flatMap((ray, i) => {
    // Outer rings are patchier, like real glass.
    if (rand() < ringIdx * 0.14) return [];
    const next = rays[(i + 1) % RAYS];
    const jitter = radius * (0.9 + rand() * 0.2);
    const a = along(ray, jitter);
    const b = along(next, radius * (0.9 + rand() * 0.2));
    if (!a || !b) return [];
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const sag = 0.9 + rand() * 0.06;
    const c: Pt = [CX + (mx - CX) * sag, CY + (my - CY) * sag];
    return [{ d: `M${n(a[0])} ${n(a[1])} Q${n(c[0])} ${n(c[1])} ${n(b[0])} ${n(b[1])}`, radius, ringIdx }];
  }),
);

// Glass facets between fractures and rings: each tilts and catches light differently.
const facets = RING_RADII.slice(0, 4).flatMap((radius, ringIdx) =>
  rays.flatMap((ray, i) => {
    if (rand() < 0.35) return [];
    const next = rays[(i + 1) % RAYS];
    const inner = ringIdx === 0 ? 12 : RING_RADII[ringIdx - 1];
    const p = [along(ray, inner), along(next, inner), along(next, radius), along(ray, radius)];
    if (p.some((q) => !q)) return [];
    const light = rand() < 0.5;
    return [{
      points: (p as Pt[]).map(([x, y]) => `${n(x)},${n(y)}`).join(" "),
      fill: light ? "#FFFFFF" : "#0F172A",
      opacity: n(light ? 0.45 + rand() * 0.4 : 0.012 + rand() * 0.03),
      radius,
    }];
  }),
);

// Chips knocked out of the centre.
const chips = Array.from({ length: 16 }, () => {
  const a = rand() * Math.PI * 2;
  const size = 3 + rand() * 7;
  const dist = 60 + rand() * 220;
  const r0 = rand() * 20;
  return {
    points: `0,${n(-size)} ${n(size * 0.9)},${n(size * 0.6)} ${n(-size * 0.7)},${n(size * 0.8)}`,
    x: n(CX + Math.cos(a) * r0),
    y: n(CY + Math.sin(a) * r0),
    dx: n(Math.cos(a) * dist),
    dy: n(Math.sin(a) * dist + 40),
    spin: Math.round((rand() - 0.5) * 540),
  };
});

// Appear once the fractures have travelled `start` (0..1 of the reach) from the centre.
const grow = (start: number, speed = 6) =>
  `calc(1 - clamp(0, (var(--crack, 0) * 1.15 - ${n(start)}) * ${speed}, 1))`;

export default function ScreenCrack() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id="crack-dent" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="14%" stopColor="#0F172A" stopOpacity="0.08" />
          <stop offset="45%" stopColor="#0F172A" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dent around the impact */}
      <circle cx={CX} cy={CY} r="420" fill="url(#crack-dent)" style={{ opacity: "var(--crack, 0)" }} />

      {/* Facets catching light */}
      <g style={{ mixBlendMode: "normal" }}>
        {facets.map((f, i) => (
          <polygon
            key={i}
            points={f.points}
            fill={f.fill}
            style={{ opacity: `calc(${f.opacity} * clamp(0, (var(--crack, 0) * 1.15 - ${n(f.radius / REACH)}) * 5, 1))` }}
          />
        ))}
      </g>

      {/* Light edge, offset down-right of every crack, so the cracks read as real breaks */}
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" transform="translate(1.4 1.6)" opacity="0.95">
        {rays.map((ray, i) => (
          <path key={i} d={toPath(ray.pts)} pathLength={1} strokeDasharray="1 1" strokeWidth={ray.width + 0.8} style={{ strokeDashoffset: `calc(1 - min(1, var(--crack, 0) * ${n(REACH / ray.reach)}))` }} />
        ))}
      </g>

      {/* Fractures: thick and dark at the impact, hairline at the tips */}
      <g fill="none" stroke="#0B1120" strokeLinecap="round" strokeLinejoin="round">
        {rays.map((ray, i) => (
          <g key={i}>
            <path d={toPath(ray.pts.slice(0, 7))} pathLength={1} strokeDasharray="1 1" strokeWidth={ray.width * 0.95} strokeOpacity="0.58" style={{ strokeDashoffset: grow(0, 9) }} />
            <path d={toPath(ray.pts)} pathLength={1} strokeDasharray="1 1" strokeWidth={ray.width * 0.55} strokeOpacity="0.5" style={{ strokeDashoffset: `calc(1 - min(1, var(--crack, 0) * ${n(REACH / ray.reach)}))` }} />
          </g>
        ))}
        {branches.map((b, i) => (
          <path key={i} d={b.d} pathLength={1} strokeDasharray="1 1" strokeWidth="0.9" strokeOpacity="0.42" style={{ strokeDashoffset: grow(b.start, 7) }} />
        ))}
        {rings.map((r, i) => (
          <path key={i} d={r.d} pathLength={1} strokeDasharray="1 1" strokeWidth={Math.max(0.6, 1.8 - r.ringIdx * 0.3)} strokeOpacity={n(0.55 - r.ringIdx * 0.07)} style={{ strokeDashoffset: grow(r.radius / REACH + 0.04, 8) }} />
        ))}
      </g>

      {/* Crushed centre */}
      <g style={{ opacity: "clamp(0, var(--crack, 0) * 6, 1)" }}>
        <circle cx={CX} cy={CY} r="16" fill="#FFFFFF" opacity="0.85" />
        <circle cx={CX} cy={CY} r="16" fill="none" stroke="#0B1120" strokeOpacity="0.55" strokeWidth="1.6" />
        <path d={`M${CX - 13} ${CY - 4} L${CX + 2} ${CY + 3} L${CX + 12} ${CY - 7} M${CX - 4} ${CY + 14} L${CX + 2} ${CY + 3} M${CX - 9} ${CY - 12} L${CX - 3} ${CY - 2}`} stroke="#0B1120" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
      </g>

      {/* Chips flying off, then gone */}
      <g fill="#0F172A">
        {chips.map((c, i) => (
          <polygon
            key={i}
            points={c.points}
            style={{
              transform: `translate(calc(${c.x}px + ${c.dx}px * var(--crack, 0)), calc(${c.y}px + ${c.dy}px * var(--crack, 0))) rotate(calc(${c.spin}deg * var(--crack, 0)))`,
              opacity: "calc(clamp(0, var(--crack, 0) * 10, 1) * (1 - var(--crack, 0)) * 0.45)",
            }}
          />
        ))}
      </g>
    </svg>
  );
}
