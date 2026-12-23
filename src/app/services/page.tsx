import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/content/offer";
import { ClosingCta, PageIntro } from "@/components/sections/shared";
import { DayEvening } from "@/components/pano/DayEvening";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "360° virtual tours, day and evening tours, 3D property explorers, lead capture on your own domain, and tours in your visitors' languages. Bengaluru.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="What we make, and what each one is for"
        intro="Most projects combine two or three of these. A resort might need a tour with an evening set; a tower under construction needs an explorer now and a sample flat tour later."
      />

      <section>
        <Container className="py-12 sm:py-16">
          <ol className="divide-y divide-line">
            {SERVICES.map((s) => (
              <li key={s.id} id={s.id} className="scroll-mt-24 py-14 sm:py-20">
                <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-12">
                  <div>
                    <h2 className="text-balance display-tight text-[clamp(30px,4vw,52px)] text-fg">{s.name}</h2>
                    <p className="mt-4 text-[17px] leading-7 text-fg2">{s.line}</p>
                    {s.proof ? (
                      <Link
                        href={`/work/${s.proof.slug}`}
                        className="mt-6 inline-flex items-center gap-2 font-mono text-[12px] text-muted transition-colors duration-150 ease-calm hover:text-fg"
                      >
                        Proof: {s.proof.label}
                      </Link>
                    ) : null}
                  </div>
                  <div>
                    <p className="text-[16px] leading-[26px] text-fg2">{s.body}</p>
                    <ul className="mt-8 grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-2">
                      {s.points.map((pt) => (
                        <li key={pt} className="bg-page px-4 py-3.5 text-[14px] leading-5 text-fg sm:odd:last:col-span-2">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
                {s.id === "day-evening" ? (
                  <div className="mt-12">
                    <DayEvening />
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-deep">
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <Eyebrow>Included in every tour</Eyebrow>
            <h2 className="text-balance mt-4 display-tight text-[clamp(30px,4vw,58px)] text-fg">
              The parts nobody lists, until they are missing
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {[
              ["Works on phones first", "Touch drag, pinch to zoom and the back gesture all behave as visitors expect."],
              ["A link for each place", "Send a buyer straight to the balcony, or a planner straight to the hall."],
              ["Loads in pieces", "Panoramas are cut into tiles, so a phone downloads only the part on screen."],
              ["The files are yours", "Images and code, handed over. Host them anywhere, keep them forever."],
            ].map(([t, b], k) => (
              <Reveal as="li" key={t} index={k} className="border-t border-line pt-5">
                <h3 className="display-tight text-[19px] leading-6 text-fg">{t}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg2">{b}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
