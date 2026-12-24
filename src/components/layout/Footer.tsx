import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { CONTACT, NAV, SITE, SOCIAL } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { SECTORS } from "@/content/offer";
import { Container } from "@/components/ui/primitives";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-deep text-fg">
      <Container className="pt-16 sm:pt-20">
        <div className="grid gap-12 pb-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="max-w-[24rem]">
            <Link href="/" aria-label="InnoAI Labs 360°, home" className="-ml-1 inline-block rounded-[8px] px-1 py-1">
              <Logo />
            </Link>
            <p className="mt-5 text-[15px] leading-6 text-fg2">
              360° virtual tours and 3D property explorers, built by software engineers in {SITE.city}.
            </p>
            <ul className="mt-6 space-y-3 text-[15px]">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  title={CONTACT.email}
                  className="inline-flex h-10 items-center gap-2.5 rounded-[10px] border border-line-strong bg-card px-4 font-medium text-fg transition-colors duration-200 hover:border-fg/40"
                >
                  <Mail size={16} strokeWidth={1.8} className="text-fg2" aria-hidden="true" />
                  Email us
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-fg">
                <MapPin size={16} strokeWidth={1.8} className="text-fg2" aria-hidden="true" />
                {SITE.city}, {SITE.country}
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterList title="Pages" items={NAV} />
            <FooterList title="Industries" items={SECTORS.map((s) => ({ href: `/industries#${s.id}`, label: s.name }))} />
            <FooterList title="Work" items={PROJECTS.map((p) => ({ href: `/work/${p.slug}`, label: p.name }))} />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line-strong py-6 text-[13px] leading-5 text-fg2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.copyrightYear} {SITE.name} 360°, {SITE.city}, {SITE.country}
          </p>
          <div className="flex items-center gap-6">
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              GitHub
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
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
      <p className="text-[13px] font-semibold leading-5 text-fg">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-[15px] leading-5 text-fg2 transition-colors duration-150 hover:text-fg">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
