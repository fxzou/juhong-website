import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(180),
  company: z.string().trim().max(180).optional().default(""),
  phone: z.string().trim().max(80).optional().default(""),
  productInterest: z.string().trim().max(180).optional().default(""),
  quantity: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(1, "Message is required").max(3000),
  sourcePath: z.string().trim().max(300).optional().default(""),
  productId: z.coerce.number().int().positive().nullable().optional().default(null),
  productTitle: z.string().trim().max(180).optional().default(""),
});

export type InquiryFormInput = z.infer<typeof inquirySchema>;

export function parseInquiryInput(input: Record<string, unknown>) {
  const parsed = inquirySchema.safeParse(input);

  if (parsed.success) {
    return { success: true as const, data: parsed.data };
  }

  return {
    success: false as const,
    errors: parsed.error.flatten().fieldErrors,
  };
}
