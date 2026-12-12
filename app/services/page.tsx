"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import NumbersSection from "../components/NumbersSection";
import ServicesHero from "../components/ServicesHero";
import { type ServiceDetail, SERVICES_DATA } from "../lib/services";

interface CarouselProject {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageClassName?: string;
}

const CAROUSEL_PROJECTS: CarouselProject[] = [
  {
    id: "p1",
    title: "Periton Film",
    tag: "Cinematic Web",
    image: "/hero.jpg",
    imageClassName: "object-center",
  },
  {
    id: "p2",
    title: "Kove Studios",
    tag: "3D Motion",
    image: "/herobg.jpg",
    imageClassName: "object-center",
  },
  {
    id: "p3",
    title: "Atelier Nord",
    tag: "Digital Flagship",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
  },
  {
    id: "p4",
    title: "Volta Tech",
    tag: "Design System",
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
  },
  {
    id: "p5",
    title: "Lumina Labs",
    tag: "AI Interface",
    image: "/herobg.jpg",
    imageClassName: "object-bottom contrast-105",
  },
];

// Site palette, one per service, repeated if there are more services than colours.
// `title` is the colour the giant service name turns on hover (readable on white).
const SERVICE_THEMES = [
  { bg: "#263BBF", fg: "#FFFFFF", accent: "#FFD23F", title: "#263BBF" },
  { bg: "#F2A7C8", fg: "#141619", accent: "#263BBF", title: "#C2417A" },
  { bg: "#D8E66B", fg: "#143728", accent: "#CF3F18", title: "#143728" },
  { bg: "#CF3F18", fg: "#FFFFFF", accent: "#FFD23F", title: "#CF3F18" },
  { bg: "#143728", fg: "#FFFFFF", accent: "#D8E66B", title: "#143728" },
];

function ServiceCard({ service, idx }: { service: ServiceDetail; idx: number }) {
  const theme = SERVICE_THEMES[idx % SERVICE_THEMES.length];

  return (
    <div
      className="overflow-hidden rounded-[22px] p-2"
      style={{ background: theme.bg, color: theme.fg }}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px]" style={{ background: theme.fg }}>
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(max-width: 768px) 92vw, 320px"
          className="object-cover"
        />
        <span
          className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] uppercase"
          style={{ background: theme.accent, color: theme.bg === "#FFFFFF" ? "#141619" : theme.bg }}
        >
          {service.timeline}
        </span>
      </div>

      <div className="px-3 pt-3.5 pb-3">
        <div className="flex items-baseline gap-2.5">
          <span className="text-xs font-bold tracking-[0.12em]" style={{ color: theme.accent }}>
            {service.num}
          </span>
          <h3 className="text-xl leading-tight font-semibold tracking-[-0.02em]">
            {service.title}
          </h3>
        </div>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {service.deliverables.slice(0, 3).map((item) => (
            <li
              key={item}
              className="rounded-full border px-2.5 py-1 text-[11px] leading-tight font-medium"
              style={{ borderColor: `color-mix(in srgb, ${theme.fg} 35%, transparent)` }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const whiteSheetRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const serviceCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number | null>(null);

  // Opens a service card and, on desktop, places it right beside the service name.
  const showService = (idx: number, link: HTMLElement) => {
    const area = spotlightRef.current;
    const card = serviceCardRefs.current[idx];
    if (area && card) {
      const areaRect = area.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      const gap = 18;
      const edge = 14;
      const maxLeft = areaRect.width - card.offsetWidth - edge;
      const maxTop = areaRect.height - card.offsetHeight - edge;
      const left =
        idx % 2 === 0
          ? linkRect.left - areaRect.left - card.offsetWidth - gap
          : linkRect.right - areaRect.left + gap;
      const top =
        linkRect.top -
        areaRect.top +
        linkRect.height / 2 -
        card.offsetHeight / 2;
      card.style.left = `${Math.max(edge, Math.min(maxLeft, left))}px`;
      card.style.top = `${Math.max(edge, Math.min(maxTop, top))}px`;
    }
    setActiveServiceIdx(idx);
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      <ServicesHero
        onLightBgChange={setIsLightBg}
        onExplore={() =>
          whiteSheetRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Studio numbers (shared with the homepage). The top padding leaves white
          space for the hero's wavy drip edge to hang over. */}
      <div ref={whiteSheetRef} className="pt-[80px] sm:pt-[95px] lg:pt-[105px]">
        <NumbersSection showRibbons={false} backdrop="#FFFFFF" />
      </div>

      {/* Services Spotlight: hover (desktop) or tap (mobile) a service to see its card */}
      <section className="relative mt-[15px] mb-[15px] w-full bg-white">
        <div
          ref={spotlightRef}
          className="relative flex w-full flex-col items-center overflow-hidden bg-white px-4 pt-14 pb-10 sm:px-8 md:h-screen md:min-h-[640px] md:justify-between md:pt-28 md:pb-12"
        >
          <p className="relative z-10 text-[11px] font-medium tracking-[0.14em] text-slate-600 uppercase">
            (SERVICES WE OFFER)
          </p>

          {/* Mobile: numbered list; tapping a row opens its card in place */}
          <ul className="mt-6 w-full border-t-2 border-slate-950 md:hidden">
            {SERVICES_DATA.map((service, idx) => {
              const open = activeServiceIdx === idx;
              const theme = SERVICE_THEMES[idx % SERVICE_THEMES.length];
              return (
                <li key={service.slug} className="border-b-2 border-slate-950">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`svc-panel-${idx}`}
                    onClick={() => setActiveServiceIdx(open ? null : idx)}
                    className="flex w-full cursor-pointer items-center gap-3 py-4 text-left"
                  >
                    <span className="w-6 shrink-0 text-[11px] font-bold tracking-[0.1em] text-slate-500">
                      {service.num}
                    </span>
                    <span className="flex-1 text-[clamp(1.5rem,7vw,2.1rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-slate-950 uppercase">
                      {service.title}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: open ? 135 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      style={{ background: theme.bg, color: theme.fg }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="h-4 w-4">
                        <path d="M12 4v16M4 12h16" />
                      </svg>
                    </motion.span>
                  </button>
                  <motion.div
                    id={`svc-panel-${idx}`}
                    initial={false}
                    animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                    inert={!open}
                  >
                    <div className="pb-4">
                      <ServiceCard service={service} idx={idx} />
                      <Link
                        href={`/services/${service.slug}`}
                        className="mt-3 flex items-center justify-between rounded-full bg-[#141619] px-5 py-3 text-sm font-semibold text-white"
                      >
                        <span>Explore {service.title}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>

          {/* Desktop: giant stacked titles; hovering one pops its card up beside it */}
          <div
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActiveServiceIdx(null);
            }}
            className="relative z-10 hidden w-full max-w-5xl flex-col items-center justify-center text-center md:flex"
          >
            {SERVICES_DATA.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") showService(idx, e.currentTarget);
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) showService(idx, e.currentTarget);
                }}
                onBlur={() => setActiveServiceIdx(null)}
                data-service-title
                className="relative py-1 text-[clamp(2.2rem,5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-slate-950 uppercase"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[0.45em] right-full mr-3 text-xs font-bold tracking-[0.1em] transition-opacity duration-300 ${
                    activeServiceIdx === idx ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ color: SERVICE_THEMES[idx % SERVICE_THEMES.length].title }}
                >
                  {service.num}
                </span>
                <span
                  className={`transition-[opacity,color] duration-300 ${
                    activeServiceIdx === null || activeServiceIdx === idx ? "opacity-100" : "opacity-15"
                  }`}
                  style={
                    activeServiceIdx === idx
                      ? { color: SERVICE_THEMES[idx % SERVICE_THEMES.length].title }
                      : undefined
                  }
                >
                  {service.title}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop card layer (placed by showService) */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
            {SERVICES_DATA.map((service, idx) => (
              <div
                key={`card-${service.slug}`}
                ref={(el) => {
                  serviceCardRefs.current[idx] = el;
                }}
                className="absolute w-[280px] min-[1600px]:w-[330px]"
              >
                <motion.div
                  aria-hidden={activeServiceIdx !== idx}
                  initial={false}
                  animate={
                    activeServiceIdx === idx
                      ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: idx % 2 === 0 ? -3 : 3 }
                      : { opacity: 0, x: idx % 2 === 0 ? 30 : -30, y: 16, scale: 0.8, rotate: idx % 2 === 0 ? -10 : 10 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20, opacity: { duration: 0.15 } }}
                >
                  <ServiceCard service={service} idx={idx} />
                </motion.div>
              </div>
            ))}
          </div>

          <p className="relative z-10 hidden min-h-10 max-w-xl text-center text-xs leading-relaxed font-medium tracking-[0.04em] text-slate-700 uppercase md:block">
            {activeServiceIdx === null
              ? "Hover a service to see what's included"
              : SERVICES_DATA[activeServiceIdx].tagline}
          </p>
        </div>
      </section>

      <section className="relative z-10 mt-[15px] mb-[15px] bg-white px-4 pt-6 pb-10 sm:px-6 sm:pb-12 lg:px-10">
        <div className="mx-auto w-full max-w-[1320px]">

          {/* Centered Heading + 4:3 Projects Carousel */}
          <div className="mt-[15px] mb-[15px] pt-8 sm:pt-10">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-[clamp(2rem,4vw,3.15rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-slate-950">
                <BlurText
                  as="span"
                  text="Selected work."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={80}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="justify-center"
                />
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                A glimpse into the brand flagships, interactive builds, and
                digital experiences we&apos;ve shipped.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                aria-label="Previous projects"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} size={18} strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label="Next projects"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
              >
                <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
              </button>
            </div>

            <div
              ref={carouselRef}
              className="mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CAROUSEL_PROJECTS.map((project) => (
                <Link
                  key={project.id}
                  href="/work"
                  className="group w-[82%] shrink-0 snap-start sm:w-[48%] lg:w-[36%]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 36vw"
                      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${project.imageClassName ?? "object-center"}`}
                    />
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <h3 className="text-base font-medium tracking-tight text-slate-950 transition-colors group-hover:text-[#DC4A20] sm:text-lg">
                      {project.title}
                    </h3>
                    <span className="rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-slate-600 uppercase">
                      {project.tag}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
