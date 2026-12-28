"use client";

import { useActionState } from "react";
import {
  askBustaChatAction,
  type AskBustaChatResult,
} from "@/lib/ask-busta/chat-actions";

const initial: AskBustaChatResult = { ok: false };

export function AskBustaChat() {
  const [state, formAction, pending] = useActionState(
    askBustaChatAction,
    initial,
  );

  return (
    <div className="mt-8 border border-brand-navy/10 bg-brand-ivory p-5">
      <h2 className="font-display text-2xl text-brand-navy">Ask Busta a question</h2>
      <p className="mt-2 text-sm leading-relaxed text-brand-slate">
        Ask a general tax, notary, or office question. Do not include Social
        Security numbers, bank details, or confidential documents.
      </p>
      <form action={formAction} className="mt-4 space-y-3">
        <label className="block text-sm text-brand-navy">
          Your question
          <textarea
            name="question"
            required
            rows={4}
            maxLength={1000}
            className="mt-2 w-full border border-brand-navy/15 bg-white px-3 py-2 text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
        >
          {pending ? "Asking Busta..." : "Ask Busta"}
        </button>
      </form>
      {state.error ? (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}
      {state.answer ? (
        <div className="mt-4 border border-brand-navy/10 bg-white p-4 text-sm leading-relaxed text-brand-slate">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-navy/50">
            Busta says
          </p>
          <p className="mt-2 whitespace-pre-line">{state.answer}</p>
        </div>
      ) : null}
    </div>
  );
}
