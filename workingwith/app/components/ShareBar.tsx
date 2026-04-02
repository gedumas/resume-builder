"use client";
import { useState } from "react";

interface ShareBarProps {
  handle: string;
}

export default function ShareBar({ handle }: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const url = `workingwith.me/${handle}`;

  const copy = () => {
    navigator.clipboard.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center mt-6">
      <button
        onClick={copy}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-indigo-50 hover:border-indigo-200 transition-all"
      >
        <span>{copied ? "✓" : "📋"}</span>
        {copied ? "Copied!" : "Copy link"}
      </button>
      <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-indigo-50 hover:border-indigo-200 transition-all">
        <span>💼</span> LinkedIn
      </button>
      <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-indigo-50 hover:border-indigo-200 transition-all">
        <span>💬</span> Slack
      </button>
      <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-indigo-50 hover:border-indigo-200 transition-all">
        <span>✉️</span> Email
      </button>
    </div>
  );
}
