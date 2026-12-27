# Contributing

Thanks for helping improve Quizz Web Page.

## Workflow

1. Branch off `dev` (the default branch): `feat/<topic>`, `fix/<topic>`, `docs/<topic>`.
2. Install with `npm install` and run the app with `npm run dev`.
3. Before committing:
   - `npm run test:run` passes;
   - `npm run coverage` does not show a coverage drop;
   - `npm run lint` reports no new errors.
4. Every change users can notice adds a version in `CHANGELOG.md` (feature = minor, fix = patch; docs, CI and internal changes need none), set in `package.json` and `package-lock.json`, in the same PR. CI checks it.
5. Commit with [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `chore:`, `ci:`.
6. Open a PR against `dev` with a short description. For UI changes, add a screenshot and refresh the files in `screenshots/`.

## Adding a question type

Follow [EXTENDING.md](EXTENDING.md): create a renderer in `src/renderers/` (it is auto-discovered by `src/renderers/registry.js`; add its type to `RENDER_TYPES` in `src/utils.js`), add a sample question in `src/sampleData.js` and unit tests in `src/__tests__/`.

## Rules

- One topic per PR.
- No new dependency without a reason in the PR.
- Keep the Hub badge in the README.
- Never commit secrets, `coverage/` or `dist/`.
