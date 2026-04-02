"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProfileCard, { ProfileData } from "../components/ProfileCard";

// ─── Field options ────────────────────────────────────────────────────────────

const COMMUNICATION_OPTIONS = [
  "Async-first", "Direct sync", "Written", "Verbal thinker", "Over-communicator",
];
const FEEDBACK_OPTIONS = [
  "Direct & immediate", "Private & written", "In 1:1s only", "Public is fine", "Formal reviews",
];
const ENERGIZE_OPTIONS = [
  "Deep focus", "Collaboration", "Autonomy", "Variety", "Clear goals", "Fast pace", "Helping others",
];
const DRAIN_OPTIONS = [
  "Long meetings", "Ambiguity", "Micromanagement", "Context-switching", "Slow decisions", "Politics",
];
const MANAGER_OPTIONS = [
  "Coaching", "Hands-off", "Regular check-ins", "Lots of feedback", "Sponsorship", "Peer-like",
];
const TEAM_OPTIONS = [
  "Small & tight-knit", "Cross-functional", "Specialists", "High autonomy", "Collaborative", "Fast-moving",
];
const RHYTHM_OPTIONS = [
  "Standard 9–5", "Flexible hours", "Deep-work blocks", "Early bird", "Night owl", "Async-first",
];

// ─── Step progress indicator ──────────────────────────────────────────────────

function StepProgress({ current, total }: { current: number; total: number }) {
  const labels = ["Identity", "Working style", "About me"];
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {labels.map((label, i) => {
        const step = i + 1;
        const isActive = step === current;
        const isDone = step < current;
        return (
          <div key={step} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : isDone
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {isDone ? (
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <span className="text-xs font-bold">{step}</span>
              )}
              <span className="hidden sm:inline">{label}</span>
            </div>
            {i < total - 1 && <div className="w-8 h-px bg-gray-200" />}
          </div>
        );
      })}
    </div>
  );
}

// ─── Chip multi-select ────────────────────────────────────────────────────────

function ChipSelect({
  label,
  hint,
  options,
  selected,
  max,
  onChange,
}: {
  label: string;
  hint: string;
  options: string[];
  selected: string[];
  max: number;
  onChange: (val: string[]) => void;
}) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else if (selected.length < max) {
      onChange([...selected, opt]);
    }
  };

  return (
    <div>
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-sm font-semibold text-gray-800">{label}</span>
        <span className="text-xs text-gray-400">{hint}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={`chip ${selected.includes(opt) ? "chip-selected" : "chip-default"}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Textarea with counter ─────────────────────────────────────────────────────

function TextAreaField({
  label,
  placeholder,
  value,
  onChange,
  maxLength,
  required,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  maxLength: number;
  required?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <label className="text-sm font-semibold text-gray-800">{label}</label>
        {required && (
          <span className="text-xs text-red-500 font-medium">Required</span>
        )}
      </div>
      <div className="relative">
        <textarea
          className="textarea"
          rows={4}
          placeholder={placeholder}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="absolute bottom-3 right-3 text-xs text-gray-400 pointer-events-none">
          {value.length} / {maxLength}
        </span>
      </div>
    </div>
  );
}

// ─── Main form ────────────────────────────────────────────────────────────────

const EMPTY_PROFILE: ProfileData = {
  name: "",
  role: "",
  company: "",
  handle: "",
  communication: [],
  feedback: [],
  energizes: [],
  drains: [],
  managerStyle: [],
  teamType: [],
  workRhythm: "",
  misread: "",
  wishKnown: "",
  superpower: "",
};

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<ProfileData>(EMPTY_PROFILE);
  const [showPreview, setShowPreview] = useState(false);

  const update = (field: keyof ProfileData, value: ProfileData[keyof ProfileData]) => {
    setProfile((p) => ({ ...p, [field]: value }));
  };

  const autoHandle = (name: string) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleNameChange = (name: string) => {
    update("name", name);
    if (!profile.handle || profile.handle === autoHandle(profile.name)) {
      update("handle", autoHandle(name));
    }
  };

  const canProceedStep1 = profile.name.trim() && profile.role.trim() && profile.handle.trim();
  const canProceedStep2 =
    profile.communication.length > 0 &&
    profile.energizes.length > 0 &&
    profile.drains.length > 0;
  const canPublish = profile.misread.trim().length > 0;

  const handlePublish = () => {
    // Store profile in sessionStorage for the confirmation + profile pages
    sessionStorage.setItem("ww_profile", JSON.stringify(profile));
    router.push("/published");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-indigo-600 tracking-tight">
            WorkingWith
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 hidden sm:block">Step {step} of 3</span>
            {/* Mobile preview toggle */}
            <button
              className="sm:hidden text-sm text-indigo-600 font-medium"
              onClick={() => setShowPreview((p) => !p)}
            >
              {showPreview ? "← Back to form" : "Preview →"}
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full px-4 sm:px-6 py-8">
        <StepProgress current={step} total={3} />

        <div className="flex gap-8 flex-1">
          {/* Form panel */}
          <div className={`flex-1 ${showPreview ? "hidden sm:block" : "block"}`}>
            <div className="card p-6 sm:p-8">

              {/* ── Step 1: Identity ─────────────────────────── */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Your identity</h2>
                    <p className="text-sm text-gray-400">Let&apos;s start with the basics.</p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-800 block mb-2">
                      Full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="input"
                      placeholder="Alex Morgan"
                      value={profile.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-800 block mb-2">
                      Current role <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="input"
                      placeholder="Senior Product Designer"
                      value={profile.role}
                      onChange={(e) => update("role", e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-800 block mb-2">
                      Current company{" "}
                      <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <input
                      className="input"
                      placeholder="Acme Corp"
                      value={profile.company}
                      onChange={(e) => update("company", e.target.value)}
                    />
                    <p className="text-xs text-gray-400 mt-1.5">
                      Used to build company intelligence. Completely optional.
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-800 block mb-2">
                      Profile handle <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-600 focus-within:border-transparent">
                      <span className="bg-gray-50 border-r border-gray-200 px-3 py-3 text-gray-400 text-sm font-mono whitespace-nowrap">
                        workingwith.me/
                      </span>
                      <input
                        className="flex-1 px-3 py-3 text-gray-900 text-sm outline-none"
                        placeholder="alex-morgan"
                        value={profile.handle}
                        onChange={(e) =>
                          update(
                            "handle",
                            e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      className="btn-primary"
                      disabled={!canProceedStep1}
                      onClick={() => setStep(2)}
                      style={{ opacity: canProceedStep1 ? 1 : 0.5 }}
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {/* ── Step 2: Working Style ─────────────────────── */}
              {step === 2 && (
                <div className="space-y-7">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">How you work</h2>
                    <p className="text-sm text-gray-400">
                      Select the options that feel most true to you.
                    </p>
                  </div>

                  <ChipSelect
                    label="How I communicate"
                    hint="(pick 1–2)"
                    options={COMMUNICATION_OPTIONS}
                    selected={profile.communication}
                    max={2}
                    onChange={(v) => update("communication", v)}
                  />
                  <ChipSelect
                    label="How I like to receive feedback"
                    hint="(pick 1–2)"
                    options={FEEDBACK_OPTIONS}
                    selected={profile.feedback}
                    max={2}
                    onChange={(v) => update("feedback", v)}
                  />
                  <ChipSelect
                    label="What energizes me at work"
                    hint="(pick 2–3)"
                    options={ENERGIZE_OPTIONS}
                    selected={profile.energizes}
                    max={3}
                    onChange={(v) => update("energizes", v)}
                  />
                  <ChipSelect
                    label="What drains my energy"
                    hint="(pick 2–3)"
                    options={DRAIN_OPTIONS}
                    selected={profile.drains}
                    max={3}
                    onChange={(v) => update("drains", v)}
                  />
                  <ChipSelect
                    label="My ideal manager style"
                    hint="(pick 1–2)"
                    options={MANAGER_OPTIONS}
                    selected={profile.managerStyle}
                    max={2}
                    onChange={(v) => update("managerStyle", v)}
                  />
                  <ChipSelect
                    label="My ideal team type"
                    hint="(pick 1–2)"
                    options={TEAM_OPTIONS}
                    selected={profile.teamType}
                    max={2}
                    onChange={(v) => update("teamType", v)}
                  />
                  <ChipSelect
                    label="My work rhythm"
                    hint="(pick 1)"
                    options={RHYTHM_OPTIONS}
                    selected={profile.workRhythm ? [profile.workRhythm] : []}
                    max={1}
                    onChange={(v) => update("workRhythm", v[0] ?? "")}
                  />

                  <div className="flex justify-between pt-2">
                    <button className="btn-ghost" onClick={() => setStep(1)}>
                      ← Back
                    </button>
                    <button
                      className="btn-primary"
                      disabled={!canProceedStep2}
                      onClick={() => setStep(3)}
                      style={{ opacity: canProceedStep2 ? 1 : 0.5 }}
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {/* ── Step 3: About Me ──────────────────────────── */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">About you</h2>
                    <p className="text-sm text-gray-400">
                      The most important part. Be honest — this is what makes your profile memorable.
                    </p>
                  </div>

                  <TextAreaField
                    label="The one thing people misread about me"
                    placeholder="e.g., I come across as quiet in meetings, but I'm highly engaged — I process by listening first, then writing."
                    value={profile.misread}
                    onChange={(v) => update("misread", v)}
                    maxLength={180}
                    required
                  />

                  <TextAreaField
                    label="What I wish I'd known before joining my last company"
                    placeholder="e.g., The culture was very meeting-heavy. I do my best work async. I should have asked about that upfront."
                    value={profile.wishKnown ?? ""}
                    onChange={(v) => update("wishKnown", v)}
                    maxLength={180}
                  />

                  <div>
                    <label className="text-sm font-semibold text-gray-800 block mb-2">
                      My working superpower{" "}
                      <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        className="input pr-16"
                        placeholder="e.g., Turning ambiguous briefs into clear, fast execution"
                        value={profile.superpower ?? ""}
                        maxLength={120}
                        onChange={(e) => update("superpower", e.target.value)}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">
                        {(profile.superpower ?? "").length} / 120
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between pt-2">
                    <button className="btn-ghost" onClick={() => setStep(2)}>
                      ← Back
                    </button>
                    <button
                      className="btn-primary"
                      disabled={!canPublish}
                      onClick={handlePublish}
                      style={{ opacity: canPublish ? 1 : 0.5 }}
                    >
                      Publish my profile →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Live preview panel — desktop only */}
          <div
            className={`w-80 flex-shrink-0 ${
              showPreview ? "block" : "hidden"
            } sm:block`}
          >
            <div className="sticky top-24">
              <p className="section-label mb-3 text-center">Your profile preview</p>
              <ProfileCard profile={profile} preview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
