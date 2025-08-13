### Eldergate University (Foundry VTT v13, PF2e)

Eldergate University simulates academic life, intrigue, and weekly planning at Emberstead’s university outside Capricorn for the World of Paragon. Built for Foundry VTT v13 with the PF2e system.

### Requirements
- **Foundry VTT**: v13+
- **System**: Pathfinder 2e (PF2e)
- **Dependencies**: `lib-wrapper`, `socketlib`

### Installation
1) Place this folder in your Foundry `Data/modules/eldergate-university` directory
- Windows (PowerShell as Admin):
  - `mklink /D "C:\\Users\\<you>\\AppData\\Local\\FoundryVTT\\Data\\modules\\eldergate-university" "C:\\repos2\\eldergate"`
- macOS/Linux:
  - `ln -s /path/to/eldergate /path/to/FoundryVTT/Data/modules/eldergate-university`

2) Start Foundry and enable modules:
- Enable `lib-wrapper`
- Enable `socketlib`
- Enable `Eldergate University`

### Current Features (Alpha)
- **Core/runtime**
  - Settings registration under `eldergate` (Configure Settings)
  - Socket channel `eldergate` with events: `planner:update`, `class:gradeUpdate`, `ledger:spellTagsUpdate`, `week:advance`
  - Minimal libWrapper integration to append spell-legality footers on chat messages
  - Basic actor sheet spell legality dots (placeholder styling)
  - i18n strings in `lang/en.json`; dark-theme friendly base styles

- **Data helpers** (`scripts/data/`)
  - `workload.ts`: weekly budget math and overage checks
  - `grades.ts`: deterministic letter grade suggestion
  - `legality.ts`: simple classifier by name/school/trait
  - `relationships.ts`: relationship typing and affinity clamp
  - `calendar.ts`: trimester week-name generation

- **UI scaffolds** (`scripts/ui/` + `templates/`)
  - Academic Dashboard (layout scaffold)
  - Weekly Planner (calculates budget from enrollment flags; submits plan, emits socket event, chat summary)
  - Spell Legality Ledger (scaffold)
  - Relationship Matrix (scaffold)

- **Compendiums** (`packs/`)
  - Placeholder `.db` files for Actions, Classes, Factions, Relics, Clues

- **Macros (created on ready if missing)**
  - Open Academic Dashboard
  - Open Weekly Planner

- **Tooling**
  - Vite + TypeScript build, ES modules
  - ESLint (flat config) + Prettier
  - Vitest tests for pure helpers

### Usage
- **Open the Academic Dashboard**
  - Use the created macro: “Open Academic Dashboard”

- **Plan your week**
  - Use “Open Weekly Planner” macro
  - Budget is computed from actor flags at `eldergate.enrollment`
  - Submitting writes `eldergate.weekly` flags on the actor and sends a `planner:update` socket event; a brief chat summary is posted

- **Settings (Configure Settings → Eldergate)**
  - `enforceAttendClass` (default: true)
  - `maxAllNightersPerWeek` (default: 5)
  - `semesterPermanentThreshold` (default: 10)
  - `weeklyWorkloadMarginHours` (default: 6)
  - `triCalendarPreset` (default: Spring start, 10 weeks)
  - `gradesDefaultWeights` (default: 20/30/30/20)
  - `legalitySchoolDefaults` (default categories by school)

Notes
- Spell legality UI and actor-sheet indicators are scaffolds; full classification and per-school exceptions will iterate next.
- Dashboard cards and Relationship Matrix are scaffolds pending full data binding and interactions.

### Development
- Node 18+
- Install deps: `npm i`
- Build: `npm run build`
- Dev (library mode): `npm run dev` (serve bundle; still load via Foundry)
- Tests: `npm run test`
- Lint: `npm run lint` | Format: `npm run format` | Typecheck: `npm run typecheck`

Recommended workflow: symlink the repo into `Data/modules`, run `npm run dev` or `npm run build`, then refresh Foundry.

### Project Structure
```
eldergate/
  module.json
  lang/en.json
  styles/eldergate.css
  templates/*.hbs
  scripts/
    main.ts, api.ts, settings.ts, sockets.ts
    ui/ (AcademicDashboard.ts, WeeklyPlanner.ts, ...)
    data/ (workload.ts, grades.ts, legality.ts, relationships.ts, calendar.ts)
```

### License
MIT
