# ToolsML project and website audit

- **Audit date:** 2026-11-28
- **Project:** ToolsML (`toolsmlai-web/ai-toolsml`)
- **Production site:** https://toolsml.com/
- **Stack observed:** React, Vite, Supabase; Cloudflare Worker-based crawler rendering is documented
- **Scope:** Repository configuration and source, production behavior, and 161 normalized public routes. Findings capture the pre-remediation baseline; changes in this pull request have not been deployed to production.

## Current assessment

The site is usable, but the audit found release-blocking accessibility and routing defects, broken search/favorites behavior, and several search-indexing and build/CI reliability gaps. The largest measured issue is 1,843 axe rule-node violations across 159 of 161 public routes; the detailed aggregate is in [ACCESSIBILITY-SCAN.md](ACCESSIBILITY-SCAN.md), and the prioritized accessibility findings are in [WEB-ACCESSIBILITY-AUDIT.md](WEB-ACCESSIBILITY-AUDIT.md).

## Findings

| Priority | Finding | Evidence and impact |
|---|---|---|
| P0 | Systemic accessibility failures | 1,843 axe rule-node violations across 159 routes, including 1,468 contrast nodes, 159 unnamed links, and 6 unnamed buttons; manual review also found keyboard, dialog-focus, forms, and reflow gaps. |
| P0 | Missing and misleading routes | `/categories` is linked from `src/components/AIToolCategories.tsx` but is not routed in `src/App.tsx`; production shows Page Not Found. `/updates` was also observed as not found and needs an explicit product decision. |
| P0 | Soft 404 behavior | Unknown URLs return HTTP 200 because of the SPA fallback in `public/_redirects`. Search engines and clients can treat missing pages as valid pages. |
| P1 | Homepage search does not filter results | Submitting a query changes the URL, but the visible tool list remains unfiltered. |
| P1 | Favorite removal leaves stale UI | Removing a favorite does not consistently update the visible list/state. |
| P1 | Crawler rendering is not verified in production | A Googlebot request for `/tool/chatgpt` returned generic homepage markup and no `X-Prerendered` header. The deployed Worker binding/rules and route-specific rendering need verification. |
| P1 | Metadata is not route-specific | Fourteen audited routes had the same generic title at capture time; route-specific title, description, and canonical behavior should be checked. |
| P1 | Sitemap generation defects | Production sitemap index contains duplicate references to `sitemap-video.xml`; its `lastmod` was `2026-07-12`. The video generator is not called by `scripts/generate-sitemap.js`, while the index can include the video sitemap twice. News sitemap dates are generated relative to build time rather than publication time. |
| P1 | CI calls a missing test script | `.github/workflows/node.js.yml` runs `npm test`, but `package.json` has no `test` script. |
| P1 | Sitemap build step can fail silently or vary by Node version | The Vite production plugin invokes a Node script that imports `.ts` files directly; errors are caught, which can hide missing sitemap output. The workflow tests Node 18/20/22. |
| P2 | Cache headers do not match emitted asset paths | `public/_headers` caches `/assets/*`, while Vite emits hashed JS/CSS under `/js` and `/css`; those files may miss the intended long-lived cache policy. |
| P2 | Production database state is unverified | Supabase RLS migrations were reviewed statically, but deployed migration/policy state and effective permissions were not verified. This is a verification gap, not a confirmed vulnerability. |
| Info | “128 tools / 142 not provided” warning | This appears to be a model/session tool-availability limit, not a defect in the website or repository. It should be addressed in the agent/tool configuration if it obstructs development workflows. |

## Prioritized remediation plan

### Phase 0 - Restore a reliable verification baseline (P0)

1. Re-run `npm ci` with sufficient free disk space, then capture the current build/lint results. The earlier install failed with `ENOSPC`; dependencies are not confirmed installed.
2. Resolve the Node/TypeScript execution path for sitemap generation. Use a supported loader/build step or compiled JS, and make generation failures visible to CI instead of swallowing them.
3. Add a real test command to `package.json` and the corresponding tests, or change the workflow to the intended existing test command. Keep the workflow's Node matrix aligned with supported runtime behavior.

**Acceptance:** `npm ci`, the production build, lint/type checks, and `npm test` succeed on the declared Node matrix; a sitemap generation failure fails the job.

### Phase 1 - Repair routes and HTTP status semantics (P0)

1. Add the intended `/categories` page/route or remove the link if the page is no longer supported.
2. Decide whether `/updates` is a supported product route. Implement it if intended; otherwise remove inbound links and ensure it returns a real 404.
3. Replace the blanket unknown-route HTTP 200 behavior with host/edge handling that serves real 404 responses for unknown paths while preserving valid SPA routes.
4. Add direct-load, refresh, navigation, and unknown-path tests.

**Acceptance:** every linked route loads the intended content on direct navigation; valid routes return success; arbitrary unknown paths return HTTP 404 and a useful not-found page.

### Phase 2 - Fix shared accessibility defects (P0)

1. In shared components, fix text contrast, accessible names, label/name mismatches, and nested interactive controls.
2. Add a skip link and consistent main landmark; repair heading hierarchy on affected templates.
3. Make tags and filters keyboard-operable with native links/buttons and visible focus.
4. Correct privacy-dialog naming and focus entry, containment, dismissal, and restoration.
5. Associate form labels/help/errors with controls and announce relevant dynamic search/favorite updates.
6. Correct undersized targets, inline link cues, comparison/pagination semantics, and narrow-screen overflow.
7. Re-run axe on all 161 public routes and repeat manual keyboard/focus/reflow checks.

**Acceptance:** zero critical axe violations; systemic contrast/name violations are eliminated; no keyboard traps or pointer-only controls; dialog focus is managed; no horizontal overflow at 320 CSS pixels; regression scan has no new violations.

### Phase 3 - Correct search and favorites behavior (P1)

1. Make homepage search apply its query to the visible results or route to the filtered browse view with the query preserved.
2. Synchronize favorite state and rendered lists after add/remove, including empty states and cross-view updates.
3. Add focused component/interaction tests for query changes, no matches, add/remove, and persistence.

**Acceptance:** the visible result set matches the submitted query; favorite actions update the UI immediately and remain correct after navigation/reload.

### Phase 4 - Repair crawler rendering, metadata, and sitemaps (P1)

1. Verify the production Cloudflare Worker binding, route matching, and deployment. Test representative tool/category routes as Googlebot and a normal browser; inspect rendered content and `X-Prerendered`.
2. Provide unique route-specific title, description, and canonical values for pages that should be indexed.
3. Generate each sitemap exactly once; invoke the video sitemap generator when required; derive `lastmod` and news dates from actual content dates.
4. Validate sitemap XML, canonical/indexability, and crawler output in CI or a pre-release check.

**Acceptance:** crawler and browser receive the correct route content; no duplicate sitemap entries; dates reflect source content; every indexable route has correct metadata.

### Phase 5 - Align production caching and verify deployment state (P2)

1. Update `public/_headers` to cover the actual emitted `/js` and `/css` hashed assets, retaining immutable caching only for content-hashed files.
2. Verify deployed Supabase migrations and effective RLS for relevant roles against the reviewed migration history.
3. Record production checks separately from source-level assumptions.

**Acceptance:** response headers match the asset build output; deployed policy state is confirmed and documented; no sensitive or public access assumption is left unverified.

## Validation status and limits

- `npm test` was attempted and fails because the script is missing.
- `npm run build:dev` was not completed because dependencies were absent.
- `npm ci` failed with `ENOSPC`. The generated raw scan was removed afterward, restoring about 125 MB, but dependency installation/build verification has not yet been rerun.
- Production HTTP checks confirmed the missing route/soft-404 behavior and the sampled Googlebot response described above. The Cloudflare Worker deployment wiring and deployed Supabase RLS state remain unverified.
- This audit changed no application source files. The audit artifacts and retained evidence are untracked files.
