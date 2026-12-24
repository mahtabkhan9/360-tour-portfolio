import type { Metadata } from "next";
import { Code2, FolderDown, Globe2, Share2 } from "lucide-react";
import { ClosingCta, FaqList, PageIntro } from "@/components/sections/shared";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ, PRICE_FACTORS } from "@/content/offer";
import { pageMeta, breadcrumbs, faqPage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "360° virtual tour process and pricing",
  description:
    "How a 360° virtual tour project runs, in India or abroad: from the first message to going live, what decides the price, and answers to common questions.",
  path: "/process",
  image: "/og/process.jpg",
  imageAlt: "How a 360° virtual tour project runs, step by step",
});

/** How a written quote is laid out, using the real scope of the Cala dei Balcani tour. No amounts. */
const QUOTE_LINES = [
  { item: "Places by day", detail: "46 camera points, each listed by name" },
  { item: "Places by night", detail: "41 points, a second shoot after sunset" },
  { item: "Languages", detail: "Italian, English, French, Spanish, German" },
  { item: "Galleries and plan", detail: "Close-up photos, an aerial view, an area list" },
  { item: "Inquiry and hosting", detail: "Contact card for wedding inquiries, static files" },
];

const RECEIVE = [
  { icon: Globe2, title: "The live tour", body: "On your domain, inside your website, or both." },
  { icon: Share2, title: "A share link", body: "For WhatsApp, email, ads and listing portals." },
  { icon: Code2, title: "The embed code", body: "A few lines your web developer pastes into a page." },
  { icon: FolderDown, title: "The files", body: "The panoramas, tiles and code, to host wherever you like." },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Process", path: "/process" }])} />
      <JsonLd data={faqPage(FAQ)} />
      <PageIntro
        eyebrow="Process and pricing"
        title="How a 360° tour project runs, and what you pay for"
        intro="You know the places, the price and the delivery before we shoot. Nothing goes public until you have walked through it yourself."
      />

      <section aria-labelledby="steps-title">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[108px] lg:self-start">
            <h2 id="steps-title" className="text-[clamp(30px,3.4vw,44px)] text-fg">
              Five steps, from a message to a live tour
            </h2>
            <p className="mt-4 max-w-[26rem] text-[17px] leading-7 text-fg2">
              Each step ends with something you can check: a written quote, a private link, the files.
            </p>
            <ButtonLink href="/contact" className="mt-8">
              Start with step 1
            </ButtonLink>
          </div>
          <ProcessTimeline />
        </Container>
      </section>

      <section aria-labelledby="price-title" className="border-t border-line bg-deep">
        <Container className="grid items-start gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="price-title" className="text-[clamp(30px,3.4vw,44px)] text-fg">
              What decides the price
            </h2>
            <p className="mt-4 max-w-[34rem] text-[17px] leading-7 text-fg2">
              Every place a visitor can stand is a camera point we shoot, prepare and link, so the number of places sets
              most of the cost. The rest depends on what goes around them.
            </p>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {PRICE_FACTORS.map((f, i) => (
                <div key={f.factor} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                  <dt className="flex items-center gap-2.5 text-[16px] font-semibold text-fg">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${i === 0 ? "bg-accent ring-4 ring-accent/25" : "bg-fg/25"}`}
                    />
                    {f.factor}
                  </dt>
                  <dd className="text-[15px] leading-6 text-fg2">{f.note}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal>
            <figure>
              <div className="rounded-[18px] border border-line bg-card p-6 shadow-[0_40px_80px_-45px_rgb(27_28_30/0.45)] sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                  <div>
                    <p className="text-[13px] font-semibold text-muted">Written quote</p>
                    <p className="mt-1 text-[22px] leading-7 font-semibold text-fg">Cala dei Balcani, day and evening tour</p>
                  </div>
                  <span className="rounded-full border border-line-strong px-3 py-1 text-[13px] font-medium text-fg2">Example layout</span>
                </div>
                <table className="mt-2 w-full text-left">
                  <caption className="sr-only">Lines of a sample quote, with the amounts left out</caption>
                  <thead>
                    <tr className="text-[13px] text-muted">
                      <th scope="col" className="py-3 font-medium">
                        Line
                      </th>
                      <th scope="col" className="py-3 text-right font-medium">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {QUOTE_LINES.map((l) => (
                      <tr key={l.item}>
                        <td className="py-4 pr-4">
                          <p className="text-[15px] font-semibold text-fg">{l.item}</p>
                          <p className="text-[14px] leading-5 text-fg2">{l.detail}</p>
                        </td>
                        <td className="py-4 text-right align-middle">
                          <span className="sr-only">Set after the site walk</span>
                          <span aria-hidden="true" className="ml-auto block h-2.5 w-16 rounded-full bg-raised" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 rounded-[12px] bg-accent-soft px-4 py-3.5 text-[14px] leading-5 font-medium text-fg">
                  Every place is named. If the list changes, the quote changes with it.
                </p>
              </div>
              <figcaption className="mt-5 text-[13px] leading-5 text-muted">
                The layout of a quote, using the real scope of the Cala dei Balcani tour. Amounts are set after the site walk.
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="receive-title" className="bg-fg text-page">
        <Container className="py-20 sm:py-24">
          <h2 id="receive-title" className="max-w-[36rem] text-[clamp(28px,3.2vw,40px)] text-page">
            What you receive, so it runs without us
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {RECEIVE.map(({ icon: Icon, title, body }, k) => (
              <Reveal as="li" key={title} index={k} className="border-t border-white/15 pt-6">
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" className="text-accent" />
                <h3 className="mt-5 text-[19px] leading-6 text-page">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-page/70">{body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="questions" aria-labelledby="faq-title" className="scroll-mt-20">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h2 id="faq-title" className="text-[clamp(28px,3.2vw,40px)] text-fg">
              Questions clients ask
            </h2>
            <p className="mt-4 text-[16px] leading-6 text-fg2">Anything else, ask us directly.</p>
          </div>
          <FaqList />
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
