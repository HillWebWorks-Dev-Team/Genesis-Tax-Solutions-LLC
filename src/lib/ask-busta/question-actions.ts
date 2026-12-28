"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email/send";
import { sendSingleRecipientNotification } from "@/lib/mailchimp/client";
import { siteConfig } from "@/lib/site-config";

export type AskBustaQuestionResult = {
  ok: boolean;
  error?: string;
  message?: string;
  question?: string;
  values?: {
    name: string;
    email: string;
    question: string;
  };
};

const questionSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  question: z
    .string()
    .trim()
    .min(8, "Enter your Ask Busta question.")
    .max(2000, "Please shorten the question."),
});

export async function submitAskBustaQuestionAction(
  _prev: AskBustaQuestionResult,
  formData: FormData,
): Promise<AskBustaQuestionResult> {
  const values = {
    name: String(formData.get("name") || ""),
    email: String(formData.get("email") || ""),
    question: String(formData.get("question") || ""),
  };
  const parsed = questionSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Check the form and try again.",
      values,
    };
  }

  const name = parsed.data.name;
  const email = parsed.data.email.toLowerCase();
  const question = parsed.data.question;
  const subject = `Ask Busta question from ${name}`;
  const text = [
    "A visitor submitted an Ask Busta question on the website.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Question:",
    question,
  ].join("\n");

  const mailchimp = await sendSingleRecipientNotification({
    to: siteConfig.newsletterEmail,
    fromName: siteConfig.brandName,
    replyTo: email,
    subject,
    text,
    intro: "Ask Busta question from the Genesis Tax Solutions website.",
  });

  if (mailchimp.ok) {
    return {
      ok: true,
      message: "Your question was sent to the office. Busta will follow up by email.",
      question,
    };
  }

  const resend = await sendEmail({
    to: siteConfig.newsletterEmail,
    subject,
    text,
    html: `<p>A visitor submitted an Ask Busta question on the website.</p><p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Question:</strong></p><p>${escapeHtml(question).replace(/\n/g, "<br/>")}</p>`,
    replyTo: email,
  });

  if (resend.ok && !resend.skipped) {
    return {
      ok: true,
      message: "Your question was sent to the office. Busta will follow up by email.",
      question,
    };
  }

  console.error("[ask-busta] question email failed", {
    mailchimp: mailchimp.error,
    resend: resend.error || (resend.skipped ? "skipped" : "unknown"),
  });

  return {
    ok: false,
    error: `We couldn't send your question. Please email ${siteConfig.newsletterEmail}.`,
    values,
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
