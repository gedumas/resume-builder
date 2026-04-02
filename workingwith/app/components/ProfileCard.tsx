"use client";

export interface ProfileData {
  name: string;
  role: string;
  company?: string;
  handle: string;
  communication: string[];
  feedback: string[];
  energizes: string[];
  drains: string[];
  managerStyle: string[];
  teamType: string[];
  workRhythm: string;
  misread: string;
  wishKnown?: string;
  superpower?: string;
}

export const SAMPLE_PROFILE: ProfileData = {
  name: "Alex Morgan",
  role: "Senior Product Designer",
  company: "Acme Corp",
  handle: "alex-morgan",
  communication: ["Async-first", "Written"],
  feedback: ["Private & written"],
  energizes: ["Deep focus", "Autonomy", "Clear goals"],
  drains: ["Long meetings", "Ambiguity"],
  managerStyle: ["Coaching"],
  teamType: ["Cross-functional", "High autonomy"],
  workRhythm: "Deep-work blocks",
  misread:
    "I come across as quiet in meetings, but I'm highly engaged — I process by listening first, then writing.",
  wishKnown:
    "The culture was very meeting-heavy. I do my best work async. I should have asked about that upfront.",
  superpower: "Turning ambiguous briefs into clear, fast execution",
};

function Chip({ label, variant }: { label: string; variant: "profile" | "energize" | "drain" }) {
  return <span className={`chip chip-${variant} mr-2 mb-2`}>{label}</span>;
}

function SectionDivider() {
  return <div className="border-t border-gray-100 my-4" />;
}

interface ProfileCardProps {
  profile: ProfileData;
  preview?: boolean;
}

export default function ProfileCard({ profile, preview = false }: ProfileCardProps) {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={`card p-7 w-full ${preview ? "scale-[0.92] origin-top" : ""}`}>
      {/* Header */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
          {initials}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">{profile.name || "Your Name"}</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {profile.role || "Your Role"}
            {profile.company ? ` · ${profile.company}` : ""}
          </p>
        </div>
      </div>

      {/* Communication */}
      {profile.communication.length > 0 && (
        <>
          <SectionDivider />
          <div>
            <p className="section-label">How I Communicate</p>
            <div className="flex flex-wrap">
              {profile.communication.map((c) => <Chip key={c} label={c} variant="profile" />)}
            </div>
          </div>
        </>
      )}

      {/* Feedback */}
      {profile.feedback.length > 0 && (
        <>
          <SectionDivider />
          <div>
            <p className="section-label">Feedback Preference</p>
            <div className="flex flex-wrap">
              {profile.feedback.map((f) => <Chip key={f} label={f} variant="profile" />)}
            </div>
          </div>
        </>
      )}

      {/* Energized / Drained */}
      {(profile.energizes.length > 0 || profile.drains.length > 0) && (
        <>
          <SectionDivider />
          <div className="grid grid-cols-2 gap-4">
            {profile.energizes.length > 0 && (
              <div>
                <p className="section-label">Energized By</p>
                <div className="flex flex-wrap">
                  {profile.energizes.map((e) => <Chip key={e} label={e} variant="energize" />)}
                </div>
              </div>
            )}
            {profile.drains.length > 0 && (
              <div>
                <p className="section-label">Drained By</p>
                <div className="flex flex-wrap">
                  {profile.drains.map((d) => <Chip key={d} label={d} variant="drain" />)}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Manager / Team */}
      {(profile.managerStyle.length > 0 || profile.teamType.length > 0) && (
        <>
          <SectionDivider />
          <div className="grid grid-cols-2 gap-4">
            {profile.managerStyle.length > 0 && (
              <div>
                <p className="section-label">Ideal Manager</p>
                <div className="flex flex-wrap">
                  {profile.managerStyle.map((m) => <Chip key={m} label={m} variant="profile" />)}
                </div>
              </div>
            )}
            {profile.teamType.length > 0 && (
              <div>
                <p className="section-label">Ideal Team</p>
                <div className="flex flex-wrap">
                  {profile.teamType.map((t) => <Chip key={t} label={t} variant="profile" />)}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Work Rhythm */}
      {profile.workRhythm && (
        <>
          <SectionDivider />
          <div>
            <p className="section-label">Work Rhythm</p>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">🕐</span>
              <span className="chip chip-profile">{profile.workRhythm}</span>
            </div>
          </div>
        </>
      )}

      {/* About Me */}
      {(profile.misread || profile.wishKnown || profile.superpower) && (
        <>
          <SectionDivider />
          <div>
            <p className="section-label">About Me</p>

            {profile.misread && (
              <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-gray-800 text-sm leading-relaxed mb-3">
                &ldquo;{profile.misread}&rdquo;
              </blockquote>
            )}

            {profile.wishKnown && (
              <p className="text-sm text-gray-500 mb-3 leading-relaxed">
                <span className="font-medium text-gray-600">Wish I&apos;d known: </span>
                {profile.wishKnown}
              </p>
            )}

            {profile.superpower && (
              <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1.5 rounded-full">
                <span>✦</span>
                {profile.superpower}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
