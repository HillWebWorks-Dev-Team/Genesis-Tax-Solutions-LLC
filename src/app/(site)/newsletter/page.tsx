import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/content/PageHero";
import { SubscribeForm } from "@/components/signup/SubscribeForm";
import { Container } from "@/components/ui/Container";
import {
  getAskBustaSamples,
  listPublishedAskBustaSamples,
} from "@/lib/ask-busta/samples";
import { listAskBustaIssues } from "@/lib/ask-busta/store";

export const metadata: Metadata = {
  title: "The Genesis Connection",
  description:
    "Subscribe to The Genesis Connection — Beyond the Return, the monthly newsletter from Genesis Tax & Notary Solutions.",
  alternates: {
    canonical: "/newsletter/",
  },
};

export default async function NewsletterPage() {
  const askBustaQuestions = listPublishedAskBustaSamples(
    await listAskBustaIssues(),
    await getAskBustaSamples(),
  );

  return (
    <>
      <PageHero
        eyebrow="The Genesis Connection"
        title="Beyond the Return"
        description="Subscribe to the monthly newsletter for tax updates, deadlines, business resources, notary information, and Ask Busta."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Subscribe" },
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
          <h2 className="font-display text-3xl text-brand-navy">Ask Busta</h2>
          <div className="mt-6 space-y-6">
            {askBustaQuestions.map((item) => (
              <article
                key={item.issueKey}
                className="border border-brand-navy/10 bg-brand-ivory p-5"
              >
                <p className="text-sm uppercase tracking-[0.16em] text-brand-navy/50">
                  {item.month}
                </p>
                <h3 className="mt-2 font-display text-2xl text-brand-navy">
                  {item.question}
                </h3>
                <p className="mt-3 leading-relaxed text-brand-slate">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
