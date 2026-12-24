"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { PROCESS } from "@/content/offer";

/** Who does what at each step. Same order as PROCESS. */
const PARTS = [
  { you: "Send a message or call: what the place is, where, and who should see it.", we: "Reply with the questions that decide the size of the tour." },
  { you: "Walk the place with us, and tell us which spaces matter most.", we: "Mark every camera point and send a written quote that lists them." },
  { you: "Get the spaces ready, and the lights on for the evening set.", we: "Shoot every point, by day and, if planned, after sunset." },
  { you: "Open the private link, walk through, and ask for changes.", we: "Prepare the panoramas, link the places, write the labels, set up the form." },
  { you: "Share the link and put the tour on your site.", we: "Hand over the live tour, the share link, the embed code and the files." },
];

function Step({ index }: { index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const reduce = useReducedMotion();
  const on = reached || reduce;
  const s = PROCESS[index];
  const p = PARTS[index];
  return (
    <li ref={ref} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-5 pb-14 last:pb-0 sm:gap-8">
      <span
        className={`tabular relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-[15px] font-bold transition-[background-color,border-color,color] duration-500 ease-calm ${
          on ? "border-fg bg-accent text-on-accent" : "border-line-strong bg-page text-muted"
        }`}
      >
        {index + 1}
      </span>
      <div className="pt-1">
        <h3 className="text-[clamp(21px,2vw,26px)] leading-tight text-fg">{s.title}</h3>
        <p className="mt-3 max-w-[40rem] text-[16px] leading-[26px] text-fg2">{s.body}</p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[14px] border border-line bg-card p-4 sm:p-5">
            <dt className="text-[13px] font-semibold text-muted">Your part</dt>
            <dd className="mt-1.5 text-[15px] leading-6 text-fg">{p.you}</dd>
          </div>
          <div className="rounded-[14px] bg-accent-soft p-4 sm:p-5">
            <dt className="text-[13px] font-semibold text-accent-ink">Our part</dt>
            <dd className="mt-1.5 text-[15px] leading-6 text-fg">{p.we}</dd>
          </div>
        </dl>
      </div>
    </li>
  );
}

/** The five steps as a vertical line that fills in as you scroll through it. */
export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute top-5 bottom-5 left-[19px] w-[2px] bg-line-strong" />
      <motion.span
        aria-hidden="true"
        className="absolute top-5 bottom-5 left-[19px] w-[2px] origin-top bg-accent"
        style={{ scaleY: reduce ? 1 : fill }}
      />
      {PROCESS.map((s, i) => (
        <Step key={s.title} index={i} />
      ))}
    </ol>
  );
}
