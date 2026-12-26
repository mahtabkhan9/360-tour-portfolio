"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SECTORS } from "@/content/offer";

/** Chips for each industry at the top of the page; tapping one jumps to it. */
export function IndustryNav() {
  const [active, setActive] = useState<string | null>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = SECTORS.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // keep the active chip in view on narrow screens
  useEffect(() => {
    if (!active || !bar.current) return;
    const chip = bar.current.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!chip) return;
    const b = bar.current;
    const left = chip.offsetLeft - b.offsetLeft;
    if (left < b.scrollLeft || left + chip.offsetWidth > b.scrollLeft + b.clientWidth) {
      b.scrollTo({ left: Math.max(0, left - 20), behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav aria-label="Industries on this page" className="border-b border-line bg-page">
      <div
        ref={bar}
        className="mx-auto flex w-full max-w-[1280px] gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8 lg:flex-wrap lg:overflow-visible lg:px-10"
      >
        {SECTORS.map((s) => {
          const on = s.id === active;
          return (
            <a
              key={s.id}
              data-id={s.id}
              href={`#${s.id}`}
              aria-current={on ? "true" : undefined}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border py-1 pr-3.5 pl-1 text-[14px] font-medium transition-colors duration-200 ease-calm ${
                on ? "border-fg bg-fg text-page" : "border-line-strong bg-card text-fg2 hover:border-fg hover:text-fg"
              }`}
            >
              <span className="relative h-7 w-7 overflow-hidden rounded-full bg-raised">
                <Image src={s.image} alt="" fill sizes="28px" className="object-cover" />
              </span>
              {s.name}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
