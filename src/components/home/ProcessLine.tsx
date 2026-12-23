"use client";

import { useRef } from "react";
import { PROCESS } from "@/content/offer";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

/**
 * The five steps on one line. As the section scrolls through, the line
 * draws itself from the first step to the last and each marker fills
 * as the line reaches it. These are a real sequence, so they are numbered.
 */
export function ProcessLine() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const line = root.current!.querySelector<HTMLElement>("[data-line]");
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", root.current);
      const vertical = window.matchMedia("(max-width: 1023px)").matches;
      gsap.set(dots, { backgroundColor: "var(--color-page)", color: "var(--color-fg)" });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
      });
      tl.fromTo(line, vertical ? { scaleY: 0 } : { scaleX: 0 }, vertical ? { scaleY: 1, ease: "none" } : { scaleX: 1, ease: "none" });
      dots.forEach((d, i) => {
        tl.to(
          d,
          { backgroundColor: "var(--color-accent)", color: "var(--color-on-accent)", borderColor: "var(--color-accent)", duration: 0.05 },
          (i / (dots.length - 1)) * 0.95,
        );
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
      {/* The line: vertical through the markers on phones, horizontal on desktop. */}
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-[23px] w-px bg-line-strong lg:top-[23px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
      <span
        data-line
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[23px] w-px origin-top bg-accent lg:top-[23px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto lg:origin-left"
      />
      {PROCESS.map((s, i) => (
        <li key={s.title} className="relative grid grid-cols-[48px_1fr] gap-5 lg:block">
          <span
            data-dot
            className="tabular relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line-strong bg-accent text-[15px] text-on-accent"
          >
            {i + 1}
          </span>
          <div className="lg:mt-8 lg:pr-4">
            <h3 className="display-tight text-[22px] leading-[1.15]">{s.title}</h3>
            <p className="mt-3 text-[15px] leading-6 text-fg2">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
