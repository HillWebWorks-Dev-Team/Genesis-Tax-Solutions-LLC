"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { ensureDefaultDocuments } from "@/lib/documents/store";

async function requireAdmin() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}

function refresh() {
  revalidatePath("/resources");
  revalidatePath("/admin/documents");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

async function readPdf(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("PDF must be 8MB or smaller.");
  }
  const name = file.name.toLowerCase();
  if (file.type !== "application/pdf" && !name.endsWith(".pdf")) {
    throw new Error("Upload a PDF file.");
  }
  return {
    fileName: file.name,
    mimeType: "application/pdf",
    fileSize: file.size,
    fileData: Buffer.from(await file.arrayBuffer()),
  };
}

export async function createDocumentAction(formData: FormData) {
  const session = await requireAdmin();
  await ensureDefaultDocuments();

  const title = String(formData.get("title") || "").trim();
  if (!title) return;

  const requestedSlug = slugify(String(formData.get("slug") || title));
  const slug = requestedSlug || `document-${Date.now()}`;
  const pdf = await readPdf(formData.get("file"));
  const maxOrder = await prisma.siteDocument.aggregate({ _max: { sortOrder: true } });

  await prisma.siteDocument.create({
    data: {
      slug,
      title,
      description: String(formData.get("description") || "").trim(),
      category: String(formData.get("category") || "Forms").trim() || "Forms",
      note: String(formData.get("note") || "").trim(),
      sortOrder: (maxOrder._max.sortOrder || 0) + 10,
      published: formData.get("published") === "on",
      fileName: pdf?.fileName || "",
      mimeType: pdf?.mimeType || "application/pdf",
      fileSize: pdf?.fileSize || 0,
      fileData: pdf?.fileData,
    },
  });

  await prisma.auditLog.create({
    data: {
      action: "document.create",
      actorId: session.sub,
      meta: JSON.stringify({ slug }),
    },
  });
  refresh();
}

export async function updateDocumentAction(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const existing = await prisma.siteDocument.findUnique({ where: { id } });
  if (!existing) return;

  const pdf = await readPdf(formData.get("file"));
  await prisma.siteDocument.update({
    where: { id },
    data: {
      title: String(formData.get("title") || existing.title).trim(),
      description: String(formData.get("description") || "").trim(),
      category: String(formData.get("category") || existing.category).trim(),
      note: String(formData.get("note") || "").trim(),
      published: formData.get("published") === "on",
      ...(pdf
        ? {
            fileName: pdf.fileName,
            mimeType: pdf.mimeType,
            fileSize: pdf.fileSize,
            fileData: pdf.fileData,
          }
        : {}),
    },
  });

  await prisma.auditLog.create({
    data: {
      action: pdf ? "document.replace" : "document.update",
      actorId: session.sub,
      meta: JSON.stringify({ slug: existing.slug }),
    },
  });
  refresh();
}

export async function moveDocumentAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const direction = String(formData.get("direction") || "");
  const docs = await prisma.siteDocument.findMany({
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
  });
  const index = docs.findIndex((doc) => doc.id === id);
  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapWith < 0 || swapWith >= docs.length) return;

  const current = docs[index];
  const other = docs[swapWith];
  await prisma.$transaction([
    prisma.siteDocument.update({
      where: { id: current.id },
      data: { sortOrder: other.sortOrder },
    }),
    prisma.siteDocument.update({
      where: { id: other.id },
      data: { sortOrder: current.sortOrder },
    }),
  ]);
  refresh();
}

export async function deleteDocumentAction(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") || "");
  if (!id) return;
  const existing = await prisma.siteDocument.delete({ where: { id } });
  await prisma.auditLog.create({
    data: {
      action: "document.delete",
      actorId: session.sub,
      meta: JSON.stringify({ slug: existing.slug }),
    },
  });
  refresh();
}
