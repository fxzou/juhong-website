import { notFound } from "next/navigation";
import { updatePostAction } from "@/app/juhong-ops/actions/posts";
import PostForm from "@/components/admin/PostForm";
import { getDb } from "@/lib/db";
import { getPostById } from "@/lib/db/posts";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const postId = Number(id);

  if (!Number.isInteger(postId)) {
    notFound();
  }

  const db = await getDb();
  const post = await getPostById(db, postId);

  if (!post) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Edit Post</h1>
        <p className="text-sm text-gray-600">Update article content, SEO, and publishing status.</p>
      </div>
      <PostForm
        post={post}
        action={updatePostAction.bind(null, post.id)}
        submitLabel="Save Post"
      />
    </div>
  );
}
