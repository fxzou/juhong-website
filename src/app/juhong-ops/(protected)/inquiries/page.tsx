import Link from "next/link";
import { adminPath } from "@/lib/admin/paths";
import { getDb } from "@/lib/db";
import { listInquiries } from "@/lib/db/inquiries";
import type { InquiryStatus } from "@/lib/db/types";

type AdminInquiriesPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function AdminInquiriesPage({
  searchParams,
}: AdminInquiriesPageProps) {
  const params = await searchParams;
  const status = params.status === "new" || params.status === "handled"
    ? params.status
    : undefined;
  const db = await getDb();
  const inquiries = await listInquiries(db, status);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Inquiries</h1>
        <p className="text-sm text-gray-600">Review buyer requests and mark handled items.</p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <FilterLink href={adminPath("/inquiries")} active={!status}>All</FilterLink>
        <FilterLink href={adminPath("/inquiries?status=new")} active={status === "new"}>New</FilterLink>
        <FilterLink href={adminPath("/inquiries?status=handled")} active={status === "handled"}>Handled</FilterLink>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <HeaderCell>Buyer</HeaderCell>
              <HeaderCell>Interest</HeaderCell>
              <HeaderCell>Status</HeaderCell>
              <HeaderCell>Created</HeaderCell>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {inquiries.map((inquiry) => (
              <tr key={inquiry.id}>
                <td className="px-4 py-4">
                  <Link
                    href={adminPath(`/inquiries/${inquiry.id}`)}
                    className="font-medium text-gray-900 hover:text-slate-700"
                  >
                    {inquiry.name}
                  </Link>
                  <p className="text-xs text-gray-500">{inquiry.email}</p>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">
                  {inquiry.productTitle || inquiry.productInterest || "General inquiry"}
                </td>
                <td className="px-4 py-4 text-sm">
                  <StatusLabel status={inquiry.status} />
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">
                  {formatDate(inquiry.createdAt)}
                </td>
              </tr>
            ))}
            {!inquiries.length ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-sm text-gray-500">
                  No inquiries found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={
        active
          ? "rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white"
          : "rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
      }
    >
      {children}
    </Link>
  );
}

function HeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
      {children}
    </th>
  );
}

function StatusLabel({ status }: { status: InquiryStatus }) {
  return (
    <span className={status === "new" ? "text-yellow-700" : "text-green-700"}>
      {status === "new" ? "New" : "Handled"}
    </span>
  );
}

function formatDate(value: string) {
  return value.slice(0, 10);
}
