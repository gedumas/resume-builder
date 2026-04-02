import Link from "next/link";
import Navbar from "./components/Navbar";
import ProfileCard, { SAMPLE_PROFILE } from "./components/ProfileCard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-white flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            New way to introduce yourself professionally
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
            Share how you work.{" "}
            <span className="text-indigo-600">Not just what you&apos;ve done.</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-10 max-w-xl mx-auto">
            A structured working-style profile you can share with new teams,
            managers, and interviewers. The professional layer LinkedIn forgot
            to build.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/create" className="btn-primary text-base py-3.5 px-8">
              Create your profile — free →
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-4">Takes 10 minutes. No credit card.</p>
        </div>

        {/* Sample card preview */}
        <div className="mt-16 w-full max-w-lg mx-auto rotate-1 shadow-lifted rounded-2xl overflow-hidden pointer-events-none select-none">
          <div style={{ maxHeight: "420px", overflow: "hidden", position: "relative" }}>
            <ProfileCard profile={SAMPLE_PROFILE} />
            {/* Fade out bottom */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "120px",
                background: "linear-gradient(to bottom, transparent, white)",
              }}
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="section-label text-center mb-12">How it works</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Answer 15 questions",
                body: "Fill out a structured form about how you communicate, what energizes you, and what you need to thrive.",
              },
              {
                step: "02",
                title: "Get a shareable profile",
                body: "Your profile lives at workingwith.me/yourname — clean, professional, always available.",
              },
              {
                step: "03",
                title: "Share anywhere",
                body: "Share with new teammates, your manager, in an interview, or on LinkedIn. No awkward conversations required.",
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="flex flex-col items-start">
                <span className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center mb-4">
                  {step}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example profile */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="section-label mb-3">See an example</p>
          <h2 className="text-3xl font-bold text-gray-900">
            This is Alex&apos;s profile.
          </h2>
          <p className="text-gray-500 mt-2">She just started a new job and shared it with her team on day one.</p>
        </div>
        <div className="max-w-xl mx-auto">
          <ProfileCard profile={SAMPLE_PROFILE} />
        </div>
        <div className="text-center mt-8">
          <Link href="/create" className="btn-primary text-base py-3.5 px-8 inline-block">
            Create yours like this →
          </Link>
        </div>
      </section>

      {/* Social proof / trust strip */}
      <section className="bg-indigo-600 py-14 px-6 text-center">
        <p className="text-indigo-200 text-sm font-medium uppercase tracking-widest mb-3">
          Why WorkingWith?
        </p>
        <h2 className="text-2xl font-bold text-white max-w-xl mx-auto leading-snug">
          Stop spending 3 months figuring out how your new team works.
          Share it in 10 minutes.
        </h2>
        <Link href="/create" className="inline-block mt-8 bg-white text-indigo-600 font-semibold rounded-full px-8 py-3.5 hover:bg-indigo-50 transition-colors">
          Create your profile — free →
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-bold text-indigo-600">WorkingWith</span>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="#" className="hover:text-gray-600">About</a>
          </div>
          <p className="text-xs text-gray-400">Your data is yours. Export or delete anytime.</p>
        </div>
      </footer>
    </div>
  );
}
