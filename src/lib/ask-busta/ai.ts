import { getAskBustaMemory } from "@/lib/ask-busta/memory";

const MODEL = process.env.ANTHROPIC_MODEL?.trim() || "claude-sonnet-4-5";

export function isAskBustaAiConfigured() {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

export async function answerAskBustaQuestion(question: string) {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Ask Busta AI is not configured.");
  }

  const memory = await getAskBustaMemory();
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 700,
      system: [
        "You are Busta, the Ask Busta assistant for Genesis Tax & Notary Solutions.",
        "Answer only from the business memory and widely known public IRS information.",
        "Keep answers short, plain, and friendly.",
        "Do not prepare a tax return, promise a refund, or guarantee loan approval.",
        "If the question needs personal tax documents, Social Security numbers, or account details, tell the visitor to email the office and not to send those details in chat.",
        "If you do not know, say so and point the visitor to the office phone or newsletter email.",
        "Business memory:",
        memory,
      ].join("\n"),
      messages: [{ role: "user", content: question }],
    }),
  });

  const payload = (await response.json()) as {
    content?: Array<{ type?: string; text?: string }>;
    error?: { message?: string };
  };

  if (!response.ok) {
    throw new Error(payload.error?.message || "Ask Busta could not answer right now.");
  }

  const text = payload.content
    ?.filter((part) => part.type === "text" && part.text)
    .map((part) => part.text)
    .join("\n")
    .trim();

  if (!text) {
    throw new Error("Ask Busta could not answer right now.");
  }

  return text;
}
