"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/content/projects";
import { FAQ, PRICE_FACTORS, PROCESS } from "@/content/offer";
import { CONTACT, whatsappLink } from "@/content/site";
import { ButtonLink, Container, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** A project card: the cover, what and where it is, and its key figures like a spec sheet. */
export function ProjectCard({ project, index = 0, large = false }: { project: Project; index?: number; large?: boolean }) {
  return (
    <Reveal index={index} className="h-full">
      <Link
        href={`/work/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-card transition-[box-shadow,border-color] duration-300 hover:border-line-strong hover:shadow-[0_18px_40px_-20px_rgb(27_28_30/0.3)]"
      >
        <div className={`relative overflow-hidden bg-raised ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes={large ? "(min-width: 1280px) 800px, 100vw" : "(min-width: 1024px) 560px, 135vw"}
            className="object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.03]"
          />
          <Tag className="absolute top-3 left-3 bg-white/92 text-fg">{project.kind}</Tag>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-[22px] text-fg">{project.name}</h3>
          <p className="mt-1 text-[14px] text-muted">{project.place}</p>
          <p className="mt-3 mb-6 text-[15px] leading-6 text-fg2">{project.summary}</p>
          <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-4">
            {project.facts.slice(0, 3).map((f) => (
              <div key={f.label}>
                <dt className="text-[12px] leading-4 text-muted">{f.label}</dt>
                <dd className="tabular mt-1 text-[17px] font-semibold text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
            Open the project
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/** The five steps, a real sequence, so they are numbered. The line fills as the list scrolls in. */
export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  return (
    <ol ref={ref} className="relative grid gap-8 md:grid-cols-5 md:gap-6">
      {/* the connecting line, behind the numbers on wide screens */}
      <span aria-hidden="true" className="absolute top-5 right-[10%] left-[10%] hidden h-[2px] bg-line-strong md:block" />
      <motion.span
        aria-hidden="true"
        className="absolute top-5 left-[10%] hidden h-[2px] origin-left bg-accent md:block"
        style={{ width: "80%" }}
        initial={{ scaleX: 0 }}
        animate={inView || reduce ? { scaleX: 1 } : undefined}
        transition={reduce ? { duration: 0 } : { duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {PROCESS.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative grid grid-cols-[44px_1fr] gap-4 md:block"
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="tabular relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-fg bg-accent text-[15px] font-semibold text-on-accent md:mx-auto">
            {i + 1}
          </span>
          <div className="md:mt-5 md:text-center">
            <h3 className="text-[18px] text-fg">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-6 text-fg2">{s.body}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/** What decides the price, as a plain two-column list. */
export function PriceFactors() {
  return (
    <dl className="grid gap-px overflow-hidden rounded-[16px] border border-line bg-line sm:grid-cols-2">
      {PRICE_FACTORS.map((f) => (
        <div key={f.factor} className="bg-card p-5 sm:p-6">
          <dt className="text-[17px] font-semibold text-fg">{f.factor}</dt>
          <dd className="mt-1.5 text-[15px] leading-6 text-fg2">{f.note}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? FAQ.slice(0, limit) : FAQ;
  return (
    <div className="divide-y divide-line rounded-[16px] border border-line bg-card">
      {items.map((f) => (
        <details key={f.q} className="group px-5 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-deep text-fg transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-accent"
            >
              <Plus size={16} strokeWidth={2} />
            </span>
          </summary>
          <p className="max-w-[44rem] pb-6 text-[16px] leading-[1.65] text-fg2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing call to action used at the bottom of inner pages. */
export function ClosingCta({ title = "Tell us about your place" }: { title?: string }) {
  const wa = whatsappLink("Hello, I'd like a 360° tour for my place.");
  return (
    <section className="border-t border-line">
      <Container className="grid gap-8 py-16 sm:py-20 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div>
          <h2 className="text-[clamp(28px,3vw,40px)] text-fg">{title}</h2>
          <p className="mt-3 max-w-[34rem] text-[17px] leading-7 text-fg2">
            Where it is, what it is, and who you want to see it. We reply with the questions that decide the quote, and
            a time for the site walk.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Get a quote</ButtonLink>
          {wa ? (
            <ButtonLink href={wa} variant="secondary" external>
              WhatsApp
            </ButtonLink>
          ) : (
            <ButtonLink href={`mailto:${CONTACT.email}`} variant="secondary">
              Email us
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Header for inner pages: a breadcrumb, the title and one paragraph. */
export function PageIntro({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b border-line bg-deep">
      <Container className="py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="text-[14px] text-muted">
          <Link href="/" className="hover:text-fg">
            Home
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <span className="text-fg2">{eyebrow}</span>
        </nav>
        <h1 className="mt-5 max-w-[22ch] text-[clamp(36px,4.4vw,56px)] leading-[1.05] text-fg">{title}</h1>
        <p className="mt-5 max-w-[42rem] text-[18px] leading-[1.6] text-fg2">{intro}</p>
      </Container>
    </section>
  );
}
