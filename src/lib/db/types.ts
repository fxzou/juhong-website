export type Product = {
  id: number;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  mainImage: string;
  galleryImages: string[];
  specifications: Array<{ label: string; value: string }>;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;

export type Post = {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type PostInput = Omit<Post, "id" | "createdAt" | "updatedAt">;

export type InquiryStatus = "new" | "handled";

export type Inquiry = {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
  sourcePath: string;
  productId: number | null;
  productTitle: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
};

export type InquiryInput = Omit<
  Inquiry,
  "id" | "status" | "createdAt" | "updatedAt"
>;

export type DashboardStats = {
  productCount: number;
  postCount: number;
  newInquiryCount: number;
  recentInquiries: Inquiry[];
};
