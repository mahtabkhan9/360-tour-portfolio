import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SECTORS } from "@/content/offer";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "360° tours in Bengaluru for developers and sample flats, hotels and resorts, wedding venues, offices and coworking, schools and colleges, and heritage sites.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Industries"
        title="Who a tour helps, and what goes in it"
        intro="The camera work is the same everywhere. What changes is which spaces matter, who is looking and what you want them to do next."
      />

      <nav aria-label="Industries on this page" className="sticky top-16 z-30 border-b border-line bg-page/92 backdrop-blur-md">
        <Container className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {SECTORS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-[8px] px-3 py-2 text-[14px] leading-5 text-fg2 transition-colors duration-150 ease-calm hover:bg-raised hover:text-fg"
            >
              {s.name}
            </a>
          ))}
        </Container>
      </nav>

      {SECTORS.map((s, i) => (
        <section key={s.id} id={s.id} className={`scroll-mt-32 border-b border-line ${i % 2 ? "bg-deep" : ""}`}>
          <Container className="grid items-start gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
            <Reveal>
              <h2 className="text-balance display-tight text-[clamp(32px,4vw,63px)] text-fg">{s.name}</h2>
              <p className="mt-6 text-[17px] leading-7 text-fg">{s.problem}</p>
              <p className="mt-4 text-[17px] leading-7 text-fg2">{s.answer}</p>
              <ul className="mt-8 space-y-2.5">
                {s.includes.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px] leading-6 text-fg2">
                    <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                    {x}
                  </li>
                ))}
              </ul>
              {s.proof ? (
                <Link
                  href={`/work/${s.proof.slug}`}
                  className="mt-10 inline-flex text-[15px] text-fg transition-colors duration-150 ease-calm hover:text-accent-ink"
                >
                  {s.proof.label}
                </Link>
              ) : null}
            </Reveal>
            <Reveal index={1} className="lg:sticky lg:top-36">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-card">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
              </div>
              <p className="mt-3 text-[13px] leading-5 text-muted">
                {s.imageCaption}
              </p>
            </Reveal>
          </Container>
        </section>
      ))}

      <ClosingCta title="Not on the list? Ask anyway" />
    </>
  );
}
