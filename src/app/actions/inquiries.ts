"use server";

import { revalidatePath } from "next/cache";
import { createInquiry } from "@/lib/db/inquiries";
import { getDb } from "@/lib/db";
import { formDataToInquiryInput } from "@/lib/actions/inquiry-form";
import { parseInquiryInput } from "@/lib/validation/inquiry";

export type InquiryFormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
};

export const initialInquiryFormState: InquiryFormState = {
  ok: false,
  message: "",
};

export async function submitInquiryAction(
  _state: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const parsed = parseInquiryInput(formDataToInquiryInput(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      errors: parsed.errors,
    };
  }

  const db = await getDb();
  await createInquiry(db, parsed.data);
  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");

  return {
    ok: true,
    message: "Thank you. Your inquiry has been submitted.",
  };
}
