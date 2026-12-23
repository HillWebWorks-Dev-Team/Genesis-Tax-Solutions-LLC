import { Coins, MapPinned, Smartphone } from "lucide-react";
import { SocialLinks } from "@/components/brand/SocialLinks";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getPublicContent } from "@/lib/content/public-content";
import { siteConfig } from "@/lib/site-config";

const highlights = [
  { label: "Mobile Notary", Icon: Smartphone },
  { label: "Tax Prep", Icon: Coins },
  { label: "Virtual & In-Person", Icon: MapPinned },
];

function HeroIntro() {
  return (
    <div className="relative z-10 mx-auto max-w-3xl text-center">
      <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-brand-gold sm:mb-4 sm:text-[0.68rem] sm:tracking-[0.28em]">
        {siteConfig.legalName}
      </p>

      <h1 className="font-display text-[1.7rem] leading-[1.15] text-white sm:text-4xl lg:text-[2.55rem] xl:text-[2.85rem]">
        Professional Tax Preparation &amp; Notary Services in{" "}
        <span className="font-script mt-1 block text-[2.1rem] leading-none text-brand-gold sm:text-5xl lg:mt-1 lg:text-[3.35rem]">
          Jacksonville, FL
        </span>
      </h1>

    </div>
  );
}

function HeroSummary() {
  return (
    <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-white/85 sm:text-base">
      Trusted, accurate, and convenient tax and notary solutions for
      individuals, families, and businesses, with personalized service and
      year-round support.
    </p>
  );
}

function HeroMeta() {
  return (
    <div className="relative z-10 mx-auto max-w-3xl">
      <ul className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-7 sm:gap-y-4">
        {highlights.map(({ label, Icon }) => (
          <li
            key={label}
            className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-2.5 sm:text-left"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-gold/10 text-brand-gold shadow-[0_0_24px_rgba(201,155,85,0.18)] sm:h-9 sm:w-9">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-[0.68rem] font-medium leading-snug tracking-wide text-white/90 sm:text-sm">
              {label}
            </span>
          </li>
        ))}
      </ul>

      <SocialLinks
        className="mt-5 justify-center gap-2.5 sm:mt-7 sm:gap-3.5 [&_a]:h-10 [&_a]:w-10 sm:[&_a]:h-12 sm:[&_a]:w-12 md:[&_a]:h-14 md:[&_a]:w-14"
        iconClassName="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6"
        tone="light"
      />
    </div>
  );
}

function HeroAtmosphere() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(145deg,#040d1f_0%,#071b3a_42%,#123057_72%,#071b3a_100%)]" />
      <div className="absolute -left-20 top-0 h-56 w-56 rounded-full bg-brand-pink/25 blur-3xl sm:h-96 sm:w-96 sm:bg-brand-pink/30" />
      <div className="absolute right-[-5rem] top-6 h-64 w-64 rounded-full bg-brand-gold/22 blur-3xl sm:h-[28rem] sm:w-[28rem] sm:bg-brand-gold/28" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(4,13,31,0.45)_100%)]" />
    </div>
  );
}

export async function Hero() {
  const content = await getPublicContent();

  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <HeroAtmosphere />

      <Container className="relative flex max-w-3xl flex-col items-center gap-6 py-14 text-center sm:gap-8 sm:py-20">
        <HeroIntro />
        <HeroSummary />
        {content.squareBookingUrl ? (
          <Button href={content.squareBookingUrl} external size="lg">
            Book Your Appointment
          </Button>
        ) : (
          <Button href="#appointment" size="lg">
            Request an appointment
          </Button>
        )}
        <HeroMeta />
      </Container>
    </section>
  );
}
