import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { CONTACT, NAV, SITE, SOCIAL } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { SECTORS } from "@/content/offer";
import { Container } from "@/components/ui/primitives";
import { Logo } from "@/components/ui/Logo";

const footerButton =
  "inline-flex h-10 items-center gap-2.5 rounded-[10px] border border-line-strong bg-card px-4 font-medium text-fg transition-colors duration-200 hover:border-fg/40";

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
              <li className="flex flex-wrap gap-2.5">
                <a href={`mailto:${CONTACT.email}`} title={CONTACT.email} className={footerButton}>
                  <Mail size={16} strokeWidth={1.8} className="text-fg2" aria-hidden="true" />
                  Email us
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className={footerButton}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-fg2" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                  LinkedIn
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

        <div className="border-t border-line-strong py-6 text-[13px] leading-5 text-fg2">
          <p>
            © {SITE.copyrightYear} {SITE.name} 360°, {SITE.city}, {SITE.country}
          </p>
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
