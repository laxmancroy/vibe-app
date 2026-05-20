"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { FiUser, FiLogOut, FiPlusCircle, FiHome } from "react-icons/fi";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white border-b px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-6">
        <Link href="/" className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <FiHome className="text-2xl" />
          VibeBlog
        </Link>
        {session && (
          <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 flex items-center gap-1 transition">
            <FiUser /> Dashboard
          </Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        {session ? (
          <>
            <Link href="/posts/create" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition">
              <FiPlusCircle /> Create Post
            </Link>
            <button
              onClick={() => signOut()}
              className="text-gray-600 hover:text-red-600 flex items-center gap-1 transition"
            >
              <FiLogOut /> Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/signin" className="text-gray-600 hover:text-blue-600 transition">
              Login
            </Link>
            <Link href="/auth/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
