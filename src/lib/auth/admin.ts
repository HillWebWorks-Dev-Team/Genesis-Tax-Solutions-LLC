import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";

export type AdminAccountState = "ready" | "missing" | "unavailable";

function isDatabaseUnavailable(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const record = error as { name?: string; code?: string; message?: string };
  if (record.name === "PrismaClientInitializationError") return true;
  if (record.code === "P1001" || record.code === "P1017") return true;
  const message = record.message || "";
  return (
    message.includes("Can't reach database server") ||
    message.includes("Server has closed the connection") ||
    message.includes("Error querying the database")
  );
}

export async function getAdminAccountState(): Promise<AdminAccountState> {
  try {
    const count = await prisma.adminUser.count();
    return count > 0 ? "ready" : "missing";
  } catch (error) {
    if (isDatabaseUnavailable(error)) return "unavailable";
    throw error;
  }
}

export async function hasAdminUser() {
  return (await getAdminAccountState()) === "ready";
}

export function getSetupCode() {
  return process.env.ADMIN_SETUP_CODE || "";
}

export function isValidSetupCode(code: string) {
  const expected = getSetupCode();
  if (!expected) return false;
  return code.trim() === expected;
}

const ACCESS_CODE_HASH_KEY = "admin_access_code_hash";

export async function isValidAdminAccessCode(code: string) {
  const trimmed = code.trim();
  if (!trimmed) return false;

  try {
    const stored = await prisma.siteSetting.findUnique({
      where: { key: ACCESS_CODE_HASH_KEY },
    });
    if (stored?.value) {
      return bcrypt.compare(trimmed, stored.value);
    }
  } catch {
    // Fall back to the hosting access code when the database is unavailable.
  }

  return isValidSetupCode(trimmed);
}

export async function saveAdminAccessCode(code: string) {
  const hash = await bcrypt.hash(code.trim(), 12);
  await prisma.siteSetting.upsert({
    where: { key: ACCESS_CODE_HASH_KEY },
    create: { key: ACCESS_CODE_HASH_KEY, value: hash },
    update: { value: hash },
  });
}

export async function createAdminFromSetupCode() {
  const passwordHash = await bcrypt.hash(randomBytes(32).toString("hex"), 12);
  return prisma.adminUser.create({
    data: {
      name: siteConfig.ownerName,
      email: siteConfig.email.toLowerCase(),
      passwordHash,
      mustChangePassword: false,
    },
  });
}

/** Ensure an admin row exists, then mark this login. Used by access-code auth. */
export async function ensureAdminForAccessCodeLogin() {
  const existing = await prisma.adminUser.findFirst({
    orderBy: { createdAt: "asc" },
  });

  if (existing) {
    return prisma.adminUser.update({
      where: { id: existing.id },
      data: {
        lastLoginAt: new Date(),
        mustChangePassword: false,
      },
    });
  }

  return createAdminFromSetupCode();
}

export async function getAdminById(id: string) {
  return prisma.adminUser.findUnique({ where: { id } });
}
