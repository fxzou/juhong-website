"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminPath } from "@/lib/admin/paths";
import { requireAdmin } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import { createPost, deletePost, getPostById, updatePost } from "@/lib/db/posts";
import { parsePostForm } from "@/lib/validation/post";

export type PostFormState = {
  errors?: Record<string, string[] | undefined>;
};

export async function createPostAction(
  _state: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  await requireAdmin();

  const parsed = parsePostForm(formDataToRecord(formData));
  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const db = await getDb();
  const post = await createPost(db, parsed.data);
  revalidatePostPaths(post.slug);
  redirect(adminPath("/blog"));
}

export async function updatePostAction(
  id: number,
  _state: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  await requireAdmin();

  const parsed = parsePostForm(formDataToRecord(formData));
  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const db = await getDb();
  const existing = await getPostById(db, id);
  const post = await updatePost(db, id, parsed.data);

  if (existing) {
    revalidatePath(`/blog/${existing.slug}`);
  }
  revalidatePostPaths(post.slug);
  redirect(adminPath("/blog"));
}

export async function deletePostAction(id: number) {
  await requireAdmin();

  const db = await getDb();
  const existing = await getPostById(db, id);
  await deletePost(db, id);

  if (existing) {
    revalidatePath(`/blog/${existing.slug}`);
  }
  revalidatePath("/blog");
  revalidatePath(adminPath());
  revalidatePath(adminPath("/blog"));
  redirect(adminPath("/blog"));
}

export async function publishPostAction(id: number, isPublished: boolean) {
  await requireAdmin();

  const db = await getDb();
  const existing = await getPostById(db, id);
  if (!existing) {
    redirect(adminPath("/blog"));
  }

  const post = await updatePost(db, id, {
    ...existing,
    isPublished,
  });
  revalidatePostPaths(post.slug);
  redirect(adminPath("/blog"));
}

function formDataToRecord(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

function revalidatePostPaths(slug: string) {
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath(adminPath());
  revalidatePath(adminPath("/blog"));
}
