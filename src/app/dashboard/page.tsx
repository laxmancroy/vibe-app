"use client";
import { trpc } from "@/utils/trpc-provider";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import Link from "next/link";

export default function DashboardPage() {
  // Note: The plan requires a query for user posts. I need to add this to the postRouter first.
  // I'll use the generic getPosts but filter locally or add a new tRPC procedure.
  // Let's assume I'll add 'getMyPosts' to postRouter soon. For now I'll use a placeholder or check.

  const { data: posts, isLoading } = trpc.post.getMyPosts.useQuery(); // Now using getMyPosts

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">My Posts</h1>
        <Link href="/posts/create" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition">
          <FiPlus /> New Post
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b text-gray-600 text-sm">
              <th className="px-6 py-4 font-semibold">Title</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {posts && posts.length > 0 ? (
              posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium">{post.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.published ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/posts/edit/${post.id}`} className="p-2 text-gray-600 hover:text-blue-600 transition">
                        <FiEdit />
                      </Link>
                      <button
                        onClick={async () => {
                          if (confirm("Are you sure you want to delete this post?")) {
                            await trpc.post.deletePost.mutate({ id: post.id });
                          }
                        }}
                        className="p-2 text-gray-600 hover:text-red-600 transition"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                  You haven't created any posts yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
