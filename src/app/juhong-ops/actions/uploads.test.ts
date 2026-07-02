import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
}));

vi.mock("@/lib/auth/session", () => ({
  requireAdmin: mocks.requireAdmin,
}));

describe("admin upload actions", () => {
  let dir: string;

  beforeEach(() => {
    vi.clearAllMocks();
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-upload-"));
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  test("saveUploadedImage writes an accepted image under uploads date folders", async () => {
    const { saveUploadedImage } = await import("./uploads");
    const file = new File([new Uint8Array([1, 2, 3])], "cap.png", {
      type: "image/png",
    });

    const result = await saveUploadedImage(file, {
      publicRoot: join(dir, "public"),
      now: new Date("2026-07-02T10:00:00.000Z"),
      filename: "fixed-name",
    });

    expect(result).toEqual({ path: "/uploads/2026/07/fixed-name.png" });
    expect(existsSync(join(dir, "public/uploads/2026/07/fixed-name.png"))).toBe(true);
    expect(readFileSync(join(dir, "public/uploads/2026/07/fixed-name.png"))).toEqual(
      Buffer.from([1, 2, 3]),
    );
  });

  test("saveUploadedImage rejects unsupported file types and oversized files", async () => {
    const { saveUploadedImage } = await import("./uploads");
    const textFile = new File(["not image"], "note.txt", { type: "text/plain" });
    const hugeFile = new File([new Uint8Array(5 * 1024 * 1024 + 1)], "huge.png", {
      type: "image/png",
    });

    await expect(saveUploadedImage(textFile, { publicRoot: dir })).resolves.toEqual({
      error: "Upload a JPEG, PNG, WebP, or GIF image.",
    });
    await expect(saveUploadedImage(hugeFile, { publicRoot: dir })).resolves.toEqual({
      error: "Image must be 5 MB or smaller.",
    });
  });

  test("uploadImageAction requires admin and saves the provided file", async () => {
    const { uploadImageAction } = await import("./uploads");
    const formData = new FormData();
    formData.set(
      "file",
      new File([new Uint8Array([4, 5])], "cap.webp", { type: "image/webp" }),
    );

    const result = await uploadImageAction(formData);

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(result.path).toMatch(/^\/uploads\/\d{4}\/\d{2}\/[a-f0-9-]+\.webp$/);
  });
});
