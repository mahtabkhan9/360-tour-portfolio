"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/motion";

/**
 * A round orange button that leans toward the pointer when it comes near,
 * then springs back. Mouse and trackpad only; elsewhere it is a plain link.
 */
export function MagneticButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const label = el.querySelector("span");
    const lx = label ? gsap.quickTo(label, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" }) : null;
    const ly = label ? gsap.quickTo(label, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" }) : null;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * 0.35);
      yTo(dy * 0.35);
      lx?.(dx * 0.12);
      ly?.(dy * 0.12);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
      lx?.(0);
      ly?.(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  });

  return (
    <Link
      ref={ref}
      href={href}
      className={`flex aspect-square items-center justify-center rounded-full bg-accent text-center text-on-accent transition-colors duration-500 ease-calm hover:bg-fg hover:text-page ${className}`}
    >
      <span className="block">{children}</span>
    </Link>
  );
}
