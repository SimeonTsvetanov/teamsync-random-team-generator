# Decisions — TeamSync

Format: `date · decision · reason`. Newest last.

- **2026-11-05 · Scaffolded from the forge template (standard type, Level 1, EN).** · /new-service defaults; change via intake answers.
- **2026-11-05 · New repo `teamsync-random-team-generator` (Moni); display name stays "TeamSync";
  old repo `TeamSync` untouched.** · Availability checked 2026-11-05: GitHub repo not present
  (list_repos), npm `@simeonts/teamsync-random-team-generator-core/-mcp` free, MCP Registry: 0 matches.
- **2026-11-05 · Remember the last names list on the device (prefs tier).** · Moni.
- **2026-11-05 · UI languages: English + Bulgarian.** · Moni. Needs an i18n module in the forge template.
- **2026-11-05 · Contact email: Moni's personal email, rendered by JS only.** · Moni.
- **2026-11-05 · Standard app (no server): modes browser, link, embed, local MCP; no API/n8n.** · Nothing to process server-side.
- **2026-11-05 · Shuffle = Fisher–Yates with crypto.getRandomValues.** · The old `sort(() => 0.5 - Math.random())` is biased.
- **2026-11-05 · Logo: the original TeamSync icon (Moni), vectorized to `app/public/logo.svg` (same shapes, peach #FFBF92); source kept in `design/logo-source.png`.** · One SVG master feeds all icons and the OG image.
- **2026-11-05 · Accent proposed `#B4530F` (logo hue, darkened; 5.02:1 with white).** · The logo peach is 1.60:1 with white and can't be a button color.
- **2026-11-06 · Moni: spec approved (docs/SPEC.md); accent `#B4530F` and the vectorized logo approved.**
- **2026-11-06 · i18n from the forge template 0.3.0 (i18next, typed keys); English is always the
  default, Bulgarian via Settings → Language or `?lang=bg`; Claude writes and reviews the
  Bulgarian texts.** · Moni. Policy pages stay English.
- **2026-11-06 · Forge template 0.4.0 merged: confirm modal for delete/replace/discard, equal-width
  button groups, iOS-style grouped Settings, blurred modal backdrops (Moni's design feedback,
  forge learning L-2026-11-06-01).** · Applies to TeamSync's Clear button and result actions (PLAN T-06, T-07).
- **2026-11-06 · Moni: plan approved (docs/PLAN.md, 12 tasks) → Phase 3 /build starts at T-01.**
- **2026-11-06 · Forge template 0.5.0 merged (offline page, app feel, light dismiss, undo, drafts,
  view transitions, manifest screenshots/shortcuts, optional share target, perf helpers, print).** ·
  Share target stays off until Moni decides (proposed for T-07: share a names list from WhatsApp).
- **2026-11-06 · Moni: WhatsApp sharing "as much as possible".** · In: paste cleanup of chat lists
  (`namesFromSharedText`: numbers, bullets, emoji, "[time] Name:" prefixes, comma lists, shared
  TeamSync results) and Android Share → TeamSync (`modes.shareTarget`). Out: a WhatsApp button
  (`https://wa.me/?text=` — app on phones, WhatsApp Web on computers) next to Copy/Share. Text
  label "WhatsApp" only, no WhatsApp logo (trademark).
- **2026-11-06 · `*.tsbuildinfo` untracked + gitignored.** · A committed buildinfo made CI skip
  building packages/mcp (TS6305 on a clean runner); forge template .gitignore fixed too.
- **2026-11-06 · CSP without `upgrade-insecure-requests`; Zod `jitless` in the browser.** · CI on
  WebKit: the directive upgraded `http://localhost` and nothing loaded (57 e2e failures); Pages
  already forces HTTPS. Firefox logged a CSP eval violation from Zod's JIT. Both fixed in the forge too.
- **2026-11-06 · Moni's design round 2:** one Share button (native sheet; WhatsApp + Copy only as
  fallback), phone = app (tool fills the screen, results are the next screen with "‹ Names",
  steps/FAQ/footer only in Help/menu on phones), mint accent `#3DDC97` with dark text, quiet red
  "Clear my data", launch splash with the tagline (once per session), Apple-like motion, toasts
  from the top on phones, Keti added to the followers after Dinkata. All generic parts are in the
  forge template 0.6.0.
- **2026-11-06 · T-11 reviews.** Security: ship (0 Critical/High); fixed both Medium (licence
  gate now `pnpm -r`, hardened import: 50 MB cap, ZIP magic bytes, zip-bomb limits, typed pref
  checks) and the Lows (deploy only after CI, job timeouts, JSON-LD `<` escape, `Object.hasOwn`).
  Compliance: no AI system → Art. 50 n/a (sources: ai-act-service-desk.ec.europa.eu Art. 3/50/113,
  Commission Art. 50 FAQ, accessed 2026-11-06); fixed both Medium (no email field while reports go
  through GitHub; "never in TeamSync links" + sharing bullet) and the Lows (full stored-data list,
  third-party names note, no "API" in Terms, Dexie NOTICE in Credits, LICENSE in npm packages,
  logo marked AI-assisted). Dev-only tools under MPL-2.0/LGPL-3.0/BlueOak/CC-BY (axe-core,
  lightningcss, sharp-libvips, glob, caniuse-lite) are exempt: never shipped to users. Lawyer
  questions (BG consumer law on "as is", Terms §8 acceptance, Legal notice address) recorded, not blocking.
- **2026-11-06 · UX review fixes:** equal-width report buttons, static pages (404, policies) use
  the app accent, menu headings 4.5:1, phone header = logo + name + menu (Share app/theme in the
  menu), compact Share sheet, menu safe-area padding, 44 px touch targets, result bar fades the
  list instead of covering it, wider list numbers, shorter BG hint. Alert "Delete" stays solid red
  (red text on the dark alert surface would be 4.09:1).
- **2026-11-06 · Moni: LinkedIn (https://www.linkedin.com/in/simeon-tsvetanov-a00963159) in
  About, menu (Support group), Support page, Legal notice and JSON-LD `sameAs`** — from
  `app.config.author.linkedin` (forge template 0.6.5).
- **2026-11-06 · Moni: "Clear and start over" as the last, quiet button on the results screen —
  asks first, then empties names + teams and returns to the first screen.** · Explicit wish for a
  confirmation here (not Undo). Hover on quiet red buttons/links no longer fades or fills (axe:
  3.18–3.72:1); they keep full contrast.
- **2026-11-06 · Moni: no visible "Your teams" title (results start level with the names card);
  "More free tools" → GitHub list of simeonts-microapp repos (hub site simeontsvetanov.github.io
  does not exist yet → was 404); About: "GitHub" = Moni's profile, the app's code is "Source code".**
- **2026-11-06 · Forge 0.8.1 merged: code-quality + CSS-architecture rules applied.** Moni asked for
  "clear, super-professional rules" in the plugin first, then TeamSync. `teams/view.ts` (207 lines)
  split by meaning (screen, form, names-input, results, result-actions, view); TSDoc on every export
  in teams/core/mcp; `teams.css` → `components/teams-{workspace,form,stepper,generate,results}.css`
  + `teams-overrides.css` (print/forced-colors must be in `@layer overrides`, else a more specific
  component rule wins). Reviewer: no correctness/security findings; template-level findings fixed
  in forge 0.8.1. Kept for later: rename the `has-results` state class to `data-state`; result
  buttons are required screen elements (always in index.html, covered by e2e). Behaviour and
  rendering unchanged (130 computed-style dumps identical).
- **2026-11-07 · Forge 0.10.0 SEO merged.** One English URL (hreflang and `?lang=` alternates
  removed — Moni 2026-11-06), full Open Graph/X tags, `rel=describedby` llms.txt in spec format,
  JSON-LD as entity data (no ratings), sitemap lastmod from policy "Last updated" dates (app URL gets
  one at the first CHANGELOG release), FAQ visible on phones collapsed in `<details>`. verify green
  (63 unit), e2e 76/76 chromium+mobile. Live `seo-check` after deploy; host-root items wait for the hub repo.
- **2026-11-07 · Forge 0.12.0 PWA merged.** Fixes the live bug where the service worker showed
  "This page doesn't exist" for non-saved addresses while online (e.g. sitemap.xml): now online
  goes to the network, our page only when offline (Moni approved). Safe multi-tab updates, hourly
  update check, reload-once after a deploy removes old chunks, lighter precache, shortcut icons.
  verify green (82 unit), e2e 82/82 chromium+mobile.
- **2026-11-07 · Forge 0.13.0 security merged.** CSP without `'wasm-unsafe-eval'` (no WASM here),
  sink lint rules, referrer meta on policy/404 pages, SECURITY.md, CodeQL workflow; deploy
  `workflow_run` guard (dd06144). security-check: 66 checks, 0 code FAIL — remaining: GitHub
  settings for Moni (Dependabot security updates, private vulnerability reporting, ruleset on
  main). verify green (82 unit), e2e 82/82.
- **2026-11-07 · Forge 0.14.0 compliance merged: generated `third-party-licenses.txt` (full licence +
  NOTICE texts of every shipped package incl. Workbox, linked from About → Credits and the Legal
  notice), "Saved on this device only." hint in Report a problem, Privacy rewritten for the real
  storage (local storage only; IndexedDB/OPFS not used; service-worker offline copy;
  `storage.persist()` via Settings → Storage; who is responsible; GitHub IP logging; contact-email
  use), AI notice + Support dated. `compliance-check.mjs`: 0 FAIL, 0 WARN.** · legal-pages §2–§5
  (docs/RESEARCH-LEGAL-2026-11-07 in the forge). Retention of contact emails is "no longer than
  needed" — Moni to confirm a fixed period. Not legal advice.
- **2026-11-07 · Moni: emails to the contact address are kept at most one month** after the
  conversation ends, then deleted (GDPR storage limitation). Privacy updated.
- **2026-11-08 · Forge 0.15.0 a11y merged + TeamSync a11y fixes** (forge a11y-check findings):
  focus ring = darker accent-text in light mode (≥ 3:1, checked at build); Generate on phones moves
  focus to the results heading; stepper ends use `aria-disabled` (focus stays) and the `<output>` is
  labelled; Undo toast ≥ 10 s, pauses while hovered/focused, returns focus; toasts render inside an
  open sheet; desktop toast never covers the focused element (scroll-padding, C43); English-only
  passages carry `lang="en"` in the BG UI; Ctrl/Cmd+Enter generates (Help → Features). The names box
  keeps the default Enter key (no `enterkeyhint="go"`): Enter must add a new line in a one-name-per-line
  list. `tests/a11y-screens.json` = flows for `a11y-check.mjs --screens`. · forge-design accessibility.
- **2026-11-22 · TS-01: the team screen is the workspace package `packages/miniapp`** (Quizzard PLAN
  §1.1–§1.5, contract copied verbatim to `src/contract.ts`); `app/` mounts it through the same
  contract with a standalone context (`app/src/miniapp/`). No user-visible change: same URL, keys,
  texts, CSS (built file byte-identical), static form in the served HTML. Choices: (1) Help steps,
  features and FAQ live in `packages/miniapp/src/help.ts` and `app.config.ts` imports them — Quizzard
  loads Help without the repo's config; generated files unchanged. (2) The body translates its own
  subtree with its own dictionaries and a small translator, through `data-teams-i18n(-aria-label)` —
  a host's page-wide `data-i18n` pass must never overwrite it (built HTML differs only in these
  attribute names). (3) `screen.html` is injected at `<!--teams-screen-->` at build; inside Quizzard
  it is built without HTML sinks (no DOMParser: Trusted Types) in a lazy chunk. (4) Standalone-only
  behaviour — `?teams=` address, embed postMessage, share-target, install offer — goes through
  `host-api.ts` (launch parameters + events on the mount element); "Clear my data" = unmount + mount.
  (5) `meta.icon` is a host-relative path (`miniapps/teams.svg`); the package ships no icon.
  (6) `jsdom` (dev) for the body's DOM unit tests.
- **2026-11-22 · TS-02: e2e split, pending save flushed, v1.0.3 prepared** (Quizzard PLAN TS-02, §1.4).
  `tests/e2e/miniapp/` = the team screen's flows, written to run unchanged inside Quizzard: they open
  the screen only with `support/entry.ts` (`openApp`, `E2E_MINIAPP_HASH`; launch parameters follow a
  hash route) and reach toast/confirm/share only through `support/host.ts` (`E2E_HOST`; Quizzard's
  parts read from its app/src/ui are the forge template's, so both hosts share one entry); a lint
  block forbids `goto` and app/config imports there. `tests/e2e/shell/` = standalone only. The
  screen's root is `[data-workspace]` (no new attribute: both hosts and the live 1.0.2 site have it,
  and the standalone `<main>` also holds the page's hero and FAQ). Three tests that mixed both were
  split (AC4: the address following the stepper; AC6: Clear my data; WhatsApp: the share target)
  with every assertion kept. Unmount now writes a pending names save (TS-01 dropped it: the last
  typing was lost when leaving `#/teams`), and so do `pagehide` and a hidden page; nothing is written
  after unmount. A host's "clear my data" cannot be undone by it: a save waits ≤ 300 ms and a host
  clears only after its own confirmation. Version 1.0.3 in every package (publish.yml requires core
  and mcp = tag; same as 1.0.1 → 1.0.2). `E2E_BASE_URL` runs the suite against a deployed site.
- **2026-11-22 · CI: the Playwright browser cache key includes the OS release.** The e2e job of 1.0.3
  (and of 1.0.2 on `main`, 2026-11-17) failed only in `webkit` + `mobile-safari`, 86 times with
  `libicudata.so.74: cannot open shared object file`: `ubuntu-latest` became ubuntu-26.04, the cache
  `playwright-Linux-1.65.0` still held the WebKit build for ubuntu-24.04 (ICU 74), and
  `playwright install` does not replace a restored folder. No test and no app code was involved
  (Chromium, Firefox and Pixel 7 passed; a run with a fresh cache, Playwright 1.65.1, passed all
  five). Key is now `playwright-<os id>-<os version>-<arch>-<playwright version>`.
- **2026-11-22 · Attribution from the host + shuffle count in copied/shared teams (Moni; v1.0.4).**
  Owner's request: at quiz nights he suspects people press Shuffle until they land with the people
  they want, and wants proof before saying anything. *What:* (1) The last line of Copy/Share is
  `— Made with <name> · <url>`; a host may pass `attribution-name` + `attribution-url` as launch
  parameters (`host-api.ts`; not in `contract.ts`) — core `parseAttribution` accepts a ≤ 40-character
  plain name ending in a letter and an https address on a domain (no credentials); anything else →
  TeamSync + its own URL. Quizzard will pass `Quizzard` + `https://simeontsvetanov.github.io/Quizzard/`.
  The standalone site strips these (and `shuffle-count`, `shared`) from its address: no link can
  change the copied text. (2) While the switch is on, the count of shuffles in a row of the same
  people is fused to the name with no space: `— Made with TeamSync3 · …`, `Quizzard1`. Rules (core
  `shuffle-count.ts`, pure, property-tested): roster = the parsed names (`parseNames`: trimmed, blank
  lines out, `the followers` expanded) normalised (NFC, case fold, inner whitespace collapsed), order
  ignored, a repeated name counted each time (the app keeps duplicates: two people can share a
  name). Every successful team split counts (+1; first = 1): Generate, Ctrl/⌘+Enter, Shuffle again,
  the host's/embed `teams:make`; `?teams=` only pre-selects and never generates. A failed try (too
  few names, empty list) does not count. Same people → +1, also after reordering, case/spacing
  edits, deleting and retyping a name, another number of teams, Clear (+ Undo), Clear and start over
  with the same names, a reload or reopening. Another roster (a person added, removed or renamed) →
  the next split is 1; only the last roster is remembered (A → B → A starts A at 1 again). The count
  is kept with the teams on screen, so Copy/Share say the number of those teams however often they
  are pressed; editing names without generating does not change it. Capped at 999. Stored under the
  mini-app prefix as `shuffles` = `{ fingerprint, count }` — fingerprint = cyrb53 (53-bit, 14 hex) of
  the normalised sorted roster, never the names; synchronous so the count is final when the teams
  render (Web Crypto's digest is async and needs a secure context), not a security hash (names are
  guessable from any hash). Corrupt or missing → starts again at 1. Nothing else in the UI shows it.
  "Clear my data" in Settings (standalone or Quizzard) removes it with the rest. Privacy policy:
  the stored item is listed in neutral words (forge browser-storage §9). *Switch:*
  `SHUFFLE_COUNT_IN_ATTRIBUTION` in `packages/miniapp/src/teams/attribution.ts`, default on; a host
  overrides it with the launch parameter `shuffle-count=on|off` (Quizzard can turn it off without a
  TeamSync release). Off = the line is exactly as in 1.0.3 and nothing is counted or stored. *How to
  turn off:* set the constant to `false` and release, or pass `shuffle-count=off` from the host.
  *Deliberate behaviour change:* the standalone line now ends `TeamSync<n>`; e2e AC3 expects
  `TeamSync1` (the only changed assertion). The repository is public, so the constant and these rules
  are visible to anyone who reads the source. Documented only here (not in CHANGELOG, Help, README,
  llms.txt or the user docs).
- **2026-12-08 · Link to Quizmage, visible, no redirect (Moni; v1.0.5).** One sentence with a normal
  `<a href>` under the FAQ of the standalone page: "TeamSync is also part of Quizmage, a free toolkit
  for quiz and game nights: random team generator in Quizmage" → https://quizmage.com/team-generator/
  (Bulgarian: „генератор на отбори в Quizmage“ → https://quizmage.com/bg/team-generator/, switched
  with the language like the other page texts). In the static HTML (crawlers, no JS), shown wherever
  the FAQ is (phone and desktop browsers; hidden in the installed app and embeds like the FAQ), a
  44 px tap target, new tab with `rel="noopener"` like the other outbound links, no `nofollow`, no
  redirect, no canonical change. Texts in `app.config.ts` (`alsoIn`, `l10n.bg.alsoIn`); llms.txt gets
  "Also available inside Quizmage: https://quizmage.com/team-generator/". Not in `packages/miniapp`
  (the team screen Quizmage mounts). No privacy change: an ordinary outbound link sends no data (the
  page's referrer policy gives Quizmage only the origin). *Reason:* Quizmage D7 (2026-12-07: TeamSync
  stays its own site and links to Quizmage); SEO audit 2026-12-08: two sites of one owner answer the
  same search ("random team generator") and TeamSync did not mention Quizmage at all.
