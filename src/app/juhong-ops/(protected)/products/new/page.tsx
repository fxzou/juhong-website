import ProductForm from "@/components/admin/ProductForm";
import { createProductAction } from "@/app/juhong-ops/actions/products";

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">New Product</h1>
        <p className="text-sm text-gray-600">Add a product page for buyers to browse and inquire.</p>
      </div>
      <ProductForm action={createProductAction} submitLabel="Create Product" />
    </div>
  );
}
