import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { FAQ, PRICE_FACTORS } from "@/content/offer";
import { ButtonLink, Container, Eyebrow, SectionHead } from "@/components/ui/primitives";
import { MagneticButton } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/motion/Text";
import { ProcessLine } from "@/components/home/ProcessLine";
import { CONTACT, whatsappLink } from "@/content/site";

/** A project: a large photo that slowly enlarges on hover, then the name in wide type. */
export function ProjectCard({ project, size = "normal", index = 0 }: { project: Project; size?: "lead" | "normal"; index?: number }) {
  const lead = size === "lead";
  return (
    <Reveal index={index} className={lead ? "lg:col-span-2" : ""}>
      <Link href={`/work/${project.slug}`} data-cursor="Open" className="group block">
        <div className={`relative overflow-hidden rounded-[18px] bg-raised ${lead ? "aspect-[4/3] sm:aspect-[21/10]" : "aspect-[4/3]"}`}>
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes={lead ? "(min-width: 1440px) 1344px, 100vw" : "(min-width: 1024px) 660px, 100vw"}
            className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-[1.04]"
          />
        </div>
        <div className="mt-6 flex items-start justify-between gap-8">
          <div>
            <h3
              className={`display-tight text-fg transition-colors duration-300 ease-calm group-hover:text-accent-ink ${
                lead ? "text-[clamp(30px,3.4vw,52px)]" : "text-[clamp(26px,2.4vw,36px)]"
              }`}
            >
              {project.name}
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-fg2">
              {project.kind}, {project.place}
            </p>
          </div>
          {lead ? <p className="hidden max-w-[22rem] text-right text-[15px] leading-6 text-fg2 md:block">{project.summary}</p> : null}
        </div>
      </Link>
    </Reveal>
  );
}

/** The five steps. Same component as on the home page: the line draws as you scroll. */
export function ProcessList() {
  return <ProcessLine />;
}

export function PriceFactors() {
  return (
    <dl className="border-t border-line-strong">
      {PRICE_FACTORS.map((f) => (
        <div key={f.factor} className="grid gap-2 border-b border-line-strong py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
          <dt className="display-tight text-[22px] leading-[1.2] text-fg">{f.factor}</dt>
          <dd className="text-[16px] leading-[26px] text-fg2">{f.note}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? FAQ.slice(0, limit) : FAQ;
  return (
    <div className="border-t border-line-strong">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line-strong">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(19px,1.6vw,24px)] leading-[1.3] tracking-[-0.01em] text-fg transition-colors duration-300 ease-calm hover:text-accent-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden="true"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color,rotate] duration-500 ease-calm group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-on-accent"
            >
              <span className="absolute h-px w-3.5 bg-current" />
              <span className="absolute h-3.5 w-px bg-current" />
            </span>
          </summary>
          <p className="max-w-[46rem] pb-7 text-[16px] leading-[27px] text-fg2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing call to action used at the bottom of every page. */
export function ClosingCta({ title = "Tell us about your place" }: { title?: string }) {
  const wa = whatsappLink("Hello, I'd like a 360° tour for my place.");
  return (
    <section className="overflow-hidden">
      <Container className="py-28 sm:py-40">
        <RevealText className="display text-balance max-w-[14ch] text-[clamp(52px,9vw,160px)] text-fg">{title}</RevealText>
        <div className="mt-14 grid items-end gap-12 border-t border-line-strong pt-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="max-w-[30rem] text-[17px] leading-7 text-fg2">
              Where it is, what it is, and who you want to see it. We reply with the questions that decide the quote,
              and a time for the site walk.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {wa ? (
                <ButtonLink href={wa} variant="secondary" external>
                  WhatsApp
                </ButtonLink>
              ) : null}
              <ButtonLink href={`mailto:${CONTACT.email}`} variant="secondary">
                Email us
              </ButtonLink>
            </div>
          </div>
          <MagneticButton href="/contact" className="w-[150px] text-[17px] sm:w-[190px] sm:text-[19px]">
            Start a project
          </MagneticButton>
        </div>
      </Container>
    </section>
  );
}

/** Page header for inner pages: the page name small, the title very large. */
export function PageIntro({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section>
      <Container className="pt-36 pb-16 sm:pt-44 sm:pb-24">
        <Eyebrow className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </Eyebrow>
        <RevealText as="h1" onLoad className="display text-balance mt-8 max-w-[18ch] text-[clamp(44px,7.4vw,128px)] text-fg">
          {title}
        </RevealText>
        <div className="mt-12 grid gap-8 border-t border-line-strong pt-8 md:grid-cols-2">
          <span aria-hidden="true" className="hidden md:block" />
          <p className="max-w-[36rem] text-[18px] leading-[29px] text-fg2 sm:text-[20px] sm:leading-[32px]">{intro}</p>
        </div>
      </Container>
    </section>
  );
}

export { SectionHead };
