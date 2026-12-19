# Tic-Tac-Toe Project — Progress Log

This file is the project's shared memory. It records what we are building, the
decisions we have made, and the next small step. Update it at the end of every
milestone.

_Last updated: 2026-12-19_

## Goal

A browser game where two people on the same device play Tic-Tac-Toe.

## Definition of done (version 1)

- [ ] Runs locally in the browser with `npm run dev`
- [ ] 3x3 board with X and O taking turns; X starts
- [ ] An occupied cell cannot be played again
- [ ] Detects row, column and diagonal wins, plus draws
- [ ] Highlights the three winning cells
- [ ] Locks the board after a win or draw
- [ ] Shows whose turn it is, or the final result
- [ ] "New round" button resets the game
- [ ] Playable with keyboard and screen reader
- [ ] Looks good on desktop and phone-sized screens
- [ ] Tests, linting, type-checking and production build pass
- [ ] Source code is on GitHub and GitHub Actions checks pass

## Scope decisions

| Topic | Decision | Why |
| --- | --- | --- |
| Players | Two players, one device | Simplest complete game; a good base for later features |
| Publishing | Local browser + GitHub repository | Keeps version 1 focused; public hosting can be added later |
| Framework | Latest stable Vue 3 via `create-vue@latest` | Official scaffolding, current stable release (not a release candidate) |
| Language | TypeScript | Catches mistakes early and documents the data shapes |
| Build tool | Vite | Official Vue recommendation; fast local dev server and production build |
| Testing | Vitest | Works naturally with Vite and Vue |
| Code quality | ESLint + Prettier | Finds likely bugs and keeps formatting consistent |
| Router / Pinia / UI library | Not used in version 1 | One screen and little shared state do not need them yet |
| Backend / accounts / database | Not in version 1 | The game runs fully in the browser; refreshing resets it |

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

- [ ] Replace the demo page with the game board, cells and status area
- [ ] Highlight winning cells; disable cells after the game ends
- [ ] Add "New round" button
- [ ] Keyboard and screen-reader friendly; responsive styling
- [ ] Manual browser test script passes

**Artefacts:** `src/App.vue`, `src/components/GameBoard.vue`,
`src/components/GameCell.vue`, `src/components/GameStatus.vue`,
`src/assets/main.css`

### Step 8 — Review, document and automate checks

- [ ] Run all local checks and inspect the production build with `npm run preview`
- [ ] Use the reviewer subagent and `/check`; fix real findings
- [ ] Replace the generated README with real project documentation
- [ ] Add GitHub Actions workflow running checks on every push
- [ ] Mark version 1 complete

**Artefacts:** `README.md`, `.github/workflows/ci.yml`

## Current status

**Last completed:** Step 6 — reactive game state composable implemented and tested
**Next step:** Step 7 — build the playable page with board, cells and status

The app still shows the generated Vue demo page. The rules module and the
`useTicTacToe()` composable exist and are tested, but no component uses them
yet. That starts in Step 7. The local dev server runs at `http://localhost:5173`
(`npm run dev`); stop it with `Ctrl+C` in its terminal.

Repository: <https://github.com/greyshine/tiktaktoe-vue> (public, branch `main`,
remote `origin`). Git identity is configured as `greyshine
<di_sch@gmx.de>`; pushes authenticate over SSH.

OpenCode files now committed:

- `AGENTS.md` — loaded automatically; rules for working on this project
- `.opencode/agents/reviewer.md` — invoke by asking OpenCode to "use the
  reviewer subagent"
- `.opencode/commands/check.md` — invoke in OpenCode with `/check`

## Open questions

- `npm audit` reports 5 moderate advisories in development-only test tooling
  (`@vue/test-utils` via `js-beautify`, `glob` and `minimatch`). Production
  dependencies report 0 vulnerabilities. Do **not** run
  `npm audit fix --force` (it suggests downgrading `@vue/test-utils` to
  2.4.11). Revisit before Step 8 is marked complete.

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
- **TypeScript:** JavaScript with type descriptions, so mistakes are caught before the page runs.
- **Unit test:** an automated check of one small piece of logic. We use Vitest.
- **Pure function:** a function whose result depends only on its inputs; it does not change its arguments, Vue state or the page. `getWinner()` is pure.
- **Lint / format:** linting points out suspicious code; formatting keeps code style consistent.
- **Build:** converting the source code into static files in `dist/` for production.
- **Git commit:** a saved snapshot of the project at one point in time.
- **Repository (repo):** the project plus its Git history, locally or on GitHub.
- **Remote:** a repository stored somewhere else, such as GitHub.
- **CI (continuous integration):** automated checks that run on GitHub after each push.
