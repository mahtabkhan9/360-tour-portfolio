import type { Metadata } from "next";
import Image from "next/image";
import { TEAM } from "@/content/team";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "InnoAI Labs is a Bengaluru team of software engineers from IIT BHU who build 360° tours and 3D property explorers as code you own.",
};

const PRINCIPLES = [
  {
    title: "We write the tour, not just upload it",
    body: "Our viewer, tiling and inquiry flow are our own code. That is why a tour can carry five languages, a night route or a unit picker without waiting for a platform to add the feature.",
  },
  {
    title: "Nothing you have to keep paying for",
    body: "You receive the files. If you ever stop working with us, the tour keeps running wherever you host it.",
  },
  {
    title: "Honest pictures",
    body: "We show the place as it is on the day, in true colour. A buyer who walks in and finds what they saw online is the point of the whole exercise.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="We build tours the way we build software"
        intro="InnoAI Labs is a small team in Bengaluru. We build AI systems, backends and websites, and 360° tours are where that work meets places people can walk into."
      />

      <section>
        <Container className="py-20 sm:py-28">
          <ul className="max-w-[56rem]">
            {TEAM.map((m, i) => (
              <Reveal as="li" key={m.name} index={i} className="grid gap-8 sm:grid-cols-[260px_1fr] sm:gap-10">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] border border-line bg-card sm:aspect-auto sm:h-[320px]">
                  <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="260px" className="object-cover" />
                </div>
                <div>
                  <h2 className="text-balance display-tight text-[26px] leading-8 tracking-[-0.01em] text-fg">{m.name}</h2>
                  <p className="text-[15px] text-fg2">
                    {m.role}, {m.school}
                  </p>
                  <p className="mt-4 text-[15px] leading-6 text-fg2">{m.note}</p>
                  <p className="mt-4 font-mono text-[12px] leading-5 text-muted">Before: {m.background.join(", ")}</p>
                  <a
                    href={m.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-block text-[14px] text-fg transition-colors duration-150 ease-calm hover:text-accent-ink"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-deep">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="text-balance mt-4 display-tight text-[clamp(30px,4vw,58px)] text-fg">Three rules</h2>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="grid gap-3 py-8 ">
                <div>
                  <h3 className="display-tight text-[22px] leading-7 text-fg">{p.title}</h3>
                  <p className="mt-2 max-w-[40rem] text-[15px] leading-6 text-fg2">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Eyebrow>Where</Eyebrow>
            <h2 className="text-balance mt-4 display-tight text-[clamp(30px,4vw,58px)] text-fg">Based in Bengaluru, India</h2>
          </div>
          <p className="max-w-[40rem] text-[18px] leading-[30px] text-fg2">
            We work across the city, from the towers going up on the airport side to the older bungalows in the centre,
            and across Karnataka on request. We have built tours for places well outside India too, so a place a few
            hours&apos; drive away is not a problem.
          </p>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
