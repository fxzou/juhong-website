"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { requireAdmin } from "@/lib/auth/session";

const maxImageBytes = 5 * 1024 * 1024;
const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

export type UploadResult = {
  path?: string;
  error?: string;
};

export async function uploadImageAction(formData: FormData): Promise<UploadResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { error: "Choose an image file to upload." };
  }

  return saveUploadedImage(file);
}

export async function saveUploadedImage(
  file: File,
  options: {
    publicRoot?: string;
    now?: Date;
    filename?: string;
  } = {},
): Promise<UploadResult> {
  const extension = allowedTypes.get(file.type);
  if (!extension) {
    return { error: "Upload a JPEG, PNG, WebP, or GIF image." };
  }

  if (file.size > maxImageBytes) {
    return { error: "Image must be 5 MB or smaller." };
  }

  const now = options.now || new Date();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const filename = `${options.filename || randomUUID()}.${extension}`;
  const relativePath = `/uploads/${year}/${month}/${filename}`;
  const publicRoot = options.publicRoot || join(process.cwd(), "public");
  const destinationDir = join(publicRoot, "uploads", year, month);

  await mkdir(destinationDir, { recursive: true });
  await writeFile(
    join(destinationDir, filename),
    Buffer.from(await file.arrayBuffer()),
  );

  return { path: relativePath };
}
