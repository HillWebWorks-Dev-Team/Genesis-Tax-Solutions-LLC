"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import {
  ensureAdminForAccessCodeLogin,
  getAdminAccountState,
  isValidAdminAccessCode,
  saveAdminAccessCode,
} from "@/lib/auth/admin";
import {
  clearSessionCookie,
  createSessionToken,
  setSessionCookie,
} from "@/lib/auth/session";
import { prisma } from "@/lib/db";

const accessCodeSchema = z.object({
  accessCode: z.string().min(1),
});

export type ActionResult = {
  ok: boolean;
  error?: string;
};

const databaseUnavailable =
  "The database is unavailable. Try again in a moment.";

export async function loginAdminAction(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const account = await getAdminAccountState();
  if (account === "unavailable") {
    return { ok: false, error: databaseUnavailable };
  }

  const parsed = accessCodeSchema.safeParse({
    accessCode: formData.get("accessCode") || formData.get("setupCode"),
  });

  if (!parsed.success) {
    return { ok: false, error: "Enter the access code." };
  }

  if (!(await isValidAdminAccessCode(parsed.data.accessCode))) {
    return { ok: false, error: "Invalid access code." };
  }

  let user: Awaited<ReturnType<typeof ensureAdminForAccessCodeLogin>>;
  try {
    user = await ensureAdminForAccessCodeLogin();
  } catch (error) {
    const state = await getAdminAccountState();
    if (state === "unavailable") {
      return { ok: false, error: databaseUnavailable };
    }
    throw error;
  }

  await prisma.auditLog.create({
    data: {
      action: "admin.login",
      actorId: user.id,
      meta: JSON.stringify({ method: "access_code" }),
    },
  });

  const token = await createSessionToken({
    sub: user.id,
    email: user.email,
    name: user.name,
  });
  await setSessionCookie(token);
  redirect("/admin/");
}

/** Kept for old bookmarks; same flow as login. */
export async function setupAdminAction(
  prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  return loginAdminAction(prev, formData);
}

export async function changeAdminAccessCodeAction(formData: FormData) {
  const { getSession } = await import("@/lib/auth/session");
  const session = await getSession();
  if (!session) return { ok: false as const, error: "Sign in first." };

  const current = String(formData.get("currentCode") || "");
  const next = String(formData.get("nextCode") || "").trim();
  const confirm = String(formData.get("confirmCode") || "").trim();

  if (!(await isValidAdminAccessCode(current))) {
    return { ok: false as const, error: "The current access code is not correct." };
  }
  if (next.length < 4) {
    return { ok: false as const, error: "Use at least 4 characters." };
  }
  if (next !== confirm) {
    return { ok: false as const, error: "The new access codes do not match." };
  }

  await saveAdminAccessCode(next);
  await prisma.auditLog.create({
    data: {
      action: "admin.access_code_change",
      actorId: session.sub,
      meta: "{}",
    },
  });
  return { ok: true as const };
}

export async function logoutAdminAction() {
  await clearSessionCookie();
  redirect("/admin/login/");
}
