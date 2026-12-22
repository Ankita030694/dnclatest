import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";
import Navbar from "../../components/Navbar";
import BlurText from "../../components/BlurText";
import FaqSection from "../../components/FaqSection";
import Footer from "../../components/Footer";
import ServiceVisual from "../../components/ServiceVisual";
import { SERVICES_DATA, getServiceBySlug } from "../../lib/services";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: {
      title: service.seoTitle,
      description: service.metaDescription,
      type: "website",
      siteName: "DesignnCode Studio",
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.metaDescription,
    },
  };
}

function SectionHeading({ eyebrow, text }: { eyebrow: string; text: string }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.14em] text-[#DC4A20] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-slate-950">
        <BlurText
          as="span"
          text={text}
          effect="blur"
          animateBy="words"
          direction="top"
          staggerFrom="start"
          trigger="view"
          delay={60}
          stepDuration={0.32}
          blur={8}
          distance={25}
        />
      </h2>
    </div>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const { theme } = service;
  const related = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.metaDescription,
      provider: { "@type": "Organization", name: "DesignnCode Studio" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.deliverablesTitle,
        itemListElement: service.deliverables.map((d) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: d },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="mx-auto w-full max-w-[1180px] px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 text-xs font-medium text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-slate-950">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/services" className="hover:text-slate-950">Services</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-slate-950">{service.title}</li>
          </ol>
        </nav>

        {/* Service illustration */}
        <ServiceVisual service={service} />

        {/* Intro: sticky title + overview */}
        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <span
              className="inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.12em] uppercase"
              style={{ background: theme.bg, color: theme.fg }}
            >
              {service.num} · {service.timeline}
            </span>
            <h1 className="mt-4 text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-[#263BBF] uppercase">
              <BlurText
                as="span"
                text={service.title}
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={60}
                stepDuration={0.35}
                blur={10}
                distance={35}
              />
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {service.tagline}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {cap}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#141619] px-5 py-2.5 text-xs font-semibold tracking-tight text-white transition hover:bg-black"
              >
                <span>Start this service</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={2} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition-colors hover:text-[#263BBF]"
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2} />
                <span>All services</span>
              </Link>
            </div>
          </div>

          <div className="space-y-6 text-[15px] leading-[1.75] text-slate-800 sm:text-base lg:col-span-7">
            {service.overview.map((paragraph, idx) => (
              <p key={`ov-${idx}`}>{paragraph}</p>
            ))}

            <h2 className="pt-3 text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase sm:text-2xl">
              <BlurText
                as="span"
                text={service.deliverablesTitle}
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={80}
                stepDuration={0.32}
                blur={8}
                distance={25}
              />
            </h2>

            <ul className="grid grid-cols-1 gap-3 border-t border-dashed border-slate-200 pt-4 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-slate-700">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={18}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-[#DC4A20]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="rounded-2xl bg-[#F6F7F9] p-5 text-sm leading-relaxed text-slate-700">
              {service.closingNote}
            </p>
          </div>
        </div>

        {/* Benefits */}
        <section className="mt-20 sm:mt-28">
          <SectionHeading eyebrow="Why it works" text={service.benefitsTitle} />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((b, i) => (
              <div
                key={b.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.35)]"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl text-sm font-bold"
                  style={{ background: theme.bg, color: theme.fg }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg leading-snug font-semibold tracking-[-0.02em] text-slate-950">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mt-20 sm:mt-28">
          <SectionHeading eyebrow="How we work" text={`Our ${service.title} process`} />
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-4">
            {service.process.map((step, i) => (
              <li key={step.title} className="relative md:pt-8">
                {/* Connector line on desktop */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-0 hidden h-px w-full border-t border-dashed border-slate-300 md:block"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 hidden h-6 w-6 place-items-center rounded-full text-[10px] font-bold md:grid"
                  style={{ background: theme.bg, color: theme.fg }}
                >
                  {i + 1}
                </span>
                <p className="text-xs font-bold tracking-[0.12em] text-[#DC4A20] uppercase md:hidden">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-base font-semibold tracking-[-0.01em] text-slate-950 md:mt-4">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Long-form SEO content */}
        <section className="mt-20 grid grid-cols-1 gap-12 sm:mt-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-bold tracking-[0.14em] text-[#DC4A20] uppercase">
                The details
              </p>
              <p className="mt-3 text-2xl leading-tight font-semibold tracking-[-0.03em] text-slate-950">
                Everything you need to know about our {service.title.toLowerCase()} service.
              </p>
              <ul className="mt-6 space-y-2 border-l border-slate-200 pl-4 text-sm">
                {service.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#detail-${i}`} className="text-slate-600 transition hover:text-[#263BBF]">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-12 lg:col-span-8">
            {service.sections.map((s, i) => (
              <div key={s.heading} id={`detail-${i}`} className="scroll-mt-28">
                <h2 className="text-xl leading-snug font-semibold tracking-[-0.02em] text-slate-950 sm:text-2xl">
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-[1.8] text-slate-700 sm:text-base">
                  {s.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ideal for + Stack */}
        <section className="mt-20 grid grid-cols-1 gap-4 sm:mt-28 lg:grid-cols-2">
          <div className="rounded-3xl p-7 sm:p-9" style={{ background: theme.bg, color: theme.fg }}>
            <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              Who this service is for
            </h2>
            <ul className="mt-6 space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ background: theme.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-[#F9F8F6] p-7 sm:p-9">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-2xl">
              Tools &amp; technology we use
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {service.stack.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              We choose proven, well-supported tools so your project stays fast,
              secure and easy to maintain long after launch.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="relative mt-20 overflow-hidden rounded-3xl bg-[#141619] px-7 py-12 text-white sm:mt-28 sm:px-12 sm:py-16">
          <span
            aria-hidden="true"
            className="absolute -top-24 -right-16 h-72 w-72 rounded-full opacity-90"
            style={{ background: theme.bg }}
          />
          <span
            aria-hidden="true"
            className="absolute -right-6 -bottom-20 h-44 w-44 rounded-full opacity-90"
            style={{ background: theme.accent }}
          />
          <div className="relative max-w-xl">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.04] font-semibold tracking-[-0.03em]">
              Ready to start your {service.title.toLowerCase()} project?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              Tell us what you are building and we will get back to you
              with ideas, a realistic timeline and a clear quote.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#141619] transition hover:bg-[#FFD23F]"
            >
              <span>Get a free quote</span>
              <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} />
            </Link>
          </div>
        </section>

        {/* Related services */}
        <section className="mt-20 sm:mt-28">
          <SectionHeading eyebrow="Explore more" text="Other services we offer" />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1"
                style={{ background: s.theme.bg, color: s.theme.fg }}
              >
                <span className="text-xs font-bold tracking-[0.12em]" style={{ color: s.theme.accent }}>
                  {s.num}
                </span>
                <span className="mt-8 text-lg leading-tight font-semibold tracking-[-0.02em]">
                  {s.title}
                </span>
                <span className="mt-2 line-clamp-2 text-xs opacity-80">{s.tagline}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold">
                  Learn more
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={14}
                    strokeWidth={2}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <FaqSection title={`${service.title} FAQs`} items={service.faqs} />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      <Suspense fallback={<div className="min-h-[70vh] w-full bg-white" />}>
        <ServiceDetailContent params={params} />
      </Suspense>

      <Footer />
    </main>
  );
}
