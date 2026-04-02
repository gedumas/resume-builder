"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProfileData } from "../components/ProfileCard";

export default function PublishedPage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [invited, setInvited] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("ww_profile");
    if (stored) setProfile(JSON.parse(stored));
  }, []);

  const handle = profile?.handle ?? "your-profile";
  const url = `workingwith.me/${handle}`;

  const copy = () => {
    navigator.clipboard.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sendInvite = () => {
    setInvited(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-16">
      {/* Logo */}
      <Link href="/" className="font-bold text-xl text-indigo-600 tracking-tight mb-12">
        WorkingWith
      </Link>

      <div className="w-full max-w-md">
        {/* Success state */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-5 shadow-lifted">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your profile is live!</h1>
          <p className="text-gray-500 text-sm">
            Share it with your team, manager, or in your next interview.
          </p>
        </div>

        {/* URL copy */}
        <div className="card p-5 mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Your profile URL
          </p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 font-mono text-sm text-gray-700 truncate">
              {url}
            </div>
            <button
              onClick={copy}
              className={`flex-shrink-0 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                copied
                  ? "bg-emerald-500 text-white"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Anyone with this link can view your profile.
          </p>
        </div>

        {/* Share now */}
        <div className="card p-5 mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            Share it now
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: "💬", label: "Slack", desc: "Paste in any channel" },
              { icon: "💼", label: "LinkedIn", desc: "Announce your new role" },
              { icon: "✉️", label: "Email", desc: "To your manager or team" },
            ].map(({ icon, label, desc }) => (
              <button
                key={label}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50 transition-all text-center"
              >
                <span className="text-2xl">{icon}</span>
                <span className="text-xs font-semibold text-gray-800">{label}</span>
                <span className="text-[11px] text-gray-400 leading-tight">{desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Invite team */}
        <div className="card p-5 mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
            Invite your team
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Invite teammates to create their own profiles.
          </p>
          {invited ? (
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Invite sent!
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                className="input text-sm"
                placeholder="teammate@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                onClick={sendInvite}
                disabled={!email.trim()}
                className="flex-shrink-0 px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                Send
              </button>
            </div>
          )}
        </div>

        {/* Bottom actions */}
        <div className="flex justify-between text-sm">
          <Link href="/create" className="text-gray-400 hover:text-gray-600">
            ← Edit my profile
          </Link>
          {profile && (
            <Link href={`/p/${handle}`} className="text-indigo-600 font-medium hover:text-indigo-700">
              View my profile →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
