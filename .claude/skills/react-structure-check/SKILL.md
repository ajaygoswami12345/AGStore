---
name: react-structure-check
description: Audit this React project's folder structure and coding patterns against professional React standards, and report findings. Read-only — never modifies code. Use when the user asks to check/review the React project structure, coding standards, or "is this written the professional way".
---

# React Structure & Standards Check

Read-only audit. Do not edit, refactor, or create any files. Your only output is a report to the user.

## What to do when invoked

1. Read the current project structure starting from `src/` (use Glob/Read — do not assume, always re-read live state; do not rely on any previous run's notes).
2. Compare what you find against the professional React baseline below.
3. Report back structure only: what exists today, vs. the standard, and where it diverges. No code changes.

## Professional React baseline to check against

**Folder structure** (feature-based or type-based, consistently applied):
```
src/
  assets/          static images, fonts
  components/      shared/reusable UI components (dumb/presentational)
  pages/ (or views/, screens/)  route-level components
  Api/ (or api/, services/)     API calls, axios/fetch instances
  context/ (or store/)          global state (Context API, Redux, Zustand)
  hooks/           custom reusable hooks
  utils/ (or lib/, helpers/)    pure helper functions
  constants/       fixed values, enums, config
  data/            static/mock data
  routes/          route definitions if separated from App.jsx
  App.jsx, main.jsx, index.css
```

**Naming conventions**
- Components: PascalCase file + matching export (`ProductCard.jsx`)
- Hooks: camelCase, prefixed `use` (`useCart.js`)
- Non-component files (utils, constants): camelCase or kebab-case, consistent across the repo

**Component design**
- One component per file, function components with hooks (no legacy class components except deliberate ErrorBoundary)
- Container/presentational separation: pages fetch/orchestrate data, components just render props
- Props destructured in the function signature; PropTypes or TypeScript for prop validation
- No business logic or API calls inside JSX render — extracted to hooks/services
- Components kept small and single-responsibility; large components split up

**State & data**
- Local state via `useState`/`useReducer`; global/shared state via Context or a state library — not prop-drilled more than 1-2 levels
- API calls centralized (e.g. one axios instance / service layer), not scattered `fetch()` calls inside components
- Side effects only in `useEffect`, with correct dependency arrays

**Routing**
- Routes defined declaratively (react-router `<Routes>`), ideally centralized rather than deeply nested inline

**Styling**
- One consistent approach across the app (CSS modules, styled-components, Tailwind, or plain CSS) — not mixed ad hoc

**Code quality**
- ESLint config present and rules followed (check `eslint.config.js`)
- No unused imports/vars, no console.log left in, no commented-out dead code
- Error boundaries / loading / error states handled for async data
- Environment-specific config (API URLs, keys) via `.env`, not hardcoded

## Output format

Give the user:
1. **Current structure** — actual tree of `src/` as it exists now
2. **Standard structure** — the baseline above
3. **Gaps** — bullet list of concrete mismatches (missing folders, misplaced files, naming inconsistencies, mixed patterns), each tied to a real file/path you observed
4. **Nothing else** — do not propose or make changes unless the user explicitly asks for that as a separate step
