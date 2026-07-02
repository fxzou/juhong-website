import { createPostAction } from "@/app/juhong-ops/actions/posts";
import PostForm from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">New Post</h1>
        <p className="text-sm text-gray-600">Publish a blog article for buyers and SEO.</p>
      </div>
      <PostForm action={createPostAction} submitLabel="Create Post" />
    </div>
  );
}
