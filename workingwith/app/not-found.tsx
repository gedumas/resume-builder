import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 text-center">
      {/* Illustration */}
      <div className="mb-8">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Clipboard */}
          <rect x="22" y="28" width="76" height="76" rx="8" stroke="#4F46E5" strokeWidth="2.5" fill="#EEF2FF" />
          {/* Clip at top */}
          <rect x="44" y="20" width="32" height="16" rx="4" stroke="#4F46E5" strokeWidth="2.5" fill="white" />
          {/* Lines on clipboard */}
          <line x1="36" y1="56" x2="84" y2="56" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="68" x2="72" y2="68" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="80" x2="60" y2="80" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
          {/* Question mark */}
          <text x="78" y="100" fontSize="28" fill="#4F46E5" fontFamily="Inter, sans-serif" fontWeight="700">?</text>
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-3">
        This profile doesn&apos;t exist yet.
      </h1>
      <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
        The person you&apos;re looking for hasn&apos;t created their WorkingWith
        profile yet — or this link might be wrong.
      </p>

      <Link href="/create" className="btn-primary mb-4">
        Create your own profile →
      </Link>

      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600">
        ← Go back home
      </Link>
    </div>
  );
}
