"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import { TESTIMONIALS } from "../lib/testimonials";
import Footer from "../components/Footer";
import { Blocky, Moss, Noodle, Perch, Puff, Sunny, Zip } from "../components/Doodles";
import { saveInquiryReceipt } from "../lib/inquiry-receipt";

const SERVICE_OPTIONS = [
  { label: "UI/UX Design", color: "#CF3F18", ink: "#FFFFFF" },
  { label: "Website Development", color: "#263BBF", ink: "#FFFFFF" },
  { label: "Marketing", color: "#D8E66B", ink: "#143728" },
  { label: "Branding", color: "#143728", ink: "#FFFFFF" },
  { label: "Social Media", color: "#F2A7C8", ink: "#141619" },
];

const TIMELINE_OPTIONS = ["ASAP", "Within a month", "1–3 months", "Just exploring"];

const NEXT_STEPS = [
  {
    title: "We read your brief",
    body: "A real person from the studio reviews what you shared and looks at your brand, site and competitors.",
    bg: "#263BBF",
    fg: "#FFFFFF",
    accent: "#FFD23F",
  },
  {
    title: "Quick discovery call",
    body: "A relaxed chat to understand your goals, audience, timeline and budget. No hard sell.",
    bg: "#F2A7C8",
    fg: "#141619",
    accent: "#263BBF",
  },
  {
    title: "Clear plan & quote",
    body: "You get a scoped proposal with deliverables, timeline and price, so you know exactly what to expect.",
    bg: "#D8E66B",
    fg: "#143728",
    accent: "#CF3F18",
  },
];

const FIELD_CLASS =
  "peer w-full rounded-xl border border-slate-200 bg-white px-4 pt-6 pb-2.5 text-sm text-slate-950 placeholder-transparent transition focus:border-[#263BBF] focus:ring-4 focus:ring-[#263BBF]/10 focus:outline-none";

const LABEL_CLASS =
  "pointer-events-none absolute top-2 left-4 text-[11px] font-semibold tracking-[0.04em] text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:tracking-[0.04em] peer-focus:text-[#263BBF]";

function StepLabel({ n, text, hint }: { n: string; text: string; hint?: string }) {
  return (
    <div className="mb-3 flex items-baseline gap-2.5">
      <span className="text-[11px] font-bold tracking-[0.12em] text-[#DC4A20]">{n}</span>
      <span className="text-sm font-semibold text-slate-950">{text}</span>
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </div>
  );
}

export default function ContactPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const currentCase = TESTIMONIALS[activeTestimonial];

  const toggleService = (label: string) => {
    setServices((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );
    setSubmitError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (services.length === 0) {
      setSubmitError("Pick at least one service so we know where to start.");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    const fullNotes = [notes.trim(), timeline ? `Timeline: ${timeline}` : ""]
      .filter(Boolean)
      .join("\n\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          countryCode,
          phone,
          notes: fullNotes,
          topics: services,
          source: "contact-page",
          website_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send inquiry.");
      }
      saveInquiryReceipt({ name, service: services.join(", ") });
      router.push("/thank-you");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="top" className="min-h-screen w-full overflow-x-clip bg-white text-slate-950">
      <Navbar isLightBg />

      {/* ---------------- Hero ---------------- */}
      <section className="relative mx-auto w-full max-w-[1280px] px-4 pt-28 sm:px-6 sm:pt-32 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F9F8F6] px-3.5 py-1.5 text-xs font-semibold text-slate-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
              </span>
              Say hello, we&apos;re listening
            </span>
            <h1 className="mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-slate-950">
              <BlurText
                as="span"
                text="Got an idea?"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={60}
                stepDuration={0.35}
                blur={8}
                distance={30}
              />
              <span className="block">
                <BlurText
                  as="span"
                  text="Let's make it"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={140}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="text-[#263BBF]"
                />{" "}
                <span className="relative inline-block -rotate-2 rounded-2xl bg-[#FFD23F] px-3 pb-1 text-[#141619]">
                  unforgettable.
                </span>
              </span>
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600 lg:col-span-4 lg:pb-3">
            Websites, stores, apps and brands that people remember. Tell us a little
            about your project and we&apos;ll come back with ideas, a timeline and a
            clear quote.
          </p>
        </div>

        {/* Doodle crew standing on a line */}
        <div aria-hidden="true" className="relative mt-10 flex items-end justify-between gap-2 border-b-2 border-[#141619] px-2 sm:justify-start sm:gap-8 sm:px-6">
          <Puff className="h-14 w-14 sm:h-20 sm:w-20" delay={0} />
          <Noodle className="h-16 w-10 sm:h-24 sm:w-14" delay={0.4} />
          <Blocky className="h-12 w-12 sm:h-16 sm:w-16" delay={0.8} />
          <Zip className="hidden h-20 w-12 sm:block" delay={0.2} />
          <Moss className="h-12 w-14 sm:h-16 sm:w-20" delay={0.6} />
          <Sunny className="hidden h-16 w-16 md:block" delay={1} />
          <span className="font-caveat ml-auto hidden pb-3 text-2xl text-slate-500 lg:block">
            the crew is waiting for your brief ↓
          </span>
        </div>
      </section>

      {/* ---------------- Form + proof ---------------- */}
      <section className="mx-auto mt-10 mb-[15px] w-full max-w-[1280px] px-4 pb-10 sm:mt-14 sm:px-6 sm:pb-12 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Form card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200 bg-[#F9F8F6] p-5 sm:p-8"
            >
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                aria-hidden="true"
                className="hidden"
              />

              <StepLabel n="01" text="Who are we talking to?" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative">
                  <input
                    id="c-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={FIELD_CLASS}
                  />
                  <label htmlFor="c-name" className={LABEL_CLASS}>Your name</label>
                </div>
                <div className="relative">
                  <input
                    id="c-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className={FIELD_CLASS}
                  />
                  <label htmlFor="c-email" className={LABEL_CLASS}>Email address</label>
                </div>
                <div className="flex gap-2 sm:col-span-2">
                  <select
                    aria-label="Country dial code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-24 shrink-0 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 focus:border-[#263BBF] focus:ring-4 focus:ring-[#263BBF]/10 focus:outline-none"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+971">+971</option>
                    <option value="+61">+61</option>
                    <option value="+65">+65</option>
                    <option value="+49">+49</option>
                  </select>
                  <div className="relative flex-1">
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className={FIELD_CLASS}
                    />
                    <label htmlFor="c-phone" className={LABEL_CLASS}>Phone number</label>
                  </div>
                </div>
              </div>

              <fieldset className="mt-8">
                <legend className="contents">
                  <StepLabel n="02" text="What can we help with?" hint="Pick one or more" />
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((opt) => {
                    const active = services.includes(opt.label);
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleService(opt.label)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 active:scale-95"
                        style={
                          active
                            ? { background: opt.color, color: opt.ink, borderColor: opt.color }
                            : { background: "#FFFFFF", color: "#334155", borderColor: "#E2E8F0" }
                        }
                      >
                        <span
                          aria-hidden="true"
                          className="grid h-4 w-4 place-items-center rounded-full transition"
                          style={{
                            background: active ? opt.ink : opt.color,
                            color: active ? opt.color : opt.ink,
                          }}
                        >
                          {active && (
                            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                              <path d="M2.5 6.2 5 8.5l4.5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </span>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-8">
                <legend className="contents">
                  <StepLabel n="03" text="When do you want to start?" hint="Optional" />
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTimeline(active ? "" : opt)}
                        className={`cursor-pointer rounded-xl border px-3 py-3 text-sm font-medium transition duration-200 active:scale-95 ${
                          active
                            ? "border-[#141619] bg-[#141619] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8">
                <StepLabel n="04" text="Tell us about your brand" hint="Optional" />
                <div className="relative">
                  <textarea
                    id="c-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Goals, links, inspiration, anything that helps"
                    className={`${FIELD_CLASS} resize-none`}
                  />
                  <label htmlFor="c-notes" className={LABEL_CLASS}>
                    Goals, links, inspiration, anything that helps
                  </label>
                </div>
              </div>

              <AnimatePresence>
                {submitError && (
                  <motion.p
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                  >
                    {submitError}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={submitting}
                className="group relative mt-14 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#DC4A20] px-5 py-4 text-sm font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#E03B00] disabled:opacity-60"
              >
                {/* Perch sits on the button's top edge, legs dangling over the front. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[41px] right-6 h-16 w-[51px]"
                >
                  <span className="block h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.8,0.64,1)] group-hover:-translate-y-1.5">
                    <Perch delay={0.3} className="h-full w-full" />
                  </span>
                </span>
                <span>{submitting ? "Sending..." : "Send inquiry"}</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={16}
                  strokeWidth={2}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <div className="my-4 flex items-center gap-3 text-[11px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                <span className="h-px flex-1 bg-slate-200" />
                or
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-base font-semibold text-[#06301A] transition-colors hover:bg-[#20C45D]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="#FFFFFF" className="h-6 w-6">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Message on WhatsApp</span>
              </a>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} className="text-[#22C55E]" />
                No spam, no pressure. Your details stay with us.
              </p>
            </form>
          </div>

          {/* Social proof column */}
          <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <a
              href="https://share.google/qgrLGgRaGvjzn0qs5"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(15,23,42,0.4)]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-semibold text-slate-950">5.0</span>
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <HugeiconsIcon key={star} icon={StarIcon} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 transition-colors group-hover:text-slate-800">
                  <span>Read our Google Reviews</span>
                  <HugeiconsIcon icon={ArrowRight02Icon} size={12} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" />
                </p>
              </div>
              <div className="relative h-7 w-24 shrink-0">
                <Image src="/Google_2026_logo.svg.webp" alt="Google" fill sizes="96px" className="object-contain object-right" />
              </div>
            </a>

            {/* Testimonial card */}
            <div className="flex flex-col overflow-hidden rounded-3xl bg-[#141619] text-white">
              <div className="relative p-6 sm:p-7">
                <span aria-hidden="true" className="absolute -top-6 right-5 font-serif text-[9rem] leading-none text-[#FFD23F]/90">
                  &ldquo;
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCase.brand}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white">
                        <Image src={currentCase.image} alt={currentCase.role} fill sizes="40px" className="object-contain p-1" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{currentCase.author}</p>
                        <p className="text-[11px] text-white/60">
                          {currentCase.role}
                          {currentCase.website && (
                            <>
                              {" · "}
                              <a
                                href={currentCase.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-white/30 underline-offset-2 transition hover:text-white"
                              >
                                {currentCase.website.replace(/^https?:\/\//, "")}
                              </a>
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    <blockquote className="relative mt-5 text-[15px] leading-relaxed text-white/90 sm:text-base">
                      {currentCase.quote}
                    </blockquote>

                    <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                      <Image
                        src={currentCase.previewImage ?? currentCase.image}
                        alt={`${currentCase.brand} website preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        unoptimized={(currentCase.previewImage ?? currentCase.image).endsWith(".svg")}
                        className="object-cover object-center"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Client switcher */}
              <div className="flex overflow-x-auto border-t border-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeTestimonial;
                  return (
                    <button
                      key={item.brand}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`relative min-w-[110px] flex-1 shrink-0 cursor-pointer border-r border-white/10 px-3 py-4 text-center text-[11px] font-semibold tracking-[0.08em] uppercase transition last:border-r-0 ${
                        isActive ? "text-white" : "text-white/40 hover:text-white/80"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[3px] bg-[#FFD23F] transition-opacity ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <span>{item.brand}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- What happens next ---------------- */}
      <section className="mx-auto w-full max-w-[1280px] px-4 pb-6 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.04] font-semibold tracking-[-0.03em]">
            What happens after you hit send?
          </h2>
          <p className="max-w-sm text-sm text-slate-600">
            No black holes, no endless forms. Here&apos;s exactly how it goes.
          </p>
        </div>
        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {NEXT_STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ rotate: i % 2 ? 1.2 : -1.2, y: -4 }}
              className="relative overflow-hidden rounded-3xl p-7"
              style={{ background: step.bg, color: step.fg }}
            >
              <span
                aria-hidden="true"
                className="absolute -right-3 -bottom-10 text-[9rem] leading-none font-black tracking-[-0.06em] opacity-15"
              >
                {i + 1}
              </span>
              <span
                className="inline-grid h-9 w-9 place-items-center rounded-full text-sm font-bold"
                style={{ background: step.accent, color: step.bg }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative mt-10 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="relative mt-2 max-w-xs text-sm leading-relaxed opacity-85">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <div className="relative z-20 mt-[15px]">
        <FaqSection tightTop />
      </div>

      <Footer />
    </main>
  );
}
