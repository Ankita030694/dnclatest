import type { ReactNode } from "react";
import type { ServiceDetail } from "../lib/services";

/*
 * Hand-built UI illustrations for the service detail pages, one per service,
 * drawn in HTML/CSS instead of stock photos. Every size is in container
 * query units (cqw), so the whole scene scales with the banner's width.
 * The scene is designed for a 25:10 frame and sits centred in taller frames.
 */

const INK = "#141619";

function Browser({
  url,
  className = "",
  dark = false,
  children,
}: {
  url: string;
  className?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute overflow-hidden rounded-[1.1cqw] shadow-[0_2cqw_4cqw_-1cqw_rgba(0,0,0,0.35)] ${
        dark ? "bg-[#0F1720]" : "bg-white"
      } ${className}`}
    >
      <div
        className={`flex h-[2.4cqw] items-center gap-[0.5cqw] px-[1cqw] ${
          dark ? "bg-[#18222D]" : "border-b border-slate-200 bg-[#F4F4F2]"
        }`}
      >
        <span className="h-[0.7cqw] w-[0.7cqw] rounded-full bg-[#FF5F57]" />
        <span className="h-[0.7cqw] w-[0.7cqw] rounded-full bg-[#FEBC2E]" />
        <span className="h-[0.7cqw] w-[0.7cqw] rounded-full bg-[#28C840]" />
        <span
          className={`mx-auto rounded-full px-[1.6cqw] py-[0.2cqw] text-[0.85cqw] ${
            dark ? "bg-[#0F1720] text-slate-400" : "bg-white text-slate-500"
          }`}
        >
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Small floating card with a soft shadow. */
function Float({
  className = "",
  slow = false,
  children,
}: {
  className?: string;
  slow?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute ${slow ? "svc-float-slow" : "svc-float"} rounded-[0.9cqw] bg-white shadow-[0_1.6cqw_3cqw_-1cqw_rgba(0,0,0,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}

function Line({ w, className = "bg-slate-200" }: { w: string; className?: string }) {
  return <span className={`block h-[0.6cqw] rounded-full ${className}`} style={{ width: w }} />;
}

/* ------------------------------------------------------------------ */
/* 01 Shopify: storefront + cart drawer + order toast                  */
/* ------------------------------------------------------------------ */
function ShopifyScene() {
  const products = [
    { name: "Linen Overshirt", price: "₹2,499", tone: "#F2A7C8" },
    { name: "Canvas Tote", price: "₹999", tone: "#D8E66B" },
    { name: "Studio Sneaker", price: "₹3,299", tone: "#FFD23F" },
  ];
  return (
    <>
      <Browser url="yourbrand.store" className="top-1/2 left-[17cqw] w-[54cqw] -translate-y-1/2">
        <div className="flex items-center justify-between px-[1.6cqw] py-[1cqw]">
          <span className="text-[1.2cqw] font-black tracking-[-0.04em] text-[#263BBF]">BLOOM&amp;CO.</span>
          <span className="flex gap-[1.4cqw] text-[0.85cqw] font-medium text-slate-500">
            <span className="text-slate-900">New In</span>
            <span>Men</span>
            <span>Women</span>
            <span>Sale</span>
          </span>
          <span className="relative grid h-[1.8cqw] w-[1.8cqw] place-items-center rounded-full bg-slate-100 text-[0.9cqw]">
            <svg viewBox="0 0 24 24" className="h-[1cqw] w-[1cqw]" fill="none" stroke="#141619" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="absolute -top-[0.3cqw] -right-[0.3cqw] grid h-[1cqw] w-[1cqw] place-items-center rounded-full bg-[#DC4A20] text-[0.6cqw] font-bold text-white">
              2
            </span>
          </span>
        </div>
        <div className="mx-[1.6cqw] flex items-center justify-between overflow-hidden rounded-[0.8cqw] bg-[#263BBF] px-[2cqw] py-[1.6cqw]">
          <div>
            <p className="text-[0.75cqw] font-bold tracking-[0.15em] text-[#FFD23F] uppercase">Summer Drop</p>
            <p className="mt-[0.3cqw] text-[2cqw] leading-none font-semibold tracking-[-0.03em] text-white">
              Made to be worn.
            </p>
            <span className="mt-[0.9cqw] inline-block rounded-full bg-white px-[1.1cqw] py-[0.4cqw] text-[0.8cqw] font-semibold text-[#141619]">
              Shop the collection
            </span>
          </div>
          <div className="relative h-[6cqw] w-[6cqw]">
            <span className="absolute inset-0 rounded-full bg-[#FFD23F]" />
            <span className="absolute top-[1.2cqw] left-[1.2cqw] h-[3.6cqw] w-[3.6cqw] rotate-12 rounded-[0.6cqw] bg-[#F2A7C8]" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[1cqw] px-[1.6cqw] pt-[1.2cqw] pb-[1.6cqw]">
          {products.map((p, i) => (
            <div key={p.name}>
              <div className="relative h-[6.4cqw] overflow-hidden rounded-[0.6cqw]" style={{ background: p.tone }}>
                <span className="absolute bottom-[0.8cqw] left-1/2 h-[3.4cqw] w-[3.4cqw] -translate-x-1/2 rounded-[0.5cqw] bg-white/55" />
                {i === 0 && (
                  <span className="absolute top-[0.5cqw] left-[0.5cqw] rounded-full bg-[#141619] px-[0.6cqw] py-[0.15cqw] text-[0.6cqw] font-bold text-white">
                    -20%
                  </span>
                )}
              </div>
              <p className="mt-[0.5cqw] text-[0.8cqw] font-semibold text-slate-900">{p.name}</p>
              <p className="text-[0.75cqw] text-slate-500">{p.price}</p>
            </div>
          ))}
        </div>
      </Browser>

      <Float className="top-[12%] right-[5cqw] w-[21cqw] p-[1.2cqw]">
        <p className="text-[0.95cqw] font-semibold text-slate-900">Your cart (2)</p>
        {[
          { n: "Linen Overshirt", p: "₹1,999", t: "#F2A7C8" },
          { n: "Canvas Tote", p: "₹999", t: "#D8E66B" },
        ].map((item) => (
          <div key={item.n} className="mt-[0.8cqw] flex items-center gap-[0.7cqw]">
            <span className="h-[2.4cqw] w-[2.4cqw] rounded-[0.4cqw]" style={{ background: item.t }} />
            <span className="flex-1 text-[0.78cqw] text-slate-700">{item.n}</span>
            <span className="text-[0.78cqw] font-semibold text-slate-900">{item.p}</span>
          </div>
        ))}
        <p className="mt-[1cqw] text-[0.7cqw] text-slate-500">₹502 away from free shipping</p>
        <div className="mt-[0.4cqw] h-[0.5cqw] overflow-hidden rounded-full bg-slate-100">
          <span className="svc-progress block h-full rounded-full bg-[#263BBF]" style={{ width: "82%" }} />
        </div>
        <span className="mt-[1cqw] block rounded-[0.5cqw] bg-[#141619] py-[0.6cqw] text-center text-[0.8cqw] font-semibold text-white">
          Checkout · ₹2,998
        </span>
      </Float>

      <Float slow className="bottom-[12%] left-[4cqw] flex items-center gap-[0.8cqw] rounded-full px-[1.2cqw] py-[0.8cqw]">
        <span className="relative grid h-[1.8cqw] w-[1.8cqw] place-items-center rounded-full bg-[#22C55E] text-[0.9cqw] text-white">
          <span className="svc-ping absolute inset-0 rounded-full bg-[#22C55E]" />
          <span className="relative">✓</span>
        </span>
        <span>
          <span className="block text-[0.85cqw] font-semibold text-slate-900">New order #1042</span>
          <span className="block text-[0.7cqw] text-slate-500">Paid via UPI · just now</span>
        </span>
      </Float>

      <Float className="top-[10%] left-[5cqw] rounded-full px-[1.1cqw] py-[0.6cqw] text-[0.8cqw] font-semibold text-[#263BBF]">
        ⚡ Loads in 1.2s
      </Float>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 02 WordPress: block editor + inserter + SEO panel                    */
/* ------------------------------------------------------------------ */
function WordPressScene() {
  const menu = ["Dashboard", "Posts", "Pages", "Media", "Services", "Settings"];
  const blocks = [
    { g: "H", l: "Heading" },
    { g: "¶", l: "Paragraph" },
    { g: "▣", l: "Image" },
    { g: "⊞", l: "Columns" },
    { g: "❝", l: "Quote" },
    { g: "◉", l: "Button" },
  ];
  return (
    <>
      <Browser url="yoursite.com/wp-admin" className="top-1/2 left-[14cqw] w-[56cqw] -translate-y-1/2">
        <div className="flex">
          <div className="w-[10cqw] shrink-0 bg-[#1D2327] py-[1cqw]">
            <span className="mb-[0.8cqw] block px-[1cqw] text-[1cqw] font-black text-white">W</span>
            {menu.map((m) => (
              <span
                key={m}
                className={`block px-[1cqw] py-[0.45cqw] text-[0.75cqw] ${
                  m === "Posts" ? "bg-[#263BBF] font-semibold text-white" : "text-slate-300"
                }`}
              >
                {m}
              </span>
            ))}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between border-b border-slate-200 px-[1.2cqw] py-[0.7cqw]">
              <span className="grid h-[1.6cqw] w-[1.6cqw] place-items-center rounded-[0.3cqw] bg-[#141619] text-[1.1cqw] leading-none text-white">
                +
              </span>
              <span className="flex items-center gap-[0.8cqw]">
                <span className="text-[0.75cqw] text-slate-500">Saved</span>
                <span className="rounded-[0.3cqw] bg-[#263BBF] px-[0.9cqw] py-[0.35cqw] text-[0.75cqw] font-semibold text-white">
                  Publish
                </span>
              </span>
            </div>
            <div className="px-[3cqw] py-[1.6cqw]">
              <p className="text-[1.7cqw] leading-[1.1] font-semibold tracking-[-0.02em] text-slate-900">
                5 ways a faster website wins more leads
              </p>
              <div className="mt-[1cqw] space-y-[0.5cqw]">
                <Line w="100%" />
                <Line w="94%" />
                <Line w="70%" />
              </div>
              <div className="relative mt-[1cqw] h-[7cqw] overflow-hidden rounded-[0.5cqw] bg-[#F2A7C8]">
                <span className="absolute bottom-0 left-[10%] h-0 w-0 border-x-[3cqw] border-b-[4.5cqw] border-x-transparent border-b-[#C2417A]" />
                <span className="absolute bottom-0 left-[32%] h-0 w-0 border-x-[2.2cqw] border-b-[3cqw] border-x-transparent border-b-[#141619]/70" />
                <span className="absolute top-[1cqw] right-[2cqw] h-[1.8cqw] w-[1.8cqw] rounded-full bg-[#FFD23F]" />
                <span className="absolute inset-0 rounded-[0.5cqw] ring-2 ring-[#263BBF] ring-inset" />
              </div>
              <div className="mt-[1cqw] border-l-[0.3cqw] border-[#263BBF] pl-[1cqw]">
                <Line w="80%" className="bg-slate-300" />
                <span className="mt-[0.5cqw] block">
                  <Line w="45%" className="bg-slate-200" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Browser>

      <Float className="top-[10%] right-[4cqw] w-[20cqw] p-[1.1cqw]">
        <p className="text-[0.8cqw] font-semibold text-slate-900">Add block</p>
        <span className="mt-[0.6cqw] block rounded-[0.4cqw] border border-slate-200 px-[0.7cqw] py-[0.4cqw] text-[0.7cqw] text-slate-400">
          Search
        </span>
        <div className="mt-[0.8cqw] grid grid-cols-3 gap-[0.5cqw]">
          {blocks.map((b, i) => (
            <span
              key={b.l}
              className={`flex flex-col items-center gap-[0.3cqw] rounded-[0.4cqw] py-[0.6cqw] ${
                i === 2 ? "bg-[#263BBF] text-white" : "bg-slate-50 text-slate-700"
              }`}
            >
              <span className="text-[1.2cqw] leading-none">{b.g}</span>
              <span className="text-[0.6cqw]">{b.l}</span>
            </span>
          ))}
        </div>
      </Float>

      <Float slow className="right-[6cqw] bottom-[10%] w-[18cqw] p-[1.1cqw]">
        <p className="text-[0.8cqw] font-semibold text-slate-900">SEO analysis</p>
        {[
          ["SEO score", "Good"],
          ["Readability", "Good"],
          ["Schema", "Article"],
        ].map(([k, v]) => (
          <span key={k} className="mt-[0.6cqw] flex items-center gap-[0.6cqw] text-[0.72cqw] text-slate-600">
            <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#22C55E]" />
            <span className="flex-1">{k}</span>
            <span className="font-semibold text-slate-900">{v}</span>
          </span>
        ))}
      </Float>

      <Float className="bottom-[14%] left-[4cqw] flex items-center gap-[0.7cqw] rounded-full px-[1.1cqw] py-[0.7cqw]">
        <span className="grid h-[1.5cqw] w-[1.5cqw] place-items-center rounded-full bg-[#263BBF] text-[0.8cqw] text-white">
          ✓
        </span>
        <span className="text-[0.85cqw] font-semibold text-slate-900">Post published</span>
      </Float>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 03 Custom code: editor + Lighthouse + 3D cube + deploy               */
/* ------------------------------------------------------------------ */
function CodeScene() {
  const K = "text-[#FF7AB2]"; // keyword
  const F = "text-[#FFD23F]"; // function / component
  const S = "text-[#D8E66B]"; // string
  const A = "text-[#7DD3FC]"; // attribute
  const P = "text-slate-400"; // punctuation
  const lines: ReactNode[] = [
    <><span className={K}>import</span> <span className={P}>{"{"}</span> motion <span className={P}>{"}"}</span> <span className={K}>from</span> <span className={S}>&quot;motion/react&quot;</span></>,
    <><span className={K}>import</span> <span className={F}>Scene3D</span> <span className={K}>from</span> <span className={S}>&quot;./Scene3D&quot;</span></>,
    <>&nbsp;</>,
    <><span className={K}>export default function</span> <span className={F}>Hero</span><span className={P}>() {"{"}</span></>,
    <>&nbsp;&nbsp;<span className={K}>return</span> <span className={P}>(</span></>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;<span className={P}>&lt;</span><span className={F}>motion.section</span></>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={A}>initial</span><span className={P}>={"{{"}</span> opacity: <span className={S}>0</span>, y: <span className={S}>40</span> <span className={P}>{"}}"}</span></>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={A}>whileInView</span><span className={P}>={"{{"}</span> opacity: <span className={S}>1</span>, y: <span className={S}>0</span> <span className={P}>{"}}"}</span><span className={P}>&gt;</span></>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className={P}>&lt;</span><span className={F}>Scene3D</span> <span className={A}>model</span><span className={P}>=</span><span className={S}>&quot;/product.glb&quot;</span> <span className={P}>/&gt;</span></>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;<span className={P}>&lt;/</span><span className={F}>motion.section</span><span className={P}>&gt;</span></>,
    <>&nbsp;&nbsp;<span className={P}>)</span><span className="svc-caret ml-[0.1cqw] inline-block h-[1cqw] w-[0.12cqw] translate-y-[0.15cqw] bg-white" /></>,
    <>{<span className={P}>{"}"}</span>}</>,
  ];
  const scores = [
    { l: "Performance", v: 99 },
    { l: "Accessibility", v: 100 },
    { l: "Best Practices", v: 100 },
    { l: "SEO", v: 100 },
  ];
  const faces = [
    { t: "rotateY(0deg)", c: "#CF3F18" },
    { t: "rotateY(90deg)", c: "#FFD23F" },
    { t: "rotateY(180deg)", c: "#263BBF" },
    { t: "rotateY(-90deg)", c: "#F2A7C8" },
    { t: "rotateX(90deg)", c: "#FFFFFF" },
    { t: "rotateX(-90deg)", c: "#143728" },
  ];
  return (
    <>
      <Browser dark url="hero.tsx · Next.js" className="top-1/2 left-[6cqw] w-[48cqw] -translate-y-1/2">
        <div className="flex gap-[0.4cqw] border-b border-white/5 px-[1cqw] pt-[0.6cqw]">
          <span className="rounded-t-[0.4cqw] bg-[#0F1720] px-[1cqw] py-[0.35cqw] text-[0.75cqw] text-white">hero.tsx</span>
          <span className="px-[1cqw] py-[0.35cqw] text-[0.75cqw] text-slate-500">Scene3D.tsx</span>
          <span className="px-[1cqw] py-[0.35cqw] text-[0.75cqw] text-slate-500">layout.tsx</span>
        </div>
        <div className="px-[1.2cqw] py-[1.2cqw] font-mono text-[0.95cqw] leading-[1.75] text-slate-200">
          {lines.map((ln, i) => (
            <div key={i} className="flex whitespace-nowrap">
              <span className="w-[2.2cqw] shrink-0 text-right text-slate-600 select-none">{i + 1}</span>
              <span className="pl-[1.2cqw]">{ln}</span>
            </div>
          ))}
        </div>
      </Browser>

      {/* Spinning cube */}
      <div className="absolute top-[12%] right-[22cqw] h-[7cqw] w-[7cqw] [perspective:40cqw]">
        <div className="svc-cube relative h-full w-full [transform-style:preserve-3d]">
          {faces.map((f) => (
            <span
              key={f.t}
              className="absolute inset-0 rounded-[0.4cqw] border border-black/10"
              style={{ background: f.c, transform: `${f.t} translateZ(3.5cqw)` }}
            />
          ))}
        </div>
      </div>

      <Float className="right-[4cqw] bottom-[14%] w-[34cqw] p-[1.3cqw]">
        <p className="text-[0.85cqw] font-semibold text-slate-900">Lighthouse report</p>
        <div className="mt-[1cqw] grid grid-cols-4 gap-[0.6cqw]">
          {scores.map((s) => (
            <div key={s.l} className="flex flex-col items-center">
              <span className="relative grid h-[4.4cqw] w-[4.4cqw] place-items-center">
              <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="#E8F8EE" stroke="#D1F2DD" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${(s.v / 100) * 97.4} 97.4`}
                />
              </svg>
              <span className="relative text-[1.05cqw] font-bold text-[#16A34A]">{s.v}</span>
              </span>
              <span className="mt-[0.5cqw] text-center text-[0.65cqw] leading-tight text-slate-600">{s.l}</span>
            </div>
          ))}
        </div>
      </Float>

      <Float slow className="top-[12%] right-[4cqw] flex items-center gap-[0.7cqw] rounded-full bg-[#141619]! px-[1.2cqw] py-[0.7cqw]">
        <span className="h-0 w-0 border-x-[0.55cqw] border-b-[0.9cqw] border-x-transparent border-b-white" />
        <span className="text-[0.85cqw] font-semibold text-white">Deployed to production</span>
        <span className="h-[0.7cqw] w-[0.7cqw] rounded-full bg-[#22C55E]" />
      </Float>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 04 UI/UX: wireframe → hi-fi phones + tokens + sticky note            */
/* ------------------------------------------------------------------ */
function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute h-[34cqw] w-[17cqw] overflow-hidden rounded-[2.2cqw] border-[0.5cqw] border-[#141619] bg-white shadow-[0_2cqw_4cqw_-1cqw_rgba(0,0,0,0.4)] ${className}`}
    >
      <span className="absolute top-[0.6cqw] left-1/2 h-[1cqw] w-[5cqw] -translate-x-1/2 rounded-full bg-[#141619]" />
      {children}
    </div>
  );
}

function UiUxScene() {
  return (
    <>
      {/* Wireframe */}
      <Phone className="top-1/2 left-[22cqw] -translate-y-1/2 -rotate-6">
        <div className="space-y-[0.9cqw] px-[1.3cqw] pt-[3cqw]">
          <div className="flex items-center justify-between">
            <span className="h-[1.2cqw] w-[4cqw] rounded-[0.3cqw] border border-dashed border-slate-400" />
            <span className="h-[1.2cqw] w-[1.2cqw] rounded-full border border-dashed border-slate-400" />
          </div>
          <div className="grid h-[9cqw] place-items-center rounded-[0.6cqw] border border-dashed border-slate-400 text-[0.8cqw] text-slate-400">
            ✕
          </div>
          <Line w="80%" className="bg-slate-300" />
          <Line w="60%" className="bg-slate-200" />
          <div className="grid grid-cols-2 gap-[0.6cqw]">
            <span className="h-[4cqw] rounded-[0.5cqw] border border-dashed border-slate-400" />
            <span className="h-[4cqw] rounded-[0.5cqw] border border-dashed border-slate-400" />
          </div>
          <span className="block h-[2.4cqw] rounded-[0.6cqw] border border-dashed border-slate-500" />
        </div>
        <span className="font-caveat absolute bottom-[1cqw] left-1/2 -translate-x-1/2 text-[1.2cqw] whitespace-nowrap text-slate-400">
          wireframe v2
        </span>
      </Phone>

      {/* Flow arrow */}
      <svg
        viewBox="0 0 120 40"
        className="absolute top-[22%] left-[38.5cqw] w-[10cqw] text-white"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 30 C 40 0, 80 0, 112 22" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
        <path d="M100 14 L113 23 L98 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Hi-fi */}
      <Phone className="top-1/2 left-[48cqw] -translate-y-1/2 rotate-3">
        <div className="px-[1.3cqw] pt-[3cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[0.9cqw] font-black text-[#CF3F18]">trailly</span>
            <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#F2A7C8]" />
          </div>
          <p className="mt-[1cqw] text-[1.45cqw] leading-[1.05] font-semibold tracking-[-0.03em] text-slate-900">
            Plan your weekend in 3 taps
          </p>
          <div className="relative mt-[0.9cqw] h-[7.5cqw] overflow-hidden rounded-[0.8cqw] bg-[#263BBF]">
            <span className="absolute -right-[1cqw] -bottom-[2cqw] h-[7cqw] w-[7cqw] rounded-full bg-[#FFD23F]" />
            <span className="absolute top-[0.8cqw] left-[0.8cqw] rounded-full bg-white/90 px-[0.6cqw] py-[0.2cqw] text-[0.6cqw] font-semibold text-slate-900">
              ★ 4.9 · Goa
            </span>
          </div>
          <div className="mt-[0.9cqw] flex gap-[0.5cqw]">
            {["Beach", "Food", "Hikes"].map((t, i) => (
              <span
                key={t}
                className={`rounded-full px-[0.7cqw] py-[0.3cqw] text-[0.65cqw] font-medium ${
                  i === 0 ? "bg-[#141619] text-white" : "bg-slate-100 text-slate-700"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-[0.9cqw] space-y-[0.4cqw]">
            <Line w="90%" />
            <Line w="65%" />
          </div>
          <div className="relative mt-[1.2cqw]">
            <span className="block rounded-[0.7cqw] bg-[#CF3F18] py-[0.8cqw] text-center text-[0.85cqw] font-semibold text-white">
              Book now
            </span>
            {/* Cursor + click ripple */}
            <span className="absolute top-[0.9cqw] left-[60%]">
              <span className="svc-ping absolute -top-[0.6cqw] -left-[0.6cqw] h-[1.6cqw] w-[1.6cqw] rounded-full bg-white/70" />
              <svg viewBox="0 0 24 24" className="relative h-[1.8cqw] w-[1.8cqw] drop-shadow" aria-hidden="true">
                <path d="M4 2 L4 19 L8.5 15 L11.5 22 L14.5 20.7 L11.6 14 L18 14 Z" fill={INK} stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </Phone>

      {/* Sticky note */}
      <div className="svc-float-slow absolute top-[12%] left-[4cqw] w-[14cqw] -rotate-3 bg-[#FFD23F] p-[1.1cqw] shadow-[0_1.2cqw_2cqw_-1cqw_rgba(0,0,0,0.4)]">
        <p className="font-caveat text-[1.5cqw] leading-[1.1] text-[#141619]">
          fewer steps = more sign-ups ✓
        </p>
      </div>

      {/* Tokens card */}
      <Float className="right-[4cqw] bottom-[12%] w-[22cqw] p-[1.2cqw]">
        <p className="text-[0.8cqw] font-semibold text-slate-900">Design tokens</p>
        <div className="mt-[0.7cqw] flex gap-[0.5cqw]">
          {["#CF3F18", "#263BBF", "#FFD23F", "#F2A7C8", "#141619"].map((c) => (
            <span key={c} className="h-[2.2cqw] flex-1 rounded-[0.4cqw]" style={{ background: c }} />
          ))}
        </div>
        <div className="mt-[0.9cqw] flex items-end gap-[0.9cqw] text-slate-900">
          <span className="text-[2cqw] leading-none font-semibold">Aa</span>
          <span className="text-[1.4cqw] leading-none font-semibold">Aa</span>
          <span className="text-[1cqw] leading-none">Aa</span>
          <span className="ml-auto flex items-end gap-[0.3cqw]">
            {[0.4, 0.8, 1.2, 1.6, 2.2].map((h) => (
              <span key={h} className="w-[0.5cqw] rounded-[0.1cqw] bg-[#CF3F18]/70" style={{ height: `${h}cqw` }} />
            ))}
          </span>
        </div>
      </Float>

      <Float slow className="top-[12%] right-[5cqw] flex items-center gap-[0.6cqw] rounded-full px-[1.1cqw] py-[0.6cqw]">
        <span className="flex -space-x-[0.5cqw]">
          {["#263BBF", "#FFD23F", "#F2A7C8"].map((c) => (
            <span key={c} className="h-[1.4cqw] w-[1.4cqw] rounded-full border-2 border-white" style={{ background: c }} />
          ))}
        </span>
        <span className="text-[0.8cqw] font-semibold text-slate-900">Usability test · 5/5 passed</span>
      </Float>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 05 Branding: logo construction + type + palette                      */
/* ------------------------------------------------------------------ */
function BrandingScene() {
  const palette = [
    { c: "#D8E66B", n: "Lime", h: "#D8E66B", ink: "#143728" },
    { c: "#FFFFFF", n: "Paper", h: "#FFFFFF", ink: "#143728" },
    { c: "#CF3F18", n: "Ember", h: "#CF3F18", ink: "#FFFFFF" },
    { c: "#141619", n: "Ink", h: "#141619", ink: "#FFFFFF" },
  ];
  return (
    <>
      {/* Logo construction */}
      <div className="absolute top-1/2 left-1/2 h-[31cqw] w-[31cqw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.4cqw] bg-[#F7F6F1] shadow-[0_2cqw_4cqw_-1cqw_rgba(0,0,0,0.45)]">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="svc-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0 L0 0 0 20" fill="none" stroke="#143728" strokeOpacity="0.08" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#svc-grid)" />
          <g fill="none" stroke="#CF3F18" strokeWidth="0.6" strokeDasharray="3 3">
            <circle cx="88" cy="110" r="44" />
            <circle cx="132" cy="66" r="22" />
            <line x1="0" y1="110" x2="200" y2="110" />
            <line x1="88" y1="0" x2="88" y2="200" />
            <line x1="20" y1="180" x2="180" y2="20" />
          </g>
          {/* The mark: a bold "d" built from a circle and a stem */}
          <circle cx="88" cy="110" r="36" fill="#143728" />
          <circle cx="88" cy="110" r="15" fill="#F7F6F1" />
          <rect x="110" y="44" width="14" height="102" rx="7" fill="#143728" />
          <circle cx="132" cy="66" r="9" fill="#D8E66B" stroke="#143728" strokeWidth="2" />
          <g fill="#CF3F18">
            <circle cx="88" cy="110" r="2" />
            <circle cx="132" cy="66" r="2" />
          </g>
        </svg>
        <span className="absolute bottom-[1cqw] left-[1.2cqw] text-[0.75cqw] font-semibold tracking-[0.1em] text-[#143728]/60 uppercase">
          Logo construction
        </span>
        <span className="absolute right-[1.2cqw] bottom-[1cqw] text-[0.75cqw] text-[#CF3F18]">r = 44 / 22</span>
      </div>

      {/* Type specimen */}
      <Float slow className="top-1/2 left-[5cqw] w-[22cqw] -translate-y-1/2 p-[1.6cqw]">
        <p className="text-[0.75cqw] font-semibold tracking-[0.12em] text-slate-400 uppercase">Typeface</p>
        <p className="mt-[0.4cqw] text-[6cqw] leading-[0.9] font-semibold tracking-[-0.05em] text-[#143728]">Aa</p>
        <p className="mt-[0.8cqw] text-[1cqw] font-semibold text-slate-900">Display Grotesk</p>
        <p className="mt-[0.3cqw] text-[0.8cqw] leading-relaxed break-all text-slate-500">
          ABCDEFGHIJKLM nopqrstuvwxyz 0123456789
        </p>
        <div className="mt-[1cqw] flex flex-wrap gap-[0.4cqw]">
          {["Bold", "Warm", "Clear"].map((t) => (
            <span key={t} className="rounded-full bg-[#D8E66B] px-[0.7cqw] py-[0.2cqw] text-[0.7cqw] font-semibold text-[#143728]">
              {t}
            </span>
          ))}
        </div>
      </Float>

      {/* Palette */}
      <div className="svc-float absolute top-1/2 right-[5cqw] flex h-[26cqw] w-[22cqw] -translate-y-1/2 gap-[0.5cqw] rounded-[1cqw] bg-white p-[0.6cqw] shadow-[0_1.6cqw_3cqw_-1cqw_rgba(0,0,0,0.45)]">
        {palette.map((p) => (
          <div
            key={p.n}
            className="flex flex-1 flex-col justify-end rounded-[0.6cqw] p-[0.6cqw]"
            style={{ background: p.c, color: p.ink, boxShadow: p.c === "#FFFFFF" ? "inset 0 0 0 1px #e2e8f0" : undefined }}
          >
            <span className="text-[0.8cqw] font-semibold">{p.n}</span>
            <span className="text-[0.6cqw] opacity-75">{p.h}</span>
          </div>
        ))}
      </div>
    </>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  "shopify-store": ShopifyScene,
  "wordpress-websites": WordPressScene,
  "custom-code-website": CodeScene,
  "ui-ux": UiUxScene,
  branding: BrandingScene,
};

const ALT: Record<string, string> = {
  "shopify-store":
    "Illustration of a custom Shopify storefront with product grid, cart drawer and a new order notification",
  "wordpress-websites":
    "Illustration of a WordPress block editor with a block inserter and an SEO analysis panel",
  "custom-code-website":
    "Illustration of a Next.js code editor, a spinning 3D cube and a Lighthouse report with top scores",
  "ui-ux":
    "Illustration of a mobile wireframe evolving into a polished app screen, with design tokens and a sticky note",
  branding:
    "Illustration of a logo construction grid, a typeface specimen and a brand colour palette",
};

export default function ServiceVisual({
  service,
  className = "aspect-[16/10] rounded-2xl sm:aspect-[25/10]",
}: {
  service: ServiceDetail;
  /** Frame size and rounding. Defaults to the detail page banner. */
  className?: string;
}) {
  const Scene = SCENES[service.slug];
  const { bg, fg } = service.theme;
  return (
    <div
      role="img"
      aria-label={ALT[service.slug] ?? `${service.title} illustration`}
      className={`@container relative w-full overflow-hidden ${className}`}
      style={{ background: bg, color: fg }}
    >
      {/* Dot grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `radial-gradient(${fg} 1px, transparent 1.2px)`,
          backgroundSize: "2.2cqw 2.2cqw",
        }}
      />
      {/* Giant outlined service number */}
      <span
        aria-hidden="true"
        className="absolute -bottom-[4cqw] -left-[1cqw] text-[22cqw] leading-none font-black tracking-[-0.06em] select-none"
        style={{ color: "transparent", WebkitTextStroke: `0.15cqw color-mix(in srgb, ${fg} 30%, transparent)` }}
      >
        {service.num}
      </span>
      <div aria-hidden="true" className="absolute inset-0">
        {Scene ? <Scene /> : null}
      </div>
    </div>
  );
}
