# AGENTS.md

Guidance for agentic coding assistants working in this repository.

## Quick Facts
- Stack: Next.js App Router + React + TypeScript + MDX.
- Package manager: npm (`package-lock.json` present).
- Build mode: static export (`output: "export"` in `next.config.ts`).
- Styling: CSS Modules (`*.module.css`) plus global styles in `src/global.css`.
- Linting: ESLint flat config in `eslint.config.mjs` (Next Core Web Vitals preset).
- Testing: Playwright, mobile layout and navigation (`npm test`).

## Mandatory Rules Discovery
- Checked for Cursor rules in `.cursor/rules/` and `.cursorrules`: none found.
- Checked for Copilot rules in `.github/copilot-instructions.md`: none found.
- If any of these files are added later, treat them as higher-priority constraints and update this file.

## Commands

### Install
- `npm install`

### Run Dev Server
- `npm run dev`
- Serves local app (default `http://localhost:3000`).

### Build / Start
- `npm run build`
- `npm run start`

### Lint
- Full lint: `npm run lint`
- Lint a single file: `npx eslint src/components/navbar/navbar.tsx`
- Lint a folder: `npx eslint app src --ext .ts,.tsx,.js,.jsx`

### Type Check
- Recommended explicit type check: `npx tsc --noEmit`
- Note: `tsconfig.json` has `"strict": false`; still run type check before merging.

### Tests
- `npm run build && npm test` runs the Playwright suite in `tests/` against the static export in `out/` (served on port 4319 by `scripts/serve_static_export.mjs`).
- `tests/mobile.spec.ts` covers phone widths: no sideways scrolling, the burger menu, the features panel, the board and the plan picker on the home page, anchor links, touch-target sizes, and the hero image.
- `tests/seo.spec.ts` covers what a search engine reads: each page's title, description, and canonical URL, the home page's structured data, the sitemap, the links to the topic pages, that icons add no words to a page's text, and that no two links on the home page share a text. A link to somewhere the home page already links to needs its own wording, in the navbar and footer too.
- `tests/performance.spec.ts` covers what the first paint waits for: nothing from another host, no separate style sheet, and icons from the site's own font.
- Single spec: `npx playwright test tests/mobile.spec.ts`; single test: `npx playwright test -g "menu opens"`; one engine: `--project=mobile-safari`.

### Single-Test Patterns (when tests are added)
- Single spec file: `npx playwright test tests/example.spec.ts`
- Single test by title: `npx playwright test -g "renders hero title"`
- Single test in a file by line: `npx playwright test tests/example.spec.ts:42`
- Run headed for debugging: `npx playwright test tests/example.spec.ts --headed`

### Utility Scripts
- Generate OG image snapshot: `npm run take-og-snapshot`
- Custom snapshot output path: `npm run take-og-snapshot -- public/og-preview.png`
- Generate favicon from app icon: `npm run generate-favicon` (writes `favicon.png`, `favicon.ico`, and `apple-touch-icon.png` into `public/`; commit all three)
- Regenerate the framed phone images (AVIF, with WebP as the fallback) in `public/assets/framed`: `npm run generate-device-frames`. Run it after replacing a screenshot in `public/assets`; `npm run build` does it automatically when an input changed. Commit the frames and `scripts/device_frames.lock.json`.
- Icons: after adding a name to `MATERIAL_SYMBOLS` in `src/constants.ts`, run `npm run generate-icon-font` and commit `src/fonts`. The site makes no request to Google Fonts, and the privacy policy says so.
- Custom icon path: `APP_ICON_PATH=public/app_icon.png npm run generate-favicon`

## Architecture and Routing Conventions
- Keep routes in `app/` using App Router conventions (`layout.tsx`, `page.tsx`).
- Route groups like `app/(main)` and `app/(dev-tools)` are intentional; preserve grouping.
- Keep static-export compatibility in mind:
  - Avoid server runtime-only APIs for pages meant for export.
  - Prefer static content and deterministic rendering.
- MDX pages are supported via Next MDX config and `.mdx` page extensions.

## Import Conventions
- Prefer `@/` alias for imports from `src`.
- Use `@/public/*` alias only for explicit public asset imports when needed.
- Use relative imports for very local sibling modules when clearer.
- Import ordering pattern used across repo:
  1. External packages (`next/*`, `react`, other libs).
  2. Internal alias imports (`@/...`).
  3. Relative imports (`./...`, `../...`).
- Prefer `import type` for type-only imports.

## TypeScript Guidelines
- Type component props with `interface` or `type` aliases.
- Avoid `any`; use unions, literal types, and `Record` where appropriate.
- Keep exported APIs typed explicitly.
- Use `as const` for constant literal maps and arrays (see `MATERIAL_SYMBOLS`, `COLORS`).
- Handle nullable values intentionally (`ClientRuntimeTheme | null` pattern is used).
- Do not rely on implicit widening for configuration objects.

## React and Component Conventions
- Components are function components with named exports.
- Use default exports mainly where framework conventions require them (route `page.tsx`/`layout.tsx`).
- Add `"use client"` only for components that use state/effects/browser APIs.
- Keep props small and descriptive; compose by passing JSX via props where useful.
- Reuse existing composite component APIs (for example `CardGrid.StackedCard`).
- Preserve accessibility attributes (`alt`, semantic headings, link intent).

## Naming Conventions
- File and folder names are snake_case in `src/components` and related modules.
- Exported React component names are PascalCase.
- Variables/functions are camelCase.
- Constants are UPPER_SNAKE_CASE.
- CSS class names in modules are camelCase.
- Keep naming aligned with existing domain language (`bezel`, `theme`, `release notes`, etc.).

## Formatting and Style
- Match existing file-local formatting exactly.
- Current codebase contains both 2-space and tab-indented files; do not mass-reformat.
- Use double quotes and semicolons in TS/TSX to match dominant style.
- Keep line length readable; split long JSX props across lines.
- Keep comments only when they explain non-obvious reasoning.
- Avoid introducing formatting-only diffs.

## CSS and Theming
- Prefer CSS Modules for component-scoped styles.
- Use `src/global.css` for shared global primitives only.
- Keep theme behavior compatible with existing runtime theme context/provider.
- Prefer design tokens and CSS variables over hard-coded repeated values.

## Error Handling
- Fail fast for invalid required inputs in scripts (`console.error` + non-zero exit).
- In async browser utilities, reject promises with actionable `Error` messages.
- Avoid swallowing errors; either propagate or log with context.
- Keep runtime behavior deterministic for static-export pages.

## Data and Runtime Constraints
- Prefer build-time or static data access for route content.
- Avoid introducing APIs that require Node.js runtime for exported routes.
- If a feature truly needs runtime behavior, isolate it behind a client component.
- Keep browser-only logic in hooks/providers/components marked with `"use client"`.

## Topic Pages
- `/to-do-list`, `/bookmark-manager`, `/habit-tracker`, `/discord-bot`, and `/remarkable` each answer one thing people search for. `src/lib/topics.ts` lists them, `src/components/topic_page` is their frame, and the words are in each `page.tsx`.
- Write every page by hand and only add one that has something of its own to say. Search engines treat near-identical pages made from a template as spam.
- Say what a feature needs or leaves out (only on iPhone, needs an account, resets the tablet). Plan limits are repeated in the answers, so change them there when they change on the home page.
- A new page also goes into `app/sitemap.ts`, the footer in `app/(main)/layout.tsx`, `public/llms.txt`, and the page lists in `tests/`.
- `app/sitemap.ts` holds the day each page's text last changed. Update it with the text, and leave it for anything else.

## llms.txt
- `public/llms.txt` is the site's summary for AI assistants (format: llmstxt.org). Every page points to it with `<link rel="describedby">` in `app/(main)/layout.tsx`.
- It repeats platforms, features, pricing, and privacy facts in its own words. When one of them changes on the site or in the docs, change it there too and update its "Last reviewed" month. `tests/seo.spec.ts` fails when its plan prices or limits differ from the home page.
- Keep it factual: only what the site, the docs, or the store listings say. No claims about unreleased features.

## Git and Change Hygiene
- Do not revert or reformat unrelated files.
- Keep pull requests focused on one concern.
- Preserve public component contracts unless intentionally changing API behavior.
- Document any non-obvious behavior changes in PR notes or commit message.

## Editing Checklist for Agents
- Read nearby code before changing patterns.
- Keep diffs minimal and focused on requested behavior.
- Do not rename public APIs or component contracts without need.
- Do not introduce new dependencies unless justified.
- Run lint and type-check after non-trivial changes.
- If tests exist for changed area, run the smallest relevant subset first.

## Pre-PR Validation Checklist
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- If visual changes were made, run app locally and verify impacted pages.
- If snapshot/favicon scripts were changed, run the related script once.

## Notes for Future Updates
- If test infrastructure is added, update this file with exact `npm test` and single-test commands.
- If Cursor/Copilot rule files appear, add a dedicated section summarizing and linking them.
- Keep this document concise, concrete, and command-oriented.
