import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { SECTORS } from "@/content/offer";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { IndustryNav } from "@/components/industries/IndustryNav";
import { Container, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Virtual tours for real estate, hotels and venues",
  description:
    "360° virtual tours for real estate developers and sample flats, hotels and resorts, wedding venues, offices, colleges and heritage sites, anywhere in the world.",
  path: "/industries",
  image: "/og/industries.jpg",
  imageAlt: "360° virtual tours for property, hotels, venues and campuses",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Industries", path: "/industries" }])} />
      <PageIntro
        eyebrow="Industries"
        title="Who a 360° tour helps, and what goes in it"
        intro="The camera work is the same everywhere. What changes is which spaces matter, who is looking and what you want them to do next."
      />

      <IndustryNav />

      {SECTORS.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-title`}
          className={`scroll-mt-[84px] ${i % 2 ? "bg-deep" : ""} border-b border-line`}
        >
          <Container className="py-14 sm:py-20">
            <Reveal>
              <figure className="relative isolate overflow-hidden rounded-[20px] bg-ink">
                <div className="relative aspect-[4/3] sm:aspect-[21/9]">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 1200px, (min-width: 640px) 100vw, 135vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(27_28_30/0.82))]" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 p-6 sm:p-10">
                  <div className="max-w-[40rem]">
                    <h2 id={`${s.id}-title`} className="text-[clamp(30px,3.8vw,52px)] leading-[1.02] text-white">
                      {s.name}
                    </h2>
                    <p className="mt-3 text-[17px] leading-6 text-white/85 sm:text-[19px] sm:leading-7">{s.short}</p>
                  </div>
                  <figcaption className="text-[12px] leading-4 text-white/60">{s.imageCaption}</figcaption>
                </div>
              </figure>
            </Reveal>

            <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-12">
              <Reveal index={1} className="lg:col-span-4">
                <h3 className="text-[14px] font-semibold text-muted">Why it matters</h3>
                <p className="mt-3 text-[19px] leading-[30px] text-fg">{s.problem}</p>
              </Reveal>
              <Reveal index={2} className="lg:col-span-4">
                <h3 className="text-[14px] font-semibold text-muted">What we do</h3>
                <p className="mt-3 text-[17px] leading-7 text-fg2">{s.answer}</p>
              </Reveal>
              <Reveal index={3} className="lg:col-span-4">
                <div className="rounded-[16px] border border-line bg-card p-6">
                  <h3 className="text-[16px] font-semibold text-fg">In the tour</h3>
                  <ul className="mt-4 space-y-3">
                    {s.includes.map((x) => (
                      <li key={x} className="flex items-start gap-3 text-[15px] leading-6 text-fg">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                          <Check size={12} strokeWidth={3} aria-hidden="true" />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                  {s.proof ? (
                    <div className="mt-6 border-t border-line pt-5">
                      <TextLink href={`/work/${s.proof.slug}`} className="text-[14px]">
                        {s.proof.label}
                      </TextLink>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <ClosingCta title="Not on the list? Ask anyway" />
    </>
  );
}
