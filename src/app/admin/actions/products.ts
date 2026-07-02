"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import {
  createProduct,
  deleteProduct,
  getProductById,
  updateProduct,
} from "@/lib/db/products";
import { parseProductForm } from "@/lib/validation/product";

export type ProductFormState = {
  errors?: Record<string, string[] | undefined>;
};

export async function createProductAction(
  _state: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = parseProductForm(formDataToRecord(formData));
  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const db = await getDb();
  const product = await createProduct(db, parsed.data);
  revalidateProductPaths(product.slug);
  redirect("/admin/products");
}

export async function updateProductAction(
  id: number,
  _state: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = parseProductForm(formDataToRecord(formData));
  if (!parsed.success) {
    return { errors: parsed.errors };
  }

  const db = await getDb();
  const existing = await getProductById(db, id);
  const product = await updateProduct(db, id, parsed.data);

  if (existing) {
    revalidatePath(`/products/${existing.slug}`);
  }
  revalidateProductPaths(product.slug);
  redirect("/admin/products");
}

export async function deleteProductAction(id: number) {
  await requireAdmin();

  const db = await getDb();
  const existing = await getProductById(db, id);
  await deleteProduct(db, id);

  if (existing) {
    revalidatePath(`/products/${existing.slug}`);
  }
  revalidatePath("/products");
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function publishProductAction(id: number, isPublished: boolean) {
  await requireAdmin();

  const db = await getDb();
  const existing = await getProductById(db, id);
  if (!existing) {
    redirect("/admin/products");
  }

  const product = await updateProduct(db, id, {
    ...existing,
    isPublished,
  });
  revalidateProductPaths(product.slug);
  redirect("/admin/products");
}

function formDataToRecord(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

function revalidateProductPaths(slug: string) {
  revalidatePath("/products");
  revalidatePath(`/products/${slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/products");
}
