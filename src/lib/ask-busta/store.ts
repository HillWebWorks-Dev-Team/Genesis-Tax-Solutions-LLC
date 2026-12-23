import { prisma } from "@/lib/db";
import { askBustaIssues, type AskBustaSeed } from "@/lib/ask-busta/issues";

export type AskBustaRecord = AskBustaSeed & {
  id?: string;
  published: boolean;
};

export async function ensureAskBustaIssues() {
  const count = await prisma.askBustaIssue.count();
  if (count > 0) return;

  await prisma.askBustaIssue.createMany({
    data: askBustaIssues.map((issue) => ({
      issueKey: issue.issueKey,
      question: issue.question,
      correctAnswer: issue.correctAnswer,
      explanation: issue.explanation,
      irsUrl: issue.irsUrl,
      published: true,
    })),
  });
}

export async function getAskBustaIssue(
  issueKey: string,
): Promise<AskBustaRecord | null> {
  try {
    await ensureAskBustaIssues();
    const row = await prisma.askBustaIssue.findUnique({ where: { issueKey } });
    if (!row || !row.published) return null;
    const seed = askBustaIssues.find((issue) => issue.issueKey === issueKey);
    return {
      id: row.id,
      issueKey: row.issueKey,
      month: seed?.month || row.issueKey,
      question: row.question,
      correctAnswer: row.correctAnswer === "fact" ? "fact" : "fiction",
      explanation: row.explanation,
      irsUrl: row.irsUrl,
      published: row.published,
    };
  } catch {
    const seed = askBustaIssues.find((issue) => issue.issueKey === issueKey);
    return seed ? { ...seed, published: true } : null;
  }
}

export async function listAskBustaIssues(): Promise<AskBustaRecord[]> {
  try {
    await ensureAskBustaIssues();
    const rows = await prisma.askBustaIssue.findMany({
      orderBy: { issueKey: "asc" },
    });
    return rows.map((row) => ({
      id: row.id,
      issueKey: row.issueKey,
      month:
        askBustaIssues.find((issue) => issue.issueKey === row.issueKey)?.month ||
        row.issueKey,
      question: row.question,
      correctAnswer: row.correctAnswer === "fact" ? "fact" : "fiction",
      explanation: row.explanation,
      irsUrl: row.irsUrl,
      published: row.published,
    }));
  } catch {
    return askBustaIssues.map((issue) => ({ ...issue, published: true }));
  }
}
