# MastersHQ Athlete App

A React Native (Expo) app for MastersHQ (mastershq.com.au) athletes — masters CrossFit
competitors, ages 30–65+ — to follow the 2026 Championship Series season, read workouts,
check movement standards/loads for their division and age group, and manage their
competition status. Registration, score submission and leaderboards are handled by the
third-party platform Competition Corner; the app links out rather than reimplementing them.

Implements the design in [`design_handoff_mhq_athlete_app/`](./design_handoff_mhq_athlete_app/README.md)
(a clickable HTML prototype — design reference only, not shipped code).

## Getting started

```bash
npm install
npm start        # opens the Expo dev tools; scan the QR with Expo Go, or:
npm run ios      # iOS simulator (macOS only)
npm run android  # Android emulator
npm run web      # runs in a browser via react-native-web
```

## Structure

- `App.tsx` — entry point: loads Inter fonts, wires up the athlete/navigation providers.
- `src/theme/tokens.ts` — design tokens ported from the handoff's `nocturne-styles.css`
  (colors, radii, spacing, type) — the source of truth for all visual values.
- `src/data/content.ts` — season stages, workouts, standards/loads matrix, movement
  standards and video rules, ported from the prototype's data. Verify against
  mastershq.com.au before shipping.
- `src/context/` — `AthleteContext` (division/age group/qualified status — the seam
  where real auth + Competition Corner athlete data plugs in) and `NavigationContext`
  (active tab).
- `src/components/` — shared UI: cards, tags, segmented controls, accordions, the
  countdown grid, the top app bar and bottom tab bar.
- `src/screens/` — the five tabs: Home, Season, Workouts, Standards, Profile.
