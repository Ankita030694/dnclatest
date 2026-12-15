"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "./components/Navbar";
import BlogsSection from "./components/BlogsSection";
import FaqSection from "./components/FaqSection";
import TestimonialSection from "./components/TestimonialSection";
import Footer from "./components/Footer";
import BlurText from "./components/BlurText";
import ScreenCrack from "./components/ScreenCrack";

const RECENT_WORK = [
  {
    id: "foire",
    client: "FOIRE",
    summary:
      "Elevated digital showcase crafted for Foire's luxury salon furniture and studio equipment.",
    image: "/New%20folder%20(2)/foire.svg",
    hasVideo: false,
  },
  {
    id: "sexsea",
    client: "SEXSEA",
    summary:
      "High-converting D2C skincare storefront engineered for speed, clarity, and repeat orders.",
    image: "/New%20folder%20(2)/sexsea.svg",
    hasVideo: false,
  },
  {
    id: "delhihousecafe",
    client: "DELHI HOUSE CAFE",
    summary:
      "Vibrant hospitality experience capturing the warmth and energy of Delhi House Cafe.",
    image: "/New%20folder%20(2)/delhihousecafe.svg",
    hasVideo: false,
  },
];

interface PinwheelCard {
  id: string;
  views: string;
  image: string;
  imageClassName?: string;
  fanX: number;
  fanY: number;
  fanRotate: number;
  fanScale: number;
  inInitialFan: boolean;
  /** Live site the card links to; cards without one are not clickable. */
  url?: string;
  /** Accessible name for the link. */
  name?: string;
}

const HERO_PINWHEEL_CARDS: PinwheelCard[] = [
  {
    id: "pw-1",
    views: "3.4× ROI",
    image: "/hero%20copy/annapurna.png",
    imageClassName: "object-center",
    url: "https://annapurnastory.com/",
    name: "Annapurna Story",
    fanX: -0.15,
    fanY: 0.04,
    fanRotate: 6,
    fanScale: 1,
    inInitialFan: true,
  },
  {
    id: "pw-2",
    views: "4× CSSDA",
    image: "/hero%20copy/credsettle.png",
    imageClassName: "object-center",
    // TODO: add CredSettle's live URL
    name: "CredSettle",
    fanX: -0.185,
    fanY: 0.055,
    fanRotate: -2,
    fanScale: 0.96,
    inInitialFan: true,
  },
  {
    id: "pw-3",
    views: "99 Score",
    image: "/hero%20copy/sexsea.png",
    imageClassName: "object-center",
    // TODO: add SexSea's live URL
    name: "SexSea",
    fanX: -0.22,
    fanY: 0.07,
    fanRotate: -8,
    fanScale: 0.92,
    inInitialFan: true,
  },
  {
    id: "pw-4",
    views: "100+ Live",
    image: "/hero%20copy/slay.png",
    imageClassName: "object-center",
    url: "https://www.slaystrategy.com/",
    name: "Slay Strategy",
    fanX: -0.255,
    fanY: 0.085,
    fanRotate: -14,
    fanScale: 0.88,
    inInitialFan: true,
  },
  {
    id: "pw-5",
    views: "Series A",
    image: "/xcel.png",
    imageClassName: "object-center",
    fanX: -0.22,
    fanY: 0.06,
    fanRotate: -18,
    fanScale: 0.72,
    inInitialFan: false,
  },
  {
    id: "pw-6",
    views: "Awwwards",
    image: "/The%20Fat%20Cookie%20Co.%20Hero.png",
    imageClassName: "object-center",
    fanX: -0.2,
    fanY: 0.05,
    fanRotate: 12,
    fanScale: 0.72,
    inInitialFan: false,
  },
  {
    id: "pw-7",
    views: "60 FPS",
    image: "/bunt.png",
    imageClassName: "object-center",
    fanX: -0.17,
    fanY: 0.04,
    fanRotate: 16,
    fanScale: 0.72,
    inInitialFan: false,
  },
  {
    id: "pw-8",
    views: "Global",
    image: "/cacti.png",
    imageClassName: "object-center",
    fanX: -0.24,
    fanY: 0.07,
    fanRotate: -12,
    fanScale: 0.72,
    inInitialFan: false,
  },
];

const BLOWN_AWAY_PROJECTS = [
  {
    id: "slay",
    title: "Slay",
    tags: "WEB DESIGN · MOTION · DEVELOPMENT",
    outcome:
      "High-energy product storytelling built for instant recall and smooth 60 FPS motion.",
    badge: "PURE MAGIC.",
    image: "/projects%208/slay.png",
    // Screenshot sits centred on a white canvas; zoom until it spans the card.
    imageZoom: 1.25,
  },
  {
    id: "kshaum",
    title: "The Kshaum",
    tags: "BRANDING · SHOPIFY · UI/UX DESIGN",
    outcome:
      "Refined digital storytelling celebrating timeless craft and effortless discovery.",
    badge: null,
    image: "/projects%208/thekshaum.png",
    // Screenshot sits centred on a white canvas; zoom until it spans the card.
    imageZoom: 1.25,
  },
  {
    id: "sexsea",
    title: "SEXSEA",
    tags: "D2C · SHOPIFY · CONVERSION",
    outcome:
      "Clinical-grade skincare storefront engineered for speed, clarity, and repeat orders.",
    badge: null,
    image: "/New%20folder%20(2)/sexsea.svg",
    // Screenshot sits centred on a white canvas; zoom until it spans the card.
    imageZoom: 1.12,
  },
  {
    id: "bloom",
    title: "Bloom Cafe & Cakery",
    tags: "BRANDING · WEB DESIGN · CUSTOM CODE",
    outcome:
      "Warm, tactile digital flagship crafted for artisan bakes and neighborhood charm.",
    badge: null,
    image: "/bloom.svg",
    // Screenshot sits centred on a white canvas; zoom until it spans the card.
    imageZoom: 1.12,
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function smootherstep(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

interface LayoutMetrics {
  vw: number;
  vh: number;
  navX: number;
  navY: number;
  navW: number;
  maxTrackShift: number;
}

export default function Home() {
  const [activeCard, setActiveCard] = useState(0);
  const [cardsHovered, setCardsHovered] = useState(false);
  const [isWhiteBg, setIsWhiteBg] = useState(false);
  const [logoInFlight, setLogoInFlight] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const lightSectionsRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const pinwheelUiRef = useRef<HTMLDivElement>(null);
  const pinwheelCenterRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const pinwheelCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  // Hover/focus lift for the hero fan cards: 1 = hovered, 0 = resting. The
  // scroll loop eases each card toward its target, so the lift and the
  // stacking switch animate smoothly instead of snapping.
  const cardHoverTargetRef = useRef<number[]>(HERO_PINWHEEL_CARDS.map(() => 0));
  const kickLoopRef = useRef<() => void>(() => {});

  const logoFlightRef = useRef<HTMLDivElement>(null);
  const logoDarkRef = useRef<HTMLImageElement>(null);
  const logoOrangeRef = useRef<HTMLDivElement>(null);
  const logoWhiteRef = useRef<HTMLDivElement>(null);

  const aboutShakeRef = useRef<HTMLDivElement>(null);
  const crackOverlayRef = useRef<HTMLDivElement>(null);
  const aboutTopTextRef = useRef<HTMLDivElement>(null);
  const aboutBottomTextRef = useRef<HTMLDivElement>(null);
  const orangeLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;
    let lastWhite = false;
    let lastFlight = false;
    let lastMobile = window.innerWidth < 1024;
    const targets = { hero: 0, about: 0 };
    const current = { hero: 0, about: 0 };
    const hoverTargets = cardHoverTargetRef.current;
    const hoverCurrent = HERO_PINWHEEL_CARDS.map(() => 0);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const m: LayoutMetrics = {
      vw: window.innerWidth || 1440,
      vh: window.innerHeight || 900,
      navX: 98,
      navY: 42,
      navW: 148,
      maxTrackShift: 1200,
    };

    const readTargets = () => {
      const el = stageRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        targets.hero = clamp(-rect.top / scrollable, 0, 1);
      }

      const aboutEl = aboutRef.current;
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const startY = vh * 0.65;
        const endY = -(aboutEl.offsetHeight - vh);
        targets.about = clamp(
          (startY - aboutRect.top) / Math.max(1, startY - endY),
          0,
          1,
        );
      }
    };

    const applyFrame = () => {
      const sp = current.hero;
      const ap = current.about;
      const mobile = m.vw < 1024;

      const heroExit = smootherstep(clamp(sp / 0.72, 0, 1));
      const morphT = smootherstep(clamp(sp / 0.85, 0, 1));
      const pinwheelUiOpacity = smootherstep(clamp((sp - 0.42) / 0.36, 0, 1));

      const pinwheelCenterX = mobile ? 0 : Math.min(m.vw * 0.21, 310);
      const pinwheelCenterY = mobile ? 96 : 18;
      // The ring's inner hole must always clear the "100+ LAUNCHES" badge, so
      // derive the radius from the card height and badge size per breakpoint
      // (these mirror the Tailwind h-* classes on the cards and the badge).
      // From tablet width up, the whole ring (cards and spacing) is drawn 15%
      // larger than its base size; phones keep the base size so it fits.
      const PINWHEEL_SIZE = m.vw >= 640 ? 1.15 : 1;
      const pinwheelEndScale = (mobile ? 0.46 : 0.43) * PINWHEEL_SIZE;
      const cardHeight = m.vw >= 1024 ? 399 : m.vw >= 640 ? 245 : 210;
      const badgeHalf = m.vw >= 640 ? 64 : 56;
      const pinwheelRadius = Math.max(
        (mobile ? 98 : 162) * PINWHEEL_SIZE,
        (cardHeight * pinwheelEndScale) / 2 + badgeHalf + 10,
      );

      if (pinwheelUiRef.current) {
        pinwheelUiRef.current.style.opacity = String(pinwheelUiOpacity);
      }
      if (heroLayerRef.current) {
        heroLayerRef.current.style.transform = `translate3d(0, ${-heroExit * 124}vh, 0)`;
        heroLayerRef.current.style.pointerEvents =
          heroExit > 0.45 ? "none" : "auto";
      }

      // Track the cards' centroid so the badge sits in the middle of the ring
      // at every step of the morph, not only once the ring is complete.
      let sumX = 0;
      let sumY = 0;
      for (let idx = 0; idx < HERO_PINWHEEL_CARDS.length; idx++) {
        const el = pinwheelCardRefs.current[idx];
        if (!el) continue;
        const card = HERO_PINWHEEL_CARDS[idx];
        const spokeDeg = idx * 45;
        const spokeRad = ((spokeDeg - 90) * Math.PI) / 180;

        const startX = mobile ? (idx - 1.5) * -14 : card.fanX * m.vw;
        const startY = mobile
          ? -0.16 * m.vh + idx * 3
          : card.fanY * m.vh;
        const endX = Math.cos(spokeRad) * pinwheelRadius + pinwheelCenterX;
        const endY = Math.sin(spokeRad) * pinwheelRadius + pinwheelCenterY;

        const tx = startX + (endX - startX) * morphT;
        const ty = startY + (endY - startY) * morphT;
        sumX += tx;
        sumY += ty;

        // Hover lift: in the hero fan the card rises; in the ring below the
        // hero it pops outward along its spoke and grows. Each fades with the morph.
        const lift = card.inInitialFan ? hoverCurrent[idx] * (1 - morphT) : 0;
        const ringLift = hoverCurrent[idx] * morphT;
        const ringPush = 26 * ringLift;
        const rot =
          (card.fanRotate + (spokeDeg - card.fanRotate) * morphT) *
          (1 - 0.4 * lift);
        const sc = card.fanScale + (pinwheelEndScale - card.fanScale) * morphT;
        const opacity = card.inInitialFan
          ? 1
          : smootherstep(clamp((morphT - 0.14) / 0.42, 0, 1));

        const hx = tx + Math.cos(spokeRad) * ringPush;
        const hy = ty + Math.sin(spokeRad) * ringPush - 18 * lift;
        const hoverScale = 1 + 0.05 * lift + 0.16 * ringLift;
        el.style.transform = `translate3d(${hx}px, ${hy}px, 0) rotate(${rot}deg) scale(${sc * hoverScale})`;
        // The hovered card goes to the top at once; a card being left stays
        // above the rest (but under the new one) until it has settled back.
        const baseZ = card.inInitialFan ? 20 - idx : 10 + idx;
        el.style.zIndex = String(
          hoverTargets[idx] > 0 ? 40 : hoverCurrent[idx] > 0.04 ? 30 : baseZ,
        );
        el.style.opacity = String(opacity);
        // Cards react to the pointer while the hero fan is on screen, and again
        // once the ring below the hero has fully formed; never mid-morph.
        const interactive =
          (card.inInitialFan && heroExit < 0.45) || morphT > 0.98;
        el.style.pointerEvents = interactive ? "auto" : "none";
        // Scrolling away can skip pointerleave, so drop any stale hover here.
        if (!interactive) hoverTargets[idx] = 0;
      }

      if (pinwheelCenterRef.current) {
        const count = HERO_PINWHEEL_CARDS.length;
        const badgeX = count ? sumX / count : pinwheelCenterX;
        const badgeY = count ? sumY / count : pinwheelCenterY;
        pinwheelCenterRef.current.style.opacity = String(pinwheelUiOpacity);
        pinwheelCenterRef.current.style.transform = `translate3d(${badgeX}px, ${badgeY}px, 0)`;
      }

      const inRatio = smootherstep(clamp(ap / 0.28, 0, 1));
      const exitRatio = smootherstep(clamp((ap - 0.42) / 0.22, 0, 1));
      const logoTravel = inRatio * (1 - exitRatio);

      const contentIn = smootherstep(clamp((ap - 0.14) / 0.16, 0, 1));
      const contentOut = 1 - smootherstep(clamp((ap - 0.42) / 0.18, 0, 1));
      const aboutContentOpacity = contentIn * contentOut;
      const aboutContentOffsetY = 28 * (1 - contentIn) - 24 * exitRatio;

      const orangeSlideIn = smootherstep(clamp((ap - 0.46) / 0.24, 0, 1));
      const projectTrackShift = smootherstep(clamp((ap - 0.7) / 0.3, 0, 1));

      const nextFlight = ap > 0.005 && ap < 0.65;
      // The blog, testimonial and FAQ sections are light, so the logo must be dark there.
      const lightRect = lightSectionsRef.current?.getBoundingClientRect();
      const overLightSections =
        !!lightRect && lightRect.top <= 44 && lightRect.bottom > 44;
      const nextWhite = (sp >= 0.42 && ap < 0.58) || overLightSections;
      if (nextFlight !== lastFlight) {
        lastFlight = nextFlight;
        setLogoInFlight(nextFlight);
      }
      if (nextWhite !== lastWhite) {
        lastWhite = nextWhite;
        setIsWhiteBg(nextWhite);
      }

      const targetLogoWidth = Math.min(m.vw * 0.72, 460);
      const startScale = clamp(m.navW / Math.max(1, targetLogoWidth), 0.15, 1);

      const punchT = clamp((ap - 0.22) / 0.09, 0, 1);
      const punchActive = ap >= 0.22 && ap <= 0.33 ? 1 : 0;
      const punchScaleBoost =
        punchActive * Math.sin(punchT * Math.PI * 2) * (1 - punchT) * 0.16;

      const impactShakeX =
        punchActive * Math.sin(punchT * Math.PI * 5) * (1 - punchT) * 6;
      const impactShakeY =
        punchActive * Math.cos(punchT * Math.PI * 4) * (1 - punchT) * 4;

      // Cracks race out fast from the impact, then the last hairlines creep.
      const crackSpread = easeOutCubic(clamp((ap - 0.235) / 0.075, 0, 1));
      const crackOpacity = clamp(crackSpread * 8, 0, 1) * contentOut;

      const flightScale =
        (startScale + (1 - startScale) * logoTravel) * (1 + punchScaleBoost);
      const flightDx = (m.navX - m.vw / 2) * (1 - logoTravel);
      const flightDy = (m.navY - m.vh / 2) * (1 - logoTravel);

      const logoOrangeProgress = clamp((logoTravel - 0.72) / 0.28, 0, 1);
      const logoWhiteProgress = clamp((ap - 0.55) / 0.1, 0, 1);

      if (logoFlightRef.current) {
        logoFlightRef.current.style.width = `${targetLogoWidth}px`;
        logoFlightRef.current.style.opacity = nextFlight ? "1" : "0";
        logoFlightRef.current.style.visibility = nextFlight
          ? "visible"
          : "hidden";
        logoFlightRef.current.style.transform = `translate3d(calc(-50% + ${flightDx}px), calc(-50% + ${flightDy}px), 0) scale(${flightScale})`;
      }
      if (logoDarkRef.current) {
        logoDarkRef.current.style.opacity = String(
          (1 - logoOrangeProgress) * (1 - logoWhiteProgress),
        );
      }
      if (logoOrangeRef.current) {
        logoOrangeRef.current.style.opacity = String(
          logoOrangeProgress * (1 - logoWhiteProgress),
        );
      }
      if (logoWhiteRef.current) {
        logoWhiteRef.current.style.opacity = String(logoWhiteProgress);
      }

      if (aboutShakeRef.current) {
        aboutShakeRef.current.style.transform = `translate3d(${impactShakeX}px, ${impactShakeY}px, 0)`;
      }
      if (crackOverlayRef.current) {
        crackOverlayRef.current.style.opacity = String(crackOpacity);
        crackOverlayRef.current.style.setProperty("--crack", crackSpread.toFixed(4));
      }
      if (aboutTopTextRef.current) {
        aboutTopTextRef.current.style.transform = `translate3d(0, ${aboutContentOffsetY}px, 0)`;
        aboutTopTextRef.current.style.opacity = String(aboutContentOpacity);
        aboutTopTextRef.current.style.pointerEvents =
          aboutContentOpacity > 0.2 ? "auto" : "none";
      }
      if (aboutBottomTextRef.current) {
        aboutBottomTextRef.current.style.transform = `translate3d(0, ${aboutContentOffsetY}px, 0)`;
        aboutBottomTextRef.current.style.opacity = String(aboutContentOpacity);
        aboutBottomTextRef.current.style.pointerEvents =
          aboutContentOpacity > 0.2 ? "auto" : "none";
      }
      if (orangeLayerRef.current) {
        orangeLayerRef.current.style.transform = `translate3d(${(1 - orangeSlideIn) * 100}%, 0, 0)`;
        orangeLayerRef.current.style.opacity = "1";
        orangeLayerRef.current.style.pointerEvents =
          orangeSlideIn > 0.75 ? "auto" : "none";
      }
      if (horizontalTrackRef.current) {
        horizontalTrackRef.current.style.transform = `translate3d(${-projectTrackShift * m.maxTrackShift}px, 0, 0)`;
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent exponential damping for silky scroll inertia
      const alpha = 1 - Math.exp(-12 * dt);
      current.hero += (targets.hero - current.hero) * alpha;
      current.about += (targets.about - current.about) * alpha;

      const hoverAlpha = reduceMotion ? 1 : 1 - Math.exp(-10 * dt);
      let hoverDone = true;
      for (let i = 0; i < hoverCurrent.length; i++) {
        hoverCurrent[i] += (hoverTargets[i] - hoverCurrent[i]) * hoverAlpha;
        if (Math.abs(hoverTargets[i] - hoverCurrent[i]) < 0.002) {
          hoverCurrent[i] = hoverTargets[i];
        } else {
          hoverDone = false;
        }
      }

      const heroDone = Math.abs(targets.hero - current.hero) < 0.00025;
      const aboutDone = Math.abs(targets.about - current.about) < 0.00025;

      if (heroDone) current.hero = targets.hero;
      if (aboutDone) current.about = targets.about;

      applyFrame();

      if (!heroDone || !aboutDone || !hoverDone) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const kickLoop = () => {
      readTargets();
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateMetrics = () => {
      const logoEl = document.querySelector("[data-navbar-logo]");
      const navRect = logoEl?.getBoundingClientRect();
      const trackEl = horizontalTrackRef.current;
      const trackViewportW =
        trackEl?.parentElement?.clientWidth ?? window.innerWidth;
      const maxTrackShift = trackEl
        ? Math.max(0, trackEl.scrollWidth - trackViewportW)
        : 1200;

      m.vw = window.innerWidth;
      m.vh = window.innerHeight;
      m.navX = navRect ? navRect.left + navRect.width / 2 : 98;
      m.navY = navRect ? navRect.top + navRect.height / 2 : 42;
      m.navW = navRect ? navRect.width : 148;
      m.maxTrackShift = maxTrackShift;

      const nextMobile = m.vw < 1024;
      if (nextMobile !== lastMobile) {
        lastMobile = nextMobile;
        setIsMobile(nextMobile);
      }

      readTargets();
      current.hero = targets.hero;
      current.about = targets.about;
      applyFrame();
    };

    kickLoopRef.current = kickLoop;
    setIsMobile(lastMobile);
    updateMetrics();
    window.addEventListener("scroll", kickLoop, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("scroll", kickLoop);
      window.removeEventListener("resize", updateMetrics);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const cycleWork = () => {
    setActiveCard((prev) => (prev + 1) % RECENT_WORK.length);
  };

  const orderedCards = RECENT_WORK.map(
    (_, idx) => RECENT_WORK[(activeCard + idx) % RECENT_WORK.length],
  );

  const setCardHover = (idx: number, hovered: boolean) => {
    cardHoverTargetRef.current[idx] = hovered ? 1 : 0;
    kickLoopRef.current();
  };

  return (
    <main className="flex flex-1 flex-col bg-white">
      <Navbar isLightBg={isWhiteBg} hideLogo={logoInFlight} />

      {/* Scroll Stage: Deep Green Hero with Dripping Liquid Bottom -> Warm Cream 8-Card Pinwheel */}
      <section
        ref={stageRef}
        className="relative mb-[15px] h-[225vh] w-full overflow-x-clip bg-[#FFFFFF] text-slate-950"
      >
        <div
          id="work"
          aria-hidden="true"
          className="pointer-events-none absolute top-[125vh] left-0 h-px w-px"
        />

        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FFFFFF]">
          {/* LOWER LAYER (Revealed under the dripping green hero): White Pinwheel Section */}
          <div
            ref={pinwheelUiRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-start px-5 pt-24 pb-8 will-change-opacity sm:px-8 sm:pt-28 lg:justify-center lg:px-14 lg:pt-20"
          >
            {/* Left-Aligned Heading & Subheading on Desktop, Centered Top on Mobile */}
            <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center text-center lg:items-start lg:text-left">
              <div className="max-w-xl lg:max-w-[46%]">
                <h2 className="text-[clamp(1.95rem,4.3vw,3.65rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#163828] uppercase">
                  <BlurText
                    as="span"
                    text="DESIGN THAT"
                    effect="blur"
                    animateBy="words"
                    direction="top"
                    staggerFrom="start"
                    trigger="view"
                    delay={100}
                    stepDuration={0.35}
                    blur={8}
                    distance={30}
                    className="justify-center lg:justify-start"
                  />
                  <BlurText
                    as="span"
                    text="CONVERTS"
                    effect="blur"
                    animateBy="words"
                    direction="top"
                    staggerFrom="start"
                    trigger="view"
                    delay={160}
                    stepDuration={0.35}
                    blur={8}
                    distance={30}
                    className="justify-center lg:justify-start"
                  />
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0">
                  High-craft websites, interactive motion, and brand systems
                  engineered to turn first-time attention into measurable
                  growth.
                </p>
              </div>
            </div>
          </div>

          {/* Center Badge pinned to exact center of the 8-card circle formation */}
          <div
            ref={pinwheelCenterRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center will-change-[transform,opacity]"
          >
            <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <div className="flex flex-col items-center justify-center text-center">
                <span className="text-base leading-none font-semibold tracking-tight text-[#163828] uppercase sm:text-xl">
                  100+
                </span>
                <span className="mt-1 -mr-[0.1em] text-[9px] leading-none font-semibold tracking-[0.1em] text-[#163828]/70 uppercase sm:text-[10px]">
                  LAUNCHES
                </span>
              </div>
            </div>
          </div>

          {/* UPPER LAYER: Deep Forest Green Hero + Organic Dripping Liquid Bottom */}
          <div
            ref={heroLayerRef}
            className="absolute inset-x-0 top-0 z-20 flex h-screen w-full flex-col justify-start bg-[#143728] px-5 pt-20 pb-8 text-white will-change-transform sm:px-8 lg:justify-center lg:px-14 lg:pt-20 lg:pb-10"
          >
            <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Spacer for the fanned card stack on mobile & desktop */}
              <div className="flex flex-col justify-center lg:col-span-6 lg:min-h-[420px]">
                <div
                  className="h-[245px] sm:h-[280px] lg:h-[310px]"
                  aria-hidden="true"
                />
              </div>

              {/* Right Column: Massive Stacked Headline + Comic Burst + Subtitle + Yellow CTA */}
              <div className="relative mt-20 sm:mt-24 lg:col-span-6 lg:mt-0">
                <h1 className="text-[clamp(2.85rem,7.2vw,5.75rem)] leading-[0.9] font-semibold tracking-[-0.045em] uppercase select-none">
                  <BlurText
                    as="span"
                    text="WEBSITES"
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="start"
                    trigger="load"
                    delay={55}
                    stepDuration={0.35}
                    blur={10}
                    distance={35}
                    className="text-[#F4EFE6]"
                  />
                  <span className="flex flex-wrap gap-x-2.5 lg:block">
                    <BlurText
                      as="span"
                      text="THAT"
                      effect="blur"
                      animateBy="letters"
                      direction="top"
                      staggerFrom="start"
                      trigger="load"
                      delay={65}
                      stepDuration={0.35}
                      blur={10}
                      distance={35}
                      className="text-[#8FA59A]"
                    />
                    <BlurText
                      as="span"
                      text="MOVE"
                      effect="blur"
                      animateBy="letters"
                      direction="top"
                      staggerFrom="start"
                      trigger="load"
                      delay={75}
                      stepDuration={0.35}
                      blur={10}
                      distance={35}
                      className="text-[#F4EFE6]"
                    />
                  </span>
                  <span className="relative inline-flex items-start">
                    <BlurText
                      as="span"
                      text="BRANDS"
                      effect="blur"
                      animateBy="letters"
                      direction="top"
                      staggerFrom="start"
                      trigger="load"
                      delay={85}
                      stepDuration={0.35}
                      blur={10}
                      distance={35}
                      className="text-[#F4EFE6]"
                    />
                    {/* Decorative Red Comic Burst Wedges at Top-Right of BRANDS */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 110 110"
                      className="pointer-events-none absolute -top-10 -right-11 h-14 w-14 sm:-top-14 sm:-right-20 sm:h-24 sm:w-24"
                    >
                      <polygon
                        points="22,84 52,14 78,24 28,88"
                        fill="#E52421"
                        stroke="#0B0C0E"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                      <polygon
                        points="34,92 86,44 102,68 38,96"
                        fill="#E52421"
                        stroke="#0B0C0E"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  We craft motion-first websites, bold identities, and digital
                  flagships that make people feel something—and act on it.
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#E8BD24] px-6 text-xs font-semibold tracking-tight text-slate-950 shadow-md transition hover:bg-[#F0C83B]"
                  >
                    <span>Start a project</span>
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={14}
                      strokeWidth={2.2}
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* MOBILE: Bottom Horizontal Recent Work Carousel */}
            <div className="relative z-20 -mx-5 mt-6 flex flex-col gap-2.5 sm:-mx-8 lg:hidden">
              <div className="px-5 sm:px-8">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-white/75 uppercase">
                  RECENT WORK
                </p>
              </div>

              <div className="flex w-full gap-3 overflow-x-auto px-5 pb-1 sm:px-8">
                {orderedCards.map((item) => (
                  <button
                    key={`mobile-work-${item.id}`}
                    type="button"
                    onClick={cycleWork}
                    className="flex min-w-[78vw] max-w-[310px] shrink-0 cursor-pointer items-center gap-3 rounded-2xl bg-white p-2 text-left"
                  >
                    <span className="relative block aspect-[16/10] w-[104px] shrink-0 overflow-hidden rounded-xl bg-slate-950">
                      {item.hasVideo ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          poster="/herobg.jpg"
                          aria-label="DesignnCode showcase video"
                          className="h-full w-full object-cover"
                        >
                          <source
                            src="/DesignnCode-Ad-20s-1920x1080.mp4"
                            type="video/mp4"
                          />
                        </video>
                      ) : (
                        <Image
                          src={item.image}
                          alt={item.client}
                          fill
                          sizes="110px"
                          unoptimized={item.image.endsWith(".svg")}
                          className="scale-[1.4] object-cover object-center"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                        {item.client}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-snug font-medium text-slate-900">
                        {item.summary}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* DESKTOP: Bottom-Right Stacked Recent Work Cards + CTA */}
            <div
              onMouseEnter={() => setCardsHovered(true)}
              onMouseLeave={() => setCardsHovered(false)}
              className="hidden lg:absolute lg:right-6 lg:bottom-6 lg:z-20 lg:flex lg:w-[328px] lg:flex-col lg:gap-2.5"
            >
              {cardsHovered && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-[216px] bottom-0 z-0"
                />
              )}

              <div className="relative z-10 h-[94px]">
                {orderedCards
                  .slice()
                  .reverse()
                  .map((item, revIdx, arr) => {
                    const depth = arr.length - 1 - revIdx;
                    const isFront = depth === 0;
                    const zClass =
                      depth === 0 ? "z-30" : depth === 1 ? "z-20" : "z-10";
                    const translateY = cardsHovered
                      ? depth * -104
                      : depth * -9;
                    const scale = cardsHovered ? 1 : 1 - depth * 0.05;
                    const cardBg =
                      isFront && cardsHovered
                        ? "bg-[#F3EFE8]"
                        : depth === 2 && !cardsHovered
                          ? "bg-white/85"
                          : depth === 1 && !cardsHovered
                            ? "bg-white/95"
                            : "bg-white";

                    return (
                      <button
                        key={`desktop-card-${item.id}`}
                        type="button"
                        onClick={cycleWork}
                        style={{
                          transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                        }}
                        className={`absolute inset-x-0 bottom-0 flex h-[94px] w-full origin-bottom cursor-pointer items-center gap-3.5 rounded-2xl p-2.5 text-left transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${zClass} ${cardBg}`}
                      >
                        <span
                          className={`relative block aspect-[16/10] w-[116px] shrink-0 overflow-hidden rounded-xl bg-slate-950 transition-opacity duration-300 ${
                            isFront || cardsHovered
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        >
                          {item.hasVideo ? (
                            <video
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="auto"
                              poster="/herobg.jpg"
                              aria-label="DesignnCode showcase video"
                              className="h-full w-full object-cover"
                            >
                              <source
                                src="/DesignnCode-Ad-20s-1920x1080.mp4"
                                type="video/mp4"
                              />
                            </video>
                          ) : (
                            <Image
                              src={item.image}
                              alt={item.client}
                              fill
                              sizes="120px"
                              unoptimized={item.image.endsWith(".svg")}
                              className="scale-[1.4] object-cover object-center"
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                            {item.client}
                          </span>
                          <span className="mt-1 line-clamp-3 block text-xs leading-snug font-medium text-slate-900">
                            {item.summary}
                          </span>
                        </span>
                      </button>
                    );
                  })}
              </div>

              <Link
                href="/work"
                className={`relative z-10 flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase shadow-md transition-colors duration-300 active:scale-[0.99] ${
                  cardsHovered
                    ? "bg-[#DC4A20] hover:bg-[#C63F18]"
                    : "bg-[#141619] hover:bg-black"
                }`}
              >
                <span>EXPLORE OUR RECENT WORK</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
              </Link>
            </div>

            {/* Organic Melted / Dripping Liquid Bottom Edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 210"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-full right-0 left-0 -mt-px h-[120px] w-full text-[#143728] sm:h-[165px] lg:h-[205px]"
            >
              <path
                fill="currentColor"
                d="M0,0 L1440,0 L1440,68 C1412,92 1368,88 1344,58 C1324,34 1296,42 1288,78 C1278,124 1228,128 1212,74 C1198,28 1152,32 1138,88 C1122,152 1068,154 1052,92 C1040,44 1004,36 986,78 C968,120 924,118 906,66 C890,22 850,24 836,72 C820,126 772,164 736,154 C700,144 686,84 662,60 C634,32 590,42 574,94 C556,152 508,158 492,98 C478,46 436,44 416,104 C394,170 338,202 302,188 C264,174 268,96 244,64 C216,28 168,38 148,88 C126,142 74,144 52,88 C36,48 16,42 0,58 Z"
              />
            </svg>
          </div>

          {/* SHARED MORPHING LAYER: 8 White-Bordered Cards moving from Hero Fan -> Centered Pinwheel */}
          <div className="pointer-events-none absolute inset-0 z-[25] flex items-center justify-center">
            {HERO_PINWHEEL_CARDS.map((card, idx) => (
                <div
                  key={card.id}
                  ref={(el) => {
                    pinwheelCardRefs.current[idx] = el;
                  }}
                  style={{
                    opacity: card.inInitialFan ? 1 : 0,
                    zIndex: card.inInitialFan ? 20 - idx : 10 + idx,
                  }}
                  onPointerEnter={() => setCardHover(idx, true)}
                  onPointerLeave={() => setCardHover(idx, false)}
                  onFocus={() => setCardHover(idx, true)}
                  onBlur={() => setCardHover(idx, false)}
                  className="group absolute h-[210px] w-[154px] overflow-hidden rounded-2xl border-[5px] border-white bg-slate-950 shadow-[0_22px_50px_rgba(15,23,42,0.22)] transition-shadow duration-500 ease-out will-change-[transform,opacity] hover:shadow-[0_34px_70px_rgba(15,23,42,0.34)] sm:h-[245px] sm:w-[180px] lg:h-[399px] lg:w-[291px]"
                >
                  <Image
                    src={card.image}
                    alt={`${card.views} views`}
                    fill
                    sizes="200px"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none ${card.imageClassName ?? "object-center"}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-60"
                  />
                  {/* Light sheen that sweeps across on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full z-10 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-[left] duration-700 ease-out group-hover:left-[140%] motion-reduce:hidden"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-end p-3 text-white transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <span className="text-[9px] font-medium text-white/75">
                      Impact
                    </span>
                    <span className="origin-left text-sm font-semibold tracking-tight transition-[color,transform] duration-300 group-hover:scale-110 group-hover:text-[#FFD23F] sm:text-base">
                      {card.views}
                    </span>
                  </div>
                  {card.url && (
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${card.name ?? "project"} website (opens in a new tab)`}
                      className="absolute inset-0 z-20 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                    />
                  )}
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Traveling Logo Overlay (Smooth flight: top-left -> orange center -> top-left) */}
      <div
        ref={logoFlightRef}
        aria-hidden="true"
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none fixed top-1/2 left-1/2 z-30 origin-center will-change-transform"
      >
        <div className="relative aspect-[255/76] w-full">
          <Image
            ref={logoDarkRef}
            src="/DNC%20logo.svg"
            alt=""
            width={255}
            height={76}
            unoptimized
            className="h-auto w-full object-contain brightness-0"
          />
          <div
            ref={logoOrangeRef}
            style={{
              opacity: 0,
              backgroundColor: "#DC4A20",
              WebkitMaskImage: 'url("/DNC%20logo.svg")',
              maskImage: 'url("/DNC%20logo.svg")',
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
            }}
            className="absolute inset-0"
          />
          <div
            ref={logoWhiteRef}
            style={{
              opacity: 0,
              backgroundColor: "#FFFFFF",
              WebkitMaskImage: 'url("/DNC%20logo.svg")',
              maskImage: 'url("/DNC%20logo.svg")',
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
            }}
            className="absolute inset-0"
          />
        </div>
      </div>

      {/* Below-Video Stage: About Logo Showcase -> Orange Projects Carousel */}
      <section
        ref={aboutRef}
        id="about"
        className="relative mt-[15px] h-[460vh] w-full overflow-x-clip bg-white text-slate-950"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 1: White About Section (Shakes slightly & cracks from center on logo punch) */}
          <div
            ref={aboutShakeRef}
            className="relative flex h-full w-full flex-col justify-between px-6 pt-20 pb-8 will-change-transform sm:px-10 sm:pt-24 sm:pb-10 lg:px-14 lg:pt-8 lg:pb-12"
          >
            {/* Natural Cracked White Surface Overlay (radiates organically from impact center) */}
            <div
              ref={crackOverlayRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-[2]"
            >
              <ScreenCrack />
            </div>
            {/* Top-Left Headline */}
            <div
              ref={aboutTopTextRef}
              style={{ opacity: 0, pointerEvents: "none" }}
              className="relative z-10 max-w-xl will-change-transform"
            >
              <h2 className="text-[clamp(2rem,4.4vw,3.65rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-slate-950">
                <BlurText
                  as="span"
                  text="Your vision"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={120}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
                <BlurText
                  as="span"
                  text="grew wings."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={160}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
                <BlurText
                  as="span"
                  text="Your site didn't."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={200}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
              </h2>
            </div>

            {/* Bottom-Right Copy + Underlined CTA */}
            <div
              ref={aboutBottomTextRef}
              style={{ opacity: 0, pointerEvents: "none" }}
              className="relative z-10 self-end will-change-transform lg:mr-[4vw] lg:mb-6"
            >
              <p className="max-w-[270px] text-sm leading-relaxed font-normal text-slate-600 sm:text-[15px]">
                We bridge the heart-racing gap between who you&apos;ve become
                and how the world feels you online.
              </p>
              <a
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 border-b border-slate-950 pb-1 text-sm font-semibold tracking-tight text-slate-950 transition hover:opacity-70"
              >
                <span>Meet the minds behind it</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={15}
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>

          {/* Layer 2: Orange Projects Showcase (Slides from Right to Left, then fades off to white) */}
          <div
            ref={orangeLayerRef}
            style={{
              transform: "translate3d(100%, 0, 0)",
              opacity: 1,
              pointerEvents: "none",
            }}
            className="absolute inset-0 z-20 flex flex-col justify-center overflow-hidden bg-[#DC4A20] px-6 pt-20 pb-10 text-white will-change-[transform,opacity] sm:px-10 sm:pt-24 lg:px-14 lg:pt-24"
          >
            <div className="w-full overflow-visible">
              <div
                ref={horizontalTrackRef}
                className="flex w-max items-center gap-10 will-change-transform sm:gap-12 lg:gap-16"
              >
                {/* Heading moves smoothly with the cards from right to left */}
                <div className="w-[74vw] max-w-[300px] shrink-0 sm:w-[290px]">
                  <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
                    <BlurText
                      as="span"
                      text="Still"
                      effect="blur"
                      animateBy="words"
                      direction="top"
                      staggerFrom="start"
                      trigger="view"
                      delay={150}
                      stepDuration={0.35}
                      blur={10}
                      distance={40}
                    />
                    <BlurText
                      as="span"
                      text="speechless."
                      effect="blur"
                      animateBy="words"
                      direction="top"
                      staggerFrom="start"
                      trigger="view"
                      delay={200}
                      stepDuration={0.35}
                      blur={10}
                      distance={40}
                    />
                  </h2>
                  <p className="mt-4 max-w-[250px] text-sm leading-relaxed text-white/85">
                    Four moments where brave founders handed us a blank canvas—and
                    watched everything shift.
                  </p>
                </div>

                {/* Project Cards */}
                {BLOWN_AWAY_PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    className="group w-[78vw] max-w-[440px] shrink-0 lg:w-[540px] lg:max-w-none"
                  >
                    {/* Hover: the frame lifts and tilts onto a hard ink shadow,
                        the shot zooms a touch, a sheen sweeps and the badge wiggles. */}
                    <div className="relative aspect-[16/10] w-full overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-3 group-hover:-rotate-[1.5deg] motion-reduce:transition-none">
                      <div className="relative h-full w-full overflow-hidden rounded-xl bg-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.22)] ring-1 ring-white/25 transition-[box-shadow] duration-500 group-hover:shadow-[12px_14px_0_#141619] group-hover:ring-4 group-hover:ring-white">
                        <div
                          className="absolute inset-0"
                          style={{ scale: project.imageZoom }}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 80vw, 540px"
                            unoptimized={project.image.endsWith(".svg")}
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-[left] duration-1000 ease-out group-hover:left-[150%] motion-reduce:hidden"
                        />
                      </div>

                      {project.badge && (
                        <span className="absolute right-4 -bottom-4 z-10 -rotate-3 bg-white px-4 py-1.5 text-sm font-black tracking-[-0.02em] text-[#DC4A20] uppercase shadow-lg group-hover:animate-[badge-wiggle_0.6s_ease-in-out] sm:text-base">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="w-fit text-xl font-bold tracking-tight text-white decoration-[#FFD23F] decoration-wavy decoration-2 underline-offset-[6px] transition-transform duration-300 group-hover:translate-x-1 group-hover:underline sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-semibold tracking-[0.08em] text-white/75 uppercase">
                          {project.tags}
                        </p>
                      </div>

                      <p className="max-w-[190px] text-right text-xs leading-snug text-white/85">
                        {project.outcome}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Bottom-center View All CTA pinned while the orange carousel section remains visible */}
            <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex justify-center sm:bottom-8">
              <Link
                href="/work"
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase shadow-[0_12px_28px_rgba(15,23,42,0.18)] transition hover:bg-[#141619] hover:text-white active:scale-[0.98]"
              >
                <span>View all</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={15} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div ref={lightSectionsRef} className="flex w-full flex-col">
        <BlogsSection />

        <div className="relative z-20 mt-[15px] mb-[8px]">
          <TestimonialSection />
        </div>

        <div className="relative z-20 mt-[76px] mb-[15px] sm:mt-[112px]">
          <FaqSection tightTop />
        </div>
      </div>

      <Footer />
    </main>
  );
}
