-- CreateTable
CREATE TABLE "SiteDocument" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "category" TEXT NOT NULL DEFAULT 'Forms',
    "note" TEXT NOT NULL DEFAULT '',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "fileName" TEXT NOT NULL DEFAULT '',
    "mimeType" TEXT NOT NULL DEFAULT 'application/pdf',
    "fileSize" INTEGER NOT NULL DEFAULT 0,
    "fileData" BYTEA,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AskBustaIssue" (
    "id" TEXT NOT NULL,
    "issueKey" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "correctAnswer" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "irsUrl" TEXT NOT NULL DEFAULT '',
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AskBustaIssue_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SiteDocument_slug_key" ON "SiteDocument"("slug");

-- CreateIndex
CREATE INDEX "SiteDocument_published_sortOrder_idx" ON "SiteDocument"("published", "sortOrder");

-- CreateIndex
CREATE INDEX "SiteDocument_category_idx" ON "SiteDocument"("category");

-- CreateIndex
CREATE UNIQUE INDEX "AskBustaIssue_issueKey_key" ON "AskBustaIssue"("issueKey");

-- CreateIndex
CREATE INDEX "AskBustaIssue_published_idx" ON "AskBustaIssue"("published");
