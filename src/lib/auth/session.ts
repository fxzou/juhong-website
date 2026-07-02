import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminPath } from "@/lib/admin/paths";

export const ADMIN_SESSION_COOKIE = "perfumecaps_admin";
export const DEFAULT_ADMIN_USERNAME = "fxzouv";

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is required for admin authentication");
  }
  return secret;
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export function verifyAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME;

  return (
    username === expectedUsername &&
    password === process.env.ADMIN_PASSWORD
  );
}

export function createSessionValue(username: string) {
  const payload = Buffer.from(
    JSON.stringify({ username, createdAt: Date.now() }),
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

export function verifySessionValue(value: string) {
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { username?: unknown };

    return typeof parsed.username === "string"
      ? { username: parsed.username }
      : null;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const store = await cookies();
  const value = store.get(ADMIN_SESSION_COOKIE)?.value;
  return value ? verifySessionValue(value) : null;
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) {
    redirect(adminPath("/login"));
  }

  return session;
}
