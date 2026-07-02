"use client";

import { useActionState } from "react";
import Link from "next/link";
import { adminPath } from "@/lib/admin/paths";
import type { Post } from "@/lib/db/types";
import type { PostFormState } from "@/app/juhong-ops/actions/posts";
import ImagePathField from "./ImagePathField";

type PostFormProps = {
  post?: Post;
  action: (state: PostFormState, formData: FormData) => Promise<PostFormState>;
  submitLabel: string;
};

export default function PostForm({ post, action, submitLabel }: PostFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field
          label="Title"
          name="title"
          defaultValue={post?.title}
          error={state.errors?.title?.[0]}
          required
        />
        <Field
          label="Slug"
          name="slug"
          defaultValue={post?.slug}
          error={state.errors?.slug?.[0]}
          required
        />
        <Field label="Category" name="category" defaultValue={post?.category} />
        <Field label="Author" name="author" defaultValue={post?.author || "Admin"} />
      </div>

      <Textarea
        label="Excerpt"
        name="excerpt"
        defaultValue={post?.excerpt}
        rows={3}
        error={state.errors?.excerpt?.[0]}
      />
      <Textarea
        label="Content"
        name="content"
        defaultValue={post?.content}
        rows={12}
        error={state.errors?.content?.[0]}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ImagePathField
          label="Cover Image Path"
          name="coverImage"
          defaultValue={post?.coverImage}
          error={state.errors?.coverImage?.[0]}
        />
        <Field
          label="Published Date"
          name="publishedAt"
          type="date"
          defaultValue={post?.publishedAt.slice(0, 10)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="SEO Title" name="seoTitle" defaultValue={post?.seoTitle} />
        <Field
          label="SEO Description"
          name="seoDescription"
          defaultValue={post?.seoDescription}
        />
      </div>

      <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={post?.isPublished ?? true}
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
        <Link href={adminPath("/blog")} className="text-sm font-medium text-slate-600 hover:text-slate-950">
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
