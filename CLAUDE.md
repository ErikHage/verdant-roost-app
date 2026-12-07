# verdant-roost-app

Version 2 of the personal website at theferalrooster.com: a Vue 3 and TypeScript single-page app
built from `@feral-auth/vue-components`. The decisions behind it are in
`../ai-changelogs/projects/verdant-roost-app/`. Read them before you change how the app is made.

## Rules

- Use only the Fr* components of `@feral-auth/vue-components`. When no Fr* component fits,
  simplify the feature with Fr* parts. If that loses too much, record the gap as a request for
  feral-vue-components and wait. Do not add a local Vuetify component or a CSS workaround.
- Do not use `v-html`. Rich text is structured data (paragraph arrays, `{ text, url }` links,
  list arrays), rendered with FrText.
- Keep the page data in typed modules in `src/data/`. The app fetches nothing.
- Work on `master`. Never push: the user pushes.
- Write changelogs in `../ai-changelogs/projects/verdant-roost-app/`, never in this repo.

## Checks

Run `npm run lint`, `npm run typecheck` and `npm run format:check` before each commit. The
pre-commit hook strips metadata from staged images in `public/images/`.
