"use client";
import { trpc } from "@/utils/trpc-provider";
import { useParams } from "next/navigation";
import { FiCalendar, FiUser } from "react-icons/fi";
import Link from "next/link";

export default function PostPage() {
  const params = useParams();
  const { data: post, isLoading, error } = trpc.post.getPostById.useQuery(
    { id: params.id as string },
    { enabled: !!params.id }
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-600">Post not found.</h2>
        <Link href="/" className="text-blue-600 hover:underline mt-4 block">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-gray-500 text-sm">
          <span className="flex items-center gap-1">
            <FiUser /> {post.author?.name || "Anonymous"}
          </span>
          <span className="flex items-center gap-1">
            <FiCalendar /> {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>
      </header>
      <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
        {post.content}
      </div>
    </article>
  );
}
