"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { AskBustaQuestionForm } from "@/components/ask-busta/AskBustaQuestionForm";
import { siteConfig } from "@/lib/site-config";

export function AskBustaFab() {
  const titleId = useId();
  const panelId = useId();
  const fabRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [sentQuestion, setSentQuestion] = useState("");

  function closeChat() {
    setOpen(false);
    window.requestAnimationFrame(() => fabRef.current?.focus());
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeChat();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <section
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="pointer-events-auto flex max-h-[min(82vh,40rem)] w-[min(calc(100vw-2rem),22.5rem)] flex-col overflow-hidden rounded-[1.5rem] border border-brand-navy/10 bg-brand-ivory shadow-2xl shadow-brand-navy/20"
        >
          <header className="flex shrink-0 items-center gap-3 bg-brand-navy px-4 py-3 text-white">
            <span className="relative h-11 w-11 overflow-hidden rounded-full bg-black">
              <Image
                src="/images/busta-standalone.png"
                alt=""
                width={88}
                height={88}
                className="h-full w-full object-cover object-[center_12%]"
              />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="font-display text-xl leading-none">
                Ask Busta
              </h2>
              <p className="mt-1 text-xs text-white/75">Questions go to the office</p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/10"
              aria-label="Close Ask Busta chat"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="space-y-3 px-3 py-3">
              <div className="flex items-end gap-2">
                <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-black">
                  <Image
                    src="/images/busta-standalone.png"
                    alt=""
                    width={64}
                    height={64}
                    className="h-full w-full object-cover object-[center_12%]"
                  />
                </span>
                <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm leading-relaxed text-brand-navy shadow-sm">
                  Hi, I&apos;m Busta. Send a general tax, notary, or office
                  question. The office will follow up by email. Please leave out
                  Social Security numbers, bank details, and confidential
                  documents.
                </p>
              </div>

              {sentQuestion ? (
                <>
                  <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand-pink px-3 py-2 text-sm leading-relaxed text-white">
                    {sentQuestion}
                  </p>
                  <div className="flex items-end gap-2">
                    <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-black">
                      <Image
                        src="/images/busta-standalone.png"
                        alt=""
                        width={64}
                        height={64}
                        className="h-full w-full object-cover object-[center_12%]"
                      />
                    </span>
                    <p
                      role="status"
                      className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm leading-relaxed text-brand-navy shadow-sm"
                    >
                      Got it. Your question was sent to the office. They will
                      follow up at the email you entered.
                    </p>
                  </div>
                </>
              ) : null}
            </div>

            {sentQuestion ? (
              <div className="border-t border-brand-navy/10 bg-white p-3">
                <button
                  type="button"
                  onClick={() => setSentQuestion("")}
                  className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <AskBustaQuestionForm
                variant="chat"
                onSubmitted={(question) => setSentQuestion(question)}
              />
            )}

            <p className="bg-white px-3 pb-3 text-[11px] leading-relaxed text-brand-slate">
              You can also email {siteConfig.newsletterEmail}.
            </p>
          </div>
        </section>
      ) : null}

      <button
        ref={fabRef}
        type="button"
        onClick={() => (open ? closeChat() : setOpen(true))}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close Ask Busta chat" : "Open Ask Busta chat"}
        className="pointer-events-auto flex items-center gap-2 rounded-full bg-brand-navy py-1.5 pl-1.5 pr-3 text-white shadow-xl shadow-brand-navy/25 transition hover:bg-brand-navy-light"
      >
        <span className="relative h-14 w-14 overflow-hidden rounded-full bg-black ring-2 ring-brand-gold">
          <Image
            src="/images/busta-standalone.png"
            alt=""
            width={112}
            height={112}
            className="h-full w-full object-cover object-[center_12%]"
            priority
          />
        </span>
        <span className="pr-1 text-left">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
            Ask
          </span>
          <span className="block font-display text-lg leading-none">Busta</span>
        </span>
      </button>
    </div>
  );
}
