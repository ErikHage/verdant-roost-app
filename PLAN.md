# verdant-roost-app plan

Version 2 of the personal website (theferalrooster.com). Delete this file when the last
phase is complete. Decisions live in `ai-changelogs/projects/verdant-roost-app/`.

## Gate

Do not start any phase until `@feral-auth/vue-components` 1.0.0 is published to npm.

## Decisions

- **Stack:** Vue 3, TypeScript (~6.0), `<script setup lang="ts">`, Vuetify 4, vue-router,
  Vite. Type check with `vue-tsc --noEmit`. No Pinia and no axios: there is no service.
- **Components:** Fr* only. When no Fr* component fits, simplify the feature with Fr*
  parts first. If that loses too much, record the gap as a feral-vue-components request
  and wait. No local Vuetify or CSS workarounds.
- **Data:** typed TS modules in `src/data/`, bundled into the app. No fetch. Rich text is
  structured data (paragraph arrays, `{ text, url }` links, list arrays). No `v-html`.
- **Paths:** served at the domain root. Vite `base: '/'`. Keep the old URL paths
  (`/about-me`, `/professional-experience`, `/personal-projects`, `/red-white-and-brew`,
  `/reading/log`, `/reading/stats`, `/reading/series`).
- **SEO:** site-wide description and Open Graph tags in `index.html`. FrAppShell names
  the window `<nav link title> - <index.html title>`, so the router sets no titles
  (decided in Phase 1). `robots.txt` and `sitemap.xml` are static files in `public/`.
- **Dev port:** 5178. Add it to `../PORT_MAPPINGS.md`.
- **Image:** `ehage/verdant-roost-app`, copied from vigilant-harvest-app:
  `nginx-unprivileged`, port 8080, enforcing CSP, HEALTHCHECK. Host port 33556 (the old
  site's port) at cutover.
- **CI:** copied from vigilant-harvest-app. A `checks` job (lint, typecheck, unit tests
  with coverage) gates the image job.
- **Tests:** unit tests only (Vitest, jsdom). 100% coverage threshold on `src/data` and
  `src/utils`. Views have tests but no threshold. No UI or end-to-end tests until a
  service or database exists. The dsl-tests skill applies only then.
- **Content:** fix known stale content and typos during each page's port. Each page phase
  lists its fixes.
- **Images:** copy into `public/images/`. Strip EXIF and GPS data with a pre-commit hook
  before the first image commit.
- **Branch:** commit each phase directly to `master`, like the reference apps (confirmed in
  Phase 1).

## How each phase starts

1. Run the grill-me skill (`/mattpocock-skills:grill-me`) on the phase before any code is
   written. Grill the user until every decision in the phase is settled.
2. Record the answers in this file under the phase, and in the phase's changelog entry.

## How each phase ends

1. Run `npm run lint`, `npm run typecheck`, and `npm run test:unit:coverage`. All pass.
   Step 1 applies from Phase 3, when `package.json` exists (decided in Phase 2).
2. Append an entry to the phase's changelog file in
   `ai-changelogs/projects/verdant-roost-app/` (feature-changelog skill). The user commits
   ai-changelogs.
3. Commit with the commit-messages skill. Do not push.
4. Mark the phase done in this file.

## Phase 1 — Analyze the reference apps (done 2026-12-06)

Read feral-authentication, voracious-appetite-app, and vigilant-harvest-app. Record in
this file how they use FrAppShell and the other Fr* components:

- `src/plugins/vuetify.js`: CSS import order, `createFeralVuetifyOptions()`, and why
  Vuetify loads before `App.vue` in `main.js`.
- `App.vue`: FrAppShell props (`title`, `subtitle`, `storage-prefix`, `sections`,
  `active-view`, `search-sources`, `view-title`) and slots (`#toolbar-start` with
  FrBreadcrumbs, `#toolbar`).
- `src/utils/navigation.js`: `sections`, `activeViewFor()`, `crumbsFor()`.
- Which Fr* components each page uses, and how much custom CSS remains. voracious is the
  closest model: no auth, flat routes, no raw `v-*` tags.
- Unit test helpers: `spec/setup.js`, `spec/helpers/mount.js`, `App.spec.js`.

Changelog group: `component-review`.

### Phase 1 findings (done 2026-12-06, before 1.0.0)

**Model app:** voracious-appetite-app. It has no login, flat routes, Fr* on every page,
and no raw `v-*` tags. The apps are JavaScript with the Options API. Translate each
pattern to TypeScript with `<script setup>`. Keep the file names and exported names.

**Shell, as voracious does it:**

- `src/main.ts` imports the Vuetify plugin before `App.vue`. Its styles declare the order
  of Vuetify's CSS layers, and the reset outranks the Fr* styles if it loads after them.
  Then `loadFonts()`, `app.use(router)`, `app.use(vuetify)`. No Pinia.
- `src/plugins/vuetify.ts` imports, in this order: `@mdi/font/css/materialdesignicons.css`,
  `vuetify/styles`, `@feral-auth/vue-components/styles.css`. It exports
  `createVuetify(createFeralVuetifyOptions())`.
- `src/plugins/webfontloader.ts` loads Roboto from Google Fonts, as all three apps do. The
  CSP allows Google Fonts.
- `App.vue` is FrAppShell with `title="Feral"`, a `subtitle` (the site name, decided in
  Phase 2), `storage-prefix`, `:sections`, `:active-view`, and `<router-view/>` as the
  default slot. FrBreadcrumbs goes in `#toolbar-start` with `density="compact"`. No user
  menu, because there is no login.
- `src/utils/navigation.ts` exports:
  - `sections`, as FrAppShell takes them. Each item's `value` is its route name.
  - `activeViewFor(path)`: the longest link path that the path is at or under.
  - `crumbsFor(path, small)`: the page's crumb, with Reading › Log / Stats / Series under
    Reading. Only the last crumb on a small screen (`smAndDown`).
- Window title: FrAppShell sets `<nav link title> - <base>`, where the base is the
  `index.html` title. Not Found passes `view-title`.

**Layout:** page components go in `src/components/views/<Name>Page.vue`. Shared parts go
in `src/components/<area>/`.

**Unit test helpers, from voracious:**

- `spec/setup.ts`: a ResizeObserver stub, and `document.title` set as in `index.html`.
  Add the visualViewport stub and `enableAutoUnmount(afterEach)` from
  feral-authentication.
- `spec/helpers/mount.ts`: `mountWithPlugins(component, options)`, with a fresh
  `createVuetify({ components, directives })`.
- `spec/unit/App.spec.ts` mounts with `createFeralVuetifyOptions(...)` and a router with
  memory history.
- `spec/unit/` mirrors `src/`, for example `utils/navigation.spec.ts` and
  `router/index.spec.ts`.

**Not copied:**

- voracious's 15 lines of phone CSS in `App.vue`, which remove the shell's side padding
  below 600px. Requested upstream instead, in feral-vue-components'
  `components to do.txt`. verdant-roost ships without it until the library does it.
- Pinia, axios, `api/`, `store/`, and the auth guard and split frame of
  feral-authentication and vigilant-harvest-app.

## Phase 2 — Review feral-vue-components 1.0.0 and design each page (done 2026-12-07)

1. Read the library's `CHANGELOG.md` 1.0.0 section and its exported components.
2. Design the shell: FrAppShell title, subtitle, storage prefix, and nav sections:
   - pages: Home, About Me, Professional Experience, Personal Projects,
     Red White & Brew, Reading (log, stats, series);
   - apps (`href`, new tab): Voracious Appetite, Tic-Tac-Toe, Vigilant Harvest;
   - links (`href`): GitHub, LinkedIn.
3. For each page phase below, write a table: section of the page → Fr* component(s).
4. Map Font Awesome icons to `mdi-*` icons.
5. Map the skill color groups (language, markup, framework, database, infrastructure,
   other) to a Fr* rendering, for example FrChip colors.
6. List each gap and its decision (simplified, or requested upstream).

Changelog group: `component-review`.

### Gap analysis (done early, 2026-12-06, against the library's `master` before 1.0.0)

Checked against the components on `master` at `d6cd76b`. Phase 2 checks it again against
the published 1.0.0.

**Upstream requests.** Both specs are in feral-vue-components' `components to do.txt`.
Phase 2 checks whether each one shipped. If one did not, ask the user before building the
pages that need it.

| Request | Need | Pages |
|---|---|---|
| FrImageGallery (new) | Thumbnail grid. A thumbnail opens a dialog with the photo, its caption, previous and next buttons (and arrow keys), and "n of m". Captions show only in the dialog. The gallery does not collapse. | About Me, Personal Projects, Red White & Brew |
| `to` prop on FrText | An inline link in prose that uses the router, with no page reload. | Home |
| Phone padding in FrAppShell (added in Phase 1) | No side padding below 600px, so no app needs voracious's CSS override. | All |

**Simplified with existing Fr\* parts:**

- **Red White & Brew carousel:** replaced by FrImageGallery. No auto-rotation.
- **Sticky scrollspy sub-nav** (About Me, Professional Experience): dropped. Use section
  headings with ids, FrBackToTop on long pages, and a router `scrollBehavior` so that
  `/about-me#hobbies` still scrolls to the section.
- **Collapsed hobby galleries:** each gallery goes in an FrAccordionPanel titled
  "Photos (n)".

**No gap. These map to existing parts:**

- Skill badges: FrChip `size="tag"`. Group hues are red (languages), amber (markup), blue
  (frameworks), green (databases), cyan (infrastructure) and grey (other).
- Tooltips on icon links: FrTooltip around FrIconBtn.
- Cards: FrCard (education, jobs, projects). Logos: FrAvatar or FrImage. Project
  accordions: FrAccordion.
- Two-column project grid: FrGrid.
- Reading tables: FrTable, or FrDataTable if Phase 2 wants sorting and search. Series:
  FrAccordion with FrTable.
- Footer copyright: the FrAppShell `footer` slot.
- GitHub and LinkedIn links: `href` nav items or FrIconBtn in `toolbar-actions`. Phase 2
  decides which.

### Shell draft (done early, 2026-12-06, before 1.0.0)

Phase 2 checks this draft in the browser against the published 1.0.0.

**FrAppShell props:** `title="Feral"`, `subtitle="Erik Hage"`,
`storage-prefix="verdant-roost"`. The `index.html` `<title>` is "Erik Hage", so a window
reads, for example, "About Me - Erik Hage". No `search-sources`: the command palette lists
the drawer links only. Revisit after the pages exist.

**Drawer sections** (`src/utils/navigation.ts`). Each `value` is the route name.

| Section | Title | `value` | Icon | Target |
|---|---|---|---|---|
| (no label) | Home | `home` | `mdi-home` | `/` |
| | About Me | `about-me` | `mdi-account` | `/about-me` |
| | Professional Experience | `professional-experience` | `mdi-briefcase` | `/professional-experience` |
| | Personal Projects | `personal-projects` | `mdi-code-braces` | `/personal-projects` |
| | Red White & Brew | `red-white-and-brew` | `mdi-glass-mug-variant` | `/red-white-and-brew` |
| Reading | Log | `reading-log` | `mdi-book-open-variant` | `/reading/log` |
| | Stats | `reading-stats` | `mdi-chart-bar` | `/reading/stats` |
| | Series | `reading-series` | `mdi-bookshelf` | `/reading/series` |
| Apps | Voracious Appetite | `voracious-appetite` | `mdi-silverware-fork-knife` | `href` https://theferalrooster.com/apps/voracious-appetite |
| | Vigilant Harvest | `vigilant-harvest` | `mdi-sprout` | `href` https://theferalrooster.com/apps/vigilant-harvest |
| | Tic-Tac-Toe | `tic-tac-toe` | `mdi-grid` | `href` https://theferalrooster.com/apps/tic-tac-toe |

The drawer opens `href` items in a new tab. Feral Authentication stays out of the Apps
section, as on the old site.

**Toolbar:**

- `#toolbar-start`: FrBreadcrumbs (Phase 1).
- `#toolbar-actions`: FrIconBtn `mdi-github` (https://github.com/ErikHage) and
  FrIconBtn `mdi-linkedin` (https://www.linkedin.com/in/erik-hage-9553a642/). Each has
  `href`, `target="_blank"` and a `label` ("GitHub", "LinkedIn").

**Footer:** FrText "© {current year} TheFeralRooster" in the `#footer` slot. It is not
pinned, so it scrolls with the page.

**Skill badges:** confirmed as FrChip `size="tag"` with the group hues listed above. Phase 2
checks their contrast in both feral themes.

### Phase 2 design (done 2026-12-07, against the published 1.0.0)

Checked against feral-vue-components `f4a101e` ("chore(release): Release 1.0.0"). The
library has no git tags, and `master` was at that commit.

**Upstream requests: all three shipped in 1.0.0.**

| Request | 1.0.0 API | Decision |
|---|---|---|
| FrImageGallery | `images` (`{ src, caption }[]`, required), `label` (required, the dialog title), `min-thumb-width` (160), `aspect-ratio` (1). Previous, Next, arrow keys and "n of m" show from 2 photos up. | Use as shipped. The caption is also the thumbnail's alt text and hover tooltip. Accepted, no new request. |
| FrText `to` | `to: string \| RouteLocation` renders RouterLink. A link is primary-coloured and underlined. | Use for internal links. |
| Phone padding | FrAppShell and FrPage have no side padding below 600px. | Nothing to do. |

`components to do.txt` no longer exists. Nothing is lost, because all its requests shipped.

**Shell:** the shell draft above still fits. FrAppShell changed no prop, slot or `sections`
shape since 0.6.3. `href` items always open in a new tab. Its `title` is required.

- **Theme:** `createFeralVuetifyOptions()` with no `themes` option. The 1.0.0 default is
  `['dark','light']`, so a new visitor sees Dark.
- **Footer:** FrText `variant="caption"` `align="center"` `muted`.
- **Browser check:** moved to Phase 3, after `App.vue` exists. The playground cannot run
  this app's `sections`.

**Shared parts:**

- **Page frame:** each view is an FrPage with `title`. FrPage renders the h1 that
  FrAppShell focuses after navigation. Section headings are FrText `variant="h2"` with an
  `id` for the anchor. FrBackToTop goes on About Me, Professional Experience, Reading Log
  and Reading Series.
- **`src/components/text/RichText.vue`:** renders the structured rich text with FrText
  only. A paragraph is `body1`. An internal link uses `to`. An external link uses `as="a"`
  with `href`. FrProse is not used, because its `html` prop is `v-html`.
- **`src/components/projects/ProjectCard.vue`,** for Personal Projects and Home:
  - FrCard `title` = project name.
  - `header-end`: one FrIconBtn per link, each in an FrTooltip with the same text as its
    `label`. FrIconBtn's `label` alone is for screen readers only.
  - Body: the summary (RichText), then an FrInline of skill chips.
  - Photos: an FrAccordion with one FrAccordionPanel "Photos (n)" that holds an
    FrImageGallery.
- **Skill chips:** FrChip `size="tag"`, `variant="tonal"`, with the group hue. Contrast of
  tonal `tag` chips, measured in the playground (WCAG ratio, text against the chip):

  | Hue | Group | Dark | Light |
  |---|---|---|---|
  | red | languages | 8.15 | 9.04 |
  | amber | markup | 11.20 | 5.70 |
  | blue | frameworks | 8.98 | 8.30 |
  | green | databases | 9.44 | 7.80 |
  | cyan | infrastructure | 9.76 | 7.02 |
  | grey | other | 9.73 | 7.64 |

  All pass AA (4.5:1). The old site's groups and skills are in
  `personal-website/src/helpers/skill-color-map.ts`.

**Icons** (Font Awesome → mdi):

| Old | New | Use |
|---|---|---|
| `fa-brands fa-github` (navbar) | `mdi-github` | Toolbar link to GitHub |
| `fa-brands fa-linkedin` | `mdi-linkedin` | Toolbar link to LinkedIn |
| `fa-brands fa-github` ("See Code") | `mdi-github` | Project code link |
| `fa-solid fa-arrow-up-right-from-square` ("Open App") | `mdi-open-in-new` | Project app link |
| (new, "See on npm") | `mdi-npm` | ts-simple-dsl npm link |
| `fa-solid fa-camera` + `fa-solid fa-chevron-down` | none | Replaced by the "Photos (n)" panel |

**Pages.** Each table lists the page's sections in order.

Home (Phase 8):

| Section | Fr* |
|---|---|
| Heading "Personal Website of Erik B. Hage" | FrPage `title` |
| Photo `erik.jpg` | FrImage, `width` 400 |
| Intro, with links to `/about-me#hobbies` and `/personal-projects` | RichText (`to` links) |
| Random project | ProjectCard |

About Me (Phase 9):

| Section | Fr* |
|---|---|
| Heading | FrPage `title="About Me"` |
| Summary | FrCard `title="Summary"`, RichText |
| Education (3) | FrText h2 `#education`. One FrCard per school: `title` = school, `subtitle` = degree and accolades, the date in `title-end`. FrAvatar `square` logo beside the RichText description. |
| Achievements (6) | FrText h2 `#achievements`. One FrCard per achievement: `title` = name, RichText body. |
| Hobbies (7) | FrText h2 `#hobbies`. One FrCard per hobby: RichText, links as FrText links, and the "Photos (n)" panel. |
| | FrBackToTop |

Professional Experience (Phase 10):

| Section | Fr* |
|---|---|
| Heading | FrPage `title="Professional Experience"` |
| Full Time (8 jobs) | FrText h2 `#full-time`. One FrCard per company: `title` = company, FrAvatar logo, one FrText row per job title with the tenure muted at the end of the row, the RichText summary, then an FrAccordion (one panel open at a time) with one panel per project: the summary and the skill chips. |
| Consulting Gigs / Side Work (2) | FrText h2 `#gigs`. The same card. |
| | FrBackToTop |

Personal Projects (Phase 7):

| Section | Fr* |
|---|---|
| Heading | FrPage `title="Personal Projects"` |
| Projects | FrGrid `:max-columns="2"` of ProjectCard |

Red White & Brew (Phase 11):

| Section | Fr* |
|---|---|
| Heading | FrPage `title` |
| Logo | FrImage |
| Intro (founded 2016, closed February 2025) | FrCard, RichText |
| 6 photos | FrImageGallery |

Reading (Phase 12):

| Page | Fr* |
|---|---|
| Log | FrPage, FrDataTable with search, sortable columns, a default sort of Start newest first, `page-size` 25. Columns: Title, #, Author, Start, Finish, Days. FrBackToTop. |
| Stats | FrPage, an FrTable of the four key/value rows (Currently Reading, Books Read, Last Finished, Books Per Year), and an FrTable "Books per Year" (year, count). |
| Series | FrPage, an FrAccordion with one panel per series (A–Z), each with an FrTable. Columns: Title, #, Author, Start, Finish, Days. No Series column, because the panel title says it. FrBackToTop. |

Not Found (Phase 13):

| Section | Fr* |
|---|---|
| Heading | FrPage `title="Page Not Found"`, and `view-title="Page Not Found"` on FrAppShell |
| Message "Sorry, that page doesn't exist." | FrText |
| Link | FrText `to="/"` "Back to the homepage" |

**Gaps:** none open. Every page maps to 1.0.0 components and RichText, which is made of
FrText.

## Phase 3 — Project setup (done 2026-12-07)

- `package.json`: name `verdant-roost-app`, exact pin of
  `@feral-auth/vue-components@1.0.0`, `@mdi/font`, `vuetify` ^4, `vue`, `vue-router`.
  Scripts: `dev` (`vite --port 5178`), `build`, `serve`, `lint`, `typecheck`, and
  `prepare` (sets `core.hooksPath=.githooks`).
- `tsconfig*.json` modelled on feral-vue-components. ESLint flat config with
  `typescript-eslint` and `eslint-plugin-vue`.
- `vite.config.ts`: `vue()`, `vuetify({ autoImport: true })`, alias `@` → `src`,
  `base: '/'`, overlay entries in `optimizeDeps.include` as in the apps.
- `src/main.ts` (Vuetify plugin first), `src/plugins/vuetify.ts`, `src/App.vue` with
  FrAppShell, `src/router/index.ts` with one placeholder view per page and a catch-all
  not-found route, `src/utils/navigation.ts`.
- `index.html`: site-wide description and Open Graph tags.
- `public/`: `favicon.ico`, `robots.txt`, `sitemap.xml` (same 8 URLs).
- Image metadata protection, ported from personal-website:
  `tools/strip-image-metadata.mts` and `.githooks/pre-commit`. Then copy the images
  from `personal-website/public/images/` (leave out unused `logos/adp_logo.png` and
  `backgrounds/`).
- `.gitignore`, `.dockerignore` (from vigilant-harvest-app), `CLAUDE.md`, `README.md`.
- Add port 5178 to `../PORT_MAPPINGS.md`.
- Check the shell in the browser (moved from Phase 2): drawer sections, `href` items in a
  new tab, toolbar icon buttons, breadcrumbs, footer, window titles, and both themes.

Changelog group: `project-setup`.

### Phase 3 decisions (grilled 2026-12-07)

Facts found first:

- typescript-eslint supports TypeScript `<6.1.0`, so `typescript ~6.0` stays, though 7.0.2
  is the latest.
- `@feral-auth/vue-components` is private on npmjs. It does not resolve without a token.
  Locally the token is in the user-level `~/.npmrc`.
- The strip tool uses Node built-ins only and needs Node 24 or later.
- `backgrounds/` is not unused, as this plan said: the old `main.css` uses it as the page
  background. It still stays out, because the Fr* themes set the background.

Decisions:

- **Untracked files:** `.gitignore` lists `.idea`. `NEXT_PROMPT.md` stays untracked.
- **Three commits, in this order:**
  1. `build: Scaffold the Vue and TypeScript app`
  2. `build: Strip image metadata before each commit`
  3. `chore: Add the site images`, staged with the hook active
- **Placeholder views:** an FrPage with the page's final `title` and no body. The
  catch-all route and the `view-title` wiring go in now. Phase 13 adds the Not Found body.
- **`../PORT_MAPPINGS.md`:** edited in place. It is in no repo.
- **Versions:** latest caret ranges (vue ^3.5.47, vue-router ^5.6.1, vuetify ^4.3.6,
  vite ^8.4.1, @vitejs/plugin-vue ^6.1.1, vite-plugin-vuetify ^2.1.3, vue-tsc ^3.4.1,
  ESLint 10), `typescript ~6.0`, `@feral-auth/vue-components` exactly `1.0.0`.
- **Lint and format:** the library's `eslint.config.mjs` and Prettier settings.
  `lint` is `eslint . --max-warnings 0`. Add `format` and `format:check`.
- **`package.json`:** `"type": "module"`, `"private": true`, version `1.0.0` (a remake of
  the original site, not an iteration of it), `engines.node ">=24"`. `.nvmrc` holds `24`.
- **Strip tool:** ported unchanged with `.githooks/pre-commit`, `.gitattributes`
  (`.githooks/* text eol=lf`), and a `check-images` script. The allow list adds
  `public/favicon.ico`. The old `pre-push` hook is not ported. The tool's tests move to
  Vitest in Phase 4.
- **Images:** all except `logos/adp_logo.png`, `backgrounds/`, `feralrooster.jpg` (the
  shell shows "Feral" as text) and `images/favicon.ico` (it moves to `public/favicon.ico`).
- **`index.html`:** title "Erik Hage". The description and `og:description` are "Personal
  website of Erik B. Hage: hobbies, personal projects and professional experience."
  `og:type` website, `og:title` "Erik Hage", `og:url` `https://theferalrooster.com/`,
  `og:image` `https://theferalrooster.com/images/erik.jpg`. No Twitter tags and no
  canonical. Cloudflare injects its beacon at the edge, so Phase 5 adds only its CSP entry.
- **`CLAUDE.md`:** short. Fr* only, with the gap rule. No `v-html`. Data in `src/data/`.
  Work on `master` and never push. Changelogs go in `ai-changelogs`.
- **`README.md`:** running locally, the npm token for `@feral-auth`, the dev port, the
  scripts.
- **Decided without asking:** `optimizeDeps.include` lists VOverlay, VDialog, VMenu and
  VTooltip. `tsconfig.json` follows the library's. The router's `scrollBehavior` scrolls to
  a `#hash`, else to the top.
- **End of phase:** `test:unit:coverage` arrives in Phase 4, so Phase 3 ended on `lint`,
  `typecheck`, `format:check`, `build` and `check-images`.

## Phase 4 — Unit test setup (done 2026-12-07)

- `vitest.config.ts` with `mergeConfig` of the Vite config: `jsdom`, `globals`,
  `pool: 'vmThreads'`, `server.deps.inline: ['vuetify']`, `TZ = 'America/New_York'`.
- Coverage: v8, include `src/**`, thresholds 100% on `src/data/**` and `src/utils/**`.
- `spec/setup.ts` (ResizeObserver and visualViewport stubs, `enableAutoUnmount`) and
  `spec/helpers/mount.ts` (`mountWithPlugins`), from the apps.
- First specs in `spec/unit/`, which mirrors `src/`: `App.spec.ts`,
  `router/index.spec.ts`, `utils/navigation.spec.ts`, and the strip tool's test.
- Scripts: `test:unit`, `test:unit:watch`, `test:unit:coverage`.

Changelog group: `unit-testing`.

### Phase 4 decisions (grilled 2026-12-07)

Facts found first:

- All three apps set `pool: 'vmThreads'` and `server.deps.inline: ['vuetify']`. Their
  coverage has `include: ['src/**']` and no thresholds. Only the library has thresholds.
- feral-authentication and vigilant-harvest-app set `TZ` at the top of the Vitest config.
  voracious sets none. `America/New_York` is west of Greenwich, so it catches a date-only
  string read as UTC midnight, the bug the library's `America/Los_Angeles` is chosen for.
- The library type-checks its specs through `tsconfig.json` (`include` has `test`, `types`
  has `vitest/globals`). There is no separate spec tsconfig.
- The old strip tool tests (8, `node:test`) run the tool as a separate Node process. The
  tool exports nothing.
- vigilant-harvest-app's CI runs `test:unit`, not `test:unit:coverage`. Phase 6 changes
  that here.

Decisions:

- **App.spec:** the real `routes` in memory history, not voracious's stand-in page. It
  checks the shell props, the 11 drawer links (`target="_blank"` on the Apps), the toolbar
  links, the footer year, and per page the h1, window title, active link and crumbs. It
  checks the 404 window title.
- **`mountWithPlugins`:** the apps' name and signature, with
  `createVuetify(createFeralVuetifyOptions({ components, directives }))`.
- **visualViewport:** the apps' class stub, not the library's `null`.
- **Strip tool test:** the 8 tests ported to `spec/unit/tools/strip-image-metadata.spec.ts`,
  same cases, still a separate process. No coverage threshold for `tools/`.
- **No view specs now.** Each page phase adds its view's spec.
- **Two commits:**
  1. `test: Run the unit tests with Vitest`
  2. `test: Port the image metadata tests to Vitest`
- **Decided without asking:** latest caret ranges (vitest ^5.1.2, @vitest/coverage-v8
  ^5.1.2, @vue/test-utils ^2.6.0, jsdom ^31.0.1). `spec` in `tsconfig.json`'s `include`,
  `vitest/globals` in its `types`, and Vitest globals for `spec/**` in ESLint. Coverage
  excludes `src/**/*.d.ts`.

## Phase 5 — Docker image (done 2026-12-07)

- `Dockerfile` copied from vigilant-harvest-app: build on `node:lts-alpine` with the
  BuildKit `npmrc` secret, serve from `nginxinc/nginx-unprivileged:stable-alpine` on
  8080, copy `dist` to the nginx root, HEALTHCHECK on `http://127.0.0.1:8080/`.
- `nginx.conf`: `listen 8080`, `/tmp` paths, `server_tokens off`, security headers,
  `try_files $uri $uri/ /index.html`, long cache for assets, no cache for `index.html`.
- CSP: enforcing, `default-src 'self'`, plus the Cloudflare insights beacon. No Font
  Awesome or jsDelivr entries.
- `docker-compose.yml`: `ehage/verdant-roost-app:${VERSION_TAG}`, `33556:8080`. Keep
  `version: '3'`, as personal-website does, because the server runs Compose 1.25.
- Verify: build from a clean worktree, run the container, open each route, and prove the
  npm token is in no layer (`docker save` and a search with a control string).

Changelog group: `deployment-readiness`.

### Phase 5 decisions (grilled 2026-12-07)

Facts found first:

- vigilant-harvest-app has no compose file. Its build stage runs only `npm run build`. Lint
  and tests run in CI's `checks` job.
- voracious and feral-authentication serve from root `nginx:stable-alpine` on port 80.
  feral-authentication's CSP is report-only. Only vigilant-harvest-app is unprivileged and
  enforcing.
- This app still loads Roboto through webfontloader, so the CSP needs the Google Fonts
  entries. `src/` and the library's `dist` have no `eval`, `blob:` or `fetch`. FrStamp's CSS
  has a `data:` mask image, which `img-src 'self'` blocks. No page uses FrStamp.
- `tfr-nginx-server` adds no headers of its own on `location /`, so the app's headers pass
  through unchanged.

Decisions:

- **One commit:** `build: Serve the app from an nginx image`, with `Dockerfile`,
  `nginx.conf`, `.dockerignore` and `docker-compose.yml`.
- **CSP and headers:** vigilant-harvest-app's enforcing policy and four security headers,
  word for word, and `server_tokens off`.
- **Unknown paths:** as in the other apps. `try_files` falls back to `index.html` with a 200,
  and the app shows its Not Found view. Rejected: a route list in `nginx.conf` for a real 404.
- **Cache:** `expires max` on `/assets/` only (Vite's hashed files). No expiry on
  `public/` files, whose names never change. `expires -1` on `index.html`.
- **Compose:** `ehage/verdant-roost-app:${VERSION_TAG:-latest}`, `restart: always`,
  `container_name: verdant-roost-app`, `33556:8080`, `version: '3'`.
- **Decided without asking:** base images as in vigilant-harvest-app. `.dockerignore` from
  vigilant-harvest-app without its UI-suite entries, plus `PLAN.md`, `NEXT_PROMPT.md` and
  `.claude`. `PORT_MAPPINGS.md` gets the row 8080 → 33556. The token check uses the user's
  `~/.npmrc` as the secret. The final image holds no `package.json`, so the check searches
  two images: the build stage, with a `package.json` line as the control string, and the
  final image, with an `nginx.conf` line.

## Phase 6 — GitHub Actions (done 2026-12-07)

- `.github/workflows/docker-image.yml` copied from vigilant-harvest-app,
  `IMAGE: ehage/verdant-roost-app`. Add `npm run typecheck` and use
  `test:unit:coverage` in the `checks` job.
- In the build step, set `provenance: false` and
  `outputs: type=image,oci-mediatypes=false,push=${{ github.ref == 'refs/heads/master' }}`
  in place of `push:`, with the comment from tfr-nginx-server's workflow. Docker 18.03
  cannot pull an OCI index or manifest. It fails with "missing signature key".
- Lint the workflow with actionlint in Docker.
- The user creates the Docker Hub repo (public: the image holds no secrets) and adds the
  `NPM_TOKEN` and `DOCKERHUB_TOKEN` secrets before the first master push.
- Commit as `ci: Build the Docker image with GitHub Actions`.

Changelog group: `deployment-readiness`.

### Phase 6 decisions (grilled 2026-12-07)

Facts found first:

- vigilant-harvest-app's `checks` job runs `npm ci`, lint and `test:unit` on Node `lts/*`,
  with `registry-url` and `NODE_AUTH_TOKEN`. vigilant-harvest-service also type-checks. The
  other repos have no `checks` job. None runs `format:check`, `check-images` or coverage.
- Every action is on its latest major: checkout v7, setup-node v7, setup-buildx v4, login
  v4, build-push v7.
- The GitHub repo `ErikHage/verdant-roost-app` is public, with default branch `master`.
  `gh` is not installed, so its secrets were not listed.

Decisions:

- **`checks` runs** `lint`, `typecheck`, `format:check`, `check-images` and
  `test:unit:coverage`. `format:check` and `check-images` are the repo's own commit checks.
- **No coverage artifact.** The thresholds fail the run, and the log shows why.
- **Decided without asking:** Node `lts/*`, to match `node:lts-alpine`. tfr-nginx-server's
  manifest settings and Docker 18.03 comment, word for word. actionlint pulled fresh before
  the lint. The commit includes `PLAN.md`.

## Page phases

Each page phase has two steps:

- **(a) Data:** port the data to `src/data/<page>/` as typed modules, convert HTML strings
  to structured data, apply the listed fixes, and put pure logic in `src/utils/`. Unit
  tests cover all of it at 100%.
- **(b) View:** build the view with the Fr* components chosen in Phase 2. Unit tests
  mount it and check the rendered content.

Source of each page: `personal-website/src/templates/<page>.ejs`,
`personal-website/src/services/<page>/`.

Changelog group for each: `<page>-page` (for example `reading-page`).

### Phase 7 — Personal Projects (`/personal-projects`) (done 2026-12-07)

- 8 projects: name, summary, skills, links, images (gallery).
- Skill color map (about 55 skills, 6 groups) goes to `src/data/skills.ts`. Professional
  Experience uses it too.
- `randomProject()` in `src/utils/`, for the Home page.
- Fixes: use `https://` for the Voracious Appetite link, and drop the unused
  `buttonClasses` field.
- Content decided on 2026-12-06 (use the wording exactly as written):
  - **Personal (This) Website:**
    - Summary: "My personal website, a Vue and TypeScript single-page app built from my
      own component library, served by Nginx in Docker."
    - Skills: TypeScript, VueJS, Vuetify, Vitest, Docker, Nginx.
    - Code link: https://github.com/ErikHage/verdant-roost-app.
  - **Recipe Viewer UI:** keep the card and its screenshot. Show "(retired)" after its
    name, and add to its summary: "Voracious Appetite replaced it."
  - **Vigilant Harvest:** add an "Open App" link to
    https://theferalrooster.com/apps/vigilant-harvest.
  - **New card, ts-simple-dsl:**
    - Summary: "A small TypeScript library that parses "name: value" arguments for test
      DSLs, so acceptance and UI tests read as prose. My service and app test suites are
      built on it."
    - Skills: TypeScript, Vitest, npm.
    - Links: "See Code" (https://github.com/ErikHage/ts-simple-dsl) and "See on npm"
      (https://www.npmjs.com/package/@feral-auth/ts-simple-dsl, `mdi-npm`). The package
      is public.
  - **Skill lists of the app cards:** refresh them from each repo's `package.json` (for
    example, add Vuetify). Show the user the diff before committing.

#### Phase 7 decisions (grilled 2026-12-07)

Facts found first:

- The 8 old summaries hold no HTML. Every skill they use is in the 47-entry colour map. The
  5 screenshots exist in `public/images/project-screenshots/`.
- FrIconBtn and FrText add no `rel`. FrChip does, when `target="_blank"`. FrTooltip wraps
  its element and has no activator slot. FrGrid's width prop is `min-item-width`.

Decisions:

- **Order:** alphabetical by name, case ignored. Rejected: the old order with ts-simple-dsl
  last. A test checks the order.
- **Spelling:** the map keys `Typescript` and `Javascript` become `TypeScript` and
  `JavaScript`, also for Professional Experience.
- **New skills:** Vitest and Playwright in frameworks (blue), npm in infrastructure (cyan).
- **Skill lists:** the Java cards and Recipe Viewer UI keep theirs. The others:

  | Card | Skills |
  |---|---|
  | Personal (This) Website | TypeScript, VueJS, Vuetify, Vitest, Docker, Nginx |
  | Tic-Tac-Toe | JavaScript, VueJS, Vuetify, HTML, CSS, Docker, Nginx |
  | Feral Authentication | JavaScript, VueJS, Vuetify, Pinia, Vitest, Playwright, HTML, CSS, Docker, Nginx |
  | Vigilant Harvest | JavaScript, VueJS, Vuetify, Pinia, Vitest, Playwright, HTML, CSS, Docker, Nginx |
  | Voracious Appetite | JavaScript, VueJS, Vuetify, Pinia, Vitest, Playwright, HTML, CSS, NodeJS, Docker, Nginx |
  | ts-simple-dsl | TypeScript, Vitest, npm |

- **Text fixes:** "React and Redux", "GitHub", "JSON", and "Tic-Tac-Toe" as in the drawer.
- **`randomProject()`** picks from the projects that are not retired.
- **Two commits:** `feat(projects): Add the personal projects data`, then
  `feat(projects): Show the personal projects page`.
- **Decided without asking:**
  - `src/data/skills.ts` holds the 50 skills as a typed `Skill` union, so a misspelled skill
    fails `typecheck`.
  - `src/data/personal-projects/projects.ts` is one typed array. A link is
    `{ kind: 'app' | 'code' | 'npm', url }`. ProjectCard turns the kind into its icon and
    label. `buttonClasses` is gone.
  - RichText renders paragraphs of text, `{ text, url }` links and `{ text, to }` links.
    Lists wait for Phase 9.
  - Icon links: tooltip "See Code", "Open App" or "See on npm", aria-label
    "See Code: <name>", a new tab, `rel="noopener noreferrer"`.
  - FrImageGallery's `label` is the project name. The captions are unchanged.

### Phase 8 — Home (`/`) (done 2026-12-07)

- Heading, photo (`erik.jpg`), intro with links to `/about-me#hobbies` and
  `/personal-projects`, one random project card.
- Fixes: drop the unused `highlights.photos`. Show project link tooltips (they were never
  initialised).

#### Phase 8 decisions (grilled 2026-12-07)

Facts found first:

- The old Home is one centred column: heading, photo (at most 400px tall), two bold intro
  lines, and the random card without its photos. `erik.jpg` is 1200×1600.
- `highlights.photos` is set to `[]` and never read. ProjectCard already shows the tooltips.
- FrImage's `width` is a maximum, and it shrinks in a narrower container.

Decisions:

- **Intro:** word for word, from `src/data/home/intro.ts` (RichText). The old text is not
  stale.
- **Layout:** FrSidebar with `aside-width` 300. Its aside holds FrImage `width="300"` (about
  400px tall), alt "Photo of Erik", with `mx-auto` to centre it once it moves above the text.
  The main slot holds the intro (plain body text, not bold) and the card in an FrStack.
  Chosen after the user saw the first build, a single centred column as on the old site, and
  rejected it. Also rejected: the photo beside the intro only, with the card below at full
  width; a welcome card beside the project card; a small FrAvatar header; FrGrid
  `weights="[1, 2]"`.
- **The card:** the same ProjectCard as Personal Projects, with its closed photos panel.
  Rejected: a new prop to hide it.
- **One commit:** `feat(home): Show the home page`.
- **Decided without asking:** a new random project each time the page mounts.

### Phase 9 — About Me (`/about-me`) (done 2026-12-08)

- Summary, Education (3), Achievements (6), Hobbies (7, with links and image galleries).
  In-page anchors for Education, Achievements, Hobbies (`#hobbies` is linked from Home).
- Fixes: leading `/` on the Boston University and FDM Academy logo paths; remove the
  duplicate TCNJ MATLAB bullet; typos "every since" (Video Games) and "a avid" (Reading).
- Gardening, decided on 2026-12-06: the description ends "...Now that I own my own home,
  I've built a new garden, and I track what I plant and harvest with Vigilant Harvest, an
  app I wrote for it." Add a link to https://theferalrooster.com/apps/vigilant-harvest
  that opens in a new tab.

#### Phase 9 decisions (grilled 2026-12-08)

Facts found first:

- The old summary is hard-coded in the template, plain text. The education descriptions
  (Boston University, TCNJ) hold `<p>`, a bare "Major projects:" and a one-level `<ul>`. Two
  achievements hold `<div>` lines and a PubMed link. The hobby descriptions are plain text,
  and their links are structured data.
- All 3 logos and 23 hobby photos exist in `public/images/`. No hobby image is unused.
- The library has no bullet-list component. FrListItem has an `icon` prop and a default slot.
  Its `title` stays on one line. FrCard has no slot before the title, and its title is cut
  with an ellipsis.

Decisions:

- **Summary:** word for word.
- **TCNJ bullets:** keep item 2 as "MATLAB", delete the duplicate item 4.
- **More text fixes:** "Mathcad", "SQL", "Java", "Woodworking". "network TV" stays.
- **Home Brewing:** "Red White & Brew Beer Company" links to `/red-white-and-brew`.
- **Reading links** in drawer order: log, stats, series. Same tab.
- **Achievements:** one FrCard each, with no `title`. The name is an FrText h3 in the body,
  which wraps. A publication has a "Published in" paragraph, a "Role" paragraph and a
  "Link to Abstract" paragraph (new tab).
- **Video Games links:** both kept, new tab.
- **Lists:** RichText gains a list block, `{ list: RichTextParagraph[] }`, rendered as an
  FrList of FrListItem with `icon="mdi-chevron-right"` in primary and the text in the
  default slot. Fallback, if the items do not wrap or the icon does not line up: FrStack of
  FrInline rows with FrIcon and FrText.
- **Education card:** `title` = school, `subtitle` = degree, the date in `title-end`. The body
  is FrInline (`align="start"`): a square 64px FrAvatar logo beside the accolades (italic,
  TCNJ only) and the RichText description. The logo shows at every width.
- **Changed during the build:**
  - Lists use the agreed fallback, because FrListItem centres its icon on an item that
    wraps. Each list is an FrStack with `role="list"`, each item an FrInline with
    `role="listitem"`.
  - Logos are FrImage `width="80"` in an FrSidebar aside (`aside-width` 80), not FrAvatar.
    Two logos are wide, and FrAvatar crops them to a square. FrImage has no width of its own
    in FrInline.
  - Section headings are FrText `variant="h6"` `as="h2"` `weight="bold"` (22px). FrText's
    `h2` is 36px, above the 20px page title. Achievement names are `variant="h6"` `as="h3"`,
    like the card titles.
  - The router's hash scroll stops 88px down, below FrAppShell's 72px toolbar, which hid the
    section heading.
- **Headings:** page h1. Summary card title and the section headings h2. School,
  achievement and hobby titles h3.
- **PhotosPanel:** the "Photos (n)" accordion moves from ProjectCard to
  `src/components/images/PhotosPanel.vue`, used by ProjectCard and the hobby cards.
- **Two commits:** `feat(about): Add the about me data`, then
  `feat(about): Show the about me page`.
- **Decided without asking:** data in `src/data/about-me/` (`summary.ts`, `education.ts`,
  `achievements.ts`, `hobbies.ts`) at 100% coverage, with an image-exists test. Hobby links
  are extra RichText paragraphs. Section ids `#education`, `#achievements`, `#hobbies`.
  FrBackToTop at the end. The browser check proves that `/about-me#hobbies` scrolls.

### Phase 10 — Professional Experience (`/professional-experience`) (done 2026-12-08)

- Jobs (8) and consulting gigs (2): company, titles with tenure, logo, summary, projects
  with skills.
- Red White & Brew gig, decided on 2026-12-06: tenure "July 2016 - February 2025". Summary:
  "Designed, developed, hosted, and maintained the company's website as well as software
  to track production, streamline sales, notify users of regulatory requirements, and
  generate regulatory and tax reports."
- Fixes: typos
  "seventy-fiver percent" (Credit Suisse), "when then uses" (AMOS), "risk of to one"
  (LMAX); render job and gig project summaries the same way.

#### Phase 10 decisions (grilled 2026-12-08)

Facts found first:

- The old data holds no HTML. Jobs and gigs share one type: company, logo, titles with a
  free-text tenure, summary, and projects (title, summary, skills). No links.
- The jobs are ordered by each one's first start, newest first. Berkeley (from 1997) comes
  after Friendly's (from 2004). TCNJ is two entries.
- Friendly's and Berkeley have no projects. The old page drew an empty accordion for each, and
  a stray "`" after the jobs.
- `Javascript` is the only skill not in `src/data/skills.ts`. All 9 logos exist.
- FrCard cuts a long title or subtitle with an ellipsis. FrAccordion opens one panel at a
  time by default. FrAccordionPanel has no heading level.

Decisions:

- **LMAX is current:** "June 2023 - Present".
- **Tenure as months:** `{ start: 'YYYY-MM', end?: 'YYYY-MM' }`, printed "June 2023 - Present"
  by a util. A test checks the order, newest first start first.
- **More text fixes:** "reduced reduce", "an method", "mark data feed", "a group of address",
  "Data was record". Missing final periods and trailing spaces. GitLab, Google Cloud Storage,
  API(s), URL, Vue, "cryptocurrency". "Synchronization" in the AMOS title. "ENG-142" and
  "ENG-222". Straight apostrophes. Style wording stays.
- **Past tense** for Credit Suisse's "Equities Continuous Improvement" only.
- **TCNJ stays two cards.**
- **Headings:** "Full Time Jobs" (`#full-time`) and "Consulting Gigs / Side Work" (`#gigs`).
- **Logo:** FrImage `width="80"` in an FrSidebar aside, as on About Me. Rejected: FrAvatar,
  which crops wide logos.
- **Company name:** the FrCard `title`, h3. If a name is cut at 375px, it moves into the body
  as an FrText h3, as the achievements do.
- **Projects:** one FrAccordion per company, default density, one panel open at a time. Panel
  title = project name. Body = summary, then the skill chips. No accordion for a company with
  no projects. A cut panel title is reported, not worked around.
- **No link** from the Red White & Brew gig to its page.
- **Two commits:** `feat(experience): Add the professional experience data`, then
  `feat(experience): Show the professional experience page`.
- **Decided without asking:** h1 page, h2 sections, h3 companies. Summaries are RichText.
  ProjectCard's chips move to a shared `SkillChips.vue`. FrBackToTop at the end.
- **Changed during the build:** at 375px the FrCard title cut three names (Automated Mining
  Operations Software, Automatic Data Processing / Lifion, Red White & Brew Beer Company). So
  the agreed fallback was built: the name is an FrText `variant="h6"` `as="h3"` in the body.
  Long accordion titles wrap and are not cut.

### Phase 11 — Red White & Brew (`/red-white-and-brew`) (done 2026-12-09)

- Logo, intro (founded 2016, closed February 2025), 6 captioned photos. The old page used
  a carousel. Phase 2 decides the Fr* replacement.

#### Phase 11 decisions (grilled 2026-12-09)

Facts found first:

- The old data holds only the image list, with no HTML. The intro is hard-coded in the
  template as one plain paragraph. It already says the brewery closed in February 2025.
- The old page has no links. It shows the logo centred above the intro card, then a
  carousel that rotates every 5 seconds, with dots, previous and next, and a caption on
  each photo.
- The logo (500×500) and all 6 photos (about 1500–1600px, square) are in `public/images/`.
  `red-white-and-brew/` holds those 6 photos and nothing else.
- The intro says "Red White and Brew". The heading, the drawer, About Me and the gig card
  say "&".

Decisions:

- **Heading:** FrPage `title="Red White & Brew"`, as in the drawer. Rejected: the old h1
  "Red White & Brew Beer Company". The intro names the company in full.
- **Intro:** word for word, except "Red White and Brew" becomes "Red White & Brew".
  "full time jobs" stays.
- **Logo and intro:** one FrCard with FrSidebar. The logo is FrImage `width="160"` in the
  aside (`aside-width` 160), alt "Red White & Brew Beer Company logo", with `mx-auto`. The
  intro (RichText) is beside it. Rejected: the logo alone above the intro card, as on the
  old site, and an 80px logo as on the employer cards.
- **Photos:** an h2 "Photos" (FrText `variant="h6"` `as="h2"` `weight="bold"`), then
  FrImageGallery straight on the page, `label="Red White & Brew"`. Rejected: the closed
  PhotosPanel, and no heading.
- **Captions:** "Monica and I attending a beer festival" becomes "Monica and me at a beer
  festival". The other five stay.
- **No new links:** none to About Me or to the Experience gig.
- **Two commits:** `feat(brewery): Add the Red White & Brew data`, then
  `feat(brewery): Show the Red White & Brew page`.
- **Decided without asking:** data in `src/data/red-white-and-brew/` (intro, logo path,
  photos) at 100% coverage, with an image-exists test. No FrBackToTop: the page is short.
  A view spec. The "Photos" h2 has `id="photos"`, like the other section headings.

### Phase 12 — Reading (`/reading/log`, `/reading/stats`, `/reading/series`) (done 2026-12-09)

- `src/data/reading/reading-log.ts`: 332 books. Convert `new Date('M/D/YY')` to ISO date
  strings. Keep the record order as is.
- `src/utils/reading/`: days-to-read, date formatting, stats, series grouping.
- Fixes: "Last Finished" uses the latest finish date, not array order; books per year is
  sorted by year; dates format the same in every timezone.
- Three views: log table (newest start first), stats tables, series list (alphabetical).
- About Me links to these pages. The nav lists them under Reading.

#### Phase 12 decisions (grilled 2026-12-09)

Facts found first:

- The old data is 332 records `{ title, series?, installment?, author, start, finish? }`, every
  date `new Date('M/D/YY')`. One book has no finish (A Wizard of Earthsea, started 12/1/26).
  77 series. 12 books have no series. 13 have a series but no installment. Installments
  include 0, 0.5, 2.1 and 3.5. 22 titles are rereads. The file is in start order, except the
  Wheel of Time reread from 1/1/22, which follows The Witcher from 4/14/22.
- The old log is one table of all rows, newest start first, with no search or paging. Dates
  are `toLocaleDateString('en-us', { month: 'short' … })`, for example "Nov 5, 2011". Days
  are `round((finish - start) / day) + 1`.
- Old stats: Currently Reading is "Title: Series #n" and drops #0. Books Read counts the
  finished records (331). Last Finished walks the file backwards. Books Per Year divides by
  the years from a hard-coded 11/5/11 to the server's start time. The per-year table is in
  the order a year first appears in the file.
- Old series: A–Z by upper-cased name, "The" not ignored. Books in file order. All panels
  start closed, one open at a time.
- FrDataTable has no search box of its own. It takes `search` and matches column values
  only. It sorts each column on its raw value: two numbers compare as numbers, ISO dates
  as text. A column has no custom sort. The density is fixed and rows do not stack on a
  phone. FrTextField has `type="search"`, `clearable` and `icon`.
- The library has no stat or key/value component. voracious writes `<th>`/`<td>` rows in an
  FrTable for key/value pairs. FrAccordionPanel renders its body when first opened.

Decisions:

- **Data:** `{ title, author, series?, installment?, start: 'YYYY-MM-DD', finish? }`, in the
  file's order, with the field name `installment`. The utils read the dates as text, like
  `tenure.ts`. New books are added to this file by hand.
- **Data fixes:** "Belgariad", "Riyria Revelations", "Gene Wolfe", "Philip José Farmer",
  "Refugee" (was "Rufugee", found during the build), and
  the trailing space in "The Frugal Wizard's Handbook…". The spacing of initials stays.
- **Days** count the start day and the finish day (a same-day book is 1 day). An unfinished
  book shows no finish and no days.
- **Dates** show as "Nov 5, 2011", built from the text.
- **Log:** FrDataTable with columns Title, #, Author, Start, Finish, Days, all sortable.
  Default sort Start, newest first. `page-size` 25, `empty-text` "No books match", `label`
  "Reading log". Search is an FrTextField (`type="search"`, `clearable`, `mdi-magnify`) in
  the `top` slot. It matches column values only, so not series names. FrBackToTop at the end.
- **Books Read** counts rereads again: 331 today.
- **Last Finished** is the book with the latest finish date. **Currently Reading** and Last
  Finished print "Title: Series #n", and a #0 shows as "#0". No current book shows "None".
  Two current books are joined by ", ".
- **Books Per Year (average):** books finished divided by the years from the earliest start
  to the day the page loads, 2 decimals. The util takes "today" as an argument.
- **Books per Year (table):** finished books by finish year, the current year included,
  newest year first.
- **Stats layout:** an FrTable of the four `<th>`/`<td>` rows, then an h2 "Books per Year"
  (`id="books-per-year"`) and an FrTable with Year and Books.
- **Series:** A–Z, case ignored, "The" not ignored. Panel title "Name (n)". Books in start
  order, oldest first. One FrTable per panel: Title, #, Author, Start, Finish, Days. One
  panel open at a time. Books with no series are left out. FrBackToTop at the end.
- **Two commits:** `feat(reading): Add the reading data`, then
  `feat(reading): Show the reading pages`.
- **Decided without asking:** data in `src/data/reading/books.ts`, utils in
  `src/utils/reading/` (`dates`, `books`, `stats`, `series`). The page titles stay the
  drawer's ("Reading Series", not the old "Reading Log By Series"). Rows carry their index
  as the key, because a reread repeats a title. One view spec for the three pages.

### Phase 13 — Not Found (done 2026-12-10)

- Catch-all route view: heading, message, link to Home. Sets the page title.

#### Phase 13 decisions (grilled 2026-12-10)

Facts found first:

- The old 404 page: h1 "Page Not Found", "Sorry, that page doesn't exist.", and a link "Back
  to the homepage" to `/`. No nav link active. Title "Erik Hage: Page Not Found", status 404.
- feral-authentication and vigilant-harvest-app say "There's no page at {path}." with a button
  home. voracious-appetite-app has no Not Found view.
- The catch-all route and `view-title` were wired in Phase 3, so the window already reads
  "Page Not Found - Erik Hage". nginx answers every path with a 200 (Phase 5).
- A bug: at `/about-me/xyz` the Not Found page shows, but the drawer marks About Me and the
  crumb reads "About Me". `activeViewFor` counts a path under a link as that page, and no
  route has children, so every such path is Not Found.

Decisions:

- **Content:** the old wording. FrPage `title="Page Not Found"`, FrText "Sorry, that page
  doesn't exist.", then an FrText link `to="/"` "Back to the homepage". Rejected: showing the
  path asked for, and an FrBtn.
- **No drawer link or crumb on Not Found:** `App.vue` checks the route name, where it already
  sets `view-title`. `navigation.ts` is unchanged, so a later child route still marks its
  parent.
- **No `noindex`:** search engines detect a soft 404, and the sitemap lists only real pages.
- **Two commits:** `fix(nav): Mark no page on the Not Found page`, then
  `feat(not-found): Show the not found page`.

## Phase 14 — Cutover (done 2026-12-10)

Checked early, on 2026-12-06:

- In `tfr-nginx-server/nginx.conf`, `location /` proxies to `137.184.193.88:33556` with
  `proxy_intercept_errors off`. The app's own 404 view reaches the browser. No proxy
  change is needed.
- When the upstream is down, the proxy serves `personal-website-maintenance.html` for
  500–504. A swap shows that page for a few seconds.
- personal-website is not in `scripts/service-scripts/the-feral-rooster/docker-compose.yml`,
  which serves the other host (198.211.114.172). It deploys from its own repo's
  `docker-compose.yml`. verdant-roost does the same.

Steps (the user runs each server command):

Steps as decided on 2026-12-10 (the user runs each server command):

1. Re-read `tfr-nginx-server/nginx.conf` and confirm that the facts above still hold.
2. Build the image: Docker Hub repository, the two secrets, push `master`, a green run, and
   the `latest` and `sha-…` tags.
3. Paste `docker version` and `docker-compose version` from 137.184.193.88.
4. Smoke test: on 137.184.193.88, run `ehage/verdant-roost-app` on spare host port 33557.
   Check every page at `http://137.184.193.88:33557` directly. Then stop it.
5. Swap: `docker stop personal-website` (kept for rollback), then start verdant-roost-app on
   33556 with its `docker-compose.yml` in `~/services/verdant-roost-app/`.
6. Check through the domain: every sitemap URL, a 404 path, the CSP in the browser
   console, and the Cloudflare beacon. If a check fails, `docker stop verdant-roost-app`
   and `docker start personal-website`.
7. The soak-period work is in Phase 15.

Changelog group: `cutover`.

### Phase 14 decisions (grilled 2026-12-10)

Facts found first:

- Nothing was deployable. GitHub's `master` was `a102cec`, 6 commits behind. Its last two
  "Docker image" runs failed at `npm ci` in `checks`, so the image job never ran. `npm ci`
  passed locally on `a102cec` with the user's token, so the `NPM_TOKEN` secret is the likely
  cause. Docker Hub had no `ehage/verdant-roost-app` repository.
- `tfr-nginx-server/nginx.conf` is unchanged since 2026-12-06: `location /` proxies to
  `137.184.193.88:33556` with `proxy_intercept_errors off`, and the proxy adds no headers.
- personal-website runs from its own `docker-compose.yml`: `ehage/personal-website:latest`,
  `33556:8001`, container `personal-website`. No script in `scripts` deploys it.
  `personal-website.env` holds only `PORT`, and nothing references it.
- Docker on 137.184.193.88 was never checked.

Decisions:

- **First, an image.** The user creates the public Docker Hub repository, sets the `NPM_TOKEN`
  and `DOCKERHUB_TOKEN` secrets, and pushes `master`. Claude checks the run and the
  `latest` and `sha-…` tags through public APIs.
- **The user pastes `docker version` and `docker-compose version`** from the server before
  any pull.
- **Deploy `latest`,** with no `VERSION_TAG`. Rejected: pinning the SHA.
- **Rollback:** no `:final` tag. The swap runs `docker stop personal-website` and keeps the
  container, which keeps its image. Rolling back is `docker stop verdant-roost-app`, then
  `docker start personal-website`. Rejected: a `:final` tag on the server or on Docker Hub,
  and removing the old container at the swap.
- **The compose file alone** goes to `~/services/verdant-roost-app/` on the server, not a
  clone. The user had made that folder, so it replaced the `~/verdant-roost-app/` agreed.
- **Smoke test** on 33557 with `docker run -d --rm --name verdant-roost-smoke -p 33557:8080`.
  Claude checks it from here: every sitemap URL, a 404 path, the headers, the browser pane.
  If the firewall blocks 33557, the user runs the `curl` checks on the server.
- **Domain checks** by Claude: every sitemap URL 200, `/no/such/page` shows Not Found, one
  CSP header, no CSP errors in the console, the Cloudflare beacon loads. A failure means
  rollback.
- **Phase 14 is done when the domain checks pass.** The soak work moves to Phase 15.
- **No `pull-and-restart.sh`** in this phase. It belongs in the `scripts` repo, as a
  follow-up.

## Phase 15 — Finish

After a soak of 7 days from the swap on 2026-12-10 (so from 2026-12-17), the user:

1. removes the stopped `personal-website` container and its image;
2. archives the personal-website GitHub repo (its ai-changelogs folder stays);
3. deletes `scripts/service-scripts/the-feral-rooster/personal-website.env`.

Then delete `PLAN.md` and commit: `docs: Remove the completed plan`.
