"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  createSessionValue,
  verifyAdminCredentials,
} from "@/lib/auth/session";
import { adminPath } from "@/lib/admin/paths";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");

  if (!verifyAdminCredentials(username, password)) {
    return { error: "Invalid username or password." };
  }

  const store = await cookies();
  store.set(ADMIN_SESSION_COOKIE, createSessionValue(username), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
  });

  redirect(adminPath());
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(ADMIN_SESSION_COOKIE);
  redirect(adminPath("/login"));
}
