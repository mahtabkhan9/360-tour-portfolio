"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { TOUR_IFRAME_ALLOW } from "@/content/site";

/**
 * The live tour, loaded only when asked for: an embedded tour is heavy, and on
 * a phone it would capture the page scroll before the visitor chose it.
 */
export function TourEmbed({ src, poster, title }: { src: string; poster: string; title: string }) {
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-card">
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/9]">
        {live ? (
          <>
            {!loaded ? (
              <div className="absolute inset-0 flex items-center justify-center text-[14px] text-fg2">Loading the tour</div>
            ) : null}
            <iframe
              src={src}
              title={`${title}, live tour`}
              allow={TOUR_IFRAME_ALLOW}
              allowFullScreen
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 h-full w-full transition-opacity duration-300 ease-calm ${loaded ? "opacity-100" : "opacity-0"}`}
            />
          </>
        ) : (
          <button type="button" onClick={() => setLive(true)} className="group absolute inset-0 h-full w-full text-left">
            <Image src={poster} alt="" fill sizes="(min-width: 1320px) 1256px, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-ink/40 transition-colors duration-150 ease-calm group-hover:bg-ink/30" />
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="inline-flex h-12 items-center rounded-[10px] bg-on-image px-5 text-[15px] font-medium text-ink">
                Load the live tour
              </span>
              <span className="text-[13px] text-on-image-2">Runs inside this page. Drag to look around</span>
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3.5 sm:px-6">
        <span className="text-[14px] text-fg2">{title}</span>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[14px] text-fg transition-colors duration-150 ease-calm hover:text-accent-ink"
        >
          <Maximize2 size={16} strokeWidth={1.5} aria-hidden="true" />
          Full screen in a new tab
        </a>
      </div>
    </div>
  );
}
