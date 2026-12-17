import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../../components/Navbar";
import BlurText from "../../components/BlurText";
import FaqSection from "../../components/FaqSection";
import Footer from "../../components/Footer";
import ProjectImage from "../../components/ProjectImage";
import { Perch } from "../../components/Doodles";
import {
  fetchProjectBySlug,
  fetchPublishedProjects,
} from "../../lib/projects-service";

// Cache Components needs at least one param; a placeholder resolves to notFound().
export async function generateStaticParams() {
  const projects = await fetchPublishedProjects();
  if (projects.length === 0) return [{ slug: "__placeholder__" }];
  return projects.map((project) => ({ slug: project.slug }));
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Load from Firestore at request time: the Firebase SDK reads Date.now()
  // internally, which Cache Components rejects while prerendering.
  await connection();
  const project = await fetchProjectBySlug(slug);

  if (!project || project.status === "draft") {
    notFound();
  }

  return (
    <>
      {/* Split Project Hero in the site's sticker/graffiti style:
          heading + summary on the left, screenshot on the right */}
      <section className="relative z-0 w-full overflow-hidden bg-[linear-gradient(to_bottom,#EFECE4_0%,#EFECE4_60%,#FFFFFF_100%)] px-4 pt-24 pb-14 sm:px-6 sm:pt-28 sm:pb-20 lg:px-10">
        {/* Dot grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 text-[#141619]/15 [background-image:radial-gradient(currentColor_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black_45%,transparent_90%)]"
        />
        {/* Paint blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 -z-10 h-72 w-72 rounded-full bg-[#D8E66B]/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -right-20 -z-10 h-80 w-80 rounded-full bg-[#F2A7C8]/40 blur-3xl"
        />

        <div className="mx-auto flex w-full max-w-[1448px] flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="lg:max-w-[580px] lg:flex-1">
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 rounded-full border-2 border-[#141619] bg-white px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-[#141619] uppercase shadow-[2px_2px_0_#141619] transition hover:-translate-y-0.5 hover:shadow-[3px_4px_0_#141619]"
            >
              <HugeiconsIcon
                icon={ArrowLeft02Icon}
                size={13}
                strokeWidth={2.4}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              <span>All work</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex -rotate-2 items-center rounded-md border-2 border-[#141619] bg-[#D8E66B] px-2.5 py-1 text-[11px] font-black tracking-[0.08em] text-[#141619] uppercase shadow-[3px_3px_0_#141619]">
                {project.tag}
              </span>
              <span className="inline-flex rotate-1 items-center rounded-md border-2 border-[#141619] bg-[#FFD23F] px-2.5 py-1 text-[11px] font-black tracking-[0.08em] text-[#141619] uppercase shadow-[3px_3px_0_#141619]">
                {project.timeline}
              </span>
            </div>

            <h1 className="relative mt-6 text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-[#141619]">
              <BlurText
                as="span"
                text={project.tagline || project.title}
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={55}
                stepDuration={0.35}
                blur={8}
                distance={26}
                className="justify-start"
              />
            </h1>
            {/* Hand-drawn squiggle under the heading */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 18"
              className="mt-3 h-4 w-44 text-[#DC4A20]"
              fill="none"
            >
              <path
                d="M3 11 C 20 2, 34 2, 50 10 S 82 18, 100 9 S 134 1, 152 10 S 188 17, 217 6"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            {(project.description || project.overview[0]) && (
              <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#141619]/75 sm:text-base">
                {project.description || project.overview[0]}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-[#141619] bg-[#DC4A20] px-5 py-3 text-xs font-bold tracking-tight text-white shadow-[4px_4px_0_#141619] transition hover:-translate-y-0.5 hover:shadow-[5px_6px_0_#141619] active:translate-y-0.5 active:shadow-[2px_2px_0_#141619]"
                >
                  <span>Visit website</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={14}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              )}
              <a
                href="#case-study"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#141619] bg-white px-5 py-3 text-xs font-bold tracking-tight text-[#141619] shadow-[4px_4px_0_#141619] transition hover:-translate-y-0.5 hover:bg-[#F2A7C8] hover:shadow-[5px_6px_0_#141619] active:translate-y-0.5 active:shadow-[2px_2px_0_#141619]"
              >
                Read the case study ↓
              </a>
            </div>

            {project.client && (
              <p className="mt-8 font-caveat text-2xl text-[#141619]/80">
                made for{" "}
                <span className="text-[#DC4A20]">{project.client}</span> ✦
              </p>
            )}
          </div>

          <div className="relative w-[83%] shrink-0 self-center lg:w-[48%]">
            {/* Spinning flower sticker */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute -top-8 -left-8 z-20 h-16 w-16 animate-[spin_16s_linear_infinite] motion-reduce:animate-none sm:h-20 sm:w-20"
            >
              {[0, 30, 60, 90, 120, 150].map((angle) => (
                <rect
                  key={angle}
                  x="53"
                  y="8"
                  width="14"
                  height="104"
                  rx="7"
                  fill="#FF8A5B"
                  stroke="#141619"
                  strokeWidth="3"
                  transform={`rotate(${angle} 60 60)`}
                />
              ))}
              <circle
                cx="60"
                cy="60"
                r="20"
                fill="#FFD23F"
                stroke="#141619"
                strokeWidth="3"
              />
            </svg>

            {/* Blob sitting on the frame's top edge (its ledge is 64% down its box) */}
            <div
              aria-hidden="true"
              className="absolute right-[12%] bottom-[calc(100%-29px)] z-20 h-20 w-16"
            >
              <Perch delay={0.4} className="h-full w-full" />
            </div>

            {/* Sparkles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              className="absolute -right-5 -bottom-6 z-20 h-10 w-10 text-[#D8E66B]"
            >
              <path
                d="M20 2 C 22 14, 26 18, 38 20 C 26 22, 22 26, 20 38 C 18 26, 14 22, 2 20 C 14 18, 18 14, 20 2 Z"
                fill="currentColor"
                stroke="#141619"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative aspect-[1448/900] w-full overflow-hidden rounded-2xl border-[3px] border-[#141619] bg-white shadow-[10px_10px_0_#141619] sm:rounded-3xl">
              {/* Image zoomed 25% inside the frame (edges are clipped) */}
              <div className="absolute inset-0 overflow-hidden rounded-lg sm:rounded-xl">
                <ProjectImage
                  src={project.image}
                  alt={project.title}
                  fill
                  preload
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="scale-125 object-contain object-center select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Case Study Content */}
      <section
        id="case-study"
        className="relative z-10 scroll-mt-24 bg-white px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14 lg:px-10"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Summary Column with Timeline & Visit Website CTA */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <div className="inline-flex items-center gap-2 rounded-md bg-[#F3F1EC] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-slate-700 uppercase">
                <span className="text-[#DC4A20]">TIMELINE</span>
                <span aria-hidden="true">·</span>
                <span>{project.timeline}</span>
              </div>

              <h2 className="mt-4 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-slate-950">
                {project.tagline}
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141619] px-5 py-2.5 text-xs font-semibold tracking-tight text-white transition hover:bg-[#DC4A20]"
                >
                  <span>Visit website</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={14}
                    strokeWidth={2}
                  />
                </a>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition-colors hover:text-[#DC4A20]"
                >
                  <HugeiconsIcon
                    icon={ArrowLeft02Icon}
                    size={14}
                    strokeWidth={2}
                  />
                  <span>Back to work</span>
                </Link>
              </div>
            </div>

            {/* Right Project Story & Highlights Column */}
            <div className="space-y-6 text-[15px] leading-[1.75] text-slate-800 sm:text-base lg:col-span-7">
              {project.overview.map((paragraph, idx) => (
                <p key={`ov-${idx}`}>{paragraph}</p>
              ))}

              <h3 className="pt-2 text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase sm:text-2xl">
                <BlurText
                  as="span"
                  text={project.highlightsTitle}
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
              </h3>

              <ul className="space-y-3 border-t border-dashed border-slate-200 pt-4">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC4A20]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {project.closingNote && (
                <p className="rounded-2xl bg-[#F6F7F9] p-5 text-sm leading-relaxed text-slate-700">
                  {project.closingNote}
                </p>
              )}

              {project.content && project.content.trim().length > 0 && (
                <div
                  className="dnc-prose border-t border-dashed border-slate-200 pt-6"
                  dangerouslySetInnerHTML={{ __html: project.content }}
                />
              )}
            </div>
          </div>

          {/* Optional Bento Showcase Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-14 border-t border-dashed border-slate-200 pt-10">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#DC4A20] uppercase">
                Project Gallery
              </p>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {project.gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className={`relative overflow-hidden rounded-2xl border-4 border-[#141619] bg-[#141619] shadow-[0_18px_40px_rgba(15,23,42,0.12)] ${
                      idx === 0 && project.gallery!.length % 2 === 1
                        ? "aspect-[16/9] sm:col-span-2"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <ProjectImage
                      src={imgUrl}
                      alt={`${project.title} showcase ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar />

      <Suspense fallback={<div className="min-h-[70vh] w-full bg-white" />}>
        <ProjectDetailContent params={params} />
      </Suspense>

      <div className="relative z-20 bg-white pt-[15px]">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
