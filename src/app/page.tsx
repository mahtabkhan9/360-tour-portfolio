import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Code2, Globe2, Languages, MoonStar, Rotate3d, Building2 } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { FilmSection } from "@/components/home/FilmSection";
import { DayEvening } from "@/components/pano/DayEvening";
import { ContactSection } from "@/components/contact/ContactSection";
import { FaqList, PriceFactors, ProcessSteps, ProjectCard } from "@/components/sections/shared";
import { ButtonLink, Container, SchoolBadge, SectionHead, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS } from "@/content/projects";
import { SECTORS, SERVICES } from "@/content/offer";
import { TEAM } from "@/content/team";
import { pageMeta, ORG_ID } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "360° virtual tours worldwide · InnoAI Labs 360°, Bengaluru, India",
  absoluteTitle: true,
  description:
    "360° virtual tours and 3D property walkthroughs for sample flats, hotels, wedding venues and campuses, anywhere in the world. Built by a team from IIT in Bengaluru, India.",
  path: "/",
  image: "/og/home.jpg",
  imageAlt: "InnoAI Labs 360°: virtual tours for places anywhere in the world",
});

/** Facts from the team: client count, where we work today and where we are growing. */
const REACH = [
  { value: "10+", label: "clients we have built tours for" },
  { value: "Italy", label: "where our live tours run today" },
  { value: "India", label: "where we are expanding now" },
  { value: "Worldwide", label: "from our base in Bengaluru, India" },
];

const SERVICE_ICONS: Record<string, typeof Rotate3d> = {
  tour: Rotate3d,
  "day-evening": MoonStar,
  explorer: Building2,
  web: Code2,
  languages: Languages,
};

export default function Home() {
  const lead = TEAM[0];
  return (
    <>
      <Hero />

      {/* The promo film */}
      <FilmSection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "InnoAI Labs 360°: what we build",
          description:
            "A 360° virtual tour, the same place by day and evening, a 3D property explorer for developers, and how an enquiry from the tour reaches your team.",
          thumbnailUrl: `${SITE.url}/video/innoai-360-film-poster.webp`,
          contentUrl: `${SITE.url}/video/innoai-360-film.mp4`,
          uploadDate: "2026-12-26",
          duration: "PT1M23S",
          inLanguage: "en",
          publisher: { "@id": ORG_ID },
        }}
      />

      {/* Where we are */}
      <section aria-label="InnoAI Labs in numbers" className="border-t border-line">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {REACH.map((r, i) => (
              <div
                key={r.value}
                className={`py-7 sm:py-9 ${i % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : "pr-5 sm:pr-8"} ${
                  i > 1 ? "border-t border-line lg:border-t-0" : ""
                } ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}
              >
                <dt className="sr-only">{r.label}</dt>
                <dd>
                  <span className="block text-[clamp(30px,3.4vw,44px)] font-display leading-none font-semibold tracking-[-0.02em] text-fg">
                    {r.value}
                  </span>
                  <span className="mt-3 block text-[15px] leading-6 text-fg2">{r.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Recent tours */}
      <section aria-labelledby="work-title" className="border-t border-line bg-deep">
        <Container className="py-20 sm:py-24">
          <SectionHead
            id="work-title"
            title="Recent tours"
            intro="Live tours and explorers we have built. Open one and walk through it, then ask us for examples close to your kind of place."
            action={<TextLink href="/work">All work</TextLink>}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section aria-labelledby="sectors-title">
        <Container className="py-20 sm:py-24">
          <SectionHead
            id="sectors-title"
            title="Made for places people choose from far away"
            intro="Each kind of place needs different spaces shown and a different next step for the visitor."
            action={<TextLink href="/industries">All industries</TextLink>}
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s, i) => (
              <Reveal as="li" key={s.id} index={i}>
                <Link href={`/industries#${s.id}`} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[14px] bg-raised">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 480px, (min-width: 640px) 60vw, 120vw"
                      className="object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 flex items-center justify-between gap-3 text-[19px] text-fg">
                    {s.name}
                    <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="shrink-0 text-fg2 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg" />
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-6 text-fg2">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="border-t border-line bg-deep">
        <Container className="py-20 sm:py-24">
          <SectionHead id="services-title" title="What we build" action={<TextLink href="/services">All services</TextLink>} />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[16px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.id] ?? Globe2;
              return (
                <Reveal key={s.id} index={i} className="flex flex-col bg-card p-6 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-accent-soft">
                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" className="text-accent-ink" />
                  </span>
                  <h3 className="mt-5 text-[20px] text-fg">{s.name}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-fg2">{s.line}</p>
                  <ul className="mt-5 space-y-2">
                    {s.points.slice(0, 3).map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[14px] leading-5 text-fg">
                        <Check size={16} strokeWidth={2.2} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-ink" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
            <div className="flex flex-col justify-between gap-6 bg-fg p-6 text-page sm:p-7">
              <div>
                <h3 className="text-[20px]">Not sure what you need?</h3>
                <p className="mt-2 text-[15px] leading-6 text-page/75">
                  Tell us about the place and who should see it. We suggest the smallest tour that does the job.
                </p>
              </div>
              <ButtonLink href="/contact" className="self-start">
                Ask us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Day and evening: a live demo */}
      <section aria-labelledby="evening-title">
        <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-14">
          <div>
            <h2 id="evening-title" className="text-[clamp(30px,3.4vw,44px)] text-fg">
              The same place after sunset
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-fg2">
              A venue, a pool or a rooftop sells differently at night. We shoot the same points twice, so visitors see
              both. Drag the slider, or drag the view to look around.
            </p>
            <TextLink href="/services#day-evening" className="mt-6">
              About day and evening tours
            </TextLink>
          </div>
          <DayEvening />
        </Container>
      </section>

      {/* Process and price */}
      <section aria-labelledby="process-title" className="border-t border-line bg-deep">
        <Container className="py-20 sm:py-24">
          <SectionHead
            id="process-title"
            title="How a project runs"
            intro="From the first message to a tour on your website. You see everything on a private link before it goes live."
            action={<TextLink href="/process">Process and pricing</TextLink>}
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
          <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <div>
              <h3 className="text-[26px] text-fg">What decides the price</h3>
              <p className="mt-3 text-[16px] leading-7 text-fg2">
                Every quote lists the places the camera will stand, so you know exactly what you are paying for. These
                are the things that change it.
              </p>
              <ButtonLink href="/contact" className="mt-6">
                Get a written quote
              </ButtonLink>
            </div>
            <PriceFactors />
          </div>
        </Container>
      </section>

      {/* Who builds it */}
      <section aria-labelledby="team-title">
        <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 id="team-title" className="text-[clamp(30px,3.4vw,44px)] text-fg">
              Built by software engineers, not a tour platform
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-fg2">
              Most tour companies upload photos to a platform you rent every month. We are software engineers from{" "}
              <strong className="font-semibold text-fg">IIT</strong>, and we write the tour as code, so it can
              live on your domain, send leads to the tools your team already uses, and keep working without a
              subscription.
            </p>
            <ul className="mt-6 space-y-3">
              {["Your domain or an embed in your own site", "Leads to email, WhatsApp or your CRM", "The files are handed over to you"].map((t) => (
                <li key={t} className="flex gap-3 text-[16px] text-fg">
                  <Check size={19} strokeWidth={2.2} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-ink" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="rounded-[16px] border border-line bg-card p-6 sm:p-8">
            <div>
              <p className="text-[20px] font-semibold text-fg">{lead.name}</p>
              <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[15px] text-fg2">
                {lead.role}
                <SchoolBadge school={lead.school} />
              </p>
              <p className="mt-3 text-[15px] leading-6 text-fg2">{lead.note}</p>
              <p className="mt-3 text-[14px] text-muted">Before: {lead.background.join(", ")}</p>
              <TextLink href="/about" className="mt-4">
                About us
              </TextLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Questions */}
      <section aria-labelledby="faq-title" className="border-t border-line bg-deep">
        <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div>
            <h2 id="faq-title" className="text-[clamp(30px,3.4vw,44px)] text-fg">
              Questions clients ask
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-fg2">Anything else, ask us directly.</p>
          </div>
          <FaqList limit={6} />
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
