import type { Metadata } from "next";
import Image from "next/image";
import { AskBustaChat } from "@/components/ask-busta/AskBustaChat";
import { PageHero } from "@/components/content/PageHero";
import { Container } from "@/components/ui/Container";
import { getAskBustaIssue } from "@/lib/ask-busta/store";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Ask Busta",
  description:
    "Ask Busta, the Genesis Tax & Notary Solutions tax watchdog. Fact or Fiction answers with IRS references.",
};

export default async function AskBustaPage({
  searchParams,
}: {
  searchParams: Promise<{ issue?: string; answer?: string }>;
}) {
  const params = await searchParams;
  const issueKey = params.issue?.trim() || "";
  const answer = params.answer?.trim().toLowerCase() || "";
  const issue = issueKey ? await getAskBustaIssue(issueKey) : null;
  const answered = answer === "fact" || answer === "fiction";
  const correct = Boolean(issue && answered && answer === issue.correctAnswer);

  return (
    <>
      <PageHero
        eyebrow="The Genesis Connection"
        title="Ask Busta"
        description="Your Favorite Tax Watchdog. Sniffing out answers, one question at a time!"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Ask Busta" },
        ]}
      />
      <section className="bg-white py-10 sm:py-16">
        <Container className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-brand-navy p-6">
            <Image
              src="/images/busta-standalone.png"
              alt="Busta, the Genesis Tax and Notary Solutions office mascot"
              width={1070}
              height={1470}
              className="mx-auto h-auto w-full max-w-sm object-contain"
              priority
            />
          </div>
          <div>
            {!issueKey ? (
              <p className="text-brand-slate">
                Open the Fact or Fiction link from the current Genesis Connection
                newsletter to see Busta&apos;s answer.
              </p>
            ) : null}
            {issueKey && !issue ? (
              <p className="text-brand-slate">
                That newsletter question is not available. Previous issues stay
                online after they are published.
              </p>
            ) : null}
            {issue && !answered ? (
              <div>
                <p className="text-sm uppercase tracking-[0.16em] text-brand-navy/50">
                  {issue.month}
                </p>
                <h2 className="mt-2 font-display text-3xl text-brand-navy">
                  {issue.question}
                </h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`/ask-busta/?issue=${issue.issueKey}&answer=fact`} className="bg-brand-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    Fact
                  </a>
                  <a href={`/ask-busta/?issue=${issue.issueKey}&answer=fiction`} className="bg-brand-pink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    Fiction
                  </a>
                </div>
              </div>
            ) : null}
            {issue && answered ? (
              <div>
                <p className="font-display text-3xl text-brand-navy">
                  {correct ? "Pawsitively Correct!" : "Oops! Busta Caught That One!"}
                </p>
                <p className="mt-4 text-sm uppercase tracking-[0.16em] text-brand-navy/50">
                  {issue.month}
                </p>
                <h2 className="mt-2 text-xl text-brand-navy">{issue.question}</h2>
                <p className="mt-4 text-brand-slate">
                  Correct answer: {issue.correctAnswer === "fact" ? "Fact" : "Fiction"}
                </p>
                <p className="mt-3 leading-relaxed text-brand-slate">{issue.explanation}</p>
                {issue.irsUrl ? (
                  <a href={issue.irsUrl} className="mt-4 inline-flex text-brand-pink underline" rel="noreferrer" target="_blank">
                    Official IRS reference
                  </a>
                ) : null}
              </div>
            ) : null}

            <AskBustaChat />

            <div className="mt-10 border-t border-brand-navy/10 pt-6 text-sm text-brand-slate">
              <h2 className="font-display text-2xl text-brand-navy">Ask a general question</h2>
              <p className="mt-3">
                Email{" "}
                <a
                  href={`mailto:${siteConfig.newsletterEmail}`}
                  className="text-brand-navy underline"
                >
                  {siteConfig.newsletterEmail}
                </a>
                . Email is the primary way to send an Ask Busta question.
              </p>
              <p className="mt-3">
                Do not send confidential documents, Social Security numbers, or
                other sensitive personal information by email, text, or this website.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
