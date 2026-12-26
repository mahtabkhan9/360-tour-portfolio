import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { Container, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "360° virtual tour examples and 3D explorers",
  description:
    "Live 360° virtual tours and 3D property explorers by InnoAI Labs: a clifftop wedding venue and a baroque church in Italy, luxury residences in Miami.",
  path: "/work",
  image: "/og/work.jpg",
  imageAlt: "Examples of 360° virtual tours by InnoAI Labs",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }])} />
      <PageIntro
        eyebrow="Work"
        title="360° tours and 3D explorers we have built"
        intro="A selection of our live work. Open any project and walk around: these are the real tours, not recordings. Ask us for more examples close to your kind of place."
      />
      <section>
        <Container className="py-16 sm:py-20">
          <ul className="space-y-8">
            {PROJECTS.map((p) => (
              <Reveal as="li" key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group grid overflow-hidden rounded-[18px] border border-line bg-card transition-[box-shadow,border-color] duration-300 hover:border-line-strong hover:shadow-[0_18px_40px_-20px_rgb(27_28_30/0.3)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-raised lg:aspect-auto lg:min-h-[420px]">
                    <Image
                      src={p.cover}
                      alt={p.coverAlt}
                      fill
                      sizes="(min-width: 1024px) 960px, 100vw"
                      className="object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                    <Tag className="self-start">{p.kind}</Tag>
                    <h2 className="mt-4 text-[clamp(26px,2.6vw,34px)] text-fg">{p.name}</h2>
                    <p className="mt-1 text-[15px] text-muted">{p.place}</p>
                    <p className="mt-5 text-[16px] leading-[1.65] text-fg2">{p.brief}</p>
                    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6">
                      {p.facts.map((f) => (
                        <div key={f.label}>
                          <dt className="text-[13px] leading-5 text-muted">{f.label}</dt>
                          <dd className="tabular mt-0.5 text-[20px] font-semibold text-fg">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <span className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg">
                      Open the case study
                      <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <ClosingCta title="Want to see one like your place?" />
    </>
  );
}
