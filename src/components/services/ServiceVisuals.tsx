"use client";

import Image from "next/image";
import { useState } from "react";
import { Hand, Lock, MapPin } from "lucide-react";
import { PanoViewer } from "@/components/pano/PanoViewer";
import { PANOS } from "@/content/panoramas";

const frame = "relative overflow-hidden rounded-[18px] border border-line bg-ink shadow-[0_30px_60px_-40px_rgb(27_28_30/0.45)]";

/** A real panorama from the Spirito Santo tour, draggable. */
export function TourVisual() {
  const [ready, setReady] = useState(false);
  return (
    <div className={`${frame} aspect-[4/3]`}>
      <Image
        src="/images/hero-3-church-nave.webp"
        alt="The white baroque nave of Chiesa dello Spirito Santo, looking down to the main altar"
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        className={`object-cover transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <PanoViewer
        className="!absolute inset-0 h-full w-full"
        layers={[PANOS.chiesaNave]}
        yaw={0.5}
        pitch={4}
        fov={78}
        hud={false}
        onReady={() => setReady(true)}
      />
      <span className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-md">
        <MapPin size={14} strokeWidth={2} aria-hidden="true" className="text-accent" />
        Spirito Santo, the nave
      </span>
      <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[13px] text-white backdrop-blur-md">
        <Hand size={15} strokeWidth={1.8} aria-hidden="true" />
        Drag to look around
      </span>
    </div>
  );
}

/** The estate flyby from the 3D explorer. */
export function ExplorerVisual() {
  return (
    <figure>
      <div className={`${frame} aspect-[4/3]`}>
        <Image src="/images/mansions-aerial-card.webp" alt="The Fisher Island estate from the air, in the 3D explorer" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
      </div>
      <figcaption className="mt-3 text-[13px] text-muted">The estate flyby in the Fisher Island explorer, Miami</figcaption>
    </figure>
  );
}

/** An illustration: the tour on the client's own domain, with the inquiry form beside it. */
export function WebVisual() {
  return (
    <div className="relative rounded-[18px] border border-line bg-card p-2.5 shadow-[0_30px_60px_-40px_rgb(27_28_30/0.45)]" aria-hidden="true">
      <div className="flex items-center gap-3 px-2 pt-1 pb-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-raised" />
          <span className="h-2.5 w-2.5 rounded-full bg-raised" />
          <span className="h-2.5 w-2.5 rounded-full bg-raised" />
        </span>
        <span className="flex flex-1 items-center gap-2 rounded-full bg-deep px-3 py-1.5 text-[12px] text-fg2">
          <Lock size={11} strokeWidth={2.2} />
          yourproject.in/tour
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px]">
        <Image src="/images/hero-2-terrace-evening.webp" alt="A 360° tour of a lit terrace at night, shown on a client website with a site visit form" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        <div className="absolute right-3 bottom-3 w-[min(56%,230px)] rounded-[12px] bg-white p-4 text-ink shadow-xl sm:right-5 sm:bottom-5">
          <p className="text-[14px] font-semibold leading-5">Book a site visit</p>
          <p className="mt-0.5 text-[12px] leading-4 text-fg2">From: The terrace, evening</p>
          <span className="mt-3 block h-7 rounded-[6px] border border-line-strong" />
          <span className="mt-2 block h-7 rounded-[6px] border border-line-strong" />
          <span className="mt-3 flex h-8 items-center justify-center rounded-[6px] bg-accent text-[12px] font-semibold">Send</span>
        </div>
      </div>
      <p className="px-2 pt-3 pb-1 text-[12px] text-muted">Illustration: the request arrives with the place the visitor was looking at</p>
    </div>
  );
}

const LANGS = [
  { id: "en", label: "English", place: "Main hall", cta: "Request a visit" },
  { id: "kn", label: "ಕನ್ನಡ", place: "ಮುಖ್ಯ ಸಭಾಂಗಣ", cta: "ಭೇಟಿಗೆ ವಿನಂತಿಸಿ" },
  { id: "hi", label: "हिन्दी", place: "मुख्य हॉल", cta: "विज़िट का अनुरोध करें" },
  { id: "fr", label: "Français", place: "Salle principale", cta: "Demander une visite" },
  { id: "de", label: "Deutsch", place: "Haupthalle", cta: "Besuch anfragen" },
];

/** Pick a language and the tour's labels change with it. */
export function LanguagesVisual() {
  const [lang, setLang] = useState(LANGS[0]);
  return (
    <div className={`${frame} aspect-[4/3]`}>
      <Image src="/images/diptych-day-hall.webp" alt="The main hall at Cala dei Balcani, set with round tables for a wedding dinner" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(27_28_30/0.7))]" />
      {/* One row at every width: on narrow screens it scrolls sideways instead of wrapping out of its pill. */}
      <div
        role="group"
        aria-label="Tour language"
        className="absolute top-3 left-3 flex w-max max-w-[calc(100%-1.5rem)] gap-0.5 overflow-x-auto overscroll-x-contain rounded-full bg-ink/60 p-1 backdrop-blur-md [scrollbar-width:none] sm:top-4 sm:left-4 sm:max-w-[calc(100%-2rem)] sm:gap-1 [&::-webkit-scrollbar]:hidden"
      >
        {LANGS.map((l) => (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            aria-pressed={l.id === lang.id}
            onClick={(e) => {
              setLang(l);
              e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
            }}
            className={`shrink-0 rounded-full px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-200 sm:px-3 sm:text-[13px] ${
              l.id === lang.id ? "bg-white text-ink" : "text-white/85 hover:text-white"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3" lang={lang.id} aria-live="polite">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[14px] font-medium text-white backdrop-blur-md">
          <MapPin size={14} strokeWidth={2} aria-hidden="true" className="text-accent" />
          {lang.place}
        </span>
        <span className="rounded-[10px] bg-accent px-4 py-2.5 text-[14px] font-semibold text-on-accent">{lang.cta}</span>
      </div>
    </div>
  );
}
