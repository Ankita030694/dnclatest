"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import GraffitiLoader from "./GraffitiLoader";

/** Long enough for all four stickers to land once (4 x 420ms). */
const MIN_VISIBLE_MS = 1700;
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
    const minTimer = window.setTimeout(() => {
      setLeaving(true);
      hideTimer = window.setTimeout(() => setVisible(false), EXIT_MS);
    }, MIN_VISIBLE_MS);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isAdmin]);

  if (isAdmin || !visible) return null;

  return <GraffitiLoader leaving={leaving} />;
}
