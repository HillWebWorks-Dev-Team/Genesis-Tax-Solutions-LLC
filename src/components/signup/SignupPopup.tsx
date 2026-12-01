"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { X } from "lucide-react";
import { SubscribeForm } from "@/components/signup/SubscribeForm";

const SUBMITTED_KEY = "gts-signup-submitted";
const DISMISSED_KEY = "gts-signup-dismissed";
export const OPEN_SIGNUP_EVENT = "gts-open-signup";

function stored(storage: Storage, key: string) {
  try {
    return storage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function store(storage: Storage, key: string) {
  try {
    storage.setItem(key, "1");
  } catch {
    // Private browsing can block storage; the popup still works for this view.
  }
}

export function SignupPopup() {
  const titleId = useId();
  const [open, setOpen] = useState(false);

  const markSubmitted = useCallback(() => {
    store(localStorage, SUBMITTED_KEY);
  }, []);

  useEffect(() => {
    if (stored(localStorage, SUBMITTED_KEY)) return;
    if (stored(sessionStorage, DISMISSED_KEY)) return;
    setOpen(true);
  }, []);

  useEffect(() => {
    function openFromNav() {
      setOpen(true);
    }

    window.addEventListener(OPEN_SIGNUP_EVENT, openFromNav);
    return () => window.removeEventListener(OPEN_SIGNUP_EVENT, openFromNav);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      store(sessionStorage, DISMISSED_KEY);
      setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close signup"
        className="absolute inset-0 bg-brand-navy/70"
        onClick={() => {
          store(sessionStorage, DISMISSED_KEY);
          setOpen(false);
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[min(92vh,44rem)] w-full max-w-xl overflow-y-auto rounded-[1.5rem] bg-white p-5 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={() => {
            store(sessionStorage, DISMISSED_KEY);
            setOpen(false);
          }}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-navy hover:bg-brand-ivory"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
        <h2
          id={titleId}
          className="pr-10 font-display text-3xl text-brand-navy"
        >
          Join email list
        </h2>
        <SubscribeForm
          variant="popup"
          className="mt-5"
          onSubmitted={markSubmitted}
        />
      </div>
    </div>
  );
}
