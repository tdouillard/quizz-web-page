# AGENTS.md

## Commands
- Install: `npm install` (CI uses `npm ci`)
- Run: `npm run dev` (port 5173, served under `/quizz-web-page/` because of `base` in `vite.config.js`)
- Build: `npm run build` (output in `dist/`), `npm run preview` to serve it
- Test: `npm run test:run` (must pass before every commit); `npm run coverage` for coverage (`coverage/lcov.info`); `npm test` is watch mode
- Lint / format: `npm run lint`, `npm run lint:fix`

## Stack and layout
- Vanilla JavaScript (ES modules), Vite 7, Vitest 3 with jsdom, ESLint 9.
- `src/QuizzCore.js` (data, navigation), `src/QuizzRender.js` (rendering), `src/QuizzProgress.js` (answers, completion), `src/main.js` (entry, global handlers used by `onclick` attributes in `index.html`).
- `vendor/hub-kit/` holds copies of the Hub kit's changelog panel from `kit-v0.5.0` (`changelog.js`, `elements/changelog.js`, `elements/changelog.css`), copied byte for byte. Don't edit them by hand; take a new kit version by copying the files again.
- `src/changelogPanel.js` registers `<hub-changelog>` (the version line at the bottom of the page) and loads `CHANGELOG.md` when its panel opens.
- Question types live in `src/renderers/`, extend `BaseQuestionRenderer` and are auto-discovered by `src/renderers/registry.js`; a type is only registered if it is listed in `RENDER_TYPES` (`src/utils.js`). `EXTENDING.md` still describes manual registration in `QuizzRender.js`.
- Tests: `src/**/*.test.js` (currently `src/__tests__/`).
- CI: `.github/workflows/ci.yml` runs `npm run test:ci` (junit + coverage) and publishes the Hub test badges; `deploy-gh-pages.yml` builds `dist/` and deploys it with GitHub Pages (Actions) on pushes to `dev`.

## Conventions
- Default branch is `dev`: branch from `dev`, open PRs into `dev` (there is no `main`).
- Conventional Commits, one topic per PR.
- Every change users can notice adds a version at the top of `CHANGELOG.md` in the same commit or PR (feature = minor, fix = patch; docs, CI and internal changes need none) and sets it in `package.json` and `package-lock.json`, then CI checks it.
- No new dependency without a reason in the PR.
- New question types come with unit tests.

## Don't
- Don't remove the Hub badge from the README: it lists the repo on the Hub.
- Don't commit secrets.
- Don't commit `coverage/` or `dist/`.

## Verification
- After a UI change: refresh `screenshots/`.
