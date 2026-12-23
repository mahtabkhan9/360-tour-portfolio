"use client";

import { useImperativeHandle, useRef, type Ref } from "react";

/**
 * The site's one signature detail: a view cone inside a hairline ring, with the
 * bearing in mono. It is the same cone the floor plans of our tours draw for
 * "where you are looking". Live in the 360° viewers, static everywhere else.
 */

interface Props {
  /** Static bearing in degrees. Ignored when `controlRef` drives it. */
  deg?: number;
  controlRef?: Ref<{ set: (deg: number) => void } | null>;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function Bearing({ deg = 212, controlRef, size = 20, showValue = true, className = "" }: Props) {
  const coneRef = useRef<SVGGElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const lastShown = useRef(Math.round(deg));

  useImperativeHandle(
    controlRef,
    () => ({
      set(d: number) {
        coneRef.current?.setAttribute("transform", `rotate(${d.toFixed(1)} 12 12)`);
        const r = Math.round(d) % 360;
        if (r !== lastShown.current && textRef.current) {
          lastShown.current = r;
          textRef.current.textContent = `${String(r).padStart(3, "0")}°`;
        }
      },
    }),
    [],
  );

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        <g ref={coneRef} transform={`rotate(${deg} 12 12)`}>
          {/* A 70° cone pointing up from the centre */}
          <path d="M12 12 L5.98 3.4 A10.5 10.5 0 0 1 18.02 3.4 Z" fill="var(--color-accent)" fillOpacity="0.9" />
        </g>
        <circle cx="12" cy="12" r="1.75" fill="currentColor" />
      </svg>
      {showValue ? (
        <span ref={textRef} className="tabular font-mono text-[12px] leading-4">
          {`${String(Math.round(deg) % 360).padStart(3, "0")}°`}
        </span>
      ) : null}
    </span>
  );
}
