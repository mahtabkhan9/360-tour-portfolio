"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HERO_PLACES } from "@/content/panoramas";
import { PanoViewer } from "@/components/pano/PanoViewer";
import { ButtonLink } from "@/components/ui/primitives";
import { RevealText } from "@/components/motion/Text";
import { gsap, useGSAP } from "@/lib/motion";

/**
 * The hero is the product. A live panorama from one of our tours sits in a
 * window under the headline; scrolling opens the window to the full screen,
 * as if you had stepped through it. The canvas always fills the screen and
 * only its clip changes, so the 3D view never resizes mid-scroll.
 * On phones and with reduced motion it is a framed window in the page flow.
 */

/** One array instance per place, so the viewer only reacts to real changes. */
const LAYER_SETS = HERO_PLACES.map((p) => [p.pano]);

export function Hero() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const place = HERO_PLACES[index];
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const aside = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Entrance for the copy beside the headline and the window, on load.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(aside.current, { autoAlpha: 0, y: 16 });
        gsap.set(win.current, { autoAlpha: 0, y: 60 });
        gsap.to(aside.current, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", delay: 0.35 });
        gsap.to(win.current, { autoAlpha: 1, y: 0, duration: 1.4, ease: "expo.out", delay: 0.2 });
      });

      // Desktop: pin, then open the window to the full screen.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const s = section.current!;
        const w = win.current!;
        const t = text.current!;
        const top = () => t.offsetTop + t.offsetHeight + 32;
        const side = () => Math.max(24, (window.innerWidth - 1440) / 2 + 48);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: s, start: "top top", end: "+=110%", pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
        tl.fromTo(
          w,
          { clipPath: () => `inset(${top()}px ${side()}px 16px ${side()}px round 28px)` },
          { clipPath: "inset(0px 0px 0px 0px round 0px)", ease: "power2.inOut" },
        ).to(t, { yPercent: -18, opacity: 0, ease: "power1.in", duration: 0.6 }, 0);
      });

      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} aria-label="Introduction" className="relative overflow-hidden lg:h-[100svh] lg:min-h-[640px]">
      <div
        ref={text}
        className="relative z-0 mx-auto grid w-full max-w-[1440px] gap-8 px-5 pt-[104px] sm:px-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-end lg:gap-10 lg:px-12 lg:pt-[100px] xl:grid-cols-[minmax(0,1fr)_23rem]"
      >
        <RevealText as="h1" onLoad className="display text-[clamp(46px,min(6.7vw,15svh),102px)] text-fg">
          Walk in
          <br />
          before you visit
        </RevealText>

        <div ref={aside} className="flex flex-col gap-6 lg:pb-1">
          <p className="text-[17px] leading-[27px] text-fg2">
            We build 360° tours and 3D property explorers for sample flats, resorts, wedding venues and campuses in
            Bengaluru. They open on any phone, with no app, and the files are yours.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="accent">
              Start a project
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              See our work
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* The window. Full-bleed and clipped on desktop; a framed block in the flow on phones. */}
      <div
        ref={win}
        data-cursor="Drag"
        className="relative z-10 mx-3 mt-10 h-[64svh] min-h-[420px] overflow-hidden rounded-[22px] bg-ink sm:mx-4 lg:absolute lg:inset-0 lg:m-0 lg:h-auto lg:min-h-0 lg:rounded-none lg:[clip-path:inset(46%_48px_16px_48px_round_28px)]"
      >
        <Image
          src={place.thumb}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ease-calm ${ready ? "opacity-0" : "opacity-100"}`}
        />
        <PanoViewer
          className="!absolute inset-0 h-full w-full"
          layers={LAYER_SETS[index]}
          yaw={place.yaw}
          pitch={place.pitch}
          fov={72}
          hud={false}
          onReady={() => setReady(true)}
          priority
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,rgb(22_20_15/0.55),rgb(22_20_15/0))]"
        />
        <PlaceSwitcher
          index={index}
          onChange={setIndex}
          className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-10 lg:left-[max(64px,calc((100vw-1440px)/2+64px))]"
        />
        <p className="pointer-events-none absolute right-6 bottom-7 hidden text-[14px] text-on-image-2 sm:block lg:right-[max(64px,calc((100vw-1440px)/2+64px))] lg:bottom-12">
          Drag to look around
        </p>
      </div>
    </section>
  );
}

function PlaceSwitcher({ index, onChange, className = "" }: { index: number; onChange: (i: number) => void; className?: string }) {
  return (
    <div className={`flex items-center gap-1 rounded-full bg-ink/40 p-1 backdrop-blur-md ${className}`} role="group" aria-label="Choose a place">
      {HERO_PLACES.map((p, i) => {
        const active = i === index;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange(i)}
            aria-pressed={active}
            className={`flex h-10 items-center gap-2 rounded-full pl-1 text-[13px] leading-4 transition-[background-color,color,padding] duration-500 ease-calm ${
              active ? "bg-on-image pr-4 text-ink" : "pr-1 text-on-image hover:bg-white/10"
            }`}
          >
            <span className="relative block h-8 w-8 shrink-0 overflow-hidden rounded-full">
              <Image src={p.thumb} alt="" fill sizes="32px" className="object-cover" />
            </span>
            <span className={active ? "whitespace-nowrap" : "sr-only"}>{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}
