import { QuoteDesk } from "@/components/contact/QuoteDesk";

/** The quote form at the end of the home page. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <QuoteDesk title="Get a quote for your place" />
    </section>
  );
}
