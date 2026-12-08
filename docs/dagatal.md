# Dagatal

`/dagatal/` is static HTML. Each month has its own month and agenda URLs; a subscription is a standard `.ics` file, not a request to the editor. The build reads `DAGATAL_DATA` (default `.dagatal-data/`). It publishes an event only when exactly one matching category exists and `internal` is the boolean `false`. The private data checkout must not be under `public/`.

Dates and times use Iceland time (UTC). A build covers the build year and the next calendar year, extended to cover dated public events and finite series. Open series have an explicit inclusive `UNTIL` at the end of that window, also named in `X-DAGATAL-HORIZON`. Rebuild to roll the window forward. All-day ends in JSON are inclusive; `DTEND` in the feed is exclusive. Each UID uses the event ID and `@fablabsaga.hi.is`, independent of its category or title.

## Editor and commits

`/dagatal/ritstjorn/` starts without records. Login uses the existing Sveltia Worker’s external GitHub popup protocol. The client checks the popup window and origin and holds the token in memory, not in storage. Access uses the GitHub OAuth `repo` scope. Signing out clears the loaded data. Repository access and deployment credentials are separate.

The adapter in `src/lib/dagatal/repository.ts` reads `FabLab-Saga/dagatal-data` at a pinned `main` revision. A single-file create, update or delete goes through Contents; updates and deletes require the original blob SHA. Moving or changing **one repeated occurrence** touches two event files: the series gains an exclusion, and the replacement is a one-off. GitHub Contents cannot commit both paths together. For this case the adapter checks both blobs against a pinned parent, creates one Git tree and commit, then fast-forwards `main` without force. A refused ref update publishes neither change. Deleting just one occurrence only adds its exclusion.

The editor refreshes on focus and after a save. An open draft keeps its original revision during refresh. On conflict the calendar reloads; the drawer keeps the unsaved fields. A successful save means GitHub confirmed the commit, not that Pages finished building. Event history links open the file’s commits on GitHub.

## Local verification

```sh
npm test                         # includes an isolated fixture build and all-output privacy scan
npx astro check
npm run test:dagatal:firefox      # run after npm test; uses its built fixture
```

For Firefox, install the Playwright version specified by the lockfile, or set `FF` to a compatible executable. `DAGATAL_SHOTS=docs/dagatal-shots npm run test:dagatal:firefox` captures the signed-out shell, synthetic editor states and public calendar. The test server binds an ephemeral loopback port. OAuth and GitHub responses are intercepted locally; this does not verify a live account, the Worker allowlist or a deployment.

To build without a private checkout: `DAGATAL_DATA="$PWD/tests/dagatal/fixture" npm run build`. The fixture deliberately contains nonpublic marker text; only public items belong in `dist/`. To run the independent scan and ICAL.js comparison against that build: `DAGATAL_TEST_DIST=dist node tests/dagatal/build-check.mjs`.
