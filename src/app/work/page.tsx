import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/content/projects";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A selection of live 360° tours and 3D property explorers by InnoAI Labs: wedding venues, historic buildings and residential estates.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="Work"
        title="Tours and explorers we have built"
        intro="A selection of our live work. Open any project and walk around: these are the real tours, not recordings. Ask us for more examples close to your kind of place."
      />
      <section>
        <Container className="py-20 sm:py-28">
          <ul className="space-y-24 sm:space-y-32">
            {PROJECTS.map((p, i) => (
              <Reveal as="li" key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className={`group grid items-center gap-8 lg:gap-16 ${
                    i % 2 ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
                  }`}
                >
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-card ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={p.cover} alt={p.coverAlt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[14px] leading-5 text-fg2">{p.kind}</p>
                    <h2 className="text-balance mt-4 display-tight text-[clamp(32px,4vw,58px)] text-fg">
                      {p.name}
                    </h2>
                    <p className="mt-2 text-[15px] text-fg2">{p.place}</p>
                    <p className="mt-6 max-w-[32rem] text-[16px] leading-[26px] text-fg2">{p.brief}</p>
                    <dl className="mt-8 grid max-w-[32rem] grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
                      {p.facts.map((f) => (
                        <div key={f.label}>
                          <dt className="text-[13px] leading-5 text-muted">{f.label}</dt>
                          <dd className="tabular mt-1 text-[20px] font-medium leading-7 text-fg">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <span className="mt-8 inline-block text-[15px] text-fg transition-colors duration-150 ease-calm group-hover:text-accent-ink">
                      Read the case study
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
