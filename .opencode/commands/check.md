---
description: Run type-checking, unit tests, lint and production build; fix failures from the current work
agent: build
---

Verify the project using the scripts defined in `package.json`. Run these from
the project root, in this order:

1. `npm run type-check`
2. `npm run test:unit -- --run`
3. `npm run lint`
4. `npm run build`

Rules:

- Do not add or upgrade dependencies.
- Fix failures caused by the current work only; do not make unrelated
  refactors or weaken tests to make them pass.
- Rerun each check that failed or was affected by a fix.
- Report every command you ran and its real result. If something could not be
  run, say so instead of guessing.
- If this completes a roadmap milestone, update `PROGRESS.md` as described in
  `AGENTS.md`.
