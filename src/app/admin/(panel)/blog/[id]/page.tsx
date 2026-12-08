import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { PostEditor } from "@/components/admin/post-editor";
import { deletePost } from "../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Edit post" };

export default async function EditPostPage({ params }: PageProps<"/admin/blog/[id]">) {
  await requireUser();
  const { id } = await params;
  const post = id === "new" ? null : await db.post.findUnique({ where: { id } });
  if (id !== "new" && !post) notFound();

  return (
    <>
      <p className="mb-3 text-sm"><Link href="/admin/blog" className="text-muted hover:text-foreground">← All posts</Link></p>
      <PostEditor
        post={
          post && {
            id: post.id,
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            category: post.category,
            coverUrl: post.coverUrl ?? "",
            seoTitle: post.seoTitle ?? "",
            seoDesc: post.seoDesc ?? "",
            noindex: post.noindex,
            status: post.status,
            content: post.content as object,
          }
        }
      />
      {post && (
        <form action={deletePost} className="mt-10 border-t border-line pt-6">
          <input type="hidden" name="id" value={post.id} />
          <ConfirmButton message="Delete this post permanently? This cannot be undone." className="text-sm text-red-700 hover:underline">Delete this post permanently</ConfirmButton>
        </form>
      )}
    </>
  );
}
