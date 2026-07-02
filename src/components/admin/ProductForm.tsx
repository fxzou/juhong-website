"use client";

import { useActionState } from "react";
import Link from "next/link";
import { adminPath } from "@/lib/admin/paths";
import type { Product } from "@/lib/db/types";
import type { ProductFormState } from "@/app/juhong-ops/actions/products";
import ImagePathField from "./ImagePathField";

type ProductFormProps = {
  product?: Product;
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  submitLabel: string;
};

export default function ProductForm({
  product,
  action,
  submitLabel,
}: ProductFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field
          label="Title"
          name="title"
          defaultValue={product?.title}
          error={state.errors?.title?.[0]}
          required
        />
        <Field
          label="Slug"
          name="slug"
          defaultValue={product?.slug}
          error={state.errors?.slug?.[0]}
          required
        />
        <Field label="Category" name="category" defaultValue={product?.category} />
        <Field
          label="Sort Order"
          name="sortOrder"
          type="number"
          defaultValue={String(product?.sortOrder ?? 0)}
        />
      </div>

      <Textarea
        label="Summary"
        name="summary"
        defaultValue={product?.summary}
        rows={3}
        error={state.errors?.summary?.[0]}
      />
      <Textarea
        label="Description"
        name="description"
        defaultValue={product?.description}
        rows={8}
        error={state.errors?.description?.[0]}
      />

      <ImagePathField
        label="Main Image Path"
        name="mainImage"
        defaultValue={product?.mainImage}
        error={state.errors?.mainImage?.[0]}
      />
      <Textarea
        label="Gallery Image Paths"
        name="galleryImagesText"
        defaultValue={product?.galleryImages.join("\n")}
        rows={4}
      />
      <Textarea
        label="Specifications"
        name="specificationsText"
        defaultValue={product?.specifications
          .map((spec) => `${spec.label}: ${spec.value}`)
          .join("\n")}
        rows={5}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="SEO Title" name="seoTitle" defaultValue={product?.seoTitle} />
        <Field
          label="SEO Description"
          name="seoDescription"
          defaultValue={product?.seoDescription}
        />
      </div>

      <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={product?.isPublished ?? true}
          className="h-4 w-4 rounded border-gray-300 text-yellow-600"
        />
        Published
      </label>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
        <Link href={adminPath("/products")} className="text-sm font-medium text-slate-600 hover:text-slate-950">
          Cancel
        </Link>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  error,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  error?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-yellow-600 focus:outline-none focus:ring-1 focus:ring-yellow-600"
      />
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
    </label>
  );
}

function Textarea({
  label,
  name,
  defaultValue,
  rows,
  error,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows: number;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={rows}
        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-yellow-600 focus:outline-none focus:ring-1 focus:ring-yellow-600"
      />
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
