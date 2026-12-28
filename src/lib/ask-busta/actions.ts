"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { saveAskBustaSample } from "@/lib/ask-busta/samples";
import { ensureAskBustaIssues } from "@/lib/ask-busta/store";

async function requireAdmin() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}

function refresh() {
  revalidatePath("/ask-busta");
  revalidatePath("/admin/ask-busta");
  revalidatePath("/newsletter");
}

export async function saveAskBustaIssueAction(formData: FormData) {
  const session = await requireAdmin();
  await ensureAskBustaIssues();

  const issueKey = String(formData.get("issueKey") || "").trim();
  const question = String(formData.get("question") || "").trim();
  const correctAnswer =
    String(formData.get("correctAnswer") || "") === "fact" ? "fact" : "fiction";
  const explanation = String(formData.get("explanation") || "").trim();
  const irsUrl = String(formData.get("irsUrl") || "").trim();
  const published = formData.get("published") === "on";

  if (!issueKey || !question || !explanation) return;

  await prisma.askBustaIssue.upsert({
    where: { issueKey },
    create: {
      issueKey,
      question,
      correctAnswer,
      explanation,
      irsUrl,
      published,
    },
    update: {
      question,
      correctAnswer,
      explanation,
      irsUrl,
      published,
    },
  });

  await prisma.auditLog.create({
    data: {
      action: "ask_busta.save",
      actorId: session.sub,
      meta: JSON.stringify({ issueKey }),
    },
  });
  refresh();
}

export async function saveAskBustaSampleAction(formData: FormData) {
  const session = await requireAdmin();
  const issueKey = String(formData.get("issueKey") || "").trim();
  const question = String(formData.get("sampleQuestion") || "").trim();
  const answer = String(formData.get("sampleAnswer") || "").trim();

  if (!issueKey) return;

  await saveAskBustaSample(issueKey, { question, answer });

  await prisma.auditLog.create({
    data: {
      action: "ask_busta.sample_save",
      actorId: session.sub,
      meta: JSON.stringify({ issueKey }),
    },
  });
  refresh();
}
