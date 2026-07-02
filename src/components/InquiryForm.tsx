"use client";

import { useActionState } from "react";
import { submitInquiryAction, type InquiryFormState } from "@/app/actions/inquiries";

const initialInquiryFormState: InquiryFormState = {
  ok: false,
  message: "",
};

type InquiryFormProps = {
  sourcePath: string;
  productId?: number;
  productTitle?: string;
  productInterest?: string;
};

export default function InquiryForm({
  sourcePath,
  productId,
  productTitle = "",
  productInterest = "",
}: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(
    submitInquiryAction,
    initialInquiryFormState,
  );

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="sourcePath" value={sourcePath} />
      <input type="hidden" name="productId" value={productId ?? ""} />
      <input type="hidden" name="productTitle" value={productTitle} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full Name *" name="name" error={state.errors?.name?.[0]} />
        <Field
          label="Email *"
          name="email"
          type="email"
          error={state.errors?.email?.[0]}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Company" name="company" />
        <Field label="Phone" name="phone" type="tel" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Product Interest
        </label>
        <input
          name="productInterest"
          defaultValue={productInterest}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          placeholder="Custom Design Caps"
        />
      </div>
      <Field label="Estimated Quantity" name="quantity" placeholder="e.g., 10,000 pieces" />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Message *
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
          placeholder="Tell us about your project requirements..."
        />
        {state.errors?.message?.[0] ? (
          <p className="mt-1 text-sm text-red-600">{state.errors.message[0]}</p>
        ) : null}
      </div>
      {state.message ? (
        <p
          className={`rounded-md px-3 py-2 text-sm ${
            state.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full gradient-gold text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Submitting..." : "Submit Inquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={label.includes("*")}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
        placeholder={placeholder}
      />
      {error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
