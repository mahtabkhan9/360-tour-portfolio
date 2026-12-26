import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PROJECTS, getProject } from "@/content/projects";
import { ClosingCta } from "@/components/sections/shared";
import { ButtonLink, Container, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { TourEmbed } from "@/components/work/TourEmbed";
import { CasePano } from "@/components/work/CasePano";
import { breadcrumbs, ORG_ID, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/content/site";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

/** Search titles per project: what the thing is, in the words people search with. */
const SEO_TITLE: Record<string, string> = {
  "cala-dei-balcani": "Cala dei Balcani wedding venue 360° virtual tour",
  "chiesa-spirito-santo": "Chiesa dello Spirito Santo 360° church tour",
  "fisher-island": "Fisher Island mansions 3D property explorer",
};

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta({
    title: SEO_TITLE[p.slug] ?? `${p.name}, ${p.kind.toLowerCase()}`,
    description: `${p.summary}, in ${p.place}. A live tour by InnoAI Labs 360°.`,
    path: `/work/${p.slug}`,
    image: `/og/work-${p.slug}.jpg`,
    imageAlt: `${p.name}, ${p.place}: ${p.kind.toLowerCase()} by InnoAI Labs`,
  });
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  // Two photos sit side by side; three or more use the large-plus-two layout.
  const pair = p.gallery.length === 2;

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.name,
          headline: SEO_TITLE[p.slug] ?? p.name,
          description: p.brief,
          genre: p.kind,
          image: `${SITE.url}${p.cover}`,
          url: `${SITE.url}/work/${p.slug}`,
          contentLocation: { "@type": "Place", name: p.place },
          creator: { "@id": ORG_ID },
        }}
      />
      {/* Title, then the live panorama (or the cover) */}
      <section className="border-b border-line bg-deep">
        <Container className="pt-12 pb-10 sm:pt-16">
          <nav aria-label="Breadcrumb" className="text-[14px] text-muted">
            <Link href="/" className="hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true" className="px-2">
              /
            </span>
            <Link href="/work" className="hover:text-fg">
              Work
            </Link>
            <span aria-hidden="true" className="px-2">
              /
            </span>
            <span className="text-fg2">{p.name}</span>
          </nav>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Tag className="bg-card">{p.kind}</Tag>
              <h1 className="mt-4 text-[clamp(36px,4.6vw,60px)] leading-[1.04] text-fg">{p.name}</h1>
              <p className="mt-2 text-[17px] text-fg2">{p.place}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {p.links.map((l, k) => (
                <ButtonLink key={l.href} href={l.href} external variant={k === 0 ? "primary" : "secondary"}>
                  {l.label}
                </ButtonLink>
              ))}
            </div>
          </div>
          <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-ink sm:aspect-[16/8]">
            {p.pano ? (
              <CasePano pano={p.pano} yaw={p.panoYaw ?? 0.5} label={p.name} poster={p.cover} posterAlt={p.coverAlt} />
            ) : (
              <Image
                src={p.heroImage ?? p.cover}
                alt={p.coverAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1440px, 200vw"
                className="object-cover"
              />
            )}
          </div>
        </Container>
      </section>

      {/* Brief and facts */}
      <section>
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <h2 className="text-[26px] text-fg">The brief</h2>
            <p className="mt-4 text-[19px] leading-[1.6] text-fg2">{p.brief}</p>
          </div>
          <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-[16px] border border-line bg-line">
            {p.facts.map((f) => (
              <div key={f.label} className="bg-card p-5 sm:p-6">
                <dt className="text-[13px] leading-5 text-muted">{f.label}</dt>
                <dd className="tabular mt-1.5 text-[28px] font-semibold leading-8 tracking-[-0.02em] text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* The live tour */}
      <section>
        <Container className="pb-16 sm:pb-20">
          <h2 className="mb-6 text-[26px] text-fg">Walk through the tour</h2>
          <TourEmbed src={p.embed} poster={p.cover} title={p.name} />
        </Container>
      </section>

      {/* What we built */}
      <section className="border-t border-line bg-deep">
        <Container className="py-16 sm:py-20">
          <h2 className="text-[clamp(28px,3vw,38px)] text-fg">What we built</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {p.built.map((b, k) => (
              <Reveal as="li" key={b.title} index={k} className="rounded-[16px] border border-line bg-card p-6">
                <h3 className="text-[19px] text-fg">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg2">{b.body}</p>
              </Reveal>
            ))}
          </ul>
          {p.credit ? <p className="mt-8 text-[14px] text-muted">{p.credit}</p> : null}
        </Container>
      </section>

      {/* Stills from the tour */}
      {p.gallery.length ? (
        <section>
          <Container className="py-16 sm:py-20">
            <div
              className={`grid gap-4 ${
                pair ? "md:grid-cols-2" : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:grid-rows-2"
              }`}
            >
              {p.gallery.map((g, k) => (
                <figure key={g.src} className={k === 0 && !pair ? "md:row-span-2" : ""}>
                  <div
                    className={`relative overflow-hidden rounded-[16px] bg-raised ${
                      k === 0 && !pair ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[480px]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2.5 text-[13px] leading-5 text-muted">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* What this means here */}
      <section className="border-t border-line">
        <Container className="grid gap-6 py-16 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="text-[14px] font-semibold text-accent-ink">For a place like yours</p>
            <h2 className="mt-3 text-[clamp(26px,3vw,36px)] text-fg">{p.takeaway.sector}</h2>
          </div>
          <p className="max-w-[38rem] self-end text-[18px] leading-[1.65] text-fg2">{p.takeaway.body}</p>
        </Container>
      </section>

      {/* Next project */}
      <section className="border-t border-line bg-deep">
        <Container className="py-10">
          <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="block text-[14px] text-muted">Next project</span>
              <span className="mt-1 block text-[26px] font-semibold tracking-[-0.02em] text-fg sm:text-[32px]">{next.name}</span>
            </span>
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-200 group-hover:translate-x-1"
            >
              <ArrowRight size={20} strokeWidth={2} />
            </span>
          </Link>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
