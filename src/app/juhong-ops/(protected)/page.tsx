import Link from "next/link";
import { adminPath } from "@/lib/admin/paths";
import { getDb } from "@/lib/db";
import { getDashboardStats } from "@/lib/db/dashboard";

export default async function AdminDashboardPage() {
  const db = await getDb();
  const stats = await getDashboardStats(db);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600">
          Manage products, blog posts, and customer inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Products" value={stats.productCount} href={adminPath("/products")} />
        <StatCard label="Blog Posts" value={stats.postCount} href={adminPath("/blog")} />
        <StatCard
          label="New Inquiries"
          value={stats.newInquiryCount}
          href={adminPath("/inquiries?status=new")}
        />
      </div>

      <section className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Recent Inquiries</h2>
          <Link href={adminPath("/inquiries")} className="text-sm text-slate-700 hover:text-slate-950">
            View all
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {stats.recentInquiries.length ? (
            stats.recentInquiries.map((inquiry) => (
              <Link
                key={inquiry.id}
                href={adminPath(`/inquiries/${inquiry.id}`)}
                className="block py-3 hover:bg-gray-50"
              >
                <p className="font-medium text-gray-900">{inquiry.name}</p>
                <p className="text-sm text-gray-600">
                  {inquiry.email} - {inquiry.productTitle || inquiry.productInterest || "General inquiry"}
                </p>
              </Link>
            ))
          ) : (
            <p className="py-6 text-sm text-gray-500">No new inquiries.</p>
          )}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-slate-300"
    >
      <p className="text-sm font-medium text-gray-600">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-gray-900">{value}</p>
    </Link>
  );
}
