# Tic-Tac-Toe Project — Progress Log

This file is the project's shared memory. It records what we are building, the
decisions we have made, and the next small step. Update it at the end of every
milestone.

_Last updated: 2026-12-19_

## Goal

A browser game where two people on the same device play Tic-Tac-Toe.

## Definition of done (version 1)

- [x] Runs locally in the browser with `npm run dev`
- [x] 3x3 board with X and O taking turns; X starts
- [x] An occupied cell cannot be played again
- [x] Detects row, column and diagonal wins, plus draws
- [x] Highlights the three winning cells
- [x] Locks the board after a win or draw
- [x] Shows whose turn it is, or the final result
- [x] "New round" button resets the game
- [x] Playable with keyboard and screen reader
- [x] Looks good on desktop and phone-sized screens
- [x] Tests, linting, type-checking and production build pass
- [x] Source code is on GitHub and GitHub Actions checks pass

## Scope decisions

| Topic                         | Decision                                                                | Why                                                                                             |
| ----------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Players                       | Two players, one device                                                 | Simplest complete game; a good base for later features                                          |
| Publishing                    | Local browser + GitHub repository                                       | Keeps version 1 focused; public hosting can be added later                                      |
| Deployment artifact           | `npm run package` builds `artifacts/tictactoe-1.0.0.tar.gz` + `.sha256` | Ready to deploy on any static server; server needs no Node.js; hosting is still not set up here |
| Framework                     | Latest stable Vue 3 via `create-vue@latest`                             | Official scaffolding, current stable release (not a release candidate)                          |
| Language                      | TypeScript                                                              | Catches mistakes early and documents the data shapes                                            |
| Build tool                    | Vite                                                                    | Official Vue recommendation; fast local dev server and production build                         |
| Testing                       | Vitest                                                                  | Works naturally with Vite and Vue                                                               |
| Code quality                  | ESLint + Prettier                                                       | Finds likely bugs and keeps formatting consistent                                               |
| Router / Pinia / UI library   | Not used in version 1                                                   | One screen and little shared state do not need them yet                                         |
| Backend / accounts / database | Not in version 1                                                        | The game runs fully in the browser; refreshing resets it                                        |

### Not in version 1

Computer opponent, online multiplayer, accounts, saved scores, sound effects,
public deployment.

## How to resume after a break

Tell OpenCode:

> Read PROGRESS.md and AGENTS.md. Tell me where we are, what was decided, and
> what the next step is. Do not start coding until I confirm.

## Roadmap

### Step 1 — Agree on the goal and create this progress log

- [x] Goal and definition of done written down
- [x] Scope decisions recorded
- [x] Progress log created

**Artefact:** `PROGRESS.md`

### Step 2 — Scaffold the Vue app and open it locally

- [x] Create the Vue 3 + Vite + TypeScript project in this folder
- [x] Select Vitest, ESLint and Prettier; skip JSX, Router, Pinia and end-to-end tests
- [x] Run `npm install` and `npm run dev`
- [x] See the default Vue page in the browser

**Main artefacts:** `package.json`, `index.html`, `vite.config.ts`, `src/App.vue`, `src/main.ts`

**Result:** Scaffolded with `create-vue` 3.20261210.1 (project/package name
`tictactoe`). Installed Vue 3.5, Vite 8.4, TypeScript 6.0, Vitest 5.1,
ESLint 10.16 and Prettier 3.10. Default demo opens at
`http://localhost:5173`; initial type-check and unit tests pass.

### Step 3 — Add OpenCode project memory and helpers

- [x] Write `AGENTS.md` (project rules loaded automatically by OpenCode)
- [x] Create `.opencode/agents/reviewer.md` (read-only reviewer subagent)
- [x] Create `.opencode/commands/check.md` (reusable `/check` command)
- [x] Keep this progress log updated after each milestone

**Artefacts:** `AGENTS.md`, `.opencode/agents/reviewer.md`, `.opencode/commands/check.md`

**Result:** `AGENTS.md` records scope, commands, architecture rules and the
definition of done. `reviewer` is an OpenCode subagent with edit and shell
permissions denied, so it only reads and reports. `/check` runs the real
package scripts (type-check, tests once, lint, build) via the Build agent.
No custom `opencode.jsonc` was needed. These files are not committed yet;
Git starts in Step 4.

### Step 4 — Put the project on GitHub

- [x] Initialise Git and commit the scaffold
- [x] Commit the OpenCode files separately
- [x] Create an empty repository on GitHub (browser)
- [x] Connect the remote and push `main`

**Artefacts:** Git history, GitHub repository

**Result:** Local Git repository on branch `main`. Commits:
`4265a2c` (Vue scaffold) and `a9abaf8` (project rules, progress log,
OpenCode helpers). Public GitHub repository:
<https://github.com/greyshine/tiktaktoe-vue>. Remote `origin` uses SSH
(`git@github.com:greyshine/tiktaktoe-vue.git`); `main` tracks `origin/main`.
The GitHub sign-in prompt in OpenCode's built-in browser could not use a
passkey, so the empty repository was created in a normal browser. SSH
authentication for pushes works.

### Step 5 — Build and test the game rules ("the referee")

- [x] Pure TypeScript module for board, win and draw detection
- [x] Vitest tests for every win shape, draws and unfinished games
- [x] Tests pass

**Artefacts:** `src/game/ticTacToe.ts`,
`src/game/__tests__/ticTacToe.spec.ts`

**Result:** Pure rules module with no Vue or DOM imports. Exports `Player`,
`Cell`, `Board`, `BoardIndex`, `WinningLine`, `WinResult`, `WINNING_LINES`,
`createEmptyBoard()`, `getNextPlayer()`, `getWinner()` and `isDraw()`.
Tests cover all 8 winning lines for both X and O, empty/partial boards, no
false wins, draws, a full board that is a win rather than a draw, and input
immutability. Tests live under `__tests__` (not directly beside the module as
first sketched) so the scaffold's `tsconfig.vitest.json` includes them in
type-checking. 33 new tests (34 total with the demo test), type-check, lint
and production build all pass.

### Step 6 — Connect the rules to Vue state

- [x] Composable that holds the board, current player and result
- [x] `play(index)` and `reset()` actions
- [x] Status text computed from the current state

**Artefacts:** `src/composables/useTicTacToe.ts`,
`src/composables/__tests__/useTicTacToe.spec.ts`

**Result:** `useTicTacToe()` wraps the pure rules in Vue reactivity. It returns
read-only `board` and `currentPlayer`, computed `winner`, `winningLine`,
`isDraw`, `isGameOver` and `statusText`, plus `play(index)` and `reset()`.
`play()` ignores invalid indexes, occupied cells and moves after the game has
ended, and replaces the board instead of mutating it. The current player is
switched only when the game continues; after a win or draw the last player
stays in `currentPlayer`. Status texts: "Player X's turn", "Player X wins!",
"It's a draw!". Tests use `__tests__` so they are included in type-checking.
14 new tests (48 total), type-check, lint and production build pass. No UI is
connected yet.

### Step 7 — Build the playable page

- [x] Replace the demo page with the game board, cells and status area
- [x] Highlight winning cells; disable cells after the game ends
- [x] Add "New round" button
- [x] Keyboard and screen-reader friendly; responsive styling
- [x] Manual browser test script passes

**Artefacts:** `src/App.vue`, `src/components/GameBoard.vue`,
`src/components/GameCell.vue`, `src/components/GameStatus.vue`,
`src/assets/main.css`, `src/__tests__/App.spec.ts`, `index.html`,
`public/favicon.svg`

**Result:** The generated Vue demo page and its files were removed and
replaced with the playable game:

- `GameCell.vue`: real `<button>` per cell, X/O styling, winning highlight,
  accessible labels ("Row 1, column 1, X, winning cell"), animated marks that
  respect `prefers-reduced-motion`.
- `GameBoard.vue`: responsive 3x3 CSS grid, maps board state to cells, emits
  the chosen index.
- `GameStatus.vue`: `role="status"` with `aria-live="polite"` and
  `aria-atomic="true"`, status indicator, and the "New round" button.
- `App.vue`: two-column editorial layout from 860px wide (text left, board
  right); centered single column below. Title, helpful subtitle and X/O hint.
- `main.css`: warm paper background, design tokens, global focus-visible ring;
  X blue and O rust-orange marks, amber winning cells. Text colour pairs used
  meet WCAG AA contrast (lowest checked 4.65:1). No external fonts or assets.
- `index.html`: `lang="en"`, title "Tic-Tac-Toe", description, theme colour and
  a new SVG favicon.

**Accessibility choice:** cells use `aria-disabled="true"` instead of native
`disabled`, so focus stays on the cell during keyboard play. Click/emit
guards exist in `GameCell`, `GameBoard` and the composable. After a win or
draw every cell is marked unavailable and ignores input.

**Verification:** 5 new integration tests in `src/__tests__/App.spec.ts`
(initial accessible UI, alternating marks and occupied cell, X win with
highlight and locked board, draw, New round). Totals: 3 files, 52 tests.
Type-check, lint and build pass. In the browser (desktop 1017x709): full game
fits without scrolling, mouse and keyboard play work, X top-row win highlights
the three cells, focus stays on the played cell, New round resets, and there
are no console errors. Simulated 390x700 and 320x568 viewports: no horizontal
overflow; 390x700 fits without vertical scrolling.

### Step 8 — Review, document and automate checks

- [x] Run all local checks and inspect the production build with `npm run preview`
- [x] Use the reviewer subagent and `/check`; fix real findings
- [x] Replace the generated README with real project documentation
- [x] Add GitHub Actions workflow running checks on every push
- [x] Mark version 1 complete

**Artefacts:** `README.md`, `.github/workflows/ci.yml`,
`src/assets/main.css`, `src/components/GameCell.vue`,
`src/__tests__/App.spec.ts`, `src/game/ticTacToe.ts`, `AGENTS.md`

**Result:** Version 1 is complete.

- **Reviewer pass:** The read-only reviewer subagent found no high-severity
  defects, no game-rule bugs, Vue/TypeScript mistakes, reactivity problems or
  scope violations. It found two medium accessibility contrast gaps and low
  optional improvements.
- **Contrast fixes:** `--color-o` darkened from `#c2410c` to `#9a3412`; the
  small O hint over the bottom-right gradient now has about 5.27:1 contrast
  (was about 3.7:1), and O marks are 6.56:1 on winning cells. Cell borders
  darkened from `#e4dccf` to `#8f8677` (3.39:1 against cell fill, 3.54:1
  against the card; WCAG requires 3:1 for UI boundaries), hover border to
  `#64748b`, and winning border from `#d97706` to `#b45309` (4.51:1 against
  the winning fill). Lowest checked text pair is now 4.56:1 (muted hint).
- **Non-colour win cue:** winning cells show a check badge (white check on
  `#b45309`, 5.02:1) that scales down on narrow screens so it does not overlap
  the mark. It is `aria-hidden`; the button label still says "winning cell".
  This addresses the reviewer's optional note that the highlight was
  colour-only for sighted users.
- **Low cleanups:** corrected the `getWinner()` comment to say lines are
  checked in `WINNING_LINES` order (not X before O). Added 3 integration tests:
  O win with check badges, New round in the middle of a game, and keyboard
  focus staying on a played cell (`aria-disabled`, no native `disabled`).
  Totals: 33 rules + 14 composable + 8 integration = 55 tests.
- **README:** replaced the generated scaffold README with project overview,
  features, requirements, getting started, how to play, all scripts, project
  structure, architecture, accessibility notes, CI and scope links.
- **CI:** `.github/workflows/ci.yml` runs on pushes to `main` and pull requests.
  It uses `actions/checkout@v7`, `actions/setup-node@v7` with Node 24, then
  `npm ci`, type-check, unit tests, lint and build.
- **Checks:** `npm run type-check`, `npm run test:unit -- --run` (3 files,
  55 tests), `npm run lint` and `npm run build` all pass. The production build
  was checked with `npm run preview` at `http://127.0.0.1:4173`: O win flow,
  winning badges, locked board, New round reset and following X move worked,
  favicon returned 200, and there were no console errors. Dev and simulated
  viewports (390x700, 320x568) have no horizontal overflow; at 320px the check
  badge does not overlap the mark.
- **Audit revisit:** `npm audit` still reports 5 moderate dev-only advisories;
  `npm audit --omit=dev` reports 0. No non-breaking fix exists, so nothing was
  force-fixed (decision recorded under Open questions).
- **GitHub Actions:** first workflow run (`CI #1`, push to `main`) passed on
  GitHub:
  <https://github.com/greyshine/tiktaktoe-vue/actions/runs/50548516206>.

### Post-version-1 addition — Shippable deployment artifact

- [x] Bump package version to `1.0.0`
- [x] Add `npm run package` to build and archive the static site with a checksum
- [x] Document deployment and verify the extracted archive on its own

**Artefacts:** `scripts/package.mjs`, `package.json`, `package-lock.json`,
`README.md`, `.gitignore`, `AGENTS.md`

**Result:** Requested by the user after version 1 so the finished game can be
deployed to a server.

- Package version bumped from `0.0.0` to `1.0.0` using
  `npm version 1.0.0 --no-git-tag-version`, matching the completed version 1.
- `npm run package` runs `npm run build` and then `scripts/package.mjs`. It
  archives the built non-hidden files (`index.html`, `favicon.svg`, `assets/`)
  at the archive root into `artifacts/tictactoe-1.0.0.tar.gz` (29.4 kB) and
  writes `artifacts/tictactoe-1.0.0.tar.gz.sha256` with SHA-256
  `2ee845228f1d9f19c0c472a222a86f5c8dabecc0ed896512bf2c0da30daed5dc`.
- `artifacts/` is ignored by Git (generated output like `dist/`). Only static
  files are shipped, so the server needs no Node.js or npm. Extracted files
  must be served at the site root because asset URLs start with `/assets/`.
  README now documents packaging, checksum verification, extraction and serving.
- Verified the archive: `sha256sum -c` passed; `tar -tzf` listed the four files;
  extracted it to a temporary folder, served it with Python's static HTTP
  server on port 4180, and played an X win plus New round reset in the browser
  — HTML, CSS, JS and favicon all returned 200, and there were no console
  errors.
- Checks: Prettier check, `npm run type-check`, `npm run test:unit -- --run`
  (55 tests), `npm run lint`, `npm run build` and `npm ci --dry-run` all pass.

## Current status

**Last completed:** Post-version-1 addition — shippable deployment artifact (`npm run package`)
**Next step:** Copy `artifacts/tictactoe-1.0.0.tar.gz` and its `.sha256` file to
the server, verify the checksum, extract into the web server's document root
and serve it. No code work remains for version 1.

The game runs locally at `http://localhost:5173` (`npm run dev`); stop it with
`Ctrl+C` in its terminal. Package version is `1.0.0`. `npm run build` writes
production files to `dist/` and `npm run package` also writes the deployable
archive and checksum to `artifacts/` (both generated folders are ignored by
Git). Use `npm run preview` to inspect the production build at
`http://localhost:4173`. All version 1 checklist items are ticked; automated
checks run on GitHub Actions for every push to `main` and every pull request.
Public hosting is not set up by this project.

Repository: <https://github.com/greyshine/tiktaktoe-vue> (public, branch `main`,
remote `origin`). Git identity is configured as `greyshine
<di_sch@gmx.de>`; pushes authenticate over SSH.

OpenCode files now committed:

- `AGENTS.md` — loaded automatically; rules for working on this project
- `.opencode/agents/reviewer.md` — invoke by asking OpenCode to "use the
  reviewer subagent"
- `.opencode/commands/check.md` — invoke in OpenCode with `/check`

## Open questions

- **Accepted for version 1 (revisited at Step 8):** `npm audit` reports 5
  moderate advisories in development-only test tooling (`@vue/test-utils` via
  `js-beautify`, `glob` and `minimatch`). Production dependencies report 0
  vulnerabilities. Still no non-breaking fix; do **not** run
  `npm audit fix --force` (it would downgrade `@vue/test-utils` to 2.4.11, a
  breaking change). Revisit when `@vue/test-utils` updates its tooling.

Add questions here when we pause something to decide later.

## Glossary

- **Terminal:** the text window where you type commands such as `npm run dev`.
- **Project folder:** this folder. OpenCode is started here, and all commands run here.
- **npm:** the tool that installs JavaScript packages and runs project scripts.
- **Package / dependency:** reusable code from other people, listed in `package.json`.
- **Vite:** the build tool and local development server.
- **Dev server:** a small local web server started by `npm run dev`. You open its address (normally `http://localhost:5173`) in a browser instead of double-clicking `index.html`.
- **localhost:** your own computer, seen through a web address.
- **Vue component:** a reusable piece of the page (for example, one game square), usually in a `.vue` file.
- **Composable:** a function that holds reusable reactive state and logic, such as the Tic-Tac-Toe game state.
- **`ref`:** a Vue wrapper around a value that Vue watches for changes. In script code you read and write it with `.value`; templates unwrap it automatically.
- **`computed`:** a read-only Vue value calculated from other reactive values. It updates automatically when its inputs change, so derived facts like `winner` never go out of sync.
- **ARIA attributes:** extra information for screen readers. `aria-label` names a button, `aria-disabled="true"` says it cannot be used right now, and `aria-live="polite"` announces status changes without interrupting.
- **Responsive design:** CSS that adapts the layout to the screen size; here the page becomes two columns from 860px wide and stays one column on phones.
- **Scoped CSS:** styles inside a `.vue` file that apply only to that component, so class names cannot clash across files.
- **TypeScript:** JavaScript with type descriptions, so mistakes are caught before the page runs.
- **Unit test:** an automated check of one small piece of logic. We use Vitest.
- **Pure function:** a function whose result depends only on its inputs; it does not change its arguments, Vue state or the page. `getWinner()` is pure.
- **Lint / format:** linting points out suspicious code; formatting keeps code style consistent.
- **Build:** converting the source code into static files in `dist/` for production.
- **Git commit:** a saved snapshot of the project at one point in time.
- **Repository (repo):** the project plus its Git history, locally or on GitHub.
- **Remote:** a repository stored somewhere else, such as GitHub.
- **CI (continuous integration):** automated checks that run on GitHub after each push.
- **Deployment artifact:** a ready-to-serve bundle of the built site (here a `.tar.gz` archive containing HTML, CSS, JS and the favicon). A static web server only needs to send these files; it does not run Node.js.
- **Archive (`.tar.gz`):** one compressed file holding several files and folders. `tar -xzf` unpacks it.
- **Checksum (SHA-256):** a fingerprint of a file used to confirm it arrived intact. `sha256sum -c` compares the file against the fingerprint stored in the `.sha256` file.
