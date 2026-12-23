import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/primitives";
import { RevealText } from "@/components/motion/Text";
import { CONTACT, SITE } from "@/content/site";

const NEXT = [
  "We reply with a few questions about the spaces and who the tour is for",
  "We agree a time for the site walk and count the places together",
  "You get a written quote that lists every place",
];

/** The contact form on the home page, with what happens after you send it. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20">
      <Container className="grid gap-14 py-28 sm:py-36 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <RevealText className="display text-balance text-[clamp(44px,5.4vw,92px)] text-fg">
            <span id="contact-title">Tell us about your place</span>
          </RevealText>
          <p className="mt-8 max-w-[30rem] text-[17px] leading-7 text-fg2">
            A few lines are enough. There is no commitment until you accept a quote.
          </p>
          <ol className="mt-12 space-y-5 border-t border-line-strong pt-8">
            {NEXT.map((n, i) => (
              <li key={n} className="grid grid-cols-[36px_1fr] items-start gap-3 text-[15px] leading-6 text-fg2">
                <span className="tabular flex h-7 w-7 items-center justify-center rounded-full border border-line-strong text-[13px] text-fg">
                  {i + 1}
                </span>
                {n}
              </li>
            ))}
          </ol>
          <dl className="mt-12 grid gap-6 border-t border-line-strong pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[13px] text-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${CONTACT.email}`} className="text-[16px] text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Based in</dt>
              <dd className="mt-1 text-[16px] text-fg">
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
