import type { Metadata } from "next";
import { AppointmentActions } from "@/components/content/AppointmentActions";
import { ServicePage } from "@/components/content/ServicePage";
import { Container } from "@/components/ui/Container";
import { getPublicContent } from "@/lib/content/public-content";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: "Notary Services",
  description:
    "In-office, mobile, and remote online notarization from Genesis Tax & Notary Solutions in Jacksonville, FL.",
};

const offerings = [
  {
    title: "In-office notarization",
    text: "Meet at the Jacksonville office for eligible documents. Bring valid identification and the unsigned document.",
  },
  {
    title: "Mobile notary services",
    text: "Mobile appointments are available for clients who need a notary at an agreed location. Contact the office to confirm availability.",
  },
  {
    title: "Remote Online Notarization (RON)",
    text: "Remote online notarization may be available for eligible documents. The office will confirm whether your document can be completed remotely.",
  },
  {
    title: "Individual and business documents",
    text: "Notarization is available for eligible personal and business documents. Tell the office what needs to be signed before the appointment.",
  },
  {
    title: "Identification and appointments",
    text: "Bring a current government-issued photo ID. Appointments are preferred so the office can review the document type and requirements in advance.",
  },
];

export default async function NotaryServicesPage() {
  const content = await getPublicContent();

  return (
    <>
      <ServicePage
        slug="notary-services"
        bullets={[
          "In-office notarization",
          "Mobile notary services",
          "Remote Online Notarization (RON)",
          "Individual and business document notarization",
        ]}
        image={{
          src: media.notaryBanner.src,
          alt: media.notaryBanner.alt,
          width: 1088,
          height: 570,
        }}
      />
      <section className="bg-white py-12">
        <Container className="grid gap-4 md:grid-cols-2">
          {offerings.map((item) => (
            <article key={item.title} className="border border-brand-navy/10 p-5">
              <h2 className="font-display text-2xl text-brand-navy">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">{item.text}</p>
            </article>
          ))}
        </Container>
        <Container className="mt-8">
          <AppointmentActions
            squareBookingUrl={content.squareBookingUrl}
            appointmentNote={content.appointmentNote}
          />
        </Container>
      </section>
    </>
  );
}
