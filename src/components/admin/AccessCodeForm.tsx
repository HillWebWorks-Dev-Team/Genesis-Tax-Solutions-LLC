"use client";

import { useState } from "react";
import { changeAdminAccessCodeAction } from "@/lib/auth/actions";

export function AccessCodeForm() {
  const [message, setMessage] = useState("");

  return (
    <form
      className="mt-4 space-y-3"
      action={async (formData) => {
        const result = await changeAdminAccessCodeAction(formData);
        setMessage(result.ok ? "Access code updated." : result.error || "Unable to update the access code.");
      }}
    >
      <input name="currentCode" type="password" placeholder="Current access code" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
      <input name="nextCode" type="password" placeholder="New access code" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
      <input name="confirmCode" type="password" placeholder="Confirm new access code" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
      <button type="submit" className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
        Update access code
      </button>
      {message ? <p className="text-sm text-brand-slate">{message}</p> : null}
    </form>
  );
}
