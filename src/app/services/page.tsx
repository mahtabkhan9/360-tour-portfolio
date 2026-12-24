import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Check, FolderDown, Layers, Link2, Smartphone } from "lucide-react";
import { SERVICES } from "@/content/offer";
import { PROJECTS } from "@/content/projects";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { DayEvening } from "@/components/pano/DayEvening";
import { ExplorerVisual, LanguagesVisual, TourVisual, WebVisual } from "@/components/services/ServiceVisuals";
import { Container, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta, breadcrumbs, serviceList } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "360° virtual tour services, worldwide",
  description:
    "360° virtual tours, day and evening tours, 3D property walkthroughs, lead capture and multilingual tours, for places anywhere in the world. Built in Bengaluru.",
  path: "/services",
  image: "/og/services.jpg",
  imageAlt: "360° virtual tour services by InnoAI Labs",
});

const VISUAL: Record<string, ReactNode> = {
  tour: <TourVisual />,
  "day-evening": <DayEvening />,
  explorer: <ExplorerVisual />,
  web: <WebVisual />,
  languages: <LanguagesVisual />,
};

const INCLUDED = [
  { icon: Smartphone, title: "Works on phones first", body: "Touch drag, pinch to zoom and the back gesture all behave as visitors expect." },
  { icon: Link2, title: "A link for each place", body: "Send a buyer straight to the balcony, or a planner straight to the hall." },
  { icon: Layers, title: "Loads in pieces", body: "Panoramas are cut into tiles, so a phone downloads only the part on screen." },
  { icon: FolderDown, title: "The files are yours", body: "Images and code, handed over. Host them anywhere, keep them forever." },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <JsonLd data={serviceList()} />
      <PageIntro
        eyebrow="Services"
        title="360° tour services, and what each one is for"
        intro="Most projects combine two or three of these. A resort might need a tour with an evening set; a tower under construction needs an explorer now and a sample flat tour later."
      />

      <nav aria-label="Services on this page" className="border-b border-line bg-page">
        <Container className="flex gap-2 overflow-x-auto py-4">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-full border border-line-strong bg-card px-4 py-2 text-[14px] font-medium text-fg2 transition-colors duration-150 hover:border-fg hover:text-fg"
            >
              {s.name}
            </a>
          ))}
        </Container>
      </nav>

      {SERVICES.map((s, i) => {
        const project = s.proof ? PROJECTS.find((p) => p.slug === s.proof!.slug) : undefined;
        const flip = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={`scroll-mt-20 border-b border-line ${flip ? "bg-deep" : ""}`}
          >
            <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-14">
              <Reveal className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                <h2 id={`${s.id}-title`} className="text-[clamp(30px,3.2vw,42px)] text-fg">
                  {s.name}
                </h2>
                <p className="mt-3 text-[18px] leading-7 font-medium text-fg">{s.line}</p>
                <p className="mt-4 text-[16px] leading-[26px] text-fg2">{s.body}</p>
                <ul className="mt-7 space-y-3">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px] leading-6 text-fg">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                {s.proof && project ? (
                  <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-fg2">
                    <span>In our work: {s.proof.label}</span>
                    <TextLink href={`/work/${project.slug}`} className="text-[14px]">
                      {project.name}
                    </TextLink>
                  </p>
                ) : null}
              </Reveal>
              <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>{VISUAL[s.id]}</div>
            </Container>
          </section>
        );
      })}

      <section aria-labelledby="included-title">
        <Container className="py-20 sm:py-28">
          <h2 id="included-title" className="max-w-[34rem] text-[clamp(28px,3.2vw,40px)] text-fg">
            In every tour, whichever you choose
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map(({ icon: Icon, title, body }, k) => (
              <Reveal as="li" key={title} index={k} className="bg-card p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[18px] leading-6 text-fg">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg2">{body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
