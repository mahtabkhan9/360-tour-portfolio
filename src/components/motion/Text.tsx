"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion, useGSAP } from "@/lib/motion";

/**
 * Headline lines rise out of a mask. `onLoad` plays straight away (for page
 * titles at the top); otherwise it plays once when the heading scrolls into view.
 * The text is in the HTML from the start, so it reads without JavaScript.
 */
export function RevealText({
  as: Tag = "h2",
  children,
  className = "",
  onLoad = false,
  delay = 0,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  onLoad?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "line-mask",
        autoSplit: true,
        onSplit(self) {
          gsap.set(self.lines, { yPercent: 105 });
          const play = () => gsap.to(self.lines, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, delay });
          if (onLoad) {
            play();
            return;
          }
          ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
        },
      });
      return () => {
        split.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/**
 * A paragraph whose words fill from faint to full as it scrolls through the
 * screen. With reduced motion it is simply full.
 */
export function ScrollFill({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const split = SplitText.create(el, { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
