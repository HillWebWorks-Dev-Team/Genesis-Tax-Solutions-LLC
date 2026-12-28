import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/content/PageHero";
import { SubscribeForm } from "@/components/signup/SubscribeForm";
import { Container } from "@/components/ui/Container";
import { getPublicContent } from "@/lib/content/public-content";

export const metadata: Metadata = {
  title: "The Genesis Connection",
  description:
    "Subscribe to The Genesis Connection — Beyond the Return, the monthly newsletter from Genesis Tax & Notary Solutions.",
  alternates: {
    canonical: "/newsletter/",
  },
};

export default async function NewsletterPage() {
  const content = await getPublicContent();

  return (
    <>
      <PageHero
        eyebrow="The Genesis Connection"
        title="Beyond the Return"
        description="Subscribe to the monthly newsletter for tax updates, deadlines, business resources, notary information, and Ask Busta."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Newsletter" },
        ]}
      />
      <section id="subscribe" className="bg-brand-ivory py-12 sm:py-16">
        <Container className="grid max-w-4xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Image
              src="/images/genesis-connection-logo.png"
              alt="The Genesis Connection newsletter, Beyond the Return"
              width={1200}
              height={360}
              className="h-auto w-full"
              priority
            />
            <h2 className="mt-5 font-display text-[1.85rem] text-brand-navy sm:text-4xl">
              Stay connected beyond the return!
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
              The Genesis Connection is the free monthly newsletter from Genesis
              Tax &amp; Notary Solutions. Email signup and optional text-message
              consent are separate.
            </p>
          </div>
          <SubscribeForm className="mt-2" />
        </Container>
      </section>
      <section id="archive" className="bg-white py-12 sm:py-16">
        <Container className="max-w-3xl">
          <h2 className="font-display text-3xl text-brand-navy">
            Newsletter archive
          </h2>
          <p className="mt-3 whitespace-pre-line text-brand-slate">
            {content.newsletterArchive}
          </p>
        </Container>
      </section>
    </>
  );
}
