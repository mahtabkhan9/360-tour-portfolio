"use client";

import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/ui/primitives";
import { gsap, useGSAP } from "@/lib/motion";

/**
 * "How a photo becomes a tour", told by scrolling. On large screens the stage
 * pins and the three steps play in order: one panorama, places linked on a
 * plan, the link on a phone. Phones and reduced motion get the same three
 * pictures stacked, with no pinning.
 */

const STEPS = [
  {
    n: "1",
    title: "One panorama for every place a visitor would stop",
    body: "At each point we shoot all the way round and from floor to ceiling. One image holds the whole room: 360° across, 180° top to bottom.",
  },
  {
    n: "2",
    title: "Places joined on a plan, the way people really walk",
    body: "We mark every standing point on your floor plan and link them, so visitors move from the entrance to the terrace instead of flicking through photos.",
  },
  {
    n: "3",
    title: "One link that works everywhere",
    body: "Your tour opens from WhatsApp, an ad, a listing or your own website, on any phone. No app, and no platform between you and your visitors.",
  },
];

export function Explainer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q("[data-pin]")[0],
            start: "top top",
            end: "+=2600",
            pin: true,
            scrub: 0.6,
          },
        });

        gsap.set(q("[data-step]"), { opacity: 0.32 });
        gsap.set(q("[data-step='0']"), { opacity: 1 });
        gsap.set(q("[data-plan-line]"), { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(q("[data-plan-link]"), { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(q("[data-plan-dot]"), { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(q("[data-plan]"), { opacity: 0 });
        gsap.set(q("[data-phone]"), { opacity: 0, yPercent: 18 });
        gsap.set(q("[data-window]"), { xPercent: 0 });

        // Step 1: a view window sweeps across the flat panorama.
        tl.to(q("[data-window]"), { xPercent: 300, duration: 1 }, 0)
          .to(q("[data-window-deg]"), { textContent: 270, snap: { textContent: 1 }, duration: 1 }, 0)
          // Step 2: the panorama steps back, the plan draws itself.
          .to(q("[data-step='0']"), { opacity: 0.32, duration: 0.1 }, 1.05)
          .to(q("[data-step='1']"), { opacity: 1, duration: 0.1 }, 1.05)
          .to(q("[data-flat]"), { opacity: 0, scale: 0.94, duration: 0.35 }, 1.05)
          .to(q("[data-plan]"), { opacity: 1, duration: 0.2 }, 1.15)
          .to(q("[data-plan-line]"), { strokeDashoffset: 0, duration: 0.5, stagger: 0.04 }, 1.2)
          .to(q("[data-plan-dot]"), { scale: 1, duration: 0.12, stagger: 0.08 }, 1.5)
          .to(q("[data-plan-link]"), { strokeDashoffset: 0, duration: 0.4, stagger: 0.08 }, 1.6)
          .fromTo(
            q("[data-plan-cone]"),
            { attr: { transform: "rotate(-40 220 150)" } },
            { attr: { transform: "rotate(60 220 150)" }, duration: 0.6 },
            1.6,
          )
          // Step 3: the phone rises over the plan.
          .to(q("[data-step='1']"), { opacity: 0.32, duration: 0.1 }, 2.3)
          .to(q("[data-step='2']"), { opacity: 1, duration: 0.1 }, 2.3)
          .to(q("[data-plan]"), { opacity: 0.25, duration: 0.3 }, 2.3)
          .to(q("[data-phone]"), { opacity: 1, yPercent: 0, duration: 0.45, ease: "power2.out" }, 2.3)
          .to({}, { duration: 0.3 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="text-paper-fg" aria-labelledby="explainer-title">
      {/* Large screens: pinned stage */}
      <div data-pin className="hidden h-screen min-h-[720px] items-center lg:flex">
        <Container className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-16">
          <div>
            <h2 id="explainer-title" className="display-tight text-[clamp(40px,3.8vw,60px)]">
              From one photo to a place you can walk
            </h2>
            <ol className="mt-12 space-y-8">
              {STEPS.map((s, i) => (
                <li key={s.n} data-step={i} className="grid grid-cols-[32px_1fr] gap-5">
                  <span className="tabular flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[13px] text-on-accent">
                    {Number(s.n)}
                  </span>
                  <div>
                    <h3 className="display-tight text-[21px] leading-[1.3]">{s.title}</h3>
                    <p className="mt-2 max-w-[28rem] text-[15px] leading-6 text-paper-fg2">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative aspect-[4/3] w-full">
            <div data-flat className="absolute inset-0 flex items-center">
              <FlatPano />
            </div>
            <div data-plan className="absolute inset-0 flex items-center justify-center">
              <PlanDrawing className="w-full" />
            </div>
            <div data-phone className="absolute inset-0 flex items-center justify-center">
              <PhoneMock />
            </div>
          </div>
        </Container>
      </div>

      {/* Phones, tablets and reduced motion: the same story, stacked */}
      <div data-stack className="py-20 lg:hidden">
        <Container>
          <h2 className="display-tight text-balance text-[clamp(34px,6vw,52px)]">From one photo to a place you can walk</h2>
          <ol className="mt-12 space-y-14">
            {STEPS.map((s, i) => (
              <li key={s.n}>
                <div className="grid grid-cols-[32px_1fr] gap-4">
                  <span className="tabular flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[13px] text-on-accent">
                    {Number(s.n)}
                  </span>
                  <div>
                    <h3 className="display-tight text-[21px] leading-[1.3]">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-6 text-paper-fg2">{s.body}</p>
                  </div>
                </div>
                <div className="mt-6">
                  {i === 0 ? <FlatPano static /> : i === 1 ? <PlanDrawing className="w-full" /> : <PhoneMock compact />}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </div>
      {/* Reduced motion on large screens: show the stacked version instead of the pinned one */}
      <style>{`@media (min-width:1024px) and (prefers-reduced-motion: reduce){[data-pin]{display:none!important}[data-stack]{display:block!important}}`}</style>
    </section>
  );
}

function FlatPano({ static: isStatic = false }: { static?: boolean }) {
  return (
    <figure className="w-full">
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[14px] bg-paper-raised">
        <Image
          src="/images/cala-aerial-flat.webp"
          alt="A full 360° panorama of Cala dei Balcani laid out flat, from the sky at the top to the lawn at the bottom"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        {/* The part of the panorama one phone screen sees at a time */}
        <div
          data-window
          className="absolute inset-y-[14%] left-0 w-1/4 rounded-[8px] border-2 border-white shadow-[0_0_0_9999px_rgb(28_27_24/0.38)]"
          style={isStatic ? { left: "37.5%" } : undefined}
        >
          <span className="absolute -top-7 left-0 rounded-[4px] bg-paper-fg px-1.5 py-0.5 font-mono text-[11px] leading-4 text-paper">
            <span data-window-deg>{isStatic ? 135 : 0}</span>°
          </span>
        </div>
      </div>
      <div className="mt-3 flex justify-between font-mono text-[11px] leading-4 text-paper-fg2">
        <span>0°</span>
        <span>90°</span>
        <span>180°</span>
        <span>270°</span>
        <span>360°</span>
      </div>
      <figcaption className="mt-2 text-[13px] leading-5 text-paper-fg2">
        The framed part is what one phone screen shows. Visitors drag to see the rest.
      </figcaption>
    </figure>
  );
}

const ROOMS = [
  "M24 24 H376 V276 H24 Z",
  "M24 160 H150",
  "M150 24 V120",
  "M150 190 V276",
  "M270 24 V130",
  "M270 180 H376",
  "M270 180 V200",
];
const DOTS = [
  { id: "entrance", x: 86, y: 232, label: "Entrance" },
  { id: "lounge", x: 88, y: 92, label: "Lounge" },
  { id: "hall", x: 220, y: 150, label: "Hall" },
  { id: "terrace", x: 322, y: 84, label: "Terrace" },
  { id: "garden", x: 322, y: 232, label: "Garden" },
];
const LINKS = [
  ["entrance", "hall"],
  ["entrance", "lounge"],
  ["lounge", "hall"],
  ["hall", "terrace"],
  ["hall", "garden"],
];

function PlanDrawing({ className = "" }: { className?: string }) {
  const at = (id: string) => DOTS.find((d) => d.id === id)!;
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="A floor plan with five standing points linked by walking routes">
      <g fill="none" stroke="var(--color-paper-fg)" strokeWidth="1.5" strokeLinecap="round">
        {ROOMS.map((d) => (
          <path key={d} d={d} pathLength={1} data-plan-line />
        ))}
      </g>
      <g fill="none" stroke="var(--color-accent-ink)" strokeWidth="1.5" strokeDasharray="1" strokeLinecap="round">
        {LINKS.map(([a, b]) => {
          const p = at(a);
          const q = at(b);
          return <path key={a + b} d={`M${p.x} ${p.y} L${q.x} ${q.y}`} pathLength={1} data-plan-link />;
        })}
      </g>
      {/* The view cone at the hall: where the visitor is looking */}
      <g data-plan-cone>
        <path d="M220 150 L196 104 A52 52 0 0 1 244 104 Z" fill="var(--color-accent)" fillOpacity="0.35" />
      </g>
      {DOTS.map((d) => (
        <g key={d.id}>
          <circle data-plan-dot cx={d.x} cy={d.y} r="6" fill="var(--color-paper)" stroke="var(--color-paper-fg)" strokeWidth="1.5" />
          <text
            x={d.x}
            y={d.y + 22}
            textAnchor="middle"
            className="font-mono"
            fontSize="10"
            fill="var(--color-paper-fg2)"
          >
            {d.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PhoneMock({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[36px] border-[6px] border-ink bg-ink shadow-[0_24px_60px_rgb(28_27_24/0.22)] ${
        compact ? "mx-auto h-[440px] w-[220px]" : "h-[520px] w-[260px]"
      }`}
    >
      <Image
        src="/images/hero-2-terrace-evening.webp"
        alt="The terrace tour open on a phone"
        fill
        sizes="260px"
        className="object-cover object-[58%_50%]"
      />
      <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgb(22_20_15/0.7),rgb(22_20_15/0))]" />
      <div className="absolute top-5 left-4 right-4 flex items-center justify-between">
        <span className="text-[12px] font-medium text-on-image">Cala dei Balcani</span>
        <span className="rounded-[4px] bg-ink/60 px-1.5 py-0.5 font-mono text-[10px] text-on-image-2">EN</span>
      </div>
      {/* A walk-to point */}
      <span className="absolute top-[56%] left-[46%] flex h-7 w-7 items-center justify-center rounded-full border-2 border-white/90 bg-ink/40">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </span>
      <div className="absolute inset-x-3 bottom-3 rounded-[16px] bg-ink/85 p-3 backdrop-blur-sm">
        <p className="text-[12px] font-medium text-on-image">The terrace, evening</p>
        <p className="mt-0.5 font-mono text-[10px] text-on-image-2">Night tour, 41 places</p>
        <div className="mt-3 flex gap-2">
          <span className="flex-1 rounded-[8px] bg-on-image py-2 text-center text-[11px] font-medium text-ink">Ask about a date</span>
          <span className="rounded-[8px] border border-white/25 px-3 py-2 text-[11px] text-on-image">Share</span>
        </div>
      </div>
    </div>
  );
}
