"use client";
import { trpc } from "@/utils/trpc-provider";
import Link from "next/link";
import { FiCalendar, FiUser } from "react-icons/fi";

export default function Home() {
  const { data: posts, isLoading } = trpc.post.getPosts.useQuery();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-600">No posts yet.</h2>
        <p className="text-gray-500 mt-2">Be the first to share something!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition group">
          <h2 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition">
            {post.title}
          </h2>
          <p className="text-gray-600 line-clamp-3 mb-4">
            {post.content}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <FiUser /> {post.author?.name || "Anonymous"}
              </span>
              <span className="flex items-center gap-1">
                <FiCalendar /> {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
            <Link
              href={`/posts/${post.id}`}
              className="text-blue-600 font-medium hover:underline"
            >
              Read more →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
