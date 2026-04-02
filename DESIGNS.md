# WorkingWith — MVP Design Spec

> Working-style profile product. Structured, shareable, portable.
> This document covers all 5 MVP screens: layouts, fields, flows,
> design system, and component inventory.

---

## Product Summary

WorkingWith is a structured "how I work" profile for professionals.
Users fill out a 15-field form about their working style and get a
clean, shareable profile page. The public profile aggregates quietly
into company intelligence. MVP is the individual profile only.

---

## Design System

### Typography

| Role       | Font             | Weight | Size       |
|------------|------------------|--------|------------|
| Heading 1  | Inter            | 700    | 48–56px    |
| Heading 2  | Inter            | 700    | 28–32px    |
| Heading 3  | Inter            | 600    | 20–24px    |
| Body       | Inter            | 400    | 15–16px    |
| Label      | Inter            | 600    | 11px       |
| Monospace  | JetBrains Mono   | 400    | 14px       |

### Color Palette

```
Token          Hex       Tailwind       Usage
--primary      #4F46E5   indigo-600     CTAs, active chips, links
--primary-lt   #EEF2FF   indigo-50      chip fills, section backgrounds
--surface      #FFFFFF                  card backgrounds
--bg           #F9FAFB   gray-50        page canvas
--border       #E5E7EB   gray-200       card/input borders
--text-1       #111827   gray-900       headings, primary text
--text-2       #6B7280   gray-500       labels, secondary text
--success      #10B981   emerald-500    publish/live states
--energize     #D1FAE5   emerald-100    "energized by" chip fill
--drain        #FEE2E2   red-100        "drained by" chip fill
```

### Spacing

- Base unit: 4px
- Card padding: 28px
- Form field gap: 16px
- Section gap: 24px
- Page horizontal padding: 24px (mobile) / 48px (desktop)

### Border Radius

```
Cards:          16px
Inputs/buttons: 8px
Chip pills:     999px (fully rounded)
Avatars:        50% (circular)
```

### Shadows

```
Card:    0 2px 8px rgba(0,0,0,0.06)
Lifted:  0 4px 16px rgba(0,0,0,0.10)
```

---

## Component Inventory

### `ChipSelector`
Multi-select answer chip. Used for all 7 working-style fields.

```
States:
  Default:  bg #FFFFFF · border #E5E7EB · text #374151 · hover bg #F9FAFB
  Selected: bg #4F46E5 · border #4F46E5 · text #FFFFFF

Sizing:  height 36px · padding 0 14px · border-radius 999px · font-size 14px
Gap:     8px between chips · row wraps naturally
```

### `SectionBlock`
Labeled card section inside the ProfileCard.

```
Label:   11px · weight 600 · letter-spacing 0.08em · #9CA3AF · UPPERCASE
Content: chips or free text below label
Divider: 1px solid #F3F4F6 between sections
```

### `ProfileCard`
The main shareable artifact.

```
background:    #FFFFFF
border:        1px solid #E5E7EB
border-radius: 16px
padding:       28px
box-shadow:    0 2px 8px rgba(0,0,0,0.06)
max-width:     640px
```

### `StepProgress`
3-step progress indicator shown during form.

```
Active:    indigo-600 bg · white text · 28px height pill
Completed: indigo-100 bg · indigo-600 text · checkmark icon
Upcoming:  gray-100 bg · gray-400 text
```

### `ShareBar`
Row of share action buttons below the public profile.

```
Buttons:   Copy link · Share on LinkedIn · Share in Slack · Email
Style:     border gray-200 · rounded-lg · icon + label · hover indigo-50
Mobile:    2×2 grid
```

### `StickyFooterCTA`
Fixed bottom banner on the public profile view.

```
Left:  "Made with WorkingWith"
Right: "Create your profile — free →"  (indigo button)
```

### `TextAreaField`
Free-text input with character counter.

```
Border:         1px solid #E5E7EB · focus indigo-600
Border-radius:  8px
Char counter:   bottom-right · gray-400 · e.g. "143 / 180"
Required badge: red asterisk + "Required" in red-500
```

---

## Form Fields Reference

### Step 1 — Identity (5 fields)

| Field              | Type        | Required | Notes                          |
|--------------------|-------------|----------|--------------------------------|
| Full name          | text input  | yes      | Large, prominent               |
| Current role       | text input  | yes      | e.g. "Senior Product Designer" |
| Current company    | text input  | no       | Seeds company layer later      |
| Profile photo      | file upload | no       | Circular crop, shows initials if blank |
| Profile handle     | text input  | yes      | Prefix: "workingwith.me/"      |

### Step 2 — Working Style (7 chip fields)

| Field                      | Pick  | Options                                                                 |
|----------------------------|-------|-------------------------------------------------------------------------|
| How I communicate          | 1–2   | Async-first · Direct sync · Written · Verbal thinker · Over-communicator |
| How I like feedback        | 1–2   | Direct & immediate · Private & written · In 1:1s only · Public is fine · Formal reviews |
| What energizes me          | 2–3   | Deep focus · Collaboration · Autonomy · Variety · Clear goals · Fast pace · Helping others |
| What drains me             | 2–3   | Long meetings · Ambiguity · Micromanagement · Context-switching · Slow decisions · Politics |
| My ideal manager style     | 1–2   | Coaching · Hands-off · Regular check-ins · Lots of feedback · Sponsorship · Peer-like |
| My ideal team type         | 1–2   | Small & tight-knit · Cross-functional · Specialists · High autonomy · Collaborative · Fast-moving |
| My work rhythm             | 1     | Standard 9–5 · Flexible hours · Deep-work blocks · Early bird · Night owl · Async-first |

### Step 3 — Deep Context (3 text fields)

| Field                            | Max chars | Required | Notes                   |
|----------------------------------|-----------|----------|-------------------------|
| One thing people misread about me | 180      | YES      | Most important field    |
| What I wish I'd known before joining | 180   | no       | Seeds company layer     |
| My working superpower            | 120       | no       |                         |

---

## Screen 1 — Landing Page

**Layout:** Full-width, centered content max 960px.

```
┌─────────────────────────────────────────────────────────────────┐
│  [WorkingWith logo]                  [Sign in]  [Create profile]│
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│         Share how you work.                                      │
│         Not just what you've done.                               │
│                                                                  │
│    A structured working-style profile you can share with         │
│    new teams, managers, and interviewers. The layer              │
│    LinkedIn forgot to build.                                     │
│                                                                  │
│         [ Create your profile — free  →  ]                      │
│           Takes 10 minutes. No credit card.                      │
│                                                                  │
│    ╔═══════════════════════════════════════╗                     │
│    ║  [Sample ProfileCard — top 60%,       ║                     │
│    ║   soft shadow, 2° tilt]               ║                     │
│    ╚═══════════════════════════════════════╝                     │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  HOW IT WORKS                    (gray-50 bg)                    │
│                                                                  │
│  ① Answer 15          ② Get a shareable      ③ Share with your  │
│    questions about       profile page at        team, manager,  │
│    how you work          yourname.work...       or interviewer  │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  SEE AN EXAMPLE                                                  │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  [Full ProfileCard — Alex Morgan, Senior Designer]        │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│         [ Create yours like this →  ]                           │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  WorkingWith · Privacy · Terms · About                           │
│  "Your data is yours. Export or delete anytime."                 │
└─────────────────────────────────────────────────────────────────┘
```

**Mobile (390px):** Stack everything single-column. Sample ProfileCard
goes full-width below CTA button. How-it-works becomes 3-row stacked list.

---

## Screen 2 — Profile Creation Form

**Layout (desktop):** Left 55% = form. Right 45% = live preview panel.
**Layout (mobile):** Single column. "Preview" tab toggle at top.

```
┌─────────────────────────────────────────────────────────────────┐
│  [Logo]                                                          │
│  ●━━━━━━━━○━━━━━━━━○   Step 1 of 3 — Identity                   │
├───────────────────────────────────┬─────────────────────────────┤
│  FORM (55%)                       │  LIVE PREVIEW (45%)          │
│                                   │                              │
│  STEP 1 — IDENTITY                │  ┌──────────────────────┐   │
│                                   │  │  Your profile        │   │
│  Full name *                      │  │  preview             │   │
│  ┌─────────────────────────────┐  │  │                      │   │
│  │  Alex Morgan                │  │  │  [Skeleton loader    │   │
│  └─────────────────────────────┘  │  │   as form fills in]  │   │
│                                   │  │                      │   │
│  Current role *                   │  │  ██ Alex Morgan      │   │
│  ┌─────────────────────────────┐  │  │  ░░ Senior Designer  │   │
│  │  Senior Product Designer    │  │  │                      │   │
│  └─────────────────────────────┘  │  │  HOW I COMMUNICATE   │   │
│                                   │  │  [skeleton chips]    │   │
│  Current company (optional)       │  │                      │   │
│  ┌─────────────────────────────┐  │  └──────────────────────┘   │
│  │  Acme Corp                  │  │                              │
│  └─────────────────────────────┘  │                              │
│                                   │                              │
│  Profile photo (optional)         │                              │
│  ┌───────┐                        │                              │
│  │  AM   │  [Upload photo]        │                              │
│  └───────┘                        │                              │
│                                   │                              │
│  Your handle *                    │                              │
│  workingwith.me/ [alex-morgan   ] │                              │
│                                   │                              │
│              [ Continue → ]       │                              │
├───────────────────────────────────┴─────────────────────────────┤

  STEP 2 — WORKING STYLE

  How I communicate     (pick 1–2)
  [Async-first ✓] [Direct sync] [Written ✓] [Verbal thinker] [Over-communicator]

  How I like to receive feedback     (pick 1–2)
  [Direct & immediate] [Private & written ✓] [In 1:1s only] [Public is fine] [Formal reviews]

  What energizes me     (pick 2–3)
  [Deep focus ✓] [Collaboration] [Autonomy ✓] [Variety] [Clear goals ✓] [Fast pace] [Helping others]

  What drains me     (pick 2–3)
  [Long meetings ✓] [Ambiguity ✓] [Micromanagement] [Context-switching] [Slow decisions] [Politics]

  My ideal manager style     (pick 1–2)
  [Coaching ✓] [Hands-off] [Regular check-ins] [Lots of feedback] [Sponsorship] [Peer-like]

  My ideal team type     (pick 1–2)
  [Small & tight-knit] [Cross-functional ✓] [Specialists] [High autonomy ✓] [Collaborative] [Fast-moving]

  My work rhythm     (pick 1)
  [Standard 9–5] [Flexible hours] [Deep-work blocks ✓] [Early bird] [Night owl] [Async-first]

  [ ← Back ]                                           [ Continue → ]


  STEP 3 — ABOUT ME

  The one thing people misread about me *
  ┌──────────────────────────────────────────────────────────────┐
  │  I come across as quiet in meetings, but I'm highly          │
  │  engaged — I process by listening first, then writing.       │
  │                                                   143 / 180  │
  └──────────────────────────────────────────────────────────────┘

  What I wish I'd known before joining my last company
  ┌──────────────────────────────────────────────────────────────┐
  │  The culture was meeting-heavy. I do my best work async.     │
  │  I should have asked about that upfront.          98 / 180   │
  └──────────────────────────────────────────────────────────────┘

  My working superpower
  ┌──────────────────────────────────────────────────────────────┐
  │  Turning ambiguous briefs into clear, fast execution  52/120 │
  └──────────────────────────────────────────────────────────────┘

  [ ← Back ]                               [ Publish my profile → ]
└─────────────────────────────────────────────────────────────────┘
```

---

## Screen 3 — Public Profile Card

**Layout:** Centered max 640px on gray-50 page.
This is the primary shareable artifact.

```
┌─────────────────────────────────────────────────────────────────┐
│  [WorkingWith logo]               [Create yours — free →]        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                                               [share ↗] │    │
│  │  ┌────┐  Alex Morgan                                    │    │
│  │  │ AM │  Senior Product Designer · Acme Corp            │    │
│  │  └────┘                                                 │    │
│  │  ─────────────────────────────────────────────────────  │    │
│  │  HOW I COMMUNICATE                                      │    │
│  │  [Async-first] [Written]                                │    │
│  │  ─────────────────────────────────────────────────────  │    │
│  │  FEEDBACK PREFERENCE                                    │    │
│  │  [Private & written]                                    │    │
│  │  ─────────────────────────────────────────────────────  │    │
│  │  ENERGIZED BY                    DRAINED BY             │    │
│  │  [Deep focus]  [Autonomy]        [Long meetings]        │    │
│  │  [Clear goals]                   [Ambiguity]            │    │
│  │  ─────────────────────────────────────────────────────  │    │
│  │  IDEAL MANAGER                   IDEAL TEAM             │    │
│  │  [Coaching]                      [Cross-functional]     │    │
│  │                                  [High autonomy]        │    │
│  │  ─────────────────────────────────────────────────────  │    │
│  │  WORK RHYTHM                                            │    │
│  │  🕐 [Deep-work blocks]                                  │    │
│  │  ─────────────────────────────────────────────────────  │    │
│  │  ABOUT ME                                               │    │
│  │                                                         │    │
│  │  ▌ "I come across as quiet in meetings, but I'm        │    │
│  │    highly engaged — I process by listening first,      │    │
│  │    then writing."                                       │    │
│  │                                                         │    │
│  │  Wish I'd known: The culture was meeting-heavy. I do   │    │
│  │  my best work async. I should have asked upfront.      │    │
│  │                                                         │    │
│  │  ✦ Turning ambiguous briefs into clear, fast execution │    │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────┐  │
│  │📋 Copy   │ │💼 LinkedIn   │ │💬 Slack      │ │✉️ Email  │  │
│  └──────────┘ └──────────────┘ └──────────────┘ └──────────┘  │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  Made with WorkingWith          [Create your profile — free →]  │
└─────────────────────────────────────────────────────────────────┘
```

**Section chip colors:**
- "Energized by" chips: `bg #D1FAE5` (emerald-100), text `#065F46`
- "Drained by" chips: `bg #FEE2E2` (red-100), text `#991B1B`
- All other chips: `bg #EEF2FF` (indigo-50), text `#3730A3`

**"About me" block quote:**
- Left border: 3px solid `#4F46E5`
- Text: italic, gray-800
- Padding-left: 16px

**Superpower badge:**
- `✦` prefix, `bg #D1FAE5`, `text #065F46`, pill shape, bold

---

## Screen 4 — Publish Confirmation

**Layout:** Centered max 560px, vertically centered.

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│                    ╔═════════════╗                               │
│                    ║      ✓      ║  ← emerald-500 circle        │
│                    ╚═════════════╝                               │
│                                                                  │
│                Your profile is live!                             │
│                                                                  │
│      Share it with your team, manager, or in your               │
│      next interview.                                             │
│                                                                  │
│  ┌────────────────────────────────────────┬───────────────┐     │
│  │  workingwith.me/alex-morgan            │  Copy link ✓  │     │
│  └────────────────────────────────────────┴───────────────┘     │
│  Anyone with this link can view your profile.                    │
│                                                                  │
│  Share it now                                                    │
│  ┌─────────────────┐ ┌─────────────────┐ ┌──────────────────┐  │
│  │  💬 Share in    │ │  💼 Post on     │ │  ✉️ Send via    │  │
│  │     Slack       │ │     LinkedIn    │ │     email       │  │
│  └─────────────────┘ └─────────────────┘ └──────────────────┘  │
│                                                                  │
│  ──────────────────── or ────────────────────                    │
│                                                                  │
│  Invite your team to create theirs                               │
│  ┌─────────────────────────────────────┐ ┌─────────────────┐   │
│  │  teammate@company.com               │ │  Send invite    │   │
│  └─────────────────────────────────────┘ └─────────────────┘   │
│                                                                  │
│           ← Edit my profile    View my profile →                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Screen 5 — 404 / Empty State

**Layout:** Full page, centered vertically and horizontally.

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│                   [line-art illustration:                        │
│                    empty clipboard + question mark]              │
│                                                                  │
│              This profile doesn't exist yet.                     │
│                                                                  │
│      The person you're looking for hasn't created their          │
│      WorkingWith profile yet — or this link might be wrong.      │
│                                                                  │
│              [ Create your own profile → ]                       │
│                                                                  │
│                    ← Go back                                     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## User Flow Diagram

```
Homepage
   │
   └──► [Create profile CTA]
              │
              ▼
        Step 1: Identity
              │
              ▼
        Step 2: Working Style  ──► Live preview updates
              │
              ▼
        Step 3: About Me
              │
              ▼
        Publish Confirmation
          │           │
          │           └──► Share link → Viewer sees Profile Card
          │                                      │
          │                              [Create yours CTA]
          │                                      │
          └──────────────────────────────────────┘
                       (loop)
```

---

## Responsive Breakpoints

| Breakpoint | Behavior                                                       |
|------------|----------------------------------------------------------------|
| ≥1024px    | Form + live preview side by side (55/45 split)                |
| 768–1023px | Form full width, live preview collapses to "Preview" tab      |
| <768px     | Single column, all stacked, share bar becomes 2×2 grid        |

---

## What Is NOT in MVP

The following are explicitly excluded from MVP:

- Company intelligence / aggregate company pages
- Recruiter browse / candidate discovery
- Employer claim or admin dashboard
- AI-powered fit scoring or matching
- Direct messaging between users
- Anonymous mode
- Salary or compensation data
- Mobile native app
- Browser extension
- ATS / HRIS integrations
- Payment or premium tier
