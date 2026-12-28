import Image from "next/image";
import { SubscribeForm } from "@/components/signup/SubscribeForm";
import { Container } from "@/components/ui/Container";

export function NewsletterSignup() {
  return (
    <section id="newsletter" className="bg-brand-ivory py-12 sm:py-16">
      <Container className="grid max-w-4xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Image
            src="/images/genesis-connection-logo.png"
            alt="The Genesis Connection newsletter, Beyond the Return"
            width={1200}
            height={360}
            className="h-auto w-full"
          />
          <h2 className="mt-5 font-display text-[1.85rem] text-brand-navy sm:text-4xl">
            Stay connected beyond the return!
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
            Subscribe to our free monthly newsletter for tax updates, important
            deadlines, business resources, notary information and Ask Busta.
          </p>
          <a
            href="/newsletter/"
            className="mt-4 inline-flex text-sm font-semibold text-brand-pink underline"
          >
            Open the newsletter page
          </a>
        </div>
        <SubscribeForm className="mt-2" />
      </Container>
    </section>
  );
}
