"use client";

import Image from "next/image";
import { useState } from "react";
import type { PanoSource } from "@/content/panoramas";
import { PanoViewer } from "@/components/pano/PanoViewer";

/** Full-bleed panorama at the top of a case study, with the cover as its poster. */
export function CasePano({
  pano,
  yaw,
  label,
  poster,
  posterAlt,
}: {
  pano: PanoSource;
  yaw: number;
  label: string;
  poster: string;
  posterAlt: string;
}) {
  const [ready, setReady] = useState(false);
  const [layers] = useState(() => [pano]);
  return (
    <>
      <Image
        src={poster}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover transition-opacity duration-700 ease-calm ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <PanoViewer
        className="!absolute inset-0 h-full w-full"
        layers={layers}
        yaw={yaw}
        fov={70}
        hud
        hudPlacement="top-right"
        hudLabel={`${label}, drag to look around`}
        onReady={() => setReady(true)}
      />
    </>
  );
}
