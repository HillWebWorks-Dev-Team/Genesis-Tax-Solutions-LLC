"use server";

import { revalidatePath } from "next/cache";
import { answerAskBustaQuestion, isAskBustaAiConfigured } from "@/lib/ask-busta/ai";
import {
  ASK_BUSTA_MEMORY_KEY,
  defaultAskBustaMemory,
} from "@/lib/ask-busta/memory";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

export type AskBustaChatResult = {
  ok: boolean;
  answer?: string;
  error?: string;
};

export async function askBustaChatAction(
  _prev: AskBustaChatResult,
  formData: FormData,
): Promise<AskBustaChatResult> {
  const question = String(formData.get("question") || "").trim();

  if (!question) {
    return { ok: false, error: "Enter a question for Busta." };
  }
  if (question.length > 1000) {
    return { ok: false, error: "Please shorten the question." };
  }
  if (!isAskBustaAiConfigured()) {
    return {
      ok: false,
      error: "Ask Busta chat is not available yet. Please email the office.",
    };
  }

  try {
    const answer = await answerAskBustaQuestion(question);
    return { ok: true, answer };
  } catch (error) {
    console.error("[ask-busta] chat failed", error);
    return {
      ok: false,
      error: "Busta could not answer right now. Please email the office.",
    };
  }
}

export async function saveAskBustaMemoryAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const memory = String(formData.get("memory") || "").trim();
  if (!memory) return;

  await prisma.siteSetting.upsert({
    where: { key: ASK_BUSTA_MEMORY_KEY },
    create: { key: ASK_BUSTA_MEMORY_KEY, value: memory },
    update: { value: memory },
  });

  await prisma.auditLog.create({
    data: {
      action: "ask_busta.memory_save",
      actorId: session.sub,
      meta: JSON.stringify({ length: memory.length }),
    },
  });

  revalidatePath("/ask-busta");
  revalidatePath("/admin/ask-busta");
}

export async function resetAskBustaMemoryAction() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await prisma.siteSetting.upsert({
    where: { key: ASK_BUSTA_MEMORY_KEY },
    create: { key: ASK_BUSTA_MEMORY_KEY, value: defaultAskBustaMemory },
    update: { value: defaultAskBustaMemory },
  });

  revalidatePath("/ask-busta");
  revalidatePath("/admin/ask-busta");
}
