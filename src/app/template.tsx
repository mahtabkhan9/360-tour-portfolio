"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

/** Between pages the new page fades in (opacity only, so pinned sections are not trapped by a transform); the first load has no transition. */
let firstMount = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const page = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = page.current;
    if (!el) return;
    if (firstMount || prefersReducedMotion()) {
      firstMount = false;
      return;
    }
    gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.out", clearProps: "opacity,visibility" });
  });

  return <div ref={page}>{children}</div>;
}
