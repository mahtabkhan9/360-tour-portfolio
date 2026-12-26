import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/primitives";
import { CONTACT, SITE, whatsappLink } from "@/content/site";

const NEXT = [
  { title: "We reply with a few questions", body: "About the spaces, and who the tour is for." },
  { title: "We walk the place with you", body: "And count the points where the camera will stand." },
  { title: "You get a written quote", body: "Every place listed. Nothing is booked until you accept it." },
];

/**
 * The quote form with a photo panel beside it: what happens after sending,
 * and how else to reach us. Used on the contact page (as the h1) and at the
 * end of the home page (as an h2).
 */
export function QuoteDesk({
  as: Heading = "h2",
  title,
  breadcrumb = false,
}: {
  as?: "h1" | "h2";
  title: string;
  breadcrumb?: boolean;
}) {
  const wa = whatsappLink("Hello, I'd like a 360° tour for my place.");
  return (
    <Container className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
      <aside className="relative isolate overflow-hidden rounded-[20px] bg-ink text-white lg:sticky lg:top-[92px]">
        <Image
          src="/images/hero-2-terrace-evening.webp"
          alt="A stone terrace at night under strings of lights with a white gazebo, at Cala dei Balcani in Puglia"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(27_28_30/0.62)_0%,rgb(27_28_30/0.5)_32%,rgb(27_28_30/0.82)_62%,rgb(27_28_30/0.95)_100%)]" />

        <div className="flex flex-col p-6 sm:p-9 lg:min-h-[640px]">
          {breadcrumb ? (
            <nav aria-label="Breadcrumb" className="text-[13px] text-white/70">
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span aria-current="page">Contact</span>
            </nav>
          ) : null}
          <Heading
            id="contact-title"
            className={`${breadcrumb ? "mt-5" : ""} text-[clamp(34px,3.8vw,50px)] leading-[1.04] text-white`}
          >
            {title}
          </Heading>
          <p className="mt-4 max-w-[26rem] text-[17px] leading-7 text-white/80">
            A few lines about the place are enough. There is no commitment until you accept a quote.
          </p>

          <h3 className="mt-10 text-[14px] font-semibold text-white/70">After you send it</h3>
          <ol className="relative mt-4 space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-white/25">
            {NEXT.map((n, i) => (
              <li key={n.title} className="relative grid grid-cols-[24px_1fr] gap-4">
                <span className="tabular relative mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[12px] font-bold text-on-accent ring-4 ring-ink/60">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[16px] font-semibold leading-6 text-white">{n.title}</p>
                  <p className="text-[14px] leading-[22px] text-white/70">{n.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 space-y-2.5 border-t border-white/15 pt-6 lg:mt-auto">
            <a
              href={`mailto:${CONTACT.email}`}
              title={CONTACT.email}
              className="flex items-center gap-3 rounded-[12px] bg-white/10 px-4 py-3 text-[15px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/18"
            >
              <Mail size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-accent" />
              <span className="min-w-0 truncate">Email us</span>
            </a>
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-[12px] bg-white/10 px-4 py-3 text-[15px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/18"
              >
                <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-accent" />
                WhatsApp {CONTACT.phoneDisplay}
              </a>
            ) : null}
            <p className="flex items-center gap-3 px-4 py-1 text-[15px] text-white/85">
              <MapPin size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-accent" />
              Based in {SITE.city}, {SITE.country}. Projects anywhere.
            </p>
          </div>
          <p className="mt-5 text-[12px] leading-4 text-white/50">Pictured: the terrace at Cala dei Balcani, from our evening tour</p>
        </div>
      </aside>

      <ContactForm />
    </Container>
  );
}
