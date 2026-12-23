import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/content/projects";
import { ClosingCta } from "@/components/sections/shared";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { TourEmbed } from "@/components/work/TourEmbed";
import { CasePano } from "@/components/work/CasePano";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.kind.toLowerCase()}`,
    description: `${p.summary}. ${p.brief}`,
    openGraph: { images: [p.cover] },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <>
      {/* Intro: the live panorama when we have one, the cover otherwise */}
      <section className="px-3 pt-[76px] sm:px-4">
        <div className="relative h-[72svh] min-h-[520px] w-full overflow-hidden rounded-[24px] bg-ink">
          {p.pano ? (
            <CasePano pano={p.pano} yaw={p.panoYaw ?? 0.5} label={p.name} poster={p.cover} />
          ) : (
            <Image src={p.cover} alt={p.coverAlt} fill priority sizes="100vw" className="object-cover" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(22_20_15/0.82)_0%,rgb(22_20_15/0.35)_40%,rgb(22_20_15/0)_65%)]" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 sm:p-10 lg:p-12">
            <p className="font-mono text-[12px] leading-4 text-on-image-2">
              <Link href="/work" className="pointer-events-auto hover:text-on-image">
                Work
              </Link>{" "}
              / {p.kind}
            </p>
            <h1 className="text-balance mt-4 max-w-[48rem] display text-[clamp(44px,7vw,128px)] text-on-image">
              {p.name}
            </h1>
            <p className="mt-3 text-[17px] text-on-image-2">{p.place}</p>
          </div>
        </div>
      </section>

      {/* Brief and facts */}
      <section>
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <p className="text-[22px] leading-[34px] tracking-[-0.01em] text-fg sm:text-[26px] sm:leading-[38px]">{p.brief}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              {p.links.map((l, k) => (
                <ButtonLink key={l.href} href={l.href} external variant={k === 0 ? "primary" : "secondary"}>
                  {l.label}
                </ButtonLink>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-[16px] border border-line bg-line">
            {p.facts.map((f) => (
              <div key={f.label} className="bg-page p-5 sm:p-6">
                <dt className="text-[13px] leading-5 text-muted">{f.label}</dt>
                <dd className="tabular mt-2 text-[28px] font-medium leading-8 tracking-[-0.02em] text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* The live tour */}
      <section>
        <Container className="pb-20 sm:pb-28">
          <TourEmbed src={p.embed} poster={p.cover} title={p.name} />
        </Container>
      </section>

      {/* What we built */}
      <section className="border-t border-line">
        <Container className="py-20 sm:py-28">
          <Eyebrow>What we built</Eyebrow>
          <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {p.built.map((b, k) => (
              <Reveal as="li" key={b.title} index={k} className="border-t border-line pt-6">
                <h2 className="text-balance display-tight text-[22px] leading-7 text-fg">{b.title}</h2>
                <p className="mt-2 max-w-[32rem] text-[15px] leading-6 text-fg2">{b.body}</p>
              </Reveal>
            ))}
          </ul>
          {p.credit ? <p className="mt-14 text-[14px] text-muted">{p.credit}</p> : null}
        </Container>
      </section>

      {/* Stills from the tour */}
      {p.gallery.length ? (
        <section className="bg-deep">
          <Container className="py-20 sm:py-28">
            <div className="grid gap-4 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:grid-rows-2">
              {p.gallery.map((g, k) => (
                <figure key={g.src} className={k === 0 ? "md:row-span-2" : ""}>
                  <div
                    className={`relative overflow-hidden rounded-[16px] border border-line bg-card ${
                      k === 0 ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[520px]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-[13px] leading-5 text-muted">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* What this means here */}
      <section className="border-t border-line">
        <Container className="grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <Eyebrow>In Bengaluru</Eyebrow>
            <h2 className="text-balance mt-4 display-tight text-[clamp(28px,4vw,52px)] text-fg">
              {p.takeaway.sector}
            </h2>
          </div>
          <p className="max-w-[38rem] self-end text-[18px] leading-[30px] text-fg2">{p.takeaway.body}</p>
        </Container>
      </section>

      {/* Next project */}
      <section className="border-t border-line">
        <Container className="py-16">
          <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="block font-mono text-[12px] text-muted">Next project</span>
              <span className="mt-2 block text-[28px] font-medium tracking-[-0.02em] text-fg transition-colors duration-150 ease-calm group-hover:text-accent-ink sm:text-[40px]">
                {next.name}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-[background-color,border-color,color] duration-500 ease-calm group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
            >
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </span>
          </Link>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
