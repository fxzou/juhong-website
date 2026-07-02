import { z } from "zod";
import type { ProductInput } from "../db/types";

const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens");

const productSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(255),
  slug: slugSchema,
  category: z.string().trim().max(180).optional().default(""),
  summary: z.string().trim().max(600).optional().default(""),
  description: z.string().trim().max(10000).optional().default(""),
  mainImage: z.string().trim().max(500).optional().default(""),
  galleryImagesText: z.string().optional().default(""),
  specificationsText: z.string().optional().default(""),
  seoTitle: z.string().trim().max(255).optional().default(""),
  seoDescription: z.string().trim().max(500).optional().default(""),
  isPublished: z.unknown().optional(),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export function parseProductForm(input: Record<string, unknown>) {
  const parsed = productSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false as const,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const data: ProductInput = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    category: parsed.data.category,
    summary: parsed.data.summary,
    description: parsed.data.description,
    mainImage: parsed.data.mainImage,
    galleryImages: parseLines(parsed.data.galleryImagesText),
    specifications: parseSpecifications(parsed.data.specificationsText),
    seoTitle: parsed.data.seoTitle,
    seoDescription: parsed.data.seoDescription,
    isPublished: parsed.data.isPublished === "on" || parsed.data.isPublished === "true",
    sortOrder: parsed.data.sortOrder,
  };

  return { success: true as const, data };
}

function parseLines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseSpecifications(value: string) {
  return parseLines(value)
    .map((line) => {
      const index = line.indexOf(":");
      if (index === -1) return null;
      const label = line.slice(0, index).trim();
      const specValue = line.slice(index + 1).trim();
      return label && specValue ? { label, value: specValue } : null;
    })
    .filter((item): item is { label: string; value: string } => Boolean(item));
}
