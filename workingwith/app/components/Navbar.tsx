"use client";
import Link from "next/link";

export default function Navbar({ cta = true }: { cta?: boolean }) {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-indigo-600 tracking-tight">
          WorkingWith
        </Link>
        {cta && (
          <div className="flex items-center gap-4">
            <Link href="/create" className="text-sm text-gray-500 hover:text-gray-700 font-medium transition-colors">
              Sign in
            </Link>
            <Link href="/create" className="btn-primary text-sm py-2 px-5">
              Create profile
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
