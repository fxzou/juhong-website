"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import { updateInquiryStatus } from "@/lib/db/inquiries";
import type { InquiryStatus } from "@/lib/db/types";

export async function updateInquiryStatusAction(
  id: number,
  status: string,
): Promise<void> {
  await requireAdmin();

  if (!Number.isInteger(id) || !isInquiryStatus(status)) {
    return;
  }

  const db = await getDb();
  await updateInquiryStatus(db, id, status);
  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");
  revalidatePath(`/admin/inquiries/${id}`);
  redirect(`/admin/inquiries/${id}`);
}

function isInquiryStatus(status: string): status is InquiryStatus {
  return status === "new" || status === "handled";
}
