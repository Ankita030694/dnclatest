"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WorkHero from "../components/WorkHero";
import WorkShowcase from "../components/WorkShowcase";
import { PROJECTS_DATA } from "../lib/projects";
import {
  fetchPublishedProjects,
  type FullProjectDetail,
} from "../lib/projects-service";

export default function WorkPage() {
  const gridRef = useRef<HTMLElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
  const [projects, setProjects] = useState<FullProjectDetail[]>(PROJECTS_DATA);

  useEffect(() => {
    let active = true;
    fetchPublishedProjects().then((live) => {
      if (active && live.length > 0) setProjects(live);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      <WorkHero
        onLightBgChange={setIsLightBg}
        onExplore={() =>
          gridRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Sticky stack of colour slabs, one per project */}
      <section
        ref={gridRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[80px] pb-12 sm:px-6 sm:pt-[95px] sm:pb-14 lg:px-10 lg:pt-[115px]"
      >
        <WorkShowcase projects={projects} />
      </section>

      <Footer />
    </main>
  );
}
