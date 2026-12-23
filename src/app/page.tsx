import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Explainer } from "@/components/home/Explainer";
import { ProcessLine } from "@/components/home/ProcessLine";
import { DayEvening } from "@/components/pano/DayEvening";
import { FaqList } from "@/components/sections/shared";
import { WorkRail } from "@/components/home/WorkRail";
import { ContactSection } from "@/components/contact/ContactSection";
import { Container, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText, ScrollFill } from "@/components/motion/Text";
import { PROJECTS } from "@/content/projects";
import { SECTORS, SERVICES } from "@/content/offer";
import { TEAM } from "@/content/team";

/**
 * The home page, in order: step inside a real tour → why it matters → who it
 * is for → the work → how it works → evening → what we make → who builds it →
 * how a project runs → questions → the contact form. Every section links to its full page.
 */

export default function Home() {
  const [founder] = TEAM;
  return (
    <>
      <Hero />

      {/* Why it matters, as one statement that fills in as you read */}
      <section>
        <Container className="py-28 sm:py-40">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
            <p className="text-[15px] leading-6 text-fg2">Why a tour</p>
            <div>
              <ScrollFill className="display-tight text-[clamp(30px,3.9vw,60px)] leading-[1.08] text-fg">
                Most people decide whether a place is worth the trip from their phone. A tour puts the whole place on
                that phone, room by room, so the people who do visit arrive already sure.
              </ScrollFill>
              <dl className="mt-16 grid max-w-[52rem] gap-8 border-t border-line-strong pt-8 sm:grid-cols-3">
                {[
                  ["46 + 41", "places in the day and night tours of one venue"],
                  ["5", "languages in a single tour"],
                  ["0", "platform subscriptions: you receive the files"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd>
                      <span className="display tabular block text-[clamp(40px,4vw,60px)] text-accent-ink">{v}</span>
                      <span className="mt-3 block max-w-[16rem] text-[15px] leading-6 text-fg2">{l}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Who it is for: six kinds of place, plainly */}
      <section className="pb-28 sm:pb-36">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <RevealText className="display-tight max-w-[20ch] text-[clamp(30px,3.4vw,52px)] text-fg">
              For places people choose from far away
            </RevealText>
            <TextLink href="/industries">All industries</TextLink>
          </div>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s, i) => (
              <Reveal as="li" key={s.id} index={i}>
                <Link href={`/industries#${s.id}`} data-cursor="Open" className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[16px] bg-raised">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-5 text-[19px] font-medium leading-6 text-fg transition-colors duration-300 ease-calm group-hover:text-accent-ink">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 max-w-[26rem] text-[15px] leading-6 text-fg2">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <WorkRail projects={PROJECTS} />

      <Explainer />

      {/* Day and evening */}
      <section className="bg-deep">
        <Container className="py-28 sm:py-36">
          <div className="mb-14 grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <RevealText className="display text-[clamp(44px,6.4vw,112px)] text-fg">
              The same place
              <br />
              after sunset
            </RevealText>
            <div>
              <p className="max-w-[28rem] text-[17px] leading-7 text-fg2">
                A venue, a pool or a rooftop sells differently at night. We shoot the same points twice, so visitors see
                both. Drag the line to move through the evening.
              </p>
              <div className="mt-6">
                <TextLink href="/services#day-evening">About day and evening tours</TextLink>
              </div>
            </div>
          </div>
          <Reveal>
            <DayEvening />
          </Reveal>
        </Container>
      </section>

      {/* What we make */}
      <section>
        <Container className="py-28 sm:py-36">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <RevealText className="display text-[clamp(44px,6.4vw,112px)] text-fg">What we make</RevealText>
            <TextLink href="/services">All services</TextLink>
          </div>
          <ul className="border-t border-line-strong">
            {SERVICES.map((s) => (
              <li key={s.id} className="border-b border-line-strong">
                <Link
                  href={`/services#${s.id}`}
                  className="group relative grid gap-3 overflow-hidden py-7 sm:grid-cols-[minmax(0,6fr)_minmax(0,5fr)_auto] sm:items-center sm:gap-10 sm:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-calm group-hover:scale-y-100"
                  />
                  <span className="display-tight relative text-[clamp(28px,3.2vw,50px)] text-fg transition-[color,translate] duration-500 ease-calm group-hover:translate-x-4 group-hover:text-on-accent">
                    {s.name}
                  </span>
                  <span className="relative max-w-[30rem] text-[16px] leading-[25px] text-fg2 transition-colors duration-500 ease-calm group-hover:text-on-accent">
                    {s.line}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative hidden h-12 w-12 items-center justify-center rounded-full border border-line-strong text-fg transition-[border-color,color,translate] duration-500 ease-calm group-hover:-translate-x-4 group-hover:border-on-accent group-hover:text-on-accent sm:flex"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Who builds it */}
      <section className="bg-deep">
        <Container className="py-28 sm:py-36">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
            <div>
              <RevealText className="display text-balance text-[clamp(40px,5.4vw,92px)] text-fg">
                Built by software engineers, not a camera rental
              </RevealText>
              <p className="mt-10 max-w-[34rem] text-[17px] leading-7 text-fg2">
                Many tour vendors upload your photos to a platform and charge to keep them online. We write the tour
                ourselves, so it loads fast, lives on your domain and sends every inquiry where your team works.
              </p>
              <dl className="mt-12 grid gap-8 sm:grid-cols-3">
                {[
                  ["Files, not a subscription", "The tour is a folder of images and code that runs from any static host."],
                  ["Your domain, your data", "On your site or your own address, with visits and leads in your accounts."],
                  ["Built for weak networks", "Panoramas are cut into tiles, so a phone loads only what it is looking at."],
                ].map(([t, b]) => (
                  <div key={t} className="border-t border-fg pt-5">
                    <dt className="text-[16px] font-medium leading-6 text-fg">{t}</dt>
                    <dd className="mt-2 text-[15px] leading-6 text-fg2">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Reveal className="self-end">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-raised">
                  <Image src={founder.photo} alt={`Portrait of ${founder.name}`} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-6">
                  <p className="display-tight text-[28px] text-fg">{founder.name}</p>
                  <p className="mt-1 text-[15px] leading-6 text-fg2">
                    {founder.role}, {founder.school}
                  </p>
                  <p className="mt-4 text-[15px] leading-6 text-fg2">{founder.note}</p>
                  <p className="mt-4 text-[14px] leading-5 text-muted">Before: {founder.background.join(", ")}</p>
                  <div className="mt-6">
                    <TextLink href="/about">About us</TextLink>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How a project runs */}
      <section>
        <Container className="py-28 sm:py-36">
          <div className="mb-16 grid items-end gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <RevealText className="display text-balance text-[clamp(40px,5.4vw,92px)] text-fg">
              You see everything before it goes live
            </RevealText>
            <div>
              <p className="max-w-[28rem] text-[17px] leading-7 text-fg2">
                The price follows the number of places, so we count them with you on a site walk before you get a quote.
              </p>
              <div className="mt-6">
                <TextLink href="/process">Process and pricing</TextLink>
              </div>
            </div>
          </div>
          <ProcessLine />
        </Container>
      </section>

      {/* Questions */}
      <section className="bg-deep">
        <Container className="py-28 sm:py-36">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <RevealText className="display text-[clamp(40px,5.4vw,92px)] text-fg">Questions</RevealText>
              <div className="mt-8">
                <TextLink href="/process#questions">All questions</TextLink>
              </div>
            </div>
            <FaqList limit={4} />
          </div>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
