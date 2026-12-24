import type { Metadata } from "next";
import { Clock3, Globe2, Wallet } from "lucide-react";
import { QuoteDesk } from "@/components/contact/QuoteDesk";
import { Container } from "@/components/ui/primitives";
import { FAQ } from "@/content/offer";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Get a 360° virtual tour quote",
  description:
    "Tell us about your place, wherever it is in the world. We reply with the questions that decide the quote for your 360° virtual tour.",
  path: "/contact",
  image: "/og/contact.jpg",
  imageAlt: "Get a quote for a 360° virtual tour from InnoAI Labs",
});

/** Three questions people ask before they write, answered from the FAQ. */
const BEFORE = [
  { icon: Wallet, q: FAQ[1].q, a: FAQ[1].a },
  { icon: Clock3, q: FAQ[2].q, a: FAQ[2].a },
  { icon: Globe2, q: FAQ[7].q, a: FAQ[7].a },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <section aria-labelledby="contact-title" className="bg-deep pt-6 pb-16 sm:pt-10 sm:pb-24">
        <QuoteDesk as="h1" title="Tell us about your place" breadcrumb />
      </section>

      <section aria-labelledby="before-title" className="border-t border-line">
        <Container className="py-16 sm:py-24">
          <h2 id="before-title" className="text-[clamp(26px,2.6vw,34px)] text-fg">
            Before you write
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {BEFORE.map(({ icon: Icon, q, a }) => (
              <li key={q}>
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent-soft text-accent-ink">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[18px] leading-6 text-fg">{q}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg2">{a}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
