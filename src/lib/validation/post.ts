import { z } from "zod";
import type { PostInput } from "../db/types";

const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens");

const postSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(255),
  slug: slugSchema,
  category: z.string().trim().max(180).optional().default(""),
  excerpt: z.string().trim().max(700).optional().default(""),
  content: z.string().trim().max(30000).optional().default(""),
  coverImage: z.string().trim().max(500).optional().default(""),
  author: z.string().trim().max(180).optional().default("Admin"),
  seoTitle: z.string().trim().max(255).optional().default(""),
  seoDescription: z.string().trim().max(500).optional().default(""),
  isPublished: z.unknown().optional(),
  publishedAt: z.string().trim().optional(),
});

export function parsePostForm(input: Record<string, unknown>) {
  const parsed = postSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false as const,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const data: PostInput = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    category: parsed.data.category,
    excerpt: parsed.data.excerpt,
    content: parsed.data.content,
    coverImage: parsed.data.coverImage,
    author: parsed.data.author,
    seoTitle: parsed.data.seoTitle,
    seoDescription: parsed.data.seoDescription,
    isPublished: parsed.data.isPublished === "on" || parsed.data.isPublished === "true",
    publishedAt: normalizeDate(parsed.data.publishedAt),
  };

  return { success: true as const, data };
}

function normalizeDate(value: string | undefined) {
  if (!value) {
    return new Date().toISOString();
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00.000Z`).toISOString();
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString();
  }

  return date.toISOString();
}
