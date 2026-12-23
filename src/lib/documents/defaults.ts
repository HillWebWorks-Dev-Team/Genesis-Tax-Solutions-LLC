export type DefaultDocument = {
  slug: string;
  title: string;
  description: string;
  category: string;
  note: string;
  sortOrder: number;
};

export const defaultDocuments: DefaultDocument[] = [
  {
    slug: "schedule-c-worksheet",
    title: "Schedule C — Business Income & Expense Worksheet",
    description:
      "Blank worksheet for organizing self-employment and small-business income and expenses before your tax appointment.",
    category: "Tax worksheets",
    note: "Fillable form. Save the completed file as: Last 4 SSN 2026 First Name Last Name Sch C.pdf",
    sortOrder: 10,
  },
  {
    slug: "schedule-e-worksheet",
    title: "Schedule E — Rental Property Income & Expense Worksheet",
    description:
      "Blank worksheet for organizing rental property income and expenses.",
    category: "Tax worksheets",
    note: "Fillable form. Save the completed file as: Last 4 SSN 2026 First Name Last Name Sch E.pdf",
    sortOrder: 20,
  },
  {
    slug: "form-1099-worksheet",
    title: "Form 1099 Issuance — 1099-NEC/1099-MISC Preparation Worksheet",
    description:
      "Blank worksheet to gather the details needed when a business must issue Form 1099-NEC or Form 1099-MISC.",
    category: "Tax worksheets",
    note: "Fillable form.",
    sortOrder: 30,
  },
  {
    slug: "form-1095-a-guide",
    title: "Form 1095-A — Marketplace Health Insurance Request & Submission Guide",
    description:
      "Assistance with obtaining the official Marketplace statement (Form 1095-A). This guide does not replace the official form issued by the Marketplace.",
    category: "Client guides",
    note: "Use this guide to request and submit the official Marketplace statement.",
    sortOrder: 40,
  },
  {
    slug: "form-8867-questionnaire",
    title: "Form 8867 Support — Client Due Diligence Questionnaire",
    description:
      "Blank questionnaire that supports the due-diligence review for certain tax credits.",
    category: "Tax worksheets",
    note: "Fillable form.",
    sortOrder: 50,
  },
  {
    slug: "irs-identity-verification-checklist",
    title: "IRS Identity Verification Checklist",
    description:
      "Reference-only checklist of items commonly requested for IRS identity verification. This document does not need to be returned to GTS.",
    category: "Client guides",
    note: "Reference only. You do not need to return this checklist to GTS.",
    sortOrder: 60,
  },
];

export const formInstructions = [
  "Download the applicable PDF to your device.",
  "Open it using Adobe Acrobat Reader.",
  "Complete all applicable fields electronically.",
  "Save the completed document before returning it.",
  "Leave signature fields unsigned until instructed by GTS.",
  "Contact the office for secure document submission instructions.",
];
