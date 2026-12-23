"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion";

/**
 * A label that follows the pointer over things you can drag or open
 * (elements with data-cursor="Drag" or "Open"). The system cursor stays;
 * this only says what a drag or a click will do. Mouse and trackpad only.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target ? target.dataset.cursor ?? null : null);
    };
    const onLeave = () => setLabel(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[70] hidden [@media(hover:hover)]:block">
      <div
        className={`origin-top-left translate-x-4 translate-y-4 rounded-full bg-accent px-4 py-2 text-[13px] leading-4 whitespace-nowrap text-on-accent transition-[opacity,scale] duration-300 ease-calm ${
          label ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        {label ?? "Open"}
      </div>
    </div>
  );
}
