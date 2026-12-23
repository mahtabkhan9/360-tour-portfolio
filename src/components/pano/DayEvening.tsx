"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { PANOS } from "@/content/panoramas";
import { PanoViewer } from "./PanoViewer";

const LAYERS = [PANOS.calaCourtyardDay, PANOS.calaCourtyardNight];

/**
 * The same courtyard at Cala dei Balcani, shot from the same spot in daylight
 * and after sunset. The slider moves the line between them inside the live view.
 */
export function DayEvening({ className = "" }: { className?: string }) {
  const [blend, setBlend] = useState(0.5);
  return (
    <div className={`overflow-hidden rounded-[20px] border border-line bg-card ${className}`}>
      <div className="relative">
        <PanoViewer
          className="aspect-[4/5] w-full sm:aspect-[16/9]"
          layers={LAYERS}
          blend={blend}
          yaw={0.27}
          pitch={-2}
          fov={72}
          autoRotate={false}
          hud
          hudLabel="The courtyard, Cala dei Balcani"
        />
        {/* The split line between the day and the evening shot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/80"
          style={{ left: `${blend * 100}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-ink/50 backdrop-blur-sm">
            <span className="font-mono text-[11px] text-on-image">⇆</span>
          </span>
        </div>
        <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-[6px] border border-white/15 bg-ink/45 px-2 py-1 font-mono text-[12px] text-on-image backdrop-blur-md">
          Evening
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-[6px] border border-white/15 bg-ink/45 px-2 py-1 font-mono text-[12px] text-on-image backdrop-blur-md">
          Day
        </span>
      </div>
      <div className="flex items-center gap-4 border-t border-line px-5 py-4 sm:px-6">
        <button
          type="button"
          onClick={() => setBlend(0)}
          className="inline-flex items-center gap-2 text-[14px] text-fg2 transition-colors duration-150 ease-calm hover:text-fg"
        >
          <Sun size={16} strokeWidth={1.5} aria-hidden="true" />
          Day
        </button>
        <label className="flex-1">
          <span className="sr-only">Move the line between the day and the evening shot</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={blend}
            onChange={(e) => setBlend(Number(e.target.value))}
            className="range w-full"
          />
        </label>
        <button
          type="button"
          onClick={() => setBlend(1)}
          className="inline-flex items-center gap-2 text-[14px] text-fg2 transition-colors duration-150 ease-calm hover:text-fg"
        >
          Evening
          <Moon size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
