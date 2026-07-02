import Link from "next/link";
import { logoutAction } from "@/app/juhong-ops/actions/auth";
import { adminPath } from "@/lib/admin/paths";
import { company } from "@/lib/company";

const navItems = [
  { href: adminPath(), label: "Dashboard", desc: "Overview" },
  { href: adminPath("/products"), label: "Products", desc: "Catalog" },
  { href: adminPath("/blog"), label: "Blog", desc: "Content" },
  { href: adminPath("/inquiries"), label: "Inquiries", desc: "Leads" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-slate-800 bg-slate-950 text-white lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between px-5 py-5 lg:block">
            <Link href={adminPath()} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-500 text-sm font-bold text-slate-950">
                JH
              </span>
              <span>
                <span className="block text-lg font-semibold leading-tight">
                  {company.shortName} Console
                </span>
                <span className="block text-xs uppercase tracking-wide text-slate-400">
                  Website operations
                </span>
              </span>
            </Link>
            <form action={logoutAction} className="lg:hidden">
              <button className="rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-900">
                Logout
              </button>
            </form>
          </div>
          <nav className="grid gap-1 px-3 pb-4 sm:grid-cols-4 lg:block lg:space-y-1 lg:px-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
              >
                <span className="block text-white">{item.label}</span>
                <span className="hidden text-xs text-slate-500 sm:block">{item.desc}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto hidden px-5 pb-5 lg:block">
            <form action={logoutAction}>
              <button className="w-full rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900">
                Logout
              </button>
            </form>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="border-b border-slate-200 bg-white">
            <div className="px-4 py-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Admin Workspace
              </p>
              <h1 className="text-xl font-semibold text-slate-950">
                Manage {company.brandName}
              </h1>
            </div>
          </header>
          <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
