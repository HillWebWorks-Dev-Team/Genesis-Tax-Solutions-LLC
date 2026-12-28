import { prisma } from "@/lib/db";
import { askBustaIssues } from "@/lib/ask-busta/issues";

export const ASK_BUSTA_SAMPLES_KEY = "ask_busta_samples";

export type AskBustaSample = {
  question: string;
  answer: string;
};

export type AskBustaSampleMap = Record<string, AskBustaSample>;

const defaultSamples: AskBustaSampleMap = {
  "2027-01": {
    question: "Do I need to report cash payments from side work?",
    answer:
      "Yes. Income from work is generally reportable even when it is paid in cash and even if you do not receive a tax form.",
  },
  "2027-02": {
    question: "Can I keep my business records electronically?",
    answer:
      "Yes. Electronic records are fine if they are complete, accurate, and available when you need them.",
  },
  "2027-03": {
    question: "Can I deduct a personal bill if I pay it from a business account?",
    answer:
      "No. A cost has to be a real business expense. Paying it from a business account does not make a personal bill deductible.",
  },
  "2027-04": {
    question: "If I get a filing extension, do I also get more time to pay?",
    answer:
      "Usually no. An extension gives more time to file, not more time to pay. Pay what you owe by the original deadline.",
  },
  "2027-05": {
    question: "What should I do if I get an IRS notice?",
    answer:
      "Read it carefully, keep a copy, and respond by the deadline if the notice asks for a response. The office can help you review it.",
  },
  "2027-06": {
    question: "Do I need to make estimated tax payments during the year?",
    answer:
      "You may, if withholding and credits will not cover enough of your expected tax. Self-employed clients often need to check this.",
  },
  "2027-07": {
    question: "If I use my car for work and personal driving, can I deduct every car expense?",
    answer:
      "No. Mixed-use vehicle costs generally have to be split between business use and personal use, with records to support the business miles.",
  },
  "2027-08": {
    question: "Can I check my tax withholding before the end of the year?",
    answer:
      "Yes. You can review withholding during the year and update Form W-4 with your employer if needed.",
  },
  "2027-09": {
    question: "Can I throw away my tax records as soon as I file?",
    answer:
      "No. Keep records as long as needed to support the return. How long depends on the record and the situation.",
  },
  "2027-10": {
    question: "Should I keep a separate bank account for my business?",
    answer:
      "A separate business account can make recordkeeping easier and help you tell business and personal spending apart.",
  },
  "2027-11": {
    question: "Is a gift to a friend or family member tax deductible?",
    answer:
      "Generally no. A personal gift is not a charitable deduction. Charitable gifts have to meet the rules for qualified organizations.",
  },
  "2027-12": {
    question: "Why should I record income and expenses during the year?",
    answer:
      "Timely records make the return more accurate and help you keep proof for the amounts you report.",
  },
};

export function getDefaultAskBustaSample(issueKey: string): AskBustaSample {
  return defaultSamples[issueKey] || { question: "", answer: "" };
}

function parseSamples(value: string | null | undefined): AskBustaSampleMap {
  if (!value) return {};
  try {
    const parsed = JSON.parse(value) as AskBustaSampleMap;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed;
  } catch {
    return {};
  }
}

export async function getAskBustaSamples(): Promise<AskBustaSampleMap> {
  try {
    const row = await prisma.siteSetting.findUnique({
      where: { key: ASK_BUSTA_SAMPLES_KEY },
    });
    return parseSamples(row?.value);
  } catch {
    return {};
  }
}

export async function saveAskBustaSample(
  issueKey: string,
  sample: AskBustaSample,
) {
  const current = await getAskBustaSamples();
  const question = sample.question.trim();
  const answer = sample.answer.trim();

  if (!question && !answer) {
    delete current[issueKey];
  } else {
    current[issueKey] = { question, answer };
  }

  await prisma.siteSetting.upsert({
    where: { key: ASK_BUSTA_SAMPLES_KEY },
    create: { key: ASK_BUSTA_SAMPLES_KEY, value: JSON.stringify(current) },
    update: { value: JSON.stringify(current) },
  });
}

export function resolveAskBustaSample(
  issueKey: string,
  samples: AskBustaSampleMap,
): AskBustaSample {
  const saved = samples[issueKey];
  if (saved?.question.trim() && saved?.answer.trim()) {
    return {
      question: saved.question.trim(),
      answer: saved.answer.trim(),
    };
  }
  return getDefaultAskBustaSample(issueKey);
}

export function listPublishedAskBustaSamples(
  issues: Array<{ issueKey: string; month: string; published: boolean }>,
  samples: AskBustaSampleMap,
) {
  return issues
    .filter((issue) => issue.published)
    .map((issue) => {
      const sample = resolveAskBustaSample(issue.issueKey, samples);
      const question = sample.question.trim();
      const answer = sample.answer.trim();
      if (!question || !answer) return null;
      return {
        issueKey: issue.issueKey,
        month:
          issue.month ||
          askBustaIssues.find((item) => item.issueKey === issue.issueKey)?.month ||
          issue.issueKey,
        question,
        answer,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}
