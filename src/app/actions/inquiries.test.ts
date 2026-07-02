import { describe, expect, test } from "vitest";
import { formDataToInquiryInput } from "@/lib/actions/inquiry-form";

describe("formDataToInquiryInput", () => {
  test("maps form fields for inquiry validation", () => {
    const formData = new FormData();
    formData.set("name", "Test Buyer");
    formData.set("email", "buyer@example.com");
    formData.set("message", "Please quote this cap.");
    formData.set("sourcePath", "/products/luxury-custom-caps");
    formData.set("productId", "7");
    formData.set("productTitle", "Luxury Custom Caps");

    expect(formDataToInquiryInput(formData)).toMatchObject({
      name: "Test Buyer",
      email: "buyer@example.com",
      message: "Please quote this cap.",
      sourcePath: "/products/luxury-custom-caps",
      productId: "7",
      productTitle: "Luxury Custom Caps",
    });
  });
});

describe("submitInquiryAction exports", () => {
  test("only exports async server actions at runtime", async () => {
    const exports = await import("./inquiries");

    expect(Object.keys(exports)).toEqual(["submitInquiryAction"]);
  });
});
