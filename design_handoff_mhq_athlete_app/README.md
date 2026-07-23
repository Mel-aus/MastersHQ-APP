# Handoff: MHQ Athlete App

## Overview
A mobile app for MastersHQ (mastershq.com.au) athletes (masters CrossFit competitors, ages 30–65+) to register for events, follow the 2026 Championship Series season, read workouts, check movement standards/loads for their division and age group, and manage their own competition status. The prototype covers the whole season: Online Qualifier → State/Regional Semi Finals → MHQ Championship → World Fitness Project Finals.

## About the Design Files
The files in this bundle are **design references created in HTML** — a clickable prototype showing the intended look and behavior, not production code to ship. The task is to **recreate this design in the target codebase's environment** (React Native, Flutter, Swift/Kotlin native, or a responsive web app — whichever the project uses; if none exists yet, React Native or Flutter is a sensible choice for a cross-platform athlete app) using its established patterns. Registration, score submission and leaderboards are handled by the third-party platform Competition Corner — the app links out rather than reimplementing them (see Interactions).

- `MHQ Athlete App.dc.html` — the full prototype (all five screens + logic). Open in a browser to click through.
- `MHQ Athlete App standalone.html` — a single self-contained bundled copy that runs offline.
- `ios-frame.jsx` — iPhone device chrome used for presentation only. Not part of the product.
- `nocturne-styles.css` — the design-token stylesheet (colors, type, spacing, radii, shadows, component classes). The source of truth for all visual values.

## Fidelity
**High-fidelity.** Colors, typography, spacing, copy and interactions are final intent. Recreate pixel-perfectly using the tokens below, adapting only platform conventions (safe areas, native tab bars, etc).

## Global Structure
- Dark theme app. Background `#161826`, text `#e9e9ed`, single accent `#9184d9` (blurple), used as lines/marks/glows, never large fills.
- Persistent top app bar: MastersHQ logo (left), notification bell button 36×36 with 1px `neutral-700` border, radius 8, unread dot 8px accent (top-right of bell).
- Persistent bottom tab bar, 5 tabs: Home, Season, Workouts, Standards, Profile. Blurred translucent background (bg at ~82% + backdrop blur 14px), 1px top border `neutral-800`. Active tab: filled Phosphor icon + accent color; inactive: regular icon, `neutral-400`. Icon 21px, label 9.5px.
- Icons: Phosphor (https://phosphoricons.com), regular weight; fill weight for active tab.
- All screens scroll under the tab bar with 96px bottom padding.

## Screens / Views

### 1. Home
- Kicker "NEXT STAGE · FINAL" — 11px, letter-spacing .14em, uppercase, `accent-300`.
- H1 "MastersHQ Championship 2026" — heading font, weight 500, 26px, line-height 1.15.
- Location line with map-pin icon: "Seaworks Williamstown · Aug 29–30" — 13px `neutral-300`.
- **Live countdown** to 2026-08-29T06:30+10:00 — 4 equal cells (days/hrs/min/sec) in a grid, gap 8. Each: gradient `neutral-800 → neutral-900` top-to-bottom, 1px `neutral-700` border, radius 8, value 22px tabular-nums, label 10px uppercase `neutral-400`. Ticks every second; zero-pads.
- **Qualified banner** (conditional): 1px `accent-700` border on `accent-900` fill, radius 8; seal-check icon (accent, 20px); "You're qualified — RX 45–49" 13.5px/500 + check-in line 12px `accent-200`.
- 3 quick-link buttons (Workouts / Standards / Schedule) — equal flex, outlined `neutral-700`, radius 8, column layout: 20px accent icon over 11.5px label. Hover: accent border. Each navigates to its tab.
- "LATEST" notifications list — cards with 1px `neutral-800` border, radius 8, 12/14px padding: accent icon 18px, title 13px/500, body 12px `neutral-400`, relative time 10.5px `neutral-500` right-aligned.
- Footer line "#mastershq · #dontbeoldbeepic" — 11px `neutral-500`, centered.

### 2. Season
- H1 "2026 Championship Series" 22px/500; sub "Individual · RX & Intermediate · 5-year age brackets, 30–65+" 12.5px `neutral-400`.
- **Stage accordion** — 4 cards (1px `neutral-800` border, radius 8). Header row: 30px circle icon (done = check, `neutral-600` ring / next = flag-checkered, accent ring), name 14px/500, dates 11.5px `neutral-400`, status tag (Complete = neutral tag, Next up = accent tag, Invite only = accent tag), caret. Tapping toggles the detail list (bulleted, 12.5px `neutral-300`, accent "·" markers). Exactly one stage open at a time (opening one closes the other); Championship open by default.
  - Stage content (exact copy in the prototype): Online Qualifier (Jan 16–31, $39.95, top 8 advance), Semi Finals (7 state/NZ venues + online region, top 3 advance), MHQ Championship (check-in Fri Aug 28: INT 5:00–5:45 PM, RX 5:45–6:30 PM; comp days Sat & Sun 6:30 AM–6:00 PM; INT mornings, RX afternoons; presentation Sun 6:00 PM; after party 6:30 PM), World Fitness Project Finals (Copenhagen Dec 17–20, top RX M/F 35–55+ invited).
- **Registration card**: title 13.5px/500, explainer 12px `neutral-400`, full-width primary button (accent outline, never filled) "Open Competition Corner" → https://competitioncorner.net/events/mastershq-online-qualifier-2026-21e8 (external).

### 3. Workouts
- H1 "Online Qualifier workouts"; sub "Released Jan 16 · Scores closed Jan 31, 10pm AEST".
- **Division segmented control**: RX / Intermediate / Scaled — 3 equal buttons, radius 8. Active: accent border + `accent-900` fill + `accent-200` text; inactive: `neutral-700` border, transparent, `neutral-300` text. Switching re-renders 26.2 and 26.3 content and load tables.
- **4 workout cards** (border `neutral-800`, radius 8, padding 16): code (heading font 16px `accent-300`) + time cap right-aligned 11px; format line 12px `neutral-400`; movement bullets 13px; optional loads table (themed `.table`: Age / Clean / Deadlift·HSPU columns, 11.5px); optional info note; footer link row: Brief (Canva), Scorecard (PDF), WeTime timer — real URLs preserved in the prototype source.
  - 26.1 (all divisions): 4 RFT — 20/16 cal row, 30 wall balls, 20 double DB step-ups, cap 22:00.
  - 26.2a/b: AMRAP 7 (9 cleans + 9 lateral burpees over bar), rest 2:00, then 21-15-9 deadlifts + HSPU variant; loads differ per division/age (see prototype data).
  - 26.3: ascending ladder, division-specific movements + tiebreak note.
  - 26.4: 1RM snatch, 5:00 window.
- Footer note: scaled athletes cannot place above prescribed Intermediate athletes.

### 4. Standards
- Divisions card: RX (Advanced) / Intermediate (scaling options); age brackets 30–34 … 65+; eligibility rule (age on Aug 29 2026, must be 30+).
- **Loads by division & age**: division segmented control (RX / Intermediate / Scaling options) + age-group pill row (RX & INT: 30–54, 55–64, 65+; Scaled: 30–49, 55–64, 65+; pills radius 999). Renders a two-column table (Movement / Load M-F, right-aligned tabular-nums) + "Also:" gymnastics/mono list 11.5px `neutral-400` + conditional age modifications note in `accent-200`. Full data matrix is in the prototype logic (`STD` object).
- **Movement standards explained**: accordion of 12 movements (Thruster, Wall Ball, C2B, Bar Muscle-Up, T2B, HSPU, Burpee Over Bar, Box Jump, Deadlift, Double Under, KB Swing, Power Clean), each with 2–3 bullet standards. One open at a time.
- **Video submission rules** card: 5 checked rules (identity statement, visible clock, uncut footage w/ timestamp, camera angle, penalty) + host-gym exemption note.

### 5. Profile
- Avatar circle 56px (`accent-900` fill, `accent-700` border, initials `accent-200`), name 18px/500, tag row: division (accent tag), age group (neutral tag), state (outline tag).
- "My season" card: 4 progress rows — icon (check-circle `neutral-400` for done, flag-checkered accent for next, airplane `neutral-500` for future), name 13px/500, detail 11.5px `neutral-400`.
- Championship check-in card (conditional on qualified): accent-tinted card with check-in slot + venue + session note. Check-in time derives from division: RX 5:45–6:30 PM, Intermediate 5:00–5:45 PM. Session note: INT mornings / RX afternoons.
- "Manage registration" secondary button (→ Competition Corner) and "View leaderboard" ghost button (→ mastershq.com.au/leaderboard).

## Interactions & Behavior
- Tab navigation with active state; quick links and bell also set the active tab.
- Countdown: setInterval 1s against fixed target `2026-08-29T06:30:00+10:00`; clamps at 0.
- Accordions (season stages, movement standards): single-open, toggling.
- Segmented controls: instant content swap, no animation required (a 150ms fade is a nice-to-have).
- External links (Competition Corner, Canva briefs, scorecard PDFs, WeTime timers, leaderboard) open in browser / new tab.
- Hover/pressed: outlined controls tint border to accent on hover; keyboard focus = 2px accent outline, offset 2px (never default blue).
- Real product would add: auth, push notifications for the feed, athlete data from Competition Corner API if available.

## State Management
- `tab`: 'home' | 'season' | 'workouts' | 'standards' | 'profile'
- `wdiv` (workouts division) and `sdiv` + `sage` (standards division + age index)
- `openStage`, `openMove`: accordion indices (nullable)
- `cd`: countdown {d,h,m,s}
- Athlete context (props in prototype, backend in production): `division` ('RX'|'Intermediate'), `ageGroup`, `qualified` (boolean) — drives the qualified banner, check-in card and profile tags.

## Design Tokens
From `nocturne-styles.css` (Nocturne design system) — use its CSS variables rather than hard-coding:
- Ground `--color-bg` #161826 · text `--color-text` #e9e9ed · accent `--color-accent` #9184d9
- Neutral & accent 100–900 OKLCH ramps (`--color-neutral-*`, `--color-accent-*`): 700–900 for fills/borders on the dark ground, 100–300 for text on tints.
- Type: Inter for headings and body (`--font-heading`/`--font-body`); headings never bolder than 500.
- Radius 8px (`--radius-md`); compact spacing scale (`--space-*`, 0.7× density); shadows `--shadow-sm/md/lg`.
- Buttons are outlined (accent border on transparent), never solid-filled. Tags: `.tag-accent`, `.tag-neutral`, `.tag-outline`.
- Tables use the `.table` component styling (themed header, row rules).

## Assets
- MastersHQ banner logo: https://www.mastershq.com.au/wp-content/uploads/2023/12/MastersHQ-logo-BANNER.png — rendered through a `mix-blend-mode: lighten` wrapper so dark logo background falls away on the dark UI. Get a transparent-background logo from the client for production.
- Phosphor icons (web font in prototype; use the platform's Phosphor package).
- All event/workout/standards copy sourced from mastershq.com.au (home, /standards/, /mastershq-online-qualifier-2026/) — verify against the live site before shipping.

## Files
- `MHQ Athlete App.dc.html` — prototype source (template markup + `Component` logic class with all data objects: `stageDefs`, workout data, `STD` loads matrix, `MOVES` standards, `videoRules`).
- `MHQ Athlete App standalone.html` — offline single-file build for clicking through.
- `nocturne-styles.css` — design tokens + component classes.
- `ios-frame.jsx` — presentation-only device frame; ignore for implementation.
