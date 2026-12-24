import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { Bearing } from "@/components/ui/Bearing";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section>
      <Container className="flex min-h-[80svh] flex-col justify-center pt-28 pb-20">
        <Bearing deg={404 % 360} size={28} className="text-fg" />
        <h1 className="mt-6 text-[clamp(36px,4.6vw,60px)] leading-[1.05] text-fg">
          This place is not on the plan
        </h1>
        <p className="mt-5 max-w-[30rem] text-[17px] leading-7 text-fg2">The page may have moved. Start again from the home page or the work.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/work" variant="secondary">
            See the work
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
