import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { defaultDocuments } from "@/lib/documents/defaults";

function pdfResponse(bytes: Buffer, fileName: string, inline: boolean) {
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${fileName.replace(/"/g, "")}"`,
      "Cache-Control": "public, max-age=300, must-revalidate",
      "Accept-Ranges": "bytes",
    },
  });
}

async function readStaticPdf(slug: string) {
  const filePath = path.join(process.cwd(), "public", "forms", `${slug}.pdf`);
  return readFile(filePath);
}

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const preview = new URL(request.url).searchParams.get("preview") === "1";
  const fallback = defaultDocuments.find((doc) => doc.slug === slug);

  try {
    const doc = await prisma.siteDocument.findUnique({ where: { slug } });
    if (doc) {
      if (!doc.published && !preview) {
        return new NextResponse("Not found", { status: 404 });
      }
      if (preview && !doc.published) {
        const session = await getSession();
        if (!session) return new NextResponse("Not found", { status: 404 });
      }
      if (doc.fileData && doc.fileData.length > 0) {
        return pdfResponse(
          Buffer.from(doc.fileData),
          doc.fileName || `${slug}.pdf`,
          true,
        );
      }
    }
  } catch {
    // Public fallback files stay available when the database is unreachable.
  }

  if (!fallback) return new NextResponse("Not found", { status: 404 });

  try {
    const bytes = await readStaticPdf(slug);
    return pdfResponse(bytes, `${slug}.pdf`, true);
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
