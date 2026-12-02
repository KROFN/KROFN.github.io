# KROFN Manual — candidate for review, 2026-12-02

This work continues the draft dossier implementation, not a second visual concept. The production portfolio and its separately maintained project demos are out of release scope.

## What changed

- Intro: independent grid tracks for typography, notes and diagram. The red pencil treatment is vector, not decoration laid over text. The fixed-in-flow sticky header keeps section links distinct from Telegram.
- Cases: one visible, operable selector at every width, with keyboard selection, horizontal swipe on the preview and no scroll lock. One provenance label per image, one full-frame action and project-specific notes. The public SIRIUS implementation is labeled separately from the design shown.
- Collaboration: a small actionable brief in three steps, one direct message action, and explicit routes to Work and Creative in the footer.
- Runtime: the legacy animation stack lives in a separate JS chunk and is not requested by the homepage. Nonselected media and full-screen originals are not loaded on entry. Responsive WebP variants are unchanged; no AI assets were added.
- Integration: latest production project content retained on Work and Creative. Separate page metadata, favicon, sitemap and 404 remain in place. The main branch and custom domain are not release targets for this candidate.

## Verification

Run the following from the repository root:

```sh
npm ci
npx tsc --noEmit
npm run build
npm run test:routes
node scripts/verify-manual.mjs
```

With a local Playwright installation, start `npm run preview` then run `node scripts/verify-manual-browser.mjs`. Optionally set `PLAYWRIGHT_MODULE` to an installed Playwright module path, `CHROMIUM` to a compatible browser binary, or `KROFN_QA_OUTPUT` to collect real viewport screenshots and the resource log.

## Assets and scope

The original SIRIUS artwork is raster and an enlargement cannot restore text detail. Laniakea and Karataeva use sourced captures covered by the existing media provenance manifest. Laniakea is shown as a local build, not a verified live product. QA timing is not published as a production performance claim.
