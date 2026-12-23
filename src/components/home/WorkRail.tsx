"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/content/projects";
import { Roll } from "@/components/ui/primitives";
import { gsap, useGSAP } from "@/lib/motion";

/**
 * Selected work. On desktop the section pins and the projects travel
 * sideways as you scroll, each photo drifting a little inside its frame.
 * On phones and with reduced motion it is a plain vertical list.
 */
export function WorkRail({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const distance = () => t.scrollWidth - window.innerWidth;
        const move = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-drift]", t).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="work-title" className="overflow-hidden bg-deep text-fg">
      <div
        ref={track}
        className="flex flex-col gap-14 px-5 py-24 sm:px-8 lg:h-[100svh] lg:w-max lg:flex-row lg:items-start lg:gap-[4vw] lg:px-12 lg:pt-[max(104px,16svh)] lg:pb-0"
      >
        <div className="max-w-[34rem] shrink-0 lg:w-[30vw] lg:max-w-none">
          <h2 id="work-title" className="display text-[clamp(48px,6.4vw,112px)]">
            Selected work
          </h2>
          <p className="mt-8 max-w-[26rem] text-[17px] leading-7 text-fg2">
            A few of the places we have built. Each one is a real, live tour, not a recording: open it and walk around.
          </p>
          <p className="mt-10 hidden items-center gap-2 text-[14px] text-muted lg:flex">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Keep scrolling
          </p>
        </div>

        {projects.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} data-cursor="Open" className="group block shrink-0 lg:w-[min(58vw,960px)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-raised sm:aspect-[16/10] lg:aspect-auto lg:h-[60svh]">
              <div data-drift className="absolute inset-y-0 -inset-x-[10%]">
                <Image
                  src={p.cover}
                  alt={p.coverAlt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="mt-6 flex items-start justify-between gap-8">
              <div>
                <h3 className="display-tight text-[clamp(28px,2.8vw,44px)] transition-colors duration-300 ease-calm group-hover:text-accent-ink">
                  {p.name}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-fg2">
                  {p.kind}, {p.place}
                </p>
              </div>
              <dl className="hidden shrink-0 gap-8 sm:flex">
                {p.facts.slice(0, 2).map((f) => (
                  <div key={f.label} className="text-right">
                    <dt className="text-[13px] leading-5 text-muted">{f.label}</dt>
                    <dd className="tabular display-tight text-[26px]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Link>
        ))}

        <Link
          href="/work"
          className="group/roll flex shrink-0 flex-col justify-between rounded-[18px] border border-line-strong p-8 transition-colors duration-500 ease-calm hover:border-accent hover:bg-accent hover:text-on-accent lg:h-[60svh] lg:w-[26vw]"
        >
          <span className="text-[15px]">More of our work</span>
          <span className="display mt-16 text-[clamp(40px,4vw,72px)] lg:mt-0">
            <Roll>All work</Roll>
          </span>
        </Link>
      </div>
    </section>
  );
}
