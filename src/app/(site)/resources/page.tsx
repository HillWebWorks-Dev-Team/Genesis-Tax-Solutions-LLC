import type { Metadata } from "next";
import { MediaBanner } from "@/components/content/MediaBanner";
import { PageHero } from "@/components/content/PageHero";
import { Container } from "@/components/ui/Container";
import { getPublicContent } from "@/lib/content/public-content";
import { formInstructions } from "@/lib/documents/defaults";
import { listPublicDocuments } from "@/lib/documents/store";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Forms, client resources, tax reminders, and guides from Genesis Tax & Notary Solutions.",
};

export default async function ResourcesPage() {
  const content = await getPublicContent();
  const documents = await listPublicDocuments();

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Forms & Client Resources"
        description="Download blank forms, review filing reminders, and find client guides."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources" },
        ]}
      />
      <Container className="space-y-14 py-14">
        <section id="forms" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">
            Forms & Client Resources
          </h2>
          <p className="mt-3 max-w-3xl text-brand-slate">
            These are blank documents for download. Completed tax documents must
            not be submitted through the website contact form or stored in this
            public library.
          </p>
          <div className="mt-6 grid gap-4">
            {documents.map((doc) => (
              <article
                key={doc.slug}
                className="border border-brand-navy/10 bg-white p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-navy/45">
                  {doc.category}
                </p>
                <h3 className="mt-2 font-display text-2xl text-brand-navy">
                  {doc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {doc.description}
                </p>
                {doc.note ? (
                  <p className="mt-2 text-sm text-brand-navy">{doc.note}</p>
                ) : null}
                {doc.hasFile ? (
                  <a
                    href={`/forms/${doc.slug}/`}
                    download={doc.fileName || `${doc.slug}.pdf`}
                    className="mt-4 inline-flex bg-brand-pink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                  >
                    Download PDF
                  </a>
                ) : (
                  <p className="mt-4 text-sm text-brand-slate">
                    This file will be posted shortly.
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="instructions" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">
            How to complete a fillable form
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-brand-slate">
            {formInstructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-brand-navy">
            For the 2026 tax year, save Schedule C as Last 4 SSN 2026 First Name
            Last Name Sch C.pdf and Schedule E as Last 4 SSN 2026 First Name Last
            Name Sch E.pdf.
          </p>
        </section>

        <section id="reminders" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">
            Tax reminders
          </h2>
          <p className="mt-3 whitespace-pre-line text-brand-slate">
            {content.taxReminders}
          </p>
        </section>

        <section id="faqs" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">FAQs</h2>
          <p className="mt-3 whitespace-pre-line text-brand-slate">
            {content.faqBody}
          </p>
        </section>

        <section id="referral" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">Refer & Earn</h2>
          <p className="mt-3 whitespace-pre-line text-brand-slate">
            {content.referralDetails}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <MediaBanner
              src={media.referralPromo.src}
              alt={media.referralPromo.alt}
              fit="contain"
            />
            <MediaBanner
              src={media.referralDetails.src}
              alt={media.referralDetails.alt}
              fit="contain"
            />
          </div>
        </section>

        <section id="newsletter-archive" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">
            Newsletter archive
          </h2>
          <p className="mt-3 whitespace-pre-line text-brand-slate">
            {content.newsletterArchive}
          </p>
        </section>

        <section id="links" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-brand-navy">
            External resources
          </h2>
          <ul className="mt-4 space-y-2">
            {content.externalLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-brand-pink underline"
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
