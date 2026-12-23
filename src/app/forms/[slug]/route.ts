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
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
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
          preview,
        );
      }
    } else if (!fallback) {
      return new NextResponse("Not found", { status: 404 });
    } else if (preview) {
      const session = await getSession();
      if (!session) {
        // Public fallback files stay downloadable.
      }
    }
  } catch {
    if (!fallback) return new NextResponse("Not found", { status: 404 });
  }

  if (!fallback) return new NextResponse("Not found", { status: 404 });

  try {
    const filePath = path.join(process.cwd(), "public", "forms", `${slug}.pdf`);
    const bytes = await readFile(filePath);
    return pdfResponse(bytes, `${slug}.pdf`, preview);
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
