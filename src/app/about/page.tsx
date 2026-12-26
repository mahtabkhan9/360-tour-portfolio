import type { Metadata } from "next";
import { TEAM } from "@/content/team";
import { SITE } from "@/content/site";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { Camera, Code2, KeyRound, MapPin } from "lucide-react";
import { Container, SchoolBadge, Tag, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "About the team",
  description:
    "InnoAI Labs is a team of software engineers from IIT BHU, based in Bengaluru, who build 360° virtual tours and 3D property explorers for places worldwide.",
  path: "/about",
  image: "/og/about.jpg",
  imageAlt: "InnoAI Labs, a 360° tour team based in Bengaluru, India",
});

/** From Antonio's own site (antonio-cantoro/src/constants/content/en.ts). */
const ANTONIO_FACTS = [
  { value: "30+", label: "years taking photos" },
  { value: "3rd", label: "generation of photographers" },
];

const PRINCIPLES = [
  {
    icon: Code2,
    title: "We write the tour, not just upload it",
    body: "Our viewer, tiling and inquiry flow are our own code. That is why a tour can carry five languages, a night route or a unit picker without waiting for a platform to add the feature.",
  },
  {
    icon: KeyRound,
    title: "Nothing you have to keep paying for",
    body: "You receive the files. If you ever stop working with us, the tour keeps running wherever you host it.",
  },
  {
    icon: Camera,
    title: "Honest pictures",
    body: "We show the place as it is on the day, in true colour. A buyer who walks in and finds what they saw online is the point of the whole exercise.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <PageIntro
        eyebrow="About"
        title="We build 360° tours the way we build software"
        intro="InnoAI Labs is a small team in Bengaluru. We build AI systems, backends and websites, and 360° tours are where that work meets places people can walk into."
      />

      <section aria-labelledby="team-title">
        <Container className="py-20 sm:py-28">
          <h2 id="team-title" className="text-[clamp(28px,3.2vw,40px)] text-fg">
            Who you work with
          </h2>
          {TEAM.map((m) => (
            <Reveal key={m.name} className="mt-10 rounded-[20px] border border-line bg-card">
              <div className="grid gap-10 p-7 sm:p-10 md:grid-cols-2 md:gap-14 lg:p-12">
                <div>
                  <h3 className="text-[clamp(26px,2.6vw,34px)] text-fg">{m.name}</h3>
                  <p className="mt-3 flex flex-wrap items-center gap-2.5 text-[16px] font-medium text-fg2">
                    {m.role}
                    <SchoolBadge school={m.school} className="text-[14px]" />
                  </p>
                  <p className="mt-6 max-w-[34rem] text-[17px] leading-7 text-fg2">{m.note}</p>
                </div>
                <div className="flex flex-col md:border-l md:border-line md:pl-14">
                  <p className="text-[14px] font-semibold text-fg">Worked with</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {m.background.map((b) => (
                      <li key={b}>
                        <Tag className="bg-deep px-3 py-1.5 text-[14px] text-fg">{b}</Tag>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 border-t border-line pt-6 md:mt-auto">
                    <TextLink href={m.link} external>
                      {m.name.split(" ")[0]} on LinkedIn
                    </TextLink>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section aria-labelledby="photographer-title" className="bg-fg text-page">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="photographer-title" className="text-[clamp(28px,3.2vw,40px)]">
                The photographer on our shoots
              </h2>
              <p className="mt-6 text-[22px] font-semibold">Antonio Cantoro</p>
              <p className="mt-1 text-[15px] text-page/65">Professional photographer, Supersano, Puglia, Italy</p>
            </div>
            <div>
              <p className="max-w-[40rem] text-[18px] leading-[30px] text-page/80">
                Antonio has been taking pictures for more than thirty years and is the third generation of his family to
                do it. He guides the camera work on our tours: where each shot is taken from, which light to wait for,
                and how the day and evening sets match.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-page/15 pt-6 sm:flex sm:gap-12">
                {ANTONIO_FACTS.map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block text-[40px] font-display leading-none font-semibold tracking-[-0.02em] text-accent">
                        {f.value}
                      </span>
                      <span className="mt-2 block text-[14px] leading-5 text-page/65">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="rules-title" className="border-t border-line bg-deep">
        <Container className="py-20 sm:py-28">
          <h2 id="rules-title" className="max-w-[36rem] text-[clamp(28px,3.2vw,40px)] text-fg">
            Three rules we keep on every project
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, body }, k) => (
              <Reveal as="li" key={title} index={k} className="rounded-[18px] border border-line bg-card p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-fg bg-accent text-on-accent">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[19px] leading-7 text-fg">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg2">{body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="where-title" className="border-t border-line">
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 id="where-title" className="text-[clamp(28px,3.2vw,40px)] text-fg">
              Based in Bengaluru, working anywhere
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 text-[15px] text-fg2">
              <MapPin size={16} strokeWidth={1.8} aria-hidden="true" className="text-accent-ink" />
              {SITE.coordinates}
            </p>
          </div>
          <p className="max-w-[40rem] text-[18px] leading-[30px] text-fg2">
            Our team works from Bengaluru, India, and the place can be anywhere. We have built tours for 10+ clients,
            most of them in Italy, and we are now expanding in India. Our live tours include a clifftop venue and a
            church in southern Italy and a residential estate in Miami. Tell us where your place is, and we will tell
            you how we would cover it: a shoot on site, or an explorer built from your photos, renders and plans.
          </p>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
