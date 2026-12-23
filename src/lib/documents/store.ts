import { prisma } from "@/lib/db";
import { defaultDocuments } from "@/lib/documents/defaults";

export type PublicDocument = {
  slug: string;
  title: string;
  description: string;
  category: string;
  note: string;
  sortOrder: number;
  published: boolean;
  hasFile: boolean;
  fileName: string;
};

export async function ensureDefaultDocuments() {
  const count = await prisma.siteDocument.count();
  if (count > 0) return;

  await prisma.siteDocument.createMany({
    data: defaultDocuments.map((doc) => ({
      ...doc,
      published: true,
      fileName: `${doc.slug}.pdf`,
      mimeType: "application/pdf",
    })),
  });
}

export async function listPublicDocuments(): Promise<PublicDocument[]> {
  try {
    await ensureDefaultDocuments();
    const rows = await prisma.siteDocument.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      select: {
        slug: true,
        title: true,
        description: true,
        category: true,
        note: true,
        sortOrder: true,
        published: true,
        fileName: true,
        fileSize: true,
      },
    });

    return rows.map((row) => ({
      slug: row.slug,
      title: row.title,
      description: row.description,
      category: row.category,
      note: row.note,
      sortOrder: row.sortOrder,
      published: row.published,
      hasFile: row.fileSize > 0 || Boolean(row.fileName),
      fileName: row.fileName,
    }));
  } catch {
    return defaultDocuments.map((doc) => ({
      ...doc,
      published: true,
      hasFile: true,
      fileName: `${doc.slug}.pdf`,
    }));
  }
}

export async function listAdminDocuments() {
  await ensureDefaultDocuments();
  return prisma.siteDocument.findMany({
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      category: true,
      note: true,
      sortOrder: true,
      published: true,
      fileName: true,
      fileSize: true,
      updatedAt: true,
    },
  });
}
