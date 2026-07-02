import Link from "next/link";
import { notFound } from "next/navigation";
import { updateInquiryStatusAction } from "@/app/juhong-ops/actions/inquiries";
import { adminPath } from "@/lib/admin/paths";
import { getDb } from "@/lib/db";
import { getInquiryById } from "@/lib/db/inquiries";

type InquiryDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function InquiryDetailPage({
  params,
}: InquiryDetailPageProps) {
  const { id } = await params;
  const inquiryId = Number(id);

  if (!Number.isInteger(inquiryId)) {
    notFound();
  }

  const db = await getDb();
  const inquiry = await getInquiryById(db, inquiryId);

  if (!inquiry) {
    notFound();
  }

  const nextStatus = inquiry.status === "new" ? "handled" : "new";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href={adminPath("/inquiries")} className="text-sm font-medium text-slate-600 hover:text-slate-950">
            Back to inquiries
          </Link>
          <h1 className="mt-2 text-3xl font-semibold text-gray-900">{inquiry.name}</h1>
          <p className="text-sm text-gray-600">{inquiry.email}</p>
        </div>
        <form action={updateInquiryStatusAction.bind(null, inquiry.id, nextStatus)}>
          <button className="rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
            Mark {nextStatus === "handled" ? "Handled" : "New"}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Message</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-gray-700">
              {inquiry.message}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">Product Snapshot</h2>
            <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Info label="Product" value={inquiry.productTitle || inquiry.productInterest || "-"} />
              <Info label="Quantity" value={inquiry.quantity || "-"} />
              <Info label="Product ID" value={inquiry.productId ? String(inquiry.productId) : "-"} />
              <Info label="Source Path" value={inquiry.sourcePath || "-"} />
            </dl>
          </div>
        </section>

        <aside className="h-fit space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Customer</h2>
            <dl className="mt-3 space-y-3">
              <Info label="Name" value={inquiry.name} />
              <Info label="Email" value={inquiry.email} />
              <Info label="Company" value={inquiry.company || "-"} />
              <Info label="Phone" value={inquiry.phone || "-"} />
            </dl>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Status</h2>
            <p className="mt-2 text-sm text-gray-700">
              {inquiry.status === "new" ? "New" : "Handled"}
            </p>
            <p className="mt-1 text-xs text-gray-500">Created {formatDate(inquiry.createdAt)}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="mt-1 break-words text-sm text-gray-900">{value}</dd>
    </div>
  );
}

function formatDate(value: string) {
  return value.slice(0, 10);
}
