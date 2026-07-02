export function formDataToInquiryInput(formData: FormData) {
  return {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    phone: formData.get("phone"),
    productInterest: formData.get("productInterest"),
    quantity: formData.get("quantity"),
    message: formData.get("message"),
    sourcePath: formData.get("sourcePath"),
    productId: formData.get("productId") || null,
    productTitle: formData.get("productTitle"),
  };
}
