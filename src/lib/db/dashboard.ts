import type { DbAdapter } from "./adapter";
import { listInquiries } from "./inquiries";
import type { DashboardStats } from "./types";

type CountRow = { count: number };

export async function getDashboardStats(db: DbAdapter): Promise<DashboardStats> {
  const [productCount, postCount, newInquiryCount, recentInquiries] =
    await Promise.all([
      count(db, "products"),
      count(db, "posts"),
      countNewInquiries(db),
      listInquiries(db, "new"),
    ]);

  return {
    productCount,
    postCount,
    newInquiryCount,
    recentInquiries: recentInquiries.slice(0, 5),
  };
}

async function count(db: DbAdapter, table: "products" | "posts") {
  const rows = await db.query<CountRow>(`select count(*) as count from ${table}`);
  return Number(rows[0]?.count || 0);
}

async function countNewInquiries(db: DbAdapter) {
  const rows = await db.query<CountRow>(
    "select count(*) as count from inquiries where status = ?",
    ["new"],
  );
  return Number(rows[0]?.count || 0);
}
