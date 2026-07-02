import type { DbAdapter, DbValue } from "./adapter";
import type { Inquiry, InquiryInput, InquiryStatus } from "./types";

type InquiryRow = {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  product_interest: string;
  quantity: string;
  message: string;
  source_path: string;
  product_id: number | null;
  product_title: string;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
};

export async function createInquiry(
  db: DbAdapter,
  input: InquiryInput,
): Promise<Inquiry> {
  const now = new Date().toISOString();
  const result = await db.execute(
    `insert into inquiries (
      name, email, company, phone, product_interest, quantity, message,
      source_path, product_id, product_title, status, created_at, updated_at
    ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [...toInquiryFields(input), "new", now, now],
  );

  const inquiry = await getInquiryById(db, result.insertId ?? 0);
  if (!inquiry) {
    throw new Error("Failed to create inquiry");
  }
  return inquiry;
}

export async function listInquiries(
  db: DbAdapter,
  status?: InquiryStatus,
): Promise<Inquiry[]> {
  const params: DbValue[] = [];
  let sql = "select * from inquiries";

  if (status) {
    sql += " where status = ?";
    params.push(status);
  }

  sql += " order by created_at desc, id desc";

  return mapInquiries(await db.query<InquiryRow>(sql, params));
}

export async function getInquiryById(
  db: DbAdapter,
  id: number,
): Promise<Inquiry | null> {
  const rows = await db.query<InquiryRow>("select * from inquiries where id = ?", [
    id,
  ]);
  return rows[0] ? mapInquiry(rows[0]) : null;
}

export async function updateInquiryStatus(
  db: DbAdapter,
  id: number,
  status: InquiryStatus,
): Promise<Inquiry> {
  await db.execute("update inquiries set status = ?, updated_at = ? where id = ?", [
    status,
    new Date().toISOString(),
    id,
  ]);

  const inquiry = await getInquiryById(db, id);
  if (!inquiry) {
    throw new Error("Inquiry not found");
  }
  return inquiry;
}

function toInquiryFields(input: InquiryInput): DbValue[] {
  return [
    input.name,
    input.email,
    input.company,
    input.phone,
    input.productInterest,
    input.quantity,
    input.message,
    input.sourcePath,
    input.productId,
    input.productTitle,
  ];
}

function mapInquiries(rows: InquiryRow[]) {
  return rows.map(mapInquiry);
}

function mapInquiry(row: InquiryRow): Inquiry {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    company: row.company,
    phone: row.phone,
    productInterest: row.product_interest,
    quantity: row.quantity,
    message: row.message,
    sourcePath: row.source_path,
    productId: row.product_id,
    productTitle: row.product_title,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
