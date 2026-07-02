import Link from "next/link";
import { deletePostAction, publishPostAction } from "@/app/juhong-ops/actions/posts";
import { adminPath } from "@/lib/admin/paths";
import { getDb } from "@/lib/db";
import { listPosts } from "@/lib/db/posts";

type AdminBlogPageProps = {
  searchParams: Promise<{ q?: string; status?: string }>;
};

export default async function AdminBlogPage({ searchParams }: AdminBlogPageProps) {
  const params = await searchParams;
  const status = params.status === "published" || params.status === "draft"
    ? params.status
    : undefined;
  const db = await getDb();
  const posts = await listPosts(db, { query: params.q, status });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Blog</h1>
          <p className="text-sm text-gray-600">Create articles for industry insights and SEO.</p>
        </div>
        <Link
          href={adminPath("/blog/new")}
          className="rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          New Post
        </Link>
      </div>

      <form className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
        <input
          name="q"
          defaultValue={params.q || ""}
          placeholder="Search title or category"
          className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
        <select
          name="status"
          defaultValue={status || ""}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
        <button className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Filter
        </button>
      </form>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <HeaderCell>Post</HeaderCell>
              <HeaderCell>Category</HeaderCell>
              <HeaderCell>Status</HeaderCell>
              <HeaderCell>Published</HeaderCell>
              <HeaderCell>Actions</HeaderCell>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="px-4 py-4">
                  <p className="font-medium text-gray-900">{post.title}</p>
                  <p className="text-xs text-gray-500">/blog/{post.slug}</p>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">{post.category || "-"}</td>
                <td className="px-4 py-4 text-sm">
                  <span className={post.isPublished ? "text-green-700" : "text-gray-500"}>
                    {post.isPublished ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">{post.publishedAt.slice(0, 10)}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={adminPath(`/blog/${post.id}/edit`)}
                      className="text-sm font-medium text-slate-700 hover:text-slate-950"
                    >
                      Edit
                    </Link>
                    <form action={publishPostAction.bind(null, post.id, !post.isPublished)}>
                      <button className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        {post.isPublished ? "Unpublish" : "Publish"}
                      </button>
                    </form>
                    <form action={deletePostAction.bind(null, post.id)}>
                      <button className="text-sm font-medium text-red-600 hover:text-red-700">
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!posts.length ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-gray-500">
                  No posts found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
      {children}
    </th>
  );
}
