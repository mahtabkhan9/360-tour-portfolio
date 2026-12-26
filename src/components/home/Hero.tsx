"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Hand } from "lucide-react";
import { HERO_PLACES } from "@/content/panoramas";
import { PanoViewer } from "@/components/pano/PanoViewer";
import { ButtonLink, Container } from "@/components/ui/primitives";

/** One array instance per place, so the viewer only reacts to real changes. */
const LAYER_SETS = HERO_PLACES.map((p) => [p.pano]);

const FACTS = ["Opens on any phone, no app", "Day and evening shoots", "On your own website", "You keep the files"];

/**
 * The hero is the product: the headline and the quote button on the left, and
 * a live panorama from one of our tours on the right that visitors can drag.
 */
export function Hero() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const place = HERO_PLACES[index];
  // Always animate to the visible state: the server renders the hidden start, so
  // skipping the animation for reduced motion would leave the hero invisible.
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section aria-labelledby="hero-title" className="relative">
      <Container className="grid gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:pt-16 lg:pb-24">
        <div>
          <motion.h1 id="hero-title" {...enter(0)} className="text-[clamp(38px,4.6vw,60px)] leading-[1.04] text-fg">
            360° virtual tours for properties, hotels and venues worldwide
          </motion.h1>
          <motion.p {...enter(0.08)} className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-fg2">
            We photograph your place from every spot a visitor would stop and join it into a tour that opens on any
            phone. We have built tours for 10+ clients in Italy and are now bringing them to India. Our team is from IIT
            and based in Bengaluru, and your place can be anywhere in the world.
          </motion.p>
          <motion.div {...enter(0.16)} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get a quote</ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              See our work
            </ButtonLink>
          </motion.div>
          <motion.ul {...enter(0.24)} className="mt-10 grid gap-3 sm:grid-cols-2">
            {FACTS.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[15px] text-fg">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Check size={13} strokeWidth={3} aria-hidden="true" className="text-on-accent" />
                </span>
                {f}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div {...enter(0.1)} className="overflow-hidden rounded-[18px] border border-line bg-card shadow-[0_24px_60px_-24px_rgb(27_28_30/0.28)]">
          <div className="relative aspect-[4/3] bg-ink">
            <Image
              src={place.thumb}
              alt={place.alt}
              fill
              priority
              sizes="(min-width: 1024px) 720px, 100vw"
              className={`object-cover transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
            />
            <PanoViewer
              className="!absolute inset-0 h-full w-full"
              layers={LAYER_SETS[index]}
              yaw={place.yaw}
              pitch={place.pitch}
              fov={75}
              hud={false}
              onReady={() => setReady(true)}
              priority
            />
            <span className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              Live tour
            </span>
            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[13px] text-white backdrop-blur-md">
              <Hand size={15} strokeWidth={1.8} aria-hidden="true" />
              Drag to look around
            </span>
          </div>
          <div role="group" aria-label="Choose a place" className="grid grid-cols-3 border-t border-line">
            {HERO_PLACES.map((p, i) => {
              const active = i === index;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    if (i !== index) {
                      setReady(false);
                      setIndex(i);
                    }
                  }}
                  className={`relative flex items-center gap-3 px-3 py-3 text-left transition-colors sm:px-4 ${
                    i > 0 ? "border-l border-line" : ""
                  } ${active ? "bg-card" : "bg-deep/60 hover:bg-deep"}`}
                >
                  <span className="relative hidden h-10 w-14 shrink-0 overflow-hidden rounded-[6px] sm:block">
                    <Image src={p.thumb} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block truncate text-[14px] font-semibold ${active ? "text-fg" : "text-fg2"}`}>{p.label}</span>
                    <span className="block truncate text-[12px] text-muted">{p.meta}</span>
                  </span>
                  {active ? <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-accent" /> : null}
                </button>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
