# Project instructions

## Project

A local two-player Tic-Tac-Toe browser game built with Vue 3, Vite and
TypeScript. Two people share one device and take turns as X and O. The project
is a learning project for someone new to building with AI, so keep changes
small and explain them in plain language.

`PROGRESS.md` is the source of truth for the current milestone, decisions and
next step. Read it before starting work.

## Current scope (version 1)

- 3x3 board, X starts, players alternate
- Win detection (rows, columns, diagonals), draw detection, winning cells
  highlighted, board locked after the game ends
- Turn/result status, "New round" button
- Keyboard and screen-reader accessible, responsive layout
- Local browser + GitHub only; no public hosting in version 1

Out of scope unless the user explicitly changes the plan: computer opponent,
online multiplayer, accounts, backend, database, saved scores, sound, Vue
Router, Pinia, UI libraries.

## Stack and commands

Vue 3 (Composition API with `<script setup>`), Vite, TypeScript, Vitest,
ESLint (with oxlint), Prettier.

Run these from the project root:

- `npm run dev` — start the local dev server (normally `http://localhost:5173`)
- `npm run type-check` — TypeScript checks
- `npm run test:unit -- --run` — run unit tests once (omit `--run` for watch mode)
- `npm run lint` — run oxlint and ESLint with automatic fixes
- `npm run format` — format `src/` with Prettier
- `npm run build` — type-check and build production files into `dist/`
- `npm run package` — build and create the deployable `.tar.gz` archive and
  `.sha256` checksum in `artifacts/` (generated, ignored by Git)
- `npm run preview` — serve the production build locally
- `.github/workflows/ci.yml` — GitHub Actions runs type-check, tests, lint and
  build on pushes to `main` and on pull requests

## Architecture and conventions

- Game rules belong in `src/game/ticTacToe.ts` as pure TypeScript functions.
  That file must not import Vue or touch the DOM.
- Unit tests for the rules belong in
  `src/game/__tests__/ticTacToe.spec.ts`. The `__tests__` folder matters:
  `tsconfig.vitest.json` includes `src/**/__tests__/*`, so tests elsewhere would
  not be type-checked by `npm run type-check`.
- Reactive game state belongs in `src/composables/useTicTacToe.ts`; its tests
  belong in `src/composables/__tests__/useTicTacToe.spec.ts`.
- Vue components display state and emit events; do not put game rules in
  templates or components. `src/App.vue` wires the composable to
  `src/components/GameBoard.vue`, `GameCell.vue` and `GameStatus.vue`.
- UI integration tests belong in `src/__tests__/App.spec.ts`.
- Style with plain CSS using grid/flexbox and custom properties. No CSS
  framework. Shared design tokens and resets live in `src/assets/main.css`;
  component-specific styles stay scoped in the `.vue` files.
- Use real `<button>` elements for cells, visible focus styles, and an
  `aria-live` region for the status text. Cells use `aria-disabled` rather than
  native `disabled` so keyboard focus stays on the played cell; keep the guard
  in `GameCell`, `GameBoard` and the composable.
- Follow the formatting and lint rules already configured in the project.

## Working rules

- Do not add or upgrade dependencies without asking the user first.
- Do not run `npm audit fix --force`; the scaffold has known dev-only audit
  advisories that are tracked in `PROGRESS.md`.
- Never commit secrets, tokens, `.env` files, `node_modules/` or `dist/`.
- Do not edit generated files (`dist/`, `package-lock.json` except through npm)
  or rewrite configuration files unless the task requires it.
- Keep each task scoped. If a request is large, propose a small first step.
- When a roadmap milestone is finished, update `PROGRESS.md`: tick the
  checkboxes, update "Current status" and "Next step", and record decisions or
  open questions. Do not rewrite history that is still accurate.

## Definition of done

Before calling a coding task complete:

1. Relevant tests exist and pass.
2. `npm run type-check`, `npm run test:unit -- --run`, `npm run lint` and
   `npm run build` pass, unless the task explicitly cannot affect them.
3. Update `PROGRESS.md` if a milestone was completed.
4. Tell the user what changed, which files matter, what to check in the browser
   (if relevant), and the exact next step. Avoid unexplained jargon and large
   code dumps.
