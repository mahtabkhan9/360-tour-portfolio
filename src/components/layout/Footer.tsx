import Link from "next/link";
import { CONTACT, NAV, SITE, SOCIAL } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { SECTORS } from "@/content/offer";
import { Container } from "@/components/ui/primitives";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-deep text-fg">
      <Container className="pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="max-w-[28rem]">
            <Link href="/" aria-label="InnoAI Labs 360°: home" className="-ml-1 inline-block rounded-[8px] px-1 py-1">
              <Logo />
            </Link>
            <p className="mt-6 text-[17px] leading-7 text-fg2">
              360° virtual tours and 3D property explorers, built by software engineers in {SITE.city}.
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="display-tight mt-8 inline-block text-[clamp(20px,2.2vw,30px)] text-fg underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors duration-300 ease-calm hover:decoration-accent"
            >
              {CONTACT.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterList title="Pages" items={NAV} />
            <FooterList title="Industries" items={SECTORS.map((s) => ({ href: `/industries#${s.id}`, label: s.name }))} />
            <FooterList title="Work" items={PROJECTS.map((p) => ({ href: `/work/${p.slug}`, label: p.name }))} />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-line-strong pt-6 pb-10 text-[13px] leading-5 text-fg2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.copyrightYear} {SITE.name} 360°, {SITE.city}, {SITE.country}
          </p>
          <div className="flex items-center gap-6">
            <span className="tabular">{SITE.coordinates}</span>
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink">
              GitHub
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ink">
              LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: readonly { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-[13px] leading-5 text-muted">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-[15px] leading-5 text-fg transition-colors duration-300 ease-calm hover:text-accent-ink">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
