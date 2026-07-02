import { beforeEach, describe, expect, test, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getDb: vi.fn(),
  updateInquiryStatus: vi.fn(),
  revalidatePath: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/auth/session", () => ({
  requireAdmin: mocks.requireAdmin,
}));

vi.mock("@/lib/db", () => ({
  getDb: mocks.getDb,
}));

vi.mock("@/lib/db/inquiries", () => ({
  updateInquiryStatus: mocks.updateInquiryStatus,
}));

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

describe("admin inquiry actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getDb.mockResolvedValue({ provider: "sqlite" });
    mocks.redirect.mockImplementation((path: string) => {
      throw new Error(`REDIRECT:${path}`);
    });
  });

  test("updateInquiryStatusAction rejects invalid status", async () => {
    const { updateInquiryStatusAction } = await import("./inquiries");

    const result = await updateInquiryStatusAction(1, "archived");

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.updateInquiryStatus).not.toHaveBeenCalled();
    expect(result).toBeUndefined();
  });

  test("updateInquiryStatusAction updates status and revalidates admin pages", async () => {
    const { updateInquiryStatusAction } = await import("./inquiries");

    await expect(updateInquiryStatusAction(6, "handled")).rejects.toThrow(
      "REDIRECT:/juhong-ops/inquiries/6",
    );

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.updateInquiryStatus).toHaveBeenCalledWith(expect.anything(), 6, "handled");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/juhong-ops");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/juhong-ops/inquiries");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/juhong-ops/inquiries/6");
  });
});
