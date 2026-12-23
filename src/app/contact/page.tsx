import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { CONTACT, SITE, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell us about your place in Bengaluru and what you need. We reply with the questions that decide the quote.",
};

const NEXT = [
  "We reply with a few questions about the spaces and who the tour is for",
  "We agree a time for the site walk and count the places together",
  "You get a written quote that lists every place",
];

export default function ContactPage() {
  const wa = whatsappLink("Hello, I'd like a 360° tour for my place.");
  return (
    <section>
      <Container className="grid gap-14 pt-36 pb-24 sm:pt-44 sm:pb-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Eyebrow>Start a project</Eyebrow>
          <h1 className="text-balance mt-5 display text-[clamp(44px,5.4vw,84px)] text-fg">
            Tell us about your place
          </h1>
          <p className="mt-6 max-w-[30rem] text-[17px] leading-7 text-fg2">
            A few lines are enough. There is no commitment until you accept a quote.
          </p>

          <ol className="mt-12 space-y-5 border-t border-line pt-8">
            {NEXT.map((n, i) => (
              <li key={n} className="grid grid-cols-[28px_1fr] gap-3 text-[15px] leading-6 text-fg2">
                <span className="tabular font-mono text-[12px] leading-6 text-muted">{i + 1}</span>
                {n}
              </li>
            ))}
          </ol>

          <dl className="mt-12 space-y-6 border-t border-line pt-8">
            <div>
              <dt className="text-[13px] text-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${CONTACT.email}`} className="text-[17px] text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            {CONTACT.phoneDisplay && wa ? (
              <div>
                <dt className="text-[13px] text-muted">Phone and WhatsApp</dt>
                <dd className="mt-1">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="text-[17px] text-fg hover:text-accent-ink">
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="text-[13px] text-muted">Based in</dt>
              <dd className="mt-1 text-[17px] text-fg">
                {SITE.city}, {SITE.country}
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
