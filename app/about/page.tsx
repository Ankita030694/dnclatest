"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import TestimonialSection from "../components/TestimonialSection";
import Footer from "../components/Footer";
import { Blocky, Moss, Noodle, Puff, Sunny, Zip } from "../components/Doodles";

type StoryToken =
  | { kind: "word"; text: string; italic?: boolean; accent?: string }
  | { kind: "pill"; text: string }
  | { kind: "emoji"; symbol: string; label: string };

const STORY_TOKENS: StoryToken[] = [
  { kind: "word", text: "hi," },
  { kind: "word", text: "we're" },
  { kind: "emoji", symbol: "🧑🏽‍🎨", label: "Creative studio" },
  { kind: "word", text: "designncode," },
  { kind: "word", text: "a" },
  { kind: "word", text: "creative", italic: true },
  { kind: "word", text: "digital" },
  { kind: "word", text: "studio" },
  { kind: "emoji", symbol: "🏙️", label: "Studio" },
  { kind: "word", text: "bridging" },
  { kind: "word", text: "UI/UX" },
  { kind: "word", text: "design," },
  { kind: "word", text: "modern", italic: true },
  { kind: "emoji", symbol: "✨", label: "Sparkles" },
  { kind: "word", text: "engineering" },
  { kind: "word", text: "&" },
  { kind: "word", text: "growth" },
  { kind: "word", text: "strategy." },
  { kind: "word", text: "we" },
  { kind: "word", text: "ship" },
  { kind: "pill", text: "design & code" },
  { kind: "emoji", symbol: "⌨️", label: "Keyboard" },
  { kind: "word", text: "without" },
  { kind: "word", text: "bloated" },
  { kind: "word", text: "templates", italic: true },
  { kind: "emoji", symbol: "🪪", label: "Badge" },
  { kind: "word", text: "," },
  { kind: "word", text: "crafting" },
  { kind: "word", text: "custom digital flagships", accent: "text-[#7C4DFF] font-semibold" },
  { kind: "word", text: "across" },
  { kind: "word", text: "web," },
  { kind: "word", text: "Shopify" },
  { kind: "word", text: "&" },
  { kind: "word", text: "brand" },
  { kind: "emoji", symbol: "🎨", label: "Palette" },
  { kind: "word", text: "." },
  { kind: "word", text: "every" },
  { kind: "word", text: "build" },
  { kind: "word", text: "pairs" },
  { kind: "word", text: "sub-second" },
  { kind: "word", text: "speed" },
  { kind: "emoji", symbol: "⚡", label: "Speed" },
  { kind: "word", text: "with" },
  { kind: "word", text: "conversion-first" },
  { kind: "word", text: "UX," },
  { kind: "word", text: "helping" },
  { kind: "word", text: "ambitious" },
  { kind: "word", text: "founders" },
  { kind: "word", text: "scale" },
  { kind: "word", text: "SEO" },
  { kind: "word", text: "&" },
  { kind: "word", text: "performance" },
  { kind: "emoji", symbol: "🎛️", label: "Controls" },
  { kind: "word", text: "to" },
  { kind: "word", text: "turn" },
  { kind: "word", text: "every", italic: true },
  { kind: "word", text: "visitor" },
  { kind: "word", text: "into" },
  { kind: "word", text: "a" },
  { kind: "word", text: "loyal" },
  { kind: "word", text: "customer." },
];

const CLIENT_SPIRAL_LOGOS: Array<{ src: string; alt: string; scaleUp?: boolean }> = [
  { src: "/LOGO%20DESIGNNCODE/88F8482F-C350-44A7-940E-386058BB49C9-removebg-preview%201.png", alt: "Client logo 1" },
  { src: "/LOGO%20DESIGNNCODE/Anyadha-removebg-preview%201.png", alt: "Anyadha" },
  { src: "/LOGO%20DESIGNNCODE/Asset_1_2x_1-removebg-preview%201.png", alt: "Client logo 3" },
  { src: "/LOGO%20DESIGNNCODE/foire_logo_1_-01-removebg-preview%201.png", alt: "Foire" },
  { src: "/LOGO%20DESIGNNCODE/Group_7-removebg-preview%201.png", alt: "Group 7" },
  { src: "/LOGO%20DESIGNNCODE/image_url__2Ftrans-removebg-preview%201.png", alt: "Client logo 6" },
  { src: "/LOGO%20DESIGNNCODE/KM-gradient-logo-300x300-1__2_-removebg-preview%201.webp", alt: "KM" },
  { src: "/LOGO%20DESIGNNCODE/logo-01_400x200-removebg-preview%201.png", alt: "Client logo 8" },
  { src: "/LOGO%20DESIGNNCODE/Logo_Lockup__1_-removebg-preview%201.png", alt: "Client logo 9" },
  { src: "/LOGO%20DESIGNNCODE/Logo_Primary_Logo%201.png", alt: "Client logo 10" },
  { src: "/LOGO%20DESIGNNCODE/mama_jama_logo_2__page-0001-removebg-preview%20(1)%201.png", alt: "Mama Jama" },
  { src: "/LOGO%20DESIGNNCODE/Red_w_transparent_bg_1-removebg-preview%201.webp", alt: "Red" },
  { src: "/LOGO%20DESIGNNCODE/transparent-D0veniAb__1_-removebg-preview%201.png", alt: "Client logo 13", scaleUp: true },
  { src: "/LOGO%20DESIGNNCODE/WhatsApp-Image-2022-08-04-at-1.16.15-AM-1-4-removebg-preview%201.png", alt: "Client logo 14" },
  { src: "/LOGO%20DESIGNNCODE/WhatsApp_Image_2025-09-30_at_10.44.53_c9d9cf5d-removebg-preview%201.png", alt: "Client logo 15", scaleUp: true },
  { src: "/LOGO%20DESIGNNCODE/cropped-Black_and_White_Simple_Business_QR_Code_Square_Sticker__1_-removebg-preview-removebg-preview%201.png", alt: "Client logo 16" },
];

const CREW_MEMBERS = [
  {
    id: "samagra",
    // Position in the mobile carousel; desktop keeps the array order.
    mobileOrder: "order-5",
    handle: "samagra-jaiswal",
    role: "Software Developer",
    image: "/team/samagra-photo.webp",
    imageClassName: "object-top",
    stepOffset: "md:mt-20 lg:mt-24",
  },
  {
    id: "bhavya",
    mobileOrder: "order-3",
    handle: "bhavya-jain",
    role: "Lead Software Developer",
    image: "/team/bhavya.webp",
    imageClassName: "object-top",
    stepOffset: "md:mt-10 lg:mt-12",
  },
  {
    id: "ankita",
    mobileOrder: "order-1",
    handle: "ankita-malik",
    role: "Founder",
    image: "/ankita%201.webp",
    imageClassName: "object-top",
    stepOffset: "md:mt-0",
  },
  {
    id: "ameet",
    mobileOrder: "order-2",
    handle: "ameet-nangia",
    role: "Performance Marketing",
    image: "/Ameet%20bhiya%201.webp",
    imageClassName: "object-top",
    stepOffset: "md:mt-10 lg:mt-12",
  },
  {
    id: "zaib",
    mobileOrder: "order-4",
    handle: "zaib",
    role: "UI/UX Designer & Frontend Developer",
    image: "/team/zaib.webp",
    imageClassName: "object-top",
    stepOffset: "md:mt-20 lg:mt-24",
  },
];

// One colour card + doodle buddy per crew member, in the site palette.
const CREW_THEMES = [
  { bg: "#263BBF", fg: "#FFFFFF", accent: "#FFD23F", tilt: -3, Buddy: Puff },
  { bg: "#F2A7C8", fg: "#141619", accent: "#263BBF", tilt: 2, Buddy: Zip },
  { bg: "#D8E66B", fg: "#143728", accent: "#CF3F18", tilt: -1.5, Buddy: Blocky },
  { bg: "#CF3F18", fg: "#FFFFFF", accent: "#FFD23F", tilt: 2.5, Buddy: Moss },
  { bg: "#143728", fg: "#FFFFFF", accent: "#D8E66B", tilt: -2, Buddy: Noodle },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Hero animation with a transparent background. Chrome, Edge and Firefox play
 * the VP9-alpha WebM. Safari (and every iOS browser, which all run on WebKit)
 * ignores WebM alpha and paints the background black, so they get an animated
 * WebP with transparency instead. Until the browser is known, an empty box of
 * the same size holds the space so nothing jumps.
 */
const noSubscribe = () => () => {};

function heroAnimationMode(): "video" | "image" {
  const ua = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(ua);
  return isIOS || isSafari ? "image" : "video";
}

function AlphaHeroAnimation() {
  // "pending" on the server and during hydration, then the real answer in the browser.
  const mode = useSyncExternalStore(noSubscribe, heroAnimationMode, () => "pending" as const);

  if (mode === "pending") {
    return <div aria-hidden="true" className="aspect-video w-full" />;
  }

  if (mode === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- animated WebP; next/image would not add anything here
      <img
        src="/about-hero-animation.webp"
        alt=""
        aria-hidden="true"
        className="block aspect-video h-auto w-full object-contain"
      />
    );
  }

  return (
    <video
      src="/6a92bee351d97c29d2ac5654_cluma-hero-animation-alpha.webm"
      autoPlay
      loop
      muted
      playsInline
      aria-hidden="true"
      className="block aspect-video h-auto w-full object-contain"
    />
  );
}

export default function AboutPage() {
  const storySectionRef = useRef<HTMLElement>(null);
  const crewSectionRef = useRef<HTMLElement>(null);
  const tokenRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const vh = window.innerHeight || 800;

      if (storySectionRef.current) {
        const rect = storySectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const progress = clamp(-rect.top / scrollable, 0, 1);

        const total = STORY_TOKENS.length;
        const revealWindow = 0.08;

        for (let i = 0; i < total; i++) {
          const el = tokenRefs.current[i];
          if (!el) continue;
          const start = (i / total) * (1 - revealWindow);
          const local = clamp((progress - start) / revealWindow, 0, 1);
          el.style.opacity = String(0.14 + local * 0.86);
        }
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      {/* Minimal White Editorial Hero: Content Left, Large Alpha Video Right + Merging Logo Carousel Bottom */}
      <section className="relative z-20 mb-[15px] flex min-h-[90vh] w-full flex-col justify-between overflow-hidden bg-white px-5 pt-32 pb-6 text-slate-950 sm:min-h-[94vh] sm:px-8 sm:pt-40 lg:px-14 lg:pt-44">
        <div className="mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Minimal Editorial Copy */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            

            <h1 className="text-[clamp(2rem,3.8vw,3.65rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-slate-950 uppercase select-none">
              <BlurText
                as="span"
                text="NERDS WHO MAKE"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={55}
                stepDuration={0.35}
                blur={8}
                distance={28}
                className="justify-center whitespace-nowrap lg:justify-start"
              />
              <BlurText
                as="span"
                text="YOUR BRAND"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={75}
                stepDuration={0.35}
                blur={8}
                distance={28}
                className="justify-center whitespace-nowrap lg:justify-start"
              />
              <BlurText
                as="span"
                text="LOOK TOTALLY"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={95}
                stepDuration={0.35}
                blur={8}
                distance={28}
                className="justify-center whitespace-nowrap lg:justify-start"
              />
              <motion.span
                whileHover={{ scale: 1.06, rotate: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="group relative inline-block cursor-pointer"
              >
                <BlurText
                  as="span"
                  text="UNREAL."
                  effect="blur"
                  animateBy="letters"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={110}
                  stepDuration={0.35}
                  blur={8}
                  distance={28}
                  className="justify-center text-[#143728] transition-colors duration-300 group-hover:text-[#DC4A20] lg:justify-start"
                />
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute right-0 -bottom-1.5 left-0 h-[3px] origin-left rounded-full bg-[#143728]/80 transition-colors duration-300 group-hover:bg-[#DC4A20]"
                />
              </motion.span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              No stiff agency suits, no snooze-worthy templates, just a creative
              crew turning wild ideas into websites people actually love.
            </p>

            <motion.button
              type="button"
              onClick={() =>
                storySectionRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-950/12 bg-slate-950/[0.03] px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-950/25 hover:bg-slate-950/[0.06] hover:text-slate-950"
            >
              <span>Meet the crew</span>
              <span aria-hidden="true">↓</span>
            </motion.button>
          </div>

          {/* Right: Large Alpha Hero Animation Video */}
          <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div className="w-full max-w-[660px] translate-x-3 scale-[1.15] lg:max-w-[780px] lg:translate-x-12 xl:max-w-[860px] xl:translate-x-16">
              <AlphaHeroAnimation />
            </div>
          </div>
        </div>

        {/* Bottom Client Logo Carousel (Merges smoothly into white bg on left & right) + Small Heading on Right */}
        <div className="mx-auto mt-8 flex w-full max-w-[1360px] flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-6">
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <div
              className="relative flex w-full overflow-hidden"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
              }}
            >
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="flex w-max shrink-0 items-center gap-10 py-8 sm:gap-14"
              >
                {[...CLIENT_SPIRAL_LOGOS, ...CLIENT_SPIRAL_LOGOS].map(
                  (logo, idx) => (
                    <div
                      key={`${logo.src}-${idx}`}
                      className={`flex h-10 shrink-0 items-center justify-center sm:h-12 ${
                        logo.scaleUp ? "mx-4 w-36 sm:mx-6 sm:w-44" : "w-28 sm:w-32"
                      }`}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={128}
                        height={48}
                        className={`max-h-9 w-auto object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-11 ${
                          logo.scaleUp ? "scale-[3.04]" : ""
                        }`}
                      />
                    </div>
                  ),
                )}
              </motion.div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-white to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-white to-transparent sm:w-24"
            />
          </div>

          <p className="shrink-0 text-center text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase sm:text-right">
            Trusted by 50+ brands
          </p>
        </div>
      </section>

      {/* Sticky Scroll-Scrubbed Narrative Section (Pins until last word reaches 100% opacity) */}
      <section
        ref={storySectionRef}
        className="relative mt-[15px] mb-[15px] h-[280vh] w-full bg-[#FFFFFF] text-slate-950"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center px-5 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1040px]">
            <p className="text-[clamp(1.45rem,3.3vw,2.65rem)] leading-[1.42] font-normal tracking-[-0.02em] text-slate-950">
              {STORY_TOKENS.map((token, idx) => {
                const isCommaOrPeriod =
                  token.kind === "word" &&
                  (token.text === "," || token.text === ".");

                if (token.kind === "emoji") {
                  return (
                    <span
                      key={`tok-${idx}`}
                      ref={(el) => {
                        tokenRefs.current[idx] = el;
                      }}
                      role="img"
                      aria-label={token.label}
                      style={{ opacity: 0.14 }}
                      className="mx-1.5 inline-flex h-[1.15em] w-[1.15em] items-center justify-center rounded-xl bg-white/90 align-middle text-[0.92em] shadow-[0_6px_18px_rgba(15,23,42,0.08)] ring-1 ring-slate-950/8 transition-opacity duration-75"
                    >
                      {token.symbol}
                    </span>
                  );
                }

                if (token.kind === "pill") {
                  return (
                    <span
                      key={`tok-${idx}`}
                      ref={(el) => {
                        tokenRefs.current[idx] = el;
                      }}
                      style={{ opacity: 0.14 }}
                      className="mx-1.5 inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-0.5 align-middle font-mono text-[0.7em] font-medium tracking-tight text-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.05)] transition-opacity duration-75"
                    >
                      {token.text}
                    </span>
                  );
                }

                return (
                  <span
                    key={`tok-${idx}`}
                    ref={(el) => {
                      tokenRefs.current[idx] = el;
                    }}
                    style={{ opacity: 0.14 }}
                    className={`${isCommaOrPeriod ? "" : "mr-[0.26em]"} inline-block transition-opacity duration-75 ${
                      token.italic ? "italic" : ""
                    } ${token.accent ?? ""}`}
                  >
                    {token.text}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Meet The Crew: colour cards, each with an arch photo and its own doodle buddy.
          Phones swipe through them; desktop shows all five in a tilted, stepped row. */}
      <section
        ref={crewSectionRef}
        className="relative z-20 mt-[15px] mb-[15px] w-full overflow-x-clip bg-white px-4 py-10 text-slate-950 sm:px-6 sm:py-12 lg:px-10"
      >
        <div className="mx-auto w-full max-w-[1360px]">
          <div className="relative mx-auto max-w-md text-center">
            <Sunny
              delay={0.3}
              className="absolute -top-6 -left-2 h-12 w-12 -rotate-12 sm:-top-8 sm:-left-10 sm:h-16 sm:w-16"
            />
            <h2 className="text-[clamp(2rem,4.5vw,3.35rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-slate-950 uppercase">
              <BlurText
                as="span"
                text="MEET THE CREW"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={100}
                stepDuration={0.35}
                blur={8}
                distance={30}
                className="justify-center"
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              A tight-knit team of designers, engineers, and growth strategists
              building fast, conversion-focused digital experiences.
            </p>
          </div>

          <p className="font-caveat mt-8 text-center text-xl text-[#CF3F18] md:hidden">
            swipe to meet everyone →
          </p>

          <div className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-12 pb-6 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:mt-10 md:grid md:grid-cols-5 md:items-start md:gap-5 md:overflow-visible md:px-0 lg:gap-6 [&::-webkit-scrollbar]:hidden">
            {CREW_MEMBERS.map((member, idx) => {
              const theme = CREW_THEMES[idx % CREW_THEMES.length];
              const Buddy = theme.Buddy;
              const name = member.handle
                .split("-")
                .map((part) => part[0].toUpperCase() + part.slice(1))
                .join(" ");
              return (
                <motion.article
                  key={member.id}
                  initial={{ opacity: 0, y: 70, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: theme.tilt }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ type: "spring", stiffness: 120, damping: 14, delay: idx * 0.08 }}
                  className={`relative w-[66vw] max-w-[270px] shrink-0 snap-center rounded-[26px] p-2.5 pb-4 md:order-none md:w-auto md:max-w-none ${member.mobileOrder} ${member.stepOffset}`}
                  style={{ background: theme.bg, color: theme.fg }}
                >
                  {/* Doodle buddy perched on the card */}
                  <Buddy
                    delay={idx * 0.4}
                    className="absolute -top-10 right-3 z-10 h-14 w-14"
                  />

                  {/* Arch-topped photo, cropped to fit (never stretched) */}
                  <div
                    className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[18px]"
                    style={{ background: theme.fg }}
                  >
                    <Image
                      src={member.image}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 66vw, 20vw"
                      unoptimized={member.image.endsWith(".svg")}
                      className={`object-cover ${member.imageClassName}`}
                    />
                  </div>

                  <div className="px-2 pt-3">
                    <p className="font-caveat text-lg leading-none" style={{ color: theme.accent }}>
                      hi, I&apos;m
                    </p>
                    <h3 className="mt-1 text-lg leading-tight font-semibold tracking-[-0.02em] lg:text-xl">
                      {name}
                    </h3>
                    <span
                      className="mt-2.5 inline-block -rotate-2 rounded-full border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase"
                      style={{ borderColor: theme.fg }}
                    >
                      {member.role}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>


      <div className="relative z-20 mt-[15px] mb-[8px]">
        <TestimonialSection />
      </div>

      <div className="relative z-20">
        <FaqSection tightTop />
      </div>

      <Footer />
    </main>
  );
}
