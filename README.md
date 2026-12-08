# verdant-roost-app

The personal website at theferalrooster.com: a Vue 3 and TypeScript single-page app built from
`@feral-auth/vue-components`.

## Running locally

1. Use Node 24 or later (`.nvmrc`).
2. `@feral-auth/vue-components` is a private package on npmjs. Put a read-only npm token in your
   user-level `~/.npmrc`:

   ```
   //registry.npmjs.org/:_authToken=<token>
   ```

3. `npm install`. Its `prepare` script points git at the hooks in `.githooks/`.
4. `npm run dev`, then open http://localhost:5178.

## Scripts

| Script                   | What it does                                                                    |
| ------------------------ | ------------------------------------------------------------------------------- |
| `dev`                    | Starts the dev server on port 5178                                              |
| `build`                  | Builds the site into `dist/`                                                    |
| `serve`                  | Serves `dist/` to check a build                                                 |
| `lint`                   | ESLint, failing on any warning                                                  |
| `format`, `format:check` | Prettier                                                                        |
| `typecheck`              | `vue-tsc`                                                                       |
| `check-images`           | Fails if an image in `public/images/` holds metadata, or an image is outside it |
| `test:unit`              | The unit tests in `spec/unit/` (Vitest, jsdom)                                  |
| `test:unit:watch`        | The unit tests, run again on each change                                        |
| `test:unit:coverage`     | The unit tests with coverage. Fails below 100% on `src/data/` and `src/utils/`  |

## Images

Put images in `public/images/`. The pre-commit hook removes EXIF, GPS and other metadata from
each staged JPEG or PNG there, and refuses an image anywhere else. Only `public/favicon.ico` is
allowed outside it.
