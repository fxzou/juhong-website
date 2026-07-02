import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { updateProductAction } from "@/app/juhong-ops/actions/products";
import { getDb } from "@/lib/db";
import { getProductById } from "@/lib/db/products";

type EditProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId)) {
    notFound();
  }

  const db = await getDb();
  const product = await getProductById(db, productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Edit Product</h1>
        <p className="text-sm text-gray-600">Update catalog content and publishing status.</p>
      </div>
      <ProductForm
        product={product}
        action={updateProductAction.bind(null, product.id)}
        submitLabel="Save Product"
      />
    </div>
  );
}
