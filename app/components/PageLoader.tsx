"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import GraffitiLoader from "./GraffitiLoader";

/** Shortest time the loader stays up, so it never just flashes. */
const MIN_VISIBLE_MS = 700;
/** Longest time it waits for the page to finish loading. */
const MAX_VISIBLE_MS = 2500;
/** Matches the loader's slide-away transition. */
const EXIT_MS = 650;

export default function PageLoader() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(!isAdmin);

  useEffect(() => {
    // Admin pages never show the loader (see the render below).
    if (isAdmin) return;
    let hideTimer = 0;
    let done = false;
    const start = performance.now();

    const leave = () => {
      if (done) return;
      done = true;
      setLeaving(true);
      hideTimer = window.setTimeout(() => setVisible(false), EXIT_MS);
    };

    // Slide away once the page has loaded, but not before MIN_VISIBLE_MS.
    let minTimer = 0;
    const onLoad = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - start));
      minTimer = window.setTimeout(leave, wait);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    const maxTimer = window.setTimeout(leave, MAX_VISIBLE_MS);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isAdmin]);

  if (isAdmin || !visible) return null;

  return <GraffitiLoader leaving={leaving} />;
}
