# Google Stitch Prompt — WorkingWith MVP

> Copy everything below the horizontal rule and paste directly into Google Stitch.

---

## PRODUCT OVERVIEW

**Product name:** WorkingWith  
**Tagline:** "Share how you work. Not just what you've done."

WorkingWith is a web app where professionals create a structured, shareable
"working-style profile" — a clean one-page card that tells teammates, managers,
and interviewers how they communicate, what energizes them, what drains them,
and what they wish people knew about working with them.

It is NOT a resume. It is NOT a review platform. It is a professional
self-disclosure tool built for onboarding, team alignment, and career navigation.

---

## TARGET USER

- Knowledge worker, IC to senior IC level (software, design, product, marketing)
- Age 25–40
- Currently starting a new job, joining a new team, or actively interviewing
- Familiar with Notion, Linear, Loom — design-aware, productivity-native

---

## DESIGN STYLE

- **Tone:** Warm, approachable, professional. NOT cold or corporate.
- **Style references:** Linear (precision + whitespace), Notion (utility-first),
  Loom (friendly modern), Superhuman (clean form UX)
- **NOT:** Enterprise SaaS, stock-photo HR tools, Glassdoor-style review UIs
- **Layout:** Generous whitespace, soft shadows, rounded corners, calm hierarchy
- **Device:** Mobile-first — must look excellent on iPhone and desktop

---

## DESIGN SYSTEM

**Typography:**
- Headings: Inter SemiBold (600) / Bold (700)
- Body: Inter Regular (400) / Medium (500)
- Monospace accents (URLs, handles): JetBrains Mono Regular

**Color palette:**
```
--primary:     #4F46E5   (indigo-600)    CTAs, active chips, links
--primary-lt:  #EEF2FF   (indigo-50)     chip backgrounds, section fills
--surface:     #FFFFFF                   card backgrounds
--bg:          #F9FAFB   (gray-50)       page canvas
--border:      #E5E7EB   (gray-200)      cards and input borders
--text-1:      #111827   (gray-900)      headings, primary text
--text-2:      #6B7280   (gray-500)      labels, secondary copy
--success:     #10B981   (emerald-500)   publish / "live" state
--energize:    #D1FAE5   (emerald-100)   "energized by" chip fill
--drain:       #FEE2E2   (red-100)       "drained by" chip fill
```

**Spacing:** 4px base unit. Cards: 28px padding. Form field gap: 16px. Section gap: 24px.

**Border radius:** 16px cards · 8px inputs/buttons · 999px chip pills · 50% avatars

**Shadows:** Card: `0 2px 8px rgba(0,0,0,0.06)` · Lifted: `0 4px 16px rgba(0,0,0,0.10)`

---

## SCREENS TO DESIGN — GENERATE ALL 5

Please produce desktop (1440px) and mobile (390px) variants for every screen.

---

### SCREEN 1 — LANDING PAGE

**Page structure top to bottom:**

**Navigation bar (sticky, white bg, bottom border gray-200):**
- Left: "WorkingWith" wordmark in Inter Bold, indigo-600
- Right: "Sign in" ghost link + "Create profile →" filled indigo button, 40px height

**Hero section (full viewport height, white bg, vertically centered content):**
- Large centered H1 in Inter Bold 52px, two lines, tight leading:
  > "Share how you work.  
  >  Not just what you've done."
- Subheadline in Inter Regular 18px, gray-500, centered, max-width 520px:
  > "A structured working-style profile you can share with new teams,
  >  managers, and interviewers. The professional layer LinkedIn forgot to build."
- Primary CTA button: "Create your profile — free →" — large pill, indigo-600,
  height 52px, border-radius 999px, Inter SemiBold 16px
- Subtext below button: "Takes 10 minutes. No credit card." — 13px gray-400
- Below button: a preview of a sample ProfileCard (see Screen 3), shown at 85% scale,
  floating with soft drop shadow, tilted 2° clockwise, cropped at 65% height

**"How it works" section (gray-50 bg, 80px vertical padding):**
- Section eyebrow label: "HOW IT WORKS" — 11px, gray-400, uppercase, centered
- 3 columns with icons, titles, and descriptions:
  - ① "Answer 15 questions" — Fill out a structured form about how you work, your preferences, and what makes you thrive
  - ② "Get a shareable profile" — Your profile lives at yourname.workingwith.me — clean, professional, always available
  - ③ "Share anywhere" — Share with new teammates, your manager, in an interview, or on LinkedIn
- Each column: number badge (indigo circle) + bold title + body text

**"See an example" section (white bg):**
- Section title: "See what a profile looks like" — Inter Bold 28px, centered
- Subtitle: "This is Alex's profile. She just started a new job." — gray-500
- Full-width embedded sample ProfileCard (see Screen 3), max-width 640px, centered
- Button below: "Create yours like this →" — outlined indigo button

**Footer (gray-50 bg):**
- WorkingWith wordmark + tagline left
- Links: Privacy · Terms · About
- Trust note: "Your data is yours. Export or delete anytime."

---

### SCREEN 2 — PROFILE CREATION FORM (3-step wizard)

**Desktop layout:** Left panel 55% (form) + Right panel 45% (live preview, gray-50 bg)  
**Mobile layout:** Single column. "Form" / "Preview" tab toggle at top.

**Persistent header (all 3 steps):**
- WorkingWith logo top-left
- Step progress indicator centered: 3 pills in a row
  - Active pill: indigo-600 bg, white text, "1 · Identity"
  - Upcoming pills: gray-100 bg, gray-400 text
  - Completed pills: indigo-100 bg, indigo-700 text + checkmark icon
- Step subtitle below: "Step 1 of 3 — Identity"

---

**STEP 1 — Identity (left form panel):**

Form fields, stacked with 16px gap:

1. **"Your full name" *** — large text input, height 48px, placeholder "Alex Morgan"
2. **"Your current role" *** — text input, placeholder "Senior Product Designer"
3. **"Current company (optional)"** — text input, placeholder "Acme Corp"
   - Helper text below in gray-400 12px: "Used to build company intelligence. Completely optional."
4. **"Profile photo (optional)"** — circular upload target, 72px diameter
   - Default state: initials monogram, indigo-600 bg, white text ("AM")
   - Upload state: circular cropped photo preview
   - "Upload photo" link below in indigo-600 12px
5. **"Your profile handle" *** — text input with prefix label
   - Prefix: "workingwith.me/" in gray-400, monospace font, left-aligned inside input
   - Value: auto-populated from name, editable
   - Example value: "alex-morgan"

Primary button bottom right: "Continue →" — filled indigo, 48px height

---

**STEP 2 — Working Style (left form panel):**

7 chip-select fields. Each field formatted as:
- Section label in Inter SemiBold 14px, gray-800: e.g., "How I communicate"
- Pick count guide in gray-400 12px: e.g., "(pick 1–2)"
- Row of chips wrapping naturally, 8px gap

**Chip default state:** white bg · gray-200 border · gray-700 text · 36px height · 999px radius  
**Chip selected state:** indigo-600 bg · indigo-600 border · white text

The 7 fields with their chip options:

1. **"How I communicate"** (pick 1–2)  
   Chips: Async-first · Direct sync · Written · Verbal thinker · Over-communicator

2. **"How I like to receive feedback"** (pick 1–2)  
   Chips: Direct & immediate · Private & written · In 1:1s only · Public is fine · Formal reviews

3. **"What energizes me at work"** (pick 2–3)  
   Chips: Deep focus · Collaboration · Autonomy · Variety · Clear goals · Fast pace · Helping others

4. **"What drains my energy"** (pick 2–3)  
   Chips: Long meetings · Ambiguity · Micromanagement · Context-switching · Slow decisions · Politics

5. **"My ideal manager style"** (pick 1–2)  
   Chips: Coaching · Hands-off · Regular check-ins · Lots of feedback · Sponsorship · Peer-like

6. **"My ideal team type"** (pick 1–2)  
   Chips: Small & tight-knit · Cross-functional · Specialists · High autonomy · Collaborative · Fast-moving

7. **"My work rhythm"** (pick 1)  
   Chips: Standard 9–5 · Flexible hours · Deep-work blocks · Early bird · Night owl · Async-first

Navigation: "← Back" ghost button left · "Continue →" filled indigo button right

---

**STEP 3 — About Me (left form panel):**

3 text input fields with character counters:

1. **"The one thing people misread about me" *** — REQUIRED
   - Tall textarea (4 rows), max 180 characters
   - Character counter bottom-right: "143 / 180" in gray-400
   - Required indicator: red asterisk + "Required" in red-500 below label
   - Placeholder: "e.g., I come across as quiet in meetings, but I'm highly engaged — I process by listening first, then writing."

2. **"What I wish I'd known before joining my last company"** — optional
   - Tall textarea (4 rows), max 180 characters
   - Placeholder: "e.g., The culture was very meeting-heavy. I do my best work async. I should have asked about that upfront."

3. **"My working superpower"** — optional
   - Single-line input, max 120 characters
   - Placeholder: "e.g., Turning ambiguous briefs into clear, fast execution"

Navigation: "← Back" ghost button · "Publish my profile →" filled indigo button (large, prominent)

---

**RIGHT PANEL — Live Preview (desktop only, appears on all 3 steps):**
- Panel header: "Your profile preview" — Inter Medium 13px, gray-400, uppercase
- Shows ProfileCard (see Screen 3) rendered from live form input
- Fields not yet filled: gentle skeleton loaders (gray-100 animated pulse)
- Card scaled to fit panel, centered, with soft shadow
- Panel bg: gray-50, left border: 1px solid gray-200

---

### SCREEN 3 — PUBLIC PROFILE CARD (shared view)

**Layout:** gray-50 page bg, ProfileCard centered max-width 640px, 48px vertical padding.

**Top navigation:**
- "WorkingWith" logo left (small, wordmark only)
- "Create yours — free →" small indigo button right

---

**ProfileCard component (white card, 16px radius, shadow):**

**Card header:**
- Avatar left: 64px circle, indigo-600 bg, white initials "AM" — or actual photo
- Right of avatar:
  - Name: "Alex Morgan" — Inter Bold 22px, gray-900
  - Role + company: "Senior Product Designer · Acme Corp" — Inter Medium 14px, gray-500
- Top-right of card: small share icon button (↗) — gray-400, hover indigo-600

**Card divider** (1px gray-100) below header

**SectionBlocks — 6 sections, separated by 1px gray-100 dividers:**

Each section:
- Label: 11px · weight 600 · letter-spacing 0.08em · gray-400 · ALL CAPS
- Content: chips or text, 8px below label

**Section 1: "HOW I COMMUNICATE"**
- Chips with indigo-50 bg, indigo-700 text: [Async-first] [Written]

**Section 2: "FEEDBACK PREFERENCE"**
- Chip: [Private & written]

**Section 3: Two-column layout**
- Left column label: "ENERGIZED BY"
  - Chips with emerald-100 bg, emerald-800 text: [Deep focus] [Autonomy] [Clear goals]
- Right column label: "DRAINED BY"
  - Chips with red-100 bg, red-800 text: [Long meetings] [Ambiguity]

**Section 4: Two-column layout**
- Left column label: "IDEAL MANAGER"
  - Chip: [Coaching]
- Right column label: "IDEAL TEAM"
  - Chips: [Cross-functional] [High autonomy]

**Section 5: "WORK RHYTHM"**
- Small clock icon (🕐) + chip: [Deep-work blocks]

**Section 6: "ABOUT ME"** (taller section, given more visual weight)
- Block quote (leftmost quote):
  - 3px indigo-600 left border
  - 16px left padding
  - Italic Inter 15px gray-800:
    > "I come across as quiet in meetings, but I'm highly engaged — I process by listening first, then writing."
- Secondary text below (gray-500 13px):
  "Wish I'd known: The culture was meeting-heavy. I do my best work async."
- Superpower badge at bottom:
  - ✦ prefix, emerald-100 bg, emerald-800 text, pill shape, Inter SemiBold 13px:
    "Turning ambiguous briefs into clear, fast execution"

---

**Share bar (below card, centered):**

4 buttons in a row (bordered cards, icon + label, hover indigo-50 bg):
- 📋 Copy link
- 💼 Share on LinkedIn
- 💬 Share in Slack
- ✉️ Email

On mobile: 2×2 grid

---

**Sticky footer CTA (fixed bottom, white bg, top border gray-100):**
- Left: "Made with WorkingWith" — gray-400 13px
- Right: "Create your profile — free →" — indigo filled button, small

---

### SCREEN 4 — PUBLISH CONFIRMATION

**Layout:** Centered max-width 520px, vertically centered on page.

**Content top to bottom:**

1. Large animated success icon:
   - 56px circle, emerald-500 bg, white checkmark
   - Slight scale animation (100% → 110% → 100%) on appear

2. Heading: "Your profile is live!" — Inter Bold 28px, gray-900, centered

3. Body text: "Share it with your team, manager, or in your next interview." — gray-500, centered

4. **URL copy field:**
   - Full-width input (read-only, gray-50 bg)
   - Value: "workingwith.me/alex-morgan" in JetBrains Mono 14px
   - Right side: "Copy link" button (indigo filled, 40px height)
   - Helper text below: "Anyone with this link can view your profile." — gray-400 12px

5. **"Share it now" label** — Inter SemiBold 14px, gray-700, 24px above buttons

6. **3 share cards** (horizontal row, equal width, bordered):
   - Each: icon (24px) + bold label + light description
   - [💬 Share in Slack — "Paste in any channel"]
   - [💼 Post on LinkedIn — "Announce your new role"]
   - [✉️ Send via email — "To your manager or team"]
   - Hover state: indigo-50 bg, indigo border

7. **Divider** with "or" label centered

8. **"Invite your team" section:**
   - Label: "Invite your team to create theirs" — Inter Medium 15px, gray-700
   - Row: email input (flex-grow) + "Send invite" button (indigo outlined)
   - Helper: "They'll get a link to create their own profile." — gray-400 12px

9. **Bottom links row:**
   - "← Edit my profile" ghost link · "View my profile →" indigo text link

---

### SCREEN 5 — 404 / EMPTY STATE

**Layout:** Full page, centered both axes.

**Content:**

1. Illustration: simple, friendly line-art style
   - Empty clipboard with a question mark, or a small figure looking confused
   - Indigo-600 primary stroke color
   - 120px wide

2. Heading: "This profile doesn't exist yet." — Inter Bold 24px, gray-900

3. Body text (gray-500, centered, max-width 360px):
   "The person you're looking for hasn't created their WorkingWith profile yet
   — or this link might be wrong."

4. Primary CTA: "Create your own profile →" — indigo filled button, pill shape, 48px height

5. Secondary: "← Go back" — gray-400 small text link

---

## COMPONENT SUMMARY

| Component          | Description                                                            |
|--------------------|------------------------------------------------------------------------|
| ChipSelector       | Multi-select pill chip. Default: white/gray-200. Selected: indigo-600. |
| SectionBlock       | Labeled section inside ProfileCard. ALL CAPS 11px label + content.    |
| ProfileCard        | White 16px-radius card, shadow, 28px padding, max 640px.              |
| StepProgress       | 3-pill progress bar. Active indigo, done indigo-100, upcoming gray.   |
| ShareBar           | 4 share buttons. Icon + label. Hover indigo-50. Mobile: 2×2 grid.    |
| StickyFooterCTA    | Fixed bottom strip. "Made with WorkingWith" + "Create yours" button.  |
| TextAreaField      | Textarea with char counter. Focus border indigo-600.                  |
| AvatarMonogram     | 64px circle. Photo or initials monogram. Indigo-600 bg.               |
| URLCopyField       | Read-only input with monospace URL + copy button.                     |

---

## MOBILE REQUIREMENTS

All screens must render cleanly at **390px width** (iPhone 14 viewport).

Specific mobile behaviors:
- Form: single column, chips wrap to multiple rows, full-width inputs
- ProfileCard: full-width with 16px horizontal padding
- Share bar on Screen 3: 2×2 grid instead of 4 in a row
- Sticky CTA footer stays fixed at viewport bottom on Screen 3
- Step 2 form: chips remain pill-shaped but wrap freely
- Live preview panel (Step 2 desktop) collapses to a "Preview" tab toggle on mobile
- Screen 4 share cards: stack vertically (3 rows)
- No horizontal scroll on any screen

---

## FINAL NOTES FOR STITCH

Please generate high-fidelity UI mockups for all 5 screens.

For each screen: desktop (1440px) + mobile (390px) layout.

Tone: Consumer-grade product for thoughtful professionals — warm, precise,
and modern. Not enterprise. Not HR software. Think Notion meets Linear meets
a personal website you'd actually want to share.

The ProfileCard (Screen 3) is the hero of this product. Make it beautiful
enough that someone would be proud to share their URL in a Slack message
or a job interview.
