# Fab Lab SAGA: vefur

Vefur Fab Lab SAGA, stafrænnar smiðju Háskóla Íslands í Sögu.

The website of Fab Lab SAGA, the University of Iceland's digital fabrication workshop in the Saga building. The site is a static [Astro](https://astro.build/) build, and content is editable in [Sveltia CMS](https://sveltiacms.app/) (see [CMS.md](CMS.md)).

```sh
npm ci
npm run dev      # http://127.0.0.1:4321/
npm run build    # static site in dist/
```

For calendar data, the editor and local fixture checks, see [Dagatal](docs/dagatal.md).

## Accessibility

The visitor site, including the 3D walkthrough, targets [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/). The third-party CMS editor is separate. Give draft examples distinct, descriptive titles. GitHub Pages builds at the root of https://fablabsaga.hi.is/ without `PREVIEW_BASE`; unpublished detail routes are excluded there.

For the local accessibility sweep, use the draft-inclusive subpath preview:

```sh
PREVIEW_BASE=/website/ npm run build
PREVIEW_BASE=/website/ node scripts/serve-built.mjs
```

With the server running, use `BROWSER=firefox node scripts/check-accessibility.mjs` and `BROWSER=firefox node scripts/check-interactions.mjs`; repeat with `BROWSER=chromium`. Install the corresponding Playwright browsers first or set `BROWSER_BIN` to a compatible executable. For Firefox WebGL on Linux without a desktop, use `HEADED=1 xvfb-run -a` before the interaction command. The route sweep tests axe rules, reflow and page titles. The interaction checks cover keyboard use, text spacing and the walkthrough with and without WebGL. Neither replaces assistive-technology or real-device testing.
