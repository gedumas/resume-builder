"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProfileCard, { ProfileData, SAMPLE_PROFILE } from "../../components/ProfileCard";
import ShareBar from "../../components/ShareBar";

export default function PublicProfilePage({
  params,
}: {
  params: { handle: string };
}) {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In the real product this would be a DB lookup.
    // For the frontend-only demo: check sessionStorage, then fall back to sample.
    const stored = sessionStorage.getItem("ww_profile");
    if (stored) {
      const parsed: ProfileData = JSON.parse(stored);
      if (parsed.handle === params.handle) {
        setProfile(parsed);
        setLoading(false);
        return;
      }
    }
    // Fall back to sample for the demo handle
    if (params.handle === "alex-morgan" || params.handle === "demo") {
      setProfile(SAMPLE_PROFILE);
    } else {
      setProfile(null);
    }
    setLoading(false);
  }, [params.handle]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <div className="text-6xl mb-6">📋</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          This profile doesn&apos;t exist yet.
        </h1>
        <p className="text-gray-500 max-w-sm mb-8">
          The person you&apos;re looking for hasn&apos;t created their WorkingWith
          profile yet — or this link might be wrong.
        </p>
        <Link href="/create" className="btn-primary">
          Create your own profile →
        </Link>
        <Link href="/" className="mt-4 text-sm text-gray-400 hover:text-gray-600 block">
          ← Go back
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-indigo-600 tracking-tight">
            WorkingWith
          </Link>
          <Link href="/create" className="btn-primary text-sm py-2 px-5">
            Create yours — free →
          </Link>
        </div>
      </nav>

      {/* Profile */}
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-10">
        <ProfileCard profile={profile} />
        <ShareBar handle={profile.handle} />
      </main>

      {/* Sticky footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-3 px-6 flex items-center justify-between z-50">
        <span className="text-sm text-gray-400">Made with WorkingWith</span>
        <Link href="/create" className="btn-primary text-sm py-2 px-5">
          Create your profile — free →
        </Link>
      </div>
    </div>
  );
}
