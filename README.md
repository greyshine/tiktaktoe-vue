# Tic-Tac-Toe

A local two-player Tic-Tac-Toe game for one device, built with Vue 3, Vite and
TypeScript. Two people take turns as X and O; X always starts. The game runs
entirely in the browser — there is no backend, no account and no tracking, and
refreshing the page starts a new game.

This is a learning project: the code is kept small and split into clear pieces
so each part is easy to understand.

## Features

- 3x3 board with alternating X and O turns; X starts each round
- Win detection for every row, column and diagonal, plus draw detection
- The three winning cells are highlighted and marked with a check badge; the
  board locks when a round ends
- Live status text ("Player X's turn", "Player X wins!", "It's a draw!")
- **New round** button clears the board at any time
- Keyboard and screen-reader friendly
- Responsive layout for desktop and phone-sized screens
- Respects the `prefers-reduced-motion` setting

## Requirements

- Node.js `^22.18.0` or `>=24.12.0` (see `engines` in `package.json`)
- npm, which comes with Node.js

## Getting started

```sh
npm install
npm run dev
```

Open <http://localhost:5173> in your browser. Stop the dev server with `Ctrl+C`
in the terminal.

## How to play

1. Player X clicks or taps any empty square.
2. Players take turns placing their mark in empty squares.
3. The first player to get three marks in a row — across, down or diagonally —
   wins. If all nine squares are filled with no winner, the round is a draw.
4. Press **New round** to clear the board and let X start again.

You can also play with the keyboard: press `Tab` to move between the New round
button and the board, then `Enter` or `Space` to place a mark.

## Available scripts

| Command                      | What it does                                                         |
| ---------------------------- | -------------------------------------------------------------------- |
| `npm run dev`                | Starts the local development server at `http://localhost:5173`       |
| `npm run type-check`         | Checks TypeScript types, including `.vue` files                      |
| `npm run test:unit -- --run` | Runs all unit and component tests once (omit `--run` for watch mode) |
| `npm run lint`               | Runs oxlint and ESLint with automatic fixes                          |
| `npm run format`             | Formats `src/` with Prettier                                         |
| `npm run build`              | Type-checks and builds the production files into `dist/`             |
| `npm run package`            | Builds the app and creates the deployable archive in `artifacts/`    |
| `npm run preview`            | Serves the production build locally for a final check                |

## Project structure

```text
src/
├── App.vue                 Page layout; connects the composable to the components
├── assets/main.css         Shared colours, reset and global focus styles
├── components/
│   ├── GameBoard.vue       Responsive 3x3 grid of cells
│   ├── GameCell.vue        One square: button, mark, highlight and label
│   └── GameStatus.vue      Live status message and "New round" button
├── composables/
│   ├── useTicTacToe.ts     Reactive game state and play/reset actions
│   └── __tests__/          Composable tests
├── game/
│   ├── ticTacToe.ts        Pure game rules (no Vue, no DOM)
│   └── __tests__/          Rule tests
└── __tests__/App.spec.ts   Integration tests for the page

scripts/
└── package.mjs             Creates the deployable archive and checksum
```

`npm run build` writes production files to `dist/`. `npm run package` also
writes the release archive and checksum to `artifacts/`. Both folders are
generated and ignored by Git.

### How the pieces fit together

1. **Rules (`src/game/ticTacToe.ts`)** — pure TypeScript functions that check
   winning lines, draws and the next player. They never touch Vue or the page.
2. **State (`src/composables/useTicTacToe.ts`)** — wraps the rules in Vue
   reactivity. Components receive read-only state and call `play(index)` or
   `reset()` instead of changing the board directly.
3. **Components (`src/components/` and `src/App.vue`)** — display state and
   emit events. They contain no game rules.

Tests live in `__tests__` folders so `tsconfig.vitest.json` type-checks them
along with the application code.

## Accessibility notes

- Every cell is a real `<button>` with a label such as
  "Row 1, column 1, X, winning cell".
- Cells use `aria-disabled="true"` instead of the native `disabled` attribute,
  so keyboard focus stays on the square just played. Click and emit guards
  ignore input on occupied or finished cells.
- The status line uses `role="status"` with `aria-live="polite"` and
  `aria-atomic="true"`, so screen readers announce turn and result changes.
- Winning cells combine an amber highlight, a check badge and the "winning
  cell" label, so the result is not conveyed by colour alone.
- Focus outlines are visible, text and cell borders meet WCAG AA contrast, and
  animations are turned off when reduced motion is requested.

## Building and deploying the release artifact

```sh
npm run package
```

This builds the production files (with type-checking) and writes:

- `artifacts/tictactoe-1.0.0.tar.gz` — the static site, with `index.html`,
  `favicon.svg` and `assets/` at the top level of the archive
- `artifacts/tictactoe-1.0.0.tar.gz.sha256` — a SHA-256 checksum of the archive

The archive is rebuilt from source and ignored by Git. The server does not need
Node.js or npm; any web server that serves static files works (nginx, Apache,
Caddy, a shared host, and so on). Serve the extracted files at the domain root,
because the asset URLs start with `/assets/`. To deploy under a subfolder,
configure Vite's `base` option and rebuild.

On a Linux server, copy both files from `artifacts/` and run:

```sh
sha256sum -c tictactoe-1.0.0.tar.gz.sha256
sudo mkdir -p /var/www/tic-tac-toe
sudo tar -xzf tictactoe-1.0.0.tar.gz -C /var/www/tic-tac-toe
```

Then point the web server's document root at `/var/www/tic-tac-toe` and open its
address in a browser. On macOS, use `shasum -a 256 -c` instead of
`sha256sum -c`.

## Continuous integration

`.github/workflows/ci.yml` runs the same checks as the local workflow on every
push to `main` and on pull requests: type-check, unit tests, lint and build.

## Scope and planning

Version 1 is a local browser game with its source on GitHub and a deployable
static build made with `npm run package`. We do not host it publicly as part of
this project. Computer opponents, online multiplayer, accounts, saved scores,
sound, Vue Router, Pinia and UI libraries are intentionally left out. The
roadmap, decisions and current status are recorded in
[`PROGRESS.md`](./PROGRESS.md). Rules for working on the project are in
[`AGENTS.md`](./AGENTS.md).
