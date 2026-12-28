"use client";

import { useActionState, useEffect, useState } from "react";
import {
  submitAskBustaQuestionAction,
  type AskBustaQuestionResult,
} from "@/lib/ask-busta/question-actions";

const initial: AskBustaQuestionResult = { ok: false };

const fieldClass =
  "mt-2 w-full border border-brand-navy/15 bg-white px-3 py-2 text-sm text-brand-navy outline-none focus:border-brand-pink";

export function AskBustaQuestionForm({
  variant = "page",
  onSubmitted,
}: {
  variant?: "page" | "chat";
  onSubmitted?: (question: string) => void;
}) {
  const [state, formAction, pending] = useActionState(
    submitAskBustaQuestionAction,
    initial,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");

  useEffect(() => {
    if (state.ok) {
      if (state.question) onSubmitted?.(state.question);
      setName("");
      setEmail("");
      setQuestion("");
      return;
    }
    if (state.values) {
      setName(state.values.name);
      setEmail(state.values.email);
      setQuestion(state.values.question);
    }
  }, [state, onSubmitted]);

  const chat = variant === "chat";

  return (
    <div
      className={
        chat
          ? "border-t border-brand-navy/10 bg-white p-3"
          : "mt-8 border border-brand-navy/10 bg-brand-ivory p-5"
      }
    >
      {chat ? null : (
        <>
          <h2 className="font-display text-2xl text-brand-navy">Ask Busta a question</h2>
          <p className="mt-2 text-sm leading-relaxed text-brand-slate">
            Send a general tax, notary, or office question. The office receives it by
            email. Do not include Social Security numbers, bank details, or
            confidential documents.
          </p>
        </>
      )}
      <form action={formAction} className={chat ? "space-y-2" : "mt-4 space-y-3"}>
        <label className="block text-sm text-brand-navy">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm text-brand-navy">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block text-sm text-brand-navy">
          Your question
          <textarea
            name="question"
            required
            rows={chat ? 3 : 4}
            maxLength={2000}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            className={fieldClass}
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
        >
          {pending ? "Sending..." : "Send question"}
        </button>
      </form>
      {state.error ? (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}
      {state.message && !chat ? (
        <p role="status" className="mt-4 text-sm text-emerald-800">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
