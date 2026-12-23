import type { Metadata } from "next";
import { ClosingCta, FaqList, PageIntro, PriceFactors, ProcessList } from "@/components/sections/shared";
import { Container, Eyebrow, SectionHead } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Process and pricing",
  description:
    "How a 360° tour project runs, from the first message to going live, what decides the price, and answers to the questions clients ask.",
};

export default function ProcessPage() {
  return (
    <>
      <PageIntro
        eyebrow="Process and pricing"
        title="How a project runs, and what you pay for"
        intro="You know the places, the price and the delivery before we shoot. Nothing goes public until you have walked through it yourself."
      />

      <section>
        <Container className="py-20 sm:py-28">
          <ProcessList />
        </Container>
      </section>

      <section className="border-t border-line bg-deep">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHead
              eyebrow="Pricing"
              title="What decides the price"
              intro="Every place a visitor can stand is a camera position we shoot, prepare and link, so the count of places sets most of the cost. The rest depends on what goes around them."
            />
            <p className="mt-8 max-w-[30rem] text-[15px] leading-6 text-muted">
              You get the quote in writing after the site walk, with every place listed. If the list changes, the quote
              changes with it, and you see that before we start.
            </p>
          </div>
          <PriceFactors />
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <Eyebrow>What you receive</Eyebrow>
            <h2 className="text-balance mt-4 display-tight text-[clamp(30px,4vw,58px)] text-fg">
              Everything needed to run it without us
            </h2>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-[16px] border border-line bg-line sm:grid-cols-2">
            {[
              ["The live tour", "On your domain, inside your website, or both."],
              ["A share link", "For WhatsApp, email, ads and listing portals."],
              ["The embed code", "A few lines your web developer pastes into a page."],
              ["The files", "The panoramas, tiles and code, to host wherever you like."],
            ].map(([t, d]) => (
              <div key={t} className="bg-page p-6">
                <dt className="text-[17px] font-medium leading-6 text-fg">{t}</dt>
                <dd className="mt-2 text-[15px] leading-6 text-fg2">{d}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="questions" className="scroll-mt-20 border-t border-line">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="text-balance mt-4 display-tight text-[clamp(30px,4vw,58px)] text-fg">Good to know</h2>
          </div>
          <FaqList />
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
