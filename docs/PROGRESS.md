# Progress register

_Last updated: 2026-11-23 (session 66 — domain-by-domain completion direction recorded; Domain 1 confirmed complete; Domain 2 inventory audited)_

## State

**Do not copy figures here** — they go stale. The live figures are generated from the content: `docs/CONTENT_COVERAGE.md` (coverage, maturity, targets by type and evidence class, path completeness) and `docs/RESEARCH_SOURCES.md`. At D-129 (2026-11-12): 88 of 561 topics published (15.7 %), 10 addressed within another entry, 6 empty domains. Content strategy: balanced academy development (D-129, `docs/BALANCED_DEVELOPMENT_PLAN.md`).

_The session sections below keep the figures that were true at the time._

## Completed this session

- Scaffold: Next.js 16.4 (Cache Components), TypeScript strict, Tailwind v4, Vitest, MiniSearch, zod.
- Content schema, taxonomy, source registry + Crossref verification script, content loader, rich-text tokenizer, graph derivation, coverage register.
- Design system ("rubric" editorial language) with light/dark tokens; app shell, header/mobile menu, footer, ⌘K search dialog, theme toggle.
- Pages: home, library (search/filters/A–Z), entry (3-level tabs, formula, method, standard, origin, application, use/limits, connections, practice, evidence, notes), planned-topic, topics, Formula Lab, labs, practice (quiz builder, flashcards, workshops), compare, graph, glossary, sources, coverage, learn, my learning, method, 404.
- Personal workspace: bookmarks, completion, per-level reading progress, notes (autosave, Markdown export), quiz history, Leitner flashcards, saved calculations, research collections, workshop responses, lab results, recommendations & revision list, JSON export/import, reset.
- Content: 45 entries by 9 discipline-scoped agents + gold-standard Fitts's Law; all sources re-verified centrally after integration.
- Docs: CLAUDE.md, README and all docs/ files; three generated from content (`npm run docs:generate`).

## Verified (actually run)

- `npm test`: 74/74 (26 content-gate tests, 43 formula tests vs statistical tables & published examples, 5 store tests).
- `npm run typecheck`, `npm run lint`: clean.
- `npm run build`: success, 633 static pages.
- `npm run sources:verify -- --all`: 147 DOIs verified, 0 mismatches; 69 URLs reachable; 8 URLs block bots (labelled).
- Browser crawl of 36 routes: all 200, 0 console errors, 0 failed requests.
- e2e (`tests/browser/e2e.cjs`): 42/42 — keyboard skip link, search (title + full text), level tabs incl. arrow keys and persistence, bookmark/complete/notes persistence across reload, calculator results + validation + reset + save, quiz right/wrong feedback and revision link, flashcard review, SUS = 80, contrast 8.70:1, library filters, dashboard, JSON + Markdown export, import into a fresh browser, theme toggle + persistence, graph focus, Fitts lab trials, mobile menu + Escape, no horizontal scroll on 7 mobile pages, no uncaught errors.
- axe-core (WCAG 2.0/2.1/2.2 A & AA) on 76 pages × light/dark: 0 violations.
- Visual review by screenshot: home, entry (light/dark), library, graph.

## Not done / limitations

- 4 sources awaiting verification; 8 URL-only sources unreachable by automated checks (ISO, ACM DL and similar) — see ROADMAP known issues.
- Some claims in entries are deliberately hedged where a primary source could not be read (each fork's notes are reflected in the entries' wording and evidence notes).
- Screen-reader testing with real assistive technology (VoiceOver/NVDA) has not been done — only automated checks and semantic review.
- Responsive layout simulator, steering-law experiment and colour-vision simulation labs are not yet built.
- Unknown slugs return the 404 page with HTTP status 200.

## Session 2 — visual & product redesign (v2)

**Implemented**
- Design language v2: brand accent + 11 subject palettes (light/dark, contrast-checked), type roles, motion tokens, base grid rule. Docs: UI_UX_DESIGN_DIRECTION, ILLUSTRATION_SYSTEM, INTERACTION_AND_MOTION_GUIDELINES, PAGE_TEMPLATES, VISUAL_QA; CLAUDE.md design rules revised.
- Illustration system: primitives, plate frame, registry, 67 original plates — all 45 published entries, all 20 subjects, plus design-thinking and atomic-design (planned topics, labelled). 12 animated (pausable), 7 interactive explorers (Fitts, Hick-Hyman, peak-end, chunking, grouping, information density, signifiers).
- Flagship pages: homepage (hero search, constellation, disciplines, featured concept, evidence ledger, paths, labs, connections), Library (grid/list/A–Z, card variants, type strip, full URL state, mobile drawer), concept page (illustrated hero, visual explanation, evidence-ledger panel, illustrated relations).
- Platform: illustrated subject pages; Learning Academy with levels, lesson template and level tests (`/learn/[id]/lesson/[slug]`, `/learn/[id]/level/[n]`); Formula Lab search + category nav + response curves with data tables; illustrated labs grouped by kind + new responsive layout simulator; subject-coloured graph; illustrated workshops; searchable glossary; comparison plates; illustrated planned-topic and 404 pages; footer subject key.
- New tested functions: `peakEnd`, `chunk` (lib/formulas/experience.ts). Illustration integrity tests.

**Verified (actually run, after the final build)** — see the table below and docs/VISUAL_QA.md.

**Known limitations**
- No screen-reader or real-device testing; axe and scripted keyboard paths only.
- Steering-law experiment and colour-vision-deficiency simulation labs remain unbuilt.
- Plates for most planned topics do not exist; planned pages show the subject plate, captioned as such.
- Explorers exist for 7 concepts; others show the static hero plate.

## Session 6 — content coverage and depth audit

**Done**
- **Audit:** `docs/CONTENT_AUDIT.md` reviews 20 domains and 62 subcategories.
- **Taxonomy changes:**
  - **Additions:** 33 important missing topics, including HCI as a discipline, Design System, Information Foraging Theory, Task Analysis, Eye Tracking, Personas, Touch Target Size, SEQ/SUPR-Q/UEQ, the European Accessibility Act and Value Sensitive Design.
  - **Merges:** 8 duplicates.
  - **Reclassifications:** 2, plus 1 rename.
  - **Splits:** 2 single-bucket domains.
  - **New field:** `coveredBy` (10 topics addressed within existing entries, never counted as published).
- **Quality gates:** type-specific completeness gates and per-level depth checks (`lib/content/completeness.ts`, enforced in `tests/content.test.ts`; no word counts).
- **Maturity:** five-dimension maturity (explanation, evidence, practice, visual, editorial) generated into `docs/CONTENT_COVERAGE.md`.
- **First Tier-1 entry:** `user-experience` (sources: ISO 9241-210:2019; Hassenzahl & Tractinsky 2006; Law et al. 2009, DOI verified; Hassenzahl 2004), with its plate.
- **Counts reconciled:** README, PROGRESS and ROADMAP now match the generated docs.

**Next task (precise):** write `human-computer-interaction` (Tier 1, docs/CONTENT_AUDIT.md §6).
1. Add and verify the missing sources first.
2. Reuse `card-moran-newell-1983` and `norman-draper-1986`.
3. Relate the entry to `user-experience`, `gulfs-of-execution-and-evaluation`, `keystroke-level-model` and `fitts-law`.
4. Draw its plate.
5. Run `npm run content:index && npm run sources:verify -- <new ids> && npm run check && npm run docs:generate`.

After that: `ui-design`, `interaction-design-discipline`, `accessibility-concept`, `inclusive-design`, `design-thinking`, `human-centred-design`.

## Session 5 — completed

1. **Level-2 visual explanations** for User-Centred Design (iterative cycle), Gestalt Principles (annotated interface + spacing comparison) and Heuristic Evaluation (parallel flow + decision tree). These use four new templates; the existing ones are unchanged. 7 concepts now have Level-2 explanations, 12 figures in all.
2. **Colour explorer** (HSV sliders, live previews, white/black text contrast, a hue–luminance strip; tested `hsvToRgb`/`rgbToHsv`). It sits on the Colour Contrast Ratio page and at `/labs/colour-lab`.
3. **Jakob's law experiment** (`/labs/jakob-lab`): position-only comparison, 2 practice + 16 scored trials, median, mean and errors, first-vs-last learning, interpretation. Linked from the Jakob's Law entry.
4. **Review** of all Level-2 figures and Level-3 explorers for accuracy, consistency and responsiveness. Two accuracy fixes and several layout fixes (docs/VISUAL_KNOWLEDGE_SYSTEM.md review log).
5. **Keyboard and accessibility-tree testing** (`tests/browser/keyboard.cjs`) and **device emulation** (`tests/browser/devices.cjs`). These found and fixed a doubled accessible name and WCAG 2.5.8 target-size failures across the app.

**Not testable here:** screen readers and physical devices (docs/VISUAL_QA.md, "Could not be tested").

## Session 34 — Five-stage path applied; Design Systems Batch 4 (D-122)

- Owner approved the restructure: `content/learning-paths.ts` now has five stages (Understand the system; Tokens and themes; Scales and visual systems; Components and patterns; Governance and operations). `tests/learning.test.ts` asserts that all 29 Design Systems topics appear exactly once with no duplicate steps. No slug, route or stored key changed (progress is keyed by entry slug, quiz question id and card id).
- Published Stage 3 in full: `spacing-scales`, `typography-scales`, `colour-systems`, `elevation-systems`, `icon-systems`, `responsive-systems`. Each has three depths with CSS custom properties and Tailwind v4 tokens, a practice block with exactly three dos and three don'ts plus code, a correction exercise, quizzes at three levels, four flashcards, explicit WCAG 2.2 criteria, a sheet plate with figure key and a register record. Radius is taught inside spacing (concentric rule R_outer = R_inner + padding) and elevation; motion scales stay in `design-language`.
- 17 page-level sources added and URL-checked (Carbon spacing, 2x Grid, icons; Atlassian spacing and typography; USWDS spacing units; GOV.UK spacing and type scale; Material 3 type scale and elevation; Fluent 2 typography and elevation; Apple HIG typography, layout, SF Symbols; MDN clamp() and container queries). DTCG shadow and typography composite types confirmed against the 2025.10 format.
- Every ratio, scale step and column width quoted in the entries and plates is computed with `lib/formulas` (contrastRatio, modularScale, gridColumns).
- `responsive-systems` is the first Responsive & Adaptive plate, closing the D-109 gap.
- Stage 3 of the path is now fully published; Stages 1–3 (16 steps) can be completed today.

## Session 35 — Design Systems Batch 5: component foundations (D-123)

- Owner approved splitting Stage 4: concepts first (Batch 5), state patterns next (Batch 6).
- Published `component-libraries`, `component-architecture`, `variants`, `component-properties`, `component-state-management`. Each has three depths (Beginner analogies; Practitioner naming, prop sprawl, design reviews, Figma ↔ code parity; Systems Architect typed contracts, headless vs encapsulated styling, state machines, bundle and React Server Components boundaries, WAI-ARIA/APG keyboard models), a practice block with exactly three dos and three don'ts plus production-style code (headless wrapper with a client boundary, compound Tabs with context and roving tabindex, cva variants, a discriminated-union button contract, a typed async state machine), a correction exercise, quizzes at three levels, four flashcards, a sheet plate with figure key and a register record.
- 24 sources added and checked: Radix (introduction, composition), React Aria, Ark UI, Material UI, Chakra UI, Shopify Polaris (now web components at shopify.dev), Primer (philosophy, component status), Open UI (W3C Community Group), cva variants, TypeScript narrowing, React (sharing state, reacting to input, context, props, 'use client'), Figma (variants, component properties), WAI-ARIA 1.2 (Recommendation), APG (keyboard interface, tabs, button), and Harel 1987 (DOI-verified; full text not readable, cited bibliographically for nested and concurrent states). Frost 2016 notes extended with chapters 1 and 5.
- New tested formulas `lib/formulas/components.ts`: `variantCount` (reproduces Figma's documented 24-variant button) and `booleanVsEnum`; the variants entry and plate use them.
- Stage 4 now has 5 of 12 steps published.

## Session 36 — Design Systems Batch 6: state patterns (D-124)

- Owner approved unifying the six patterns under the async state model of `component-state-management` (idle → loading → success | error; success → populated | empty).
- Published `empty-states`, `loading-states`, `skeleton-screens`, `progressive-loading`, `error-states`, `data-tables` (all `pattern`, Design Systems › components). Each has three depths, a practice block with exactly three dos and three don'ts and production-style code (async result with an empty branch; delayed indicator with ignored repeat presses; dimension-locked skeleton with composited shimmer; streamed page with Suspense, LCP priority and lazy media; typed error payload with backoff, jitter and an idempotency key; accessible sortable table with all async states), a correction exercise, quizzes at three levels, four flashcards, telemetry signals, explicit WCAG 2.2 criteria, a sheet plate with figure key and a register record.
- 23 sources added and checked: NN/g (empty states, skeleton screens, progress indicators, mobile tables), Wroblewski 2013, web.dev (CLS, LCP, INP, image lazy loading), W3C Resource Timing (CRD), MDN (lazy loading, prefers-reduced-motion), WCAG Understanding 4.1.3 and 2.2.2, APG table and grid, WAI tables tutorial, TanStack Virtual, React (Suspense, useOptimistic, error boundaries), AWS backoff with jitter, RFC 9110. Existing records reused: Miller 1968, Card et al. 1991, Nielsen 1993, Myers 1985, Reason 1990, NN/g error messages and help.
- New tested formula `waitFeedback` in `lib/formulas/components.ts`; the loading entry and plate use it.
- Stage 4 of the Design Systems path is fully published (12 of 12); Stages 1–4 are complete.

## Session 37 — Design Systems Batch 7: governance and operations (D-125)

- Published `design-governance`, `design-system-versioning`, `design-qa`, `design-system-audits` (strategy, Design Systems › operations) and `multi-brand-systems` (concept, Design Systems › foundations). Each has three depths, a practice block with exactly three dos and three don'ts and worked examples (RFC template and lifecycle metadata; SemVer classification matrix, changeset, token alias and jscodeshift codemod; Stylelint token rules and a Playwright visual-plus-axe gate; audit spreadsheet and adoption scan; multi-brand DTCG override map with a resolver and a CI contrast matrix), a correction exercise, quizzes at three levels, four flashcards, a sheet plate with figure key and a register record.
- 15 sources added and checked: GOV.UK (propose, contribution criteria, develop, component lifecycle statuses), Changesets, jscodeshift, react-scanner, Playwright visual comparisons, Chromatic, Storybook interaction tests, Stylelint `color-no-hex` and `declaration-property-unit-disallowed-list`, axe-core, W3C WCAG-EM 2.0 (Group Note, July 2026), Figma library analytics. Semantic Versioning notes extended with its deprecation FAQ and 0.y.z rule. Reused: Primer component status, Frost 2016, DTCG format and resolver, Fluent 2 tokens, Carbon themes.
- New tested formulas in `lib/formulas/components.ts`: `bumpVersion`, `releaseBump`, `adoptionRate`. New theme-independent sample colours `--sample-token-orange-500/700` (`BRAND_SAMPLES`, tested against globals.css) for the multi-brand contrast example (3.02:1 fails, 5.18:1 passes).
- **The Design Systems domain is complete: 29 of 29 topics published (100%)**, per the generated docs/CONTENT_COVERAGE.md and `npm run test:taxonomy`. Overall coverage: 88 of 561 topics (15.7%).

## Session 38 — Async State Lab (D-126)

- New simulation `async-state-lab` (`components/labs/async-state-lab.tsx`), registered in `content/labs.ts` and the lab registry, linked from `component-state-management`, `loading-states`, `skeleton-screens` and `data-tables` (`lab` field) and added to Stage 4's practice slot of the Design Systems path.
- Model in `lib/formulas/async-state.ts` (20 unit tests): the unified async machine (idle → loading → populated | empty | error, retry, reset) with ignored events and the user's query kept in every state; `indicatorPlan` (≤ 100 ms nothing; ≤ 1000 ms busy state only; > 1000 ms the chosen indicator from 1000 ms, visible at least 400 ms; anti-pattern shows it at 0 ms); `announcement` text for a polite status region.
- Lab features: latency slider 50–3000 ms with a timeline of what people see; skeleton, spinner and progressive modes; network-error switch with kept input and retry; loans table and card list with reserved height; live announcement log; measured layout shift (Layout Instability API, Chromium); reduced-motion switch (defaults to the OS preference); broken preset (fetch per keystroke, indicator at 0 ms, no reserved height, wiped input, error shown as "No loans", vague announcements) with a five-step correction walkthrough citing WCAG 2.2 SC 3.3.1, 3.3.7 and 4.1.3.
- e2e suite gains two lab checks (input kept on error; retry resolves and announces the count): 44/44.

## Session 39 — Nielsen heuristics guide (D-127)

- New content type **guide** (`lib/content/guide.ts`, `content/guides/`, loader `guides`/`guideById`) and routes `/guides` and `/guides/nielsen-heuristics`. The guide composes the ten heuristic entries by slug (no copied content): Chapter 1 problem story with a live double-transfer demo; Chapter 2 framework, 1990–1994 timeline and the original nine principles; overview grid; ten chapters (everyday meaning, analogy, why, psychology, behaviour, poor/better mockups, demo where useful, consequences, scenario, do/don't, implementation, web/mobile/enterprise, accessibility, misreadings, relations, checklist, knowledge check, exercise, link to the entry); seven comparisons; a 7-stage evaluation process; the 0–4 severity scale; a fictional 12-finding e-commerce case study with before/after mocks; report fields; ten advanced topics; six common mistakes; collected exercises; a 15-question final assessment; 21 sources.
- Mock DSL renderer `components/guide/mock-screen.tsx`; demos `components/guide/demos.tsx` (transfer, save, undo, date); chapter renderer `components/guide/heuristic-chapter.tsx`.
- **Heuristic Evaluation Report lab** (`heuristic-report-lab`, kind tool): finding form with validation and focus on errors, priority table (severity, then effort), severity counts, load the case-study report, Markdown/CSV export. Rules in `lib/formulas/heuristic-report.ts` (5 tests).
- Entries link back (`guide` field) — nine heuristic entries to their chapter, `nielsen-usability-heuristics` and `heuristic-evaluation` to the guide and its process section; "Evaluate a design" and "Inspection" path stages link the guide and lab.
- Tests: `tests/guide.test.ts` (entries, questions, exercises, citations, links, heuristic numbers, mock alt text and notes), guide strings added to the editorial gate, path links may target `/guides/` and `/labs/`.
- Sidebar: "Guides" added to the Learn group (new `guide` signpost icon). Shared fixes found by QA: `DocLayout`'s TOC wrapper is no longer an unlabelled `aside` (duplicated the sidebar landmark on every doc page); `Callout` takes `landmark={false}` to render a note where a page repeats a role; scroll containers holding tables with `sr-only` cells are `relative` so the hidden cells cannot widen the page at 390 px.
- Verified: `npm run check` (510 tests), `test:taxonomy`, build (978 pages); guide QA script 40/40 (axe with every disclosure open at 1440 light / 390 dark / 390 light, no overflow, no console errors, mock text ≥ 11 px at 390, demos and lab flows); e2e 44/44, e2e-redesign 66/66, atlas 36/36, keyboard 45/45, devices 155/155, a11y 0 violations, crawl 0 problems.

## Session 39b — guide and method page usability pass (D-128)

- Audited /guides/nielsen-heuristics and /library/heuristic-evaluation at 1440/1280/1024/834/390 (headings, ids, anchors, target sizes, rendered text sizes, overflow, landmarks, links). Fixed: disclosures without an expand cue (new `Disclosure`), anchored headings hidden under the topbar, the cramped 1024 guide column (`DocLayout tocFrom`), current-section marking in on-page lists (`TocSpy`), sticky list taller than the viewport, hero plates below the text floor at 1024 (side by side from xl), citation markers at 7 px, mock numerals at 10 px; added chapter navigation and guide ↔ entry ↔ lab links.
- Verified: check (510), build; targeted script 30/30 (current-section marking, layout per width, disclosure cue, keyboard toggle, focus outline, badge alignment, contextual links, 377 links on the three pages); guide QA 40/40 (axe with disclosures open, 1440 light / 390 dark / 390 light); e2e 44, e2e-redesign 66, atlas 36, keyboard 45, devices 155; a11y 0 violations on 9 pages; crawl clean.

## Session 40 — balanced development (D-129); Cycle 1, Batch 1 started

- Plan approved with refinements: visual targets by type family, evidence targets by evidence class, G-slot quality rule (plan § 9.2). Reporting view `lib/content/targets.ts` (9 tests) and a "Targets by type and evidence class" section in CONTENT_COVERAGE.md; `maturity()` and every gate unchanged.
- CONTENT_AUDIT § 6 marked superseded (slug errors noted); this register's State table now points to the generated figures.
- Batch 1 (Interaction feedback & state): 9 new sources added and verified first (5 DOIs via Crossref, 4 URLs; `content/sources/interaction-principles.ts`); Material 3 states read from the rendered page; the Shneiderman & Maes 1997 debate recorded from Crossref metadata only (full text blocked to automated access — cited for nothing beyond the record). All five topics entered the research ledger.
- **Published `feedback-principle`** (concept, established theory): Explanation, Evidence, Practice, Editorial complete; meets its visual target (plate; plus feedback-lab); plate `components/illustrations/concepts/interaction-sheets.tsx` (act → system → feedback → evaluate loop; immediate / informative / proportionate pairs), plate text ≥ 10.2 px at 390, axe 0 violations. Links added from `signifiers` and `error-recovery`; four entries already pointed to it. Interaction Design path 70 % → 74 %.

## Session 41 — Colour Studio lab (D-130; outside the content batches)

- New tool lab `/labs/colour-studio`: Palette Studio (HSL wheel, six harmonies, editable swatches, colour-vision preview, role-based interface preview with WCAG checks of the pairs it renders, CSS/JSON export, import, save in this browser), Colour Contrast (WCAG 2.2 text / large text / non-text on the unrounded ratio, every palette pair), Image Extraction (local median cut), Gradient Studio. Maths in `lib/formulas/colour.ts` (25 tests) reusing the WCAG and colour-vision code; browser checks in `tests/browser/colour-studio.cjs` (46). No content, taxonomy or batch changes; generated docs now count 19 labs.
- Reviewed in PR #2 against main; not merged.

## Session 42 — `constraints` published (Cycle 1, Batch 1, entry 2 of 5)

- **Published `constraints`** (concept, established theory): physical, cultural, semantic and logical constraints as an overlapping lens (not an exhaustive taxonomy); forcing functions (interlocks, lock-ins, lockouts) and when they are worth their friction; digital examples throughout; boundaries with affordances, signifiers, feedback, conventions and error prevention; accessibility of disabled controls and over-constraint. Explanation, Evidence, Practice, Editorial complete; meets its visual target (plate). No new sources: reused Norman 1988/2013 (bibliographic), Norman 1983 and 1999 (DOI-verified), NN/g slips, WCAG 2.2 SC 1.4.3 and 3.3.4 and WAI-ARIA 1.2 `aria-disabled` (wording read first-hand 2026-11-13), Material 3 states.
- Plate `constraints` in `components/illustrations/concepts/interaction-sheets.tsx` (four interface panels, one per kind; plate text ≥ 10.2 px at 390). Reciprocal relations from `signifiers` and `feedback-principle`; `error-prevention` now links its "helpful constraints". Interaction Design path 74 % → 78 %.
- Review corrections: `error-prevention` → `constraints` relation changed from `applied-in` (reversed) to `related-to`; the worked example's date arithmetic is date-only with month-end clamping and no time-zone dependence (the earlier `setMonth` version turned 31 January + 1 month into 3 March); the template-literal regex escape was fixed so the rendered code is valid (verified by executing the rendered snippet); the accessibility text distinguishes native `disabled` (not focusable, no click events — WHATWG HTML, new source `whatwg-html`, URL-verified) from `aria-disabled` (state exposed, can stay focusable, script blocks activation) and requires a separate visible, associated reason.
- Branch `claude/batch1-constraints`, kept separate from PR #2.
- Final review (2026-11-13): every cited sentence re-checked against its source. Fixes: the principles list (with signifiers) now cites only Norman 2013; NN/g slips is cited for its four techniques (constraints, suggestions, defaults, forgiving formats) and confirmations are attributed to Nielsen's error-prevention heuristic (`nielsen-ten-heuristics-article`, reused); Norman 1983 is cited for deriving design procedures from slips, not as the origin of constraints. `affordances` and `mapping` relations aligned to `complementary-to` on both sides. The worked example's `addMonths`/`returnLimits` is now executed by `tests/constraints-example.test.ts` (month ends, leap years incl. 2000/2100, year boundaries both ways, four time zones, bad input). Plate markers moved inside the viewBox (r = 11 at (8, 8) was clipped by `overflow: hidden`). Rendered at 1440/768/390 light+dark: axe 0, no overflow, plate text ≥ 10.2 px; links, quiz, exercise and flashcards work by keyboard.
- Known, not fixed here: 43 marker placements in other plates sit at x or y = 8 and are clipped the same way; `interaction-design-discipline` uses `applied-in` for 12 principles (a site-wide relation convention to decide separately).

## Session 43 — `direct-manipulation` published (Cycle 1, Batch 1, entry 3 of 5)

- **Published `direct-manipulation`** (principle, established theory): Shneiderman's term and four principles (the 1983 paper's integrated portrait has four, not the three usually quoted), Hutchins, Hollan & Norman's two aspects of directness (distance and engagement), the limits both papers state (repetition, generality, precision, directness ≠ ease of use), the debate with language and agents, and accessibility of dragging (WCAG 2.2 SC 2.5.7, 2.1.1, 2.5.1, 2.5.8). Explanation, Evidence, Practice, Editorial complete; meets its Visual and Evidence targets.
- **Sources.** Read first-hand 2026-11-13: Shneiderman 1983 (author-hosted scan) and Hutchins, Hollan & Norman 1985 (course-reading copy of the published article); notes added to both records. WCAG 2.2 SC text read from w3.org. New source `w3c-understanding-dragging-movements` (URL-verified). Reused `frohlich-1993` (abstract) and `shneiderman-maes-1997` (metadata only; cited as a record of the debate). `sources:verify` passes for all five.
- **Visuals.** Plate `direct-manipulation` (one move as command, drag, result with Undo, and a 'Move to…' menu) in `interaction-sheets.tsx`, markers inside the viewBox; Level-2 figure `direct-manipulation.space` (distance × engagement, original layout, examples from the entry). Plate text ≥ 10.2 px at 390.
- **Practice.** Worked example `move()` / `moveMessage()` executed by `tests/direct-manipulation-example.test.ts` (6 tests). Reciprocal relations added on `feedback-principle`, `user-control-and-freedom`, `signifiers`, `recognition-over-recall`; topic removed from the research ledger.

## Session 44 — `interaction-states` published (Cycle 1, Batch 1, entry 4 of 5)

- **Published `interaction-states`** (concept, official standard): what a state is (WCAG 2.2 glossary), three kinds by source — momentary (hover, focus, pressed), value states the person sets (selected, checked, expanded, on), conditions the system sets (disabled, busy, invalid); visual, behavioural and semantic expression; focus vs focus-visible; the two meanings of 'pressed'; selected vs current vs checked vs pressed; legible and forbidden combinations; WCAG 2.2 SC 1.4.1, 1.4.11, 1.4.13, 2.4.7, 2.4.11, 2.4.13, 2.5.2, 4.1.2. Explanation, Evidence, Practice, Editorial complete; meets its Visual and Evidence targets. Boundary kept: `component-state-management` owns modelling, transitions and ownership; loading, empty and error views stay in their pattern entries.
- **Sources** (all read first-hand 2026-11-13; all URL-verified): new `w3c-selectors-3` (Recommendation 2018, for :hover, :active, :focus, UI element states) and `w3c-understanding-non-text-contrast`; reused WCAG 2.2, WAI-ARIA 1.2 (state definitions added to its notes), WHATWG HTML (pseudo-class matching added to its notes), `w3c-selectors-4` (Working Draft — cited only as a draft, for :focus-visible and its heuristics), `m3-states` (re-read), `w3c-apg-button`.
- **Visuals.** Plate `interaction-states` (one control in eight states grouped by source, each with a non-colour cue; markers inside the viewBox) and the D-129 Level-2 state diagram `interaction-states.dimensions` (viz): pointer, focus, value and availability lanes with their events, what is exposed, and legible versus forbidden combinations.
- **Integration.** Reciprocal relations added on `constraints`, `loading-states`, `error-states` (five entries already pointed here). Topic removed from the research ledger. Paths: Design Systems 97 % → 100 % (its last planned step); Interaction Design 83 % → 87 %. e2e-redesign's detailed-diagram count is now 14.

- **Review corrections (2026-11-16).** Classification restated as transient interaction and navigation states (focus by keyboard, pointer or script), persistent value and selection states (usually the person's, but the application can set or update them) and system-controlled conditions — not a strict rule by source — consistently in the definition, explanations, flashcard, plate key and Level-2 lanes. Added the disabled vs read-only distinction from the HTML standard (focus, click events, editing, submission, validation, which controls `readonly` applies to) with vocabulary, an HTML example, a quiz question and a flashcard. `aria-disabled` and `aria-readonly` described as exposing state, not implementing it, with role support and the deprecation of global `aria-disabled`; neither gives a reason. `:focus-visible` described as browser heuristics (pointer clicks often, not always, hide the ring; user preference and programmatic focus), and the diagram's click transition qualified. WCAG wording tightened: 1.4.11 scoped with its two exceptions and kept separate from 1.4.1; supplemental hover; 1.4.13's dismissible exceptions and user-agent exception; 2.4.13 marked AAA. 'Never show' combinations replaced by misleading combinations that keep discoverability apart from running an action, including busy submit versus an offered Cancel.

## Session 45 — `discoverability` published (Cycle 1, Batch 1, entry 5 of 5 — batch complete)

- **Published `discoverability`** (principle, professional guideline): discovery as a chain — notice (salience), recognise (signifiers), predict (information scent), decide (interaction cost) — shaped by expectations and mental models; boundaries with signifiers, findability, visibility of system status and learnability; the NN/g hidden-navigation study with its scope kept (179 participants, six sites, desktop and phone, simple tasks; visible-only not tested on phones; time-to-navigation only marginally significant); NN/g recommendations labelled as recommendations; visibility versus clutter; when progressive disclosure helps; gestures, shortcuts and hover as accelerators that need a visible route; evaluation with tasks that do not point to the feature. Explanation, Evidence, Practice, Editorial complete; meets its Visual and Evidence targets.
- **Sources.** NN/g articles re-read first-hand 2026-11-16 (URL-verified); Grossman et al. 2009 abstract re-read via OpenAlex (DOI-verified), cited for the abstract only; Norman 2013 cited from its bibliographic record (not read in full; no quotation used). No new sources.
- **Visuals.** Plate `discoverability` (hidden vs visible navigation on desktop, hidden vs combination on a phone, each with a tick or cross). No Level-2 figure: the plate and the prose carry the mechanism, and the five reasons NN/g gives read clearly as a list.
- **Integration.** Reciprocal relations added on `visual-hierarchy`, `mental-models`, `information-architecture`, `visibility-of-system-status`, `jakobs-law`, `flexibility-and-efficiency-of-use` (signifiers, affordances, progressive-disclosure and recognition-over-recall already pointed here). Planned topics (`findability`, `information-scent`, `learnability`, `navigation-patterns`) stay planned. Research ledger now empty. Discoverability is not a step in any learning path; no path changed.

- **Batch 1 correction pass (2026-11-16).** (1) Norman: the book's text still could not be read from an accessible, authorised source, so the entry no longer attributes any specific wording or ranking to it; what is verified is kept separate — the bibliographic record (`norman-2013`) and, from Norman's own site, that the revised edition has a chapter titled 'Knowing What to Do: Constraints, Discoverability, and Feedback' (new source `norman-dote-2013-contents`, URL-verified). (2) Grossman et al. 2009: every claim checked against the abstract; one unsupported claim (learnability 'measured over repeated use') removed and the access limit stated where cited. (3) Interaction Design overview: its 12 `applied-in` relations ran the wrong way (they read 'the discipline is applied in constraints'); changed to `related-to`, and the 10 published principles now carry `applied-in → interaction-design-discipline`; the two planned targets keep only the `related-to` edge. (4) Marker clipping measured on the build: 152 markers in 78 plates extend past the viewBox (not 43); recorded in docs/VISUAL_QA.md and docs/ROADMAP.md, not fixed.

## Session 46 — formal Cycle 1, Batch 1 review (D-129)

- Report: docs/BATCH_1_REVIEW.md. Reviewed from `36290b2`; corrections in `fd86db0`, on which every check was run.
- **Decision: PASS WITH MINOR FOLLOW-UPS.** Findings: 0 critical; 2 major (Norman claims in feedback-principle and constraints rested on bibliographic records, and two contradicted the author's table of contents); 3 moderate (Myers 1985 overstated; Norman 1999 argument attributed without being read; `aria-busy` in feedback's example contradicted interaction-states); 11 minor. All major and moderate findings, plus 3 minor ones, were corrected in `fd86db0`; 8 minor items are open.
- Open: learning-path placement of discoverability and the evidence class of interaction-states (owner decisions); optional reciprocal relations; Hutchins, Hollan & Norman re-check against a published copy; `w3c-wcag-22` record note. The site-wide marker issue (152 in 78 plates) does not affect Batch 1; fixing it is a separate task awaiting approval.
- QA on `fd86db0`: check 22 files / 568 tests; taxonomy pass; build 986/986; e2e 44/44, e2e-redesign 66/66, atlas 36/36, keyboard 45/45, devices 155/155, colour-studio 46/46, axe 0, crawl 0; five-entry review 40/40; page reviews 15, 22, 32 and 33, all passing.
- Batch 2 is ready to begin once the owner approves; not started.

## Session 47 — Cycle 1, Batch 2: UX research foundations (D-129)

- **Published four entries**, one at a time (research → entry → plate → practice → relations → tests → rendered check): `think-aloud-protocol` (method, qualitative, peer-reviewed), `tree-testing` (method, evaluation, practitioner recommendation), `contextual-inquiry` (method, qualitative, practitioner recommendation), `in-depth-interviews` (method, qualitative, peer-reviewed). Report: docs/BATCH_2_REPORT.md.
- **Sources.** 21 new records in `content/sources/research-methods.ts` (14 DOI-verified via Crossref, 7 URL-reachable); each note says what was read — 1 research paper, 6 practitioner articles and the originators' encyclopedia chapter read in full, the rest abstracts only. `boren-ramey-2000` note added (abstract read). No claim rests on a source that was not read; unread books are cited as records only.
- **Visuals.** Four plates in `components/illustrations/concepts/research-sheets.tsx` (registered; plate text ≥ 10.2 px at 390, markers inside the viewBox) and four Level-2 figures (`think-aloud-protocol.protocols`, `tree-testing.readings`, `contextual-inquiry.process`, `in-depth-interviews.claims`). The tree-testing plate computes its success interval with `lib/formulas` `taskSuccess`. e2e-redesign's detailed-diagram count is now 18; its locator was narrowed to the library's results line because the think-aloud plate draws "412 results".
- **Relation fixes (minimal, reversed directions affecting these topics):** removed `usability-testing → applied-in → think-aloud-protocol` and `user-centred-design → applied-in → contextual-inquiry` (each re-added in the correct direction on the new entry); `human-computer-interaction → contextual-inquiry` changed from `applied-in` to `related-to`, note unchanged.
- Learning paths and D-129 unchanged. Coverage 97/561 (17.3 %); D-129 targets Visual 87/97, Evidence 95/97; the four new entries meet both.
- QA (one final build): check 22 files / 576 tests; taxonomy pass; build 994/994; e2e 44/44, e2e-redesign 66/66, atlas 36/36, keyboard 45/45, devices 155/155, colour-studio 46/46, axe 0, crawl 0; per-entry review (6 viewports, axe, plate text, markers, links, keyboard flashcards) 56/56 on the four new entries and the three entries whose relations changed. `card-sorting`, checked as a neighbour, fails only on its two pre-existing out-of-viewBox markers (the logged 78-plate backlog, not touched).
- Committed locally on `claude/batch1-constraints`; not pushed.

## Session 48 — formal Cycle 1, Batch 2 review (D-129)

- Report: docs/BATCH_2_REVIEW.md. Reviewed `bf39a79`; corrections in a separate review commit, on which every check below was run.
- **Decision: PASS WITH MINOR FOLLOW-UPS.** 0 critical, 0 major, 7 moderate (all fixed), 10 minor fixed, 4 minor open. Moderate: Olmsted-Hawala satisfaction overstated; a Nielsen citation for practice tasks (he recommends a demo video); a "studies agree" on retrospective cost that only one study reports; contextual-inquiry definition cited texts that were not read for those points; Flanagan 1954 cited for claims its abstract does not make; saturation edging towards a UX rule; the plan § 7.4 link usability-testing → think-aloud-protocol missing (added).
- Checked: the five required distinctions hold; Card Sorting's markers 3 and 4 (x = 392) are in the logged 78-plate backlog, numerals legible, not fixed; the e2e-redesign locator change is correct (the old locator would throw in strict mode because the think-aloud plate draws "412 results" on the library card), still asserts the exact count, not weakened.
- QA on the corrected tree: check 22 files / 576 tests; taxonomy pass; build 994/994; e2e-redesign 66/66, keyboard 45/45, devices 155/155, axe 0, crawl 0; per-page review 56/56; integrity script clean. Inherited from `bf39a79`: e2e 44/44, atlas 36/36, colour-studio 46/46.
- Open (minor): retarget usability-testing's citation of the unread 1993 book; validation-study searches not systematic; optional mental-models link; optional `role="status"` for the e2e locator.
- Not pushed. Batch 3 not started.

## Session 49 — Cycle 1, Batch 3: UX writing foundations (D-129)

- **Published five entries**, one at a time, in a new folder `content/knowledge/content/`: `ux-writing` (discipline), `content-design` (discipline), `plain-language` (principle), `microcopy` (pattern), `error-messages` (pattern). All are professional-guideline evidence class, and all meet their D-129 Visual and Evidence targets. Report: docs/BATCH_3_REPORT.md.
- **Assets.**
  - New comparison `/compare/ux-writing-vs-content-design`.
  - `error-messages` links to the Nielsen guide's heuristic 9 chapter (`guide` field, anchor `h9`).
  - Five plates in `components/illustrations/concepts/content-sheets.tsx` (registered; text ≥ 10.2 px at 390; 30 markers, all inside the viewBox).
- **Sources.** 43 records in `content/sources/ux-writing.ts` (6 DOI-verified, 32 URL-reachable, ISO 24495-1 refused by its site, 4 book records not read). Every note says what was read. `iplfederation.org` was not used: it served unrelated content.
- **Integration (plan § 7.4).** Four one-phrase links in error-recovery, nielsen-usability-heuristics, error-prevention and aesthetic-and-minimalist-design. The research-ledger comment was updated.
- **Coverage.** 97 → 102 of 561 (18.2 %); empty domains 6 → 5; UX Writing & Content Design 0 → 5 of 18; D-129 targets Visual 92/102, Evidence 100/102; learning paths unchanged.
- **QA on the final tree.** Results by check:
  - `npm run check`: 22 files, 586 tests.
  - Taxonomy check: pass.
  - Build: 995/995 pages.
  - e2e 44/44, e2e-redesign 66/66, atlas 36/36, keyboard 45/45, devices 155/155, colour-studio 46/46.
  - axe: 0 violations. Crawl: 0 problems.
  - Per-page review: 40/40 on the new entries. Three linked existing entries fail only on their logged backlog markers (error-recovery 3, error-prevention 1, nielsen-usability-heuristics 1).
- **Cycle 1 complete:** 14 topics (the plan defines 14, not 15); 88 → 102 published; three paths at 100 %; balance-review data in BATCH_3_REPORT § 11.
- D-129, the learning paths, gate code and tests are unchanged. Committed locally; not pushed.

## Session 50 — Batch 3 review and Cycle 1 balance review (D-129)

- Report: docs/CYCLE_1_BALANCE_REVIEW.md. Reviewed `80f8058`; corrections in the review commit on top of it.
- **Batch 3: PASS WITH MINOR FOLLOW-UPS.** Findings: 0 critical, 0 major, 6 moderate (all fixed), 8 minor fixed, 3 minor open. The moderate findings:
  - Seckler 2014 guideline content was attributed although only the abstract was read.
  - Porter was said to have popularised "microcopy", which no source read supports.
  - Four relations were misstated: two `applied-in` relations were reversed, one `measured-by` contradicted its own entry, and one `derived-from` was unsupported.
  - The content-design origin was dated "early 2010s" against its own note, and a citation did not support its sentence.
  - The error-messages plate showed a visible "Error:" prefix, against the key and the GOV.UK source.
  - A tooltip claim was cited to an article about placeholders.
- **Cycle 1 balance: coverage and caps met.**
  - 14/14 topics published; 88 (at `3177819^`) → 102.
  - Maximum domain share 5/14 = 35.71 %.
  - Empty + Seeded domains 12 → 10; empty subcategories 42 → 39.
  - Three paths at 100 % (verified step by step); no path regressed.
  - Developing counts unchanged; no Cycle 1 entry below target.
- **Cycle 1 decision: IMPROVEMENT REQUIRED.**
  - The § 9.3 stop rule was triggered by Batch 1: constraints 5 rework commits, feedback-principle 2, interaction-states 2.
  - I1's coveredBy checks were not done.
  - Clusters A and E must be touched in Cycle 2.
- QA on the corrected tree: check 586; taxonomy pass; build 995/995; e2e-redesign 66/66; axe 0; Batch 3 page review 40/40; integrity clean. Other suites inherited from `80f8058`. Screen readers, devices and expert review untested.
- Not pushed. No Cycle 2 topics selected.

## Session 51 — push, I1 coveredBy checks, improvement-cycle proposal (D-129)
- Owner decisions: Cycle 2 begins with an improvement-only batch (§ 9.3); I1 authorised; push of `80f8058`, `8c7408e`, `a7c4937` approved.
- Pushed to `claude/batch1-constraints`: remote HEAD `a7c4937`, main `b788511` unchanged, PR #2 open and unmerged at `a1f6373`. Vercel preview `dpl_G9B261VEd9eSqztEpDJpfuhJqShK` READY.
- I1: 13 candidates (reconciled; first report said 10, plan marks 9, owner's 11 matches no list). 8 applied (`coveredBy`), 5 deferred and left planned (`empty-state-writing`, `state-transitions`, `utility`, `usefulness`, `desirability`). Addressed within 10 → 18; published unchanged (102). Table and reasons: docs/CONTENT_AUDIT.md session 51.
- Proposal: docs/CYCLE_2_IMPROVEMENT_PROPOSAL.md (priorities, 5 items; nothing started).
- QA: check 586, taxonomy pass, build 995/995 (rerun after the CLI notice), Atlas 36/36; other suites inherited.
- I1 commit is local only.

## Session 52 — push of the I1 commit, coveredBy reconciliation, Improvement Batch 1 scope (D-129)
- Pushed `9931f1a` (owner-approved): remote HEAD = local HEAD; Vercel preview `dpl_E8tGMEEDuf7MG5ec9FMhGV2WkLUU` READY; `main` `b788511` and PR #2 (`a1f6373`, open) unchanged.
- coveredBy reconciled: 13 candidates, 8 applied, 5 deferred (table in docs/CONTENT_AUDIT.md session 51). No taxonomy change in this session.
- Prepared docs/CYCLE_2_IMPROVEMENT_BATCH_1_SCOPE.md: five items, acceptance criteria and verification plan. Deferred items recorded as DEF-1…3 in docs/OPEN_ISSUES.md. Nothing implemented.

## Session 53 — Cycle 2, Improvement Batch 1 implemented (D-129)
- Pushed `7c34436` on approval (remote HEAD = local; preview `dpl_DetaPwZHJtB6Kgxn6wEiLNaD5Ktv` READY; `main` `b788511` and PR #2 `a1f6373` unchanged).
- Implementation commit `3d5aa38` (local, not pushed): `mapping` evidence points separated (closed); `usability-testing` citation retargeted to the DOI-verified 1980 paper (closed); `plain-language` Easy Read sourced from the Inclusion Europe standards (closed); Editorial: `shneiderman-golden-rules-page`, `kieras-2001-klm`, `doherty-thadani-1982` read and verified with limits (3 entries closed); `brooke-2013` unreadable (SUS stays developing); `heart-framework` has no second primary source (reported, not forced).
- Measured: evidence target 100 → 101 of 102; Editorial complete 98 → 101.
- New findings N-1…N-3 in docs/OPEN_ISSUES.md. Report: docs/CYCLE_2_IMPROVEMENT_BATCH_1_REPORT.md. The formal review is not yet written.

## Session 54 — Improvement Batch 1 accepted with corrections (D-129)
- Owner review (2026-11-17): batch accepted; five limited corrections made in `35cf36b`: HEART (two independent sources read and added as explanatory; target still unmet, gap documented, class unchanged); SUS (unsupported Brooke 2013 attribution removed); Doherty lead (400 ms presented as a commonly repeated interpretation); Ericsson–Simon follow-up kept as N-2; report and records updated.
- Measured: evidence target 101 of 102; Editorial complete 101. Published 102; sources 495.
- Commits (all on `claude/batch1-constraints`): `3d5aa38` implementation, `5d9e804` progress records, `35cf36b` corrections, plus the records commit that follows this entry. Pushed on the owner's authorisation: remote `d01dcc2`, preview `dpl_E2nXhv9rgnPWiMkwtTkVfkBu9LCt` READY, `main` `b788511` and PR #2 `a1f6373` unchanged.
- Not started: any further improvement batch or Cycle 2 topic.

## Session 55 — Improvement Batch 1 closed; consolidated improvement plan prepared (D-129)
- Pushed `47f4fbe` (owner-approved): remote HEAD = local; `main` `b788511` and PR #2 `a1f6373` unchanged.
- Improvement Batch 1 formally closed: accepted with documented limitations (HEART target unmet, Brooke 2013 unverified, Doherty details unconfirmed, plate markers untouched, no screen-reader/device/expert testing). All remain in docs/OPEN_ISSUES.md.
- Prepared docs/CYCLE_2_IMPROVEMENT_PLAN.md (IB2–IB4, working protocol to avoid review loops) for a single approval. Nothing started.

## Session 56 — Cycle 2, IB2 implemented and reviewed (D-129)
- Plan `docs/CYCLE_2_IMPROVEMENT_PLAN.md` approved; `9d41b83` pushed (remote HEAD = local; `main` and PR #2 unchanged).
- IB2 `2216116`: Practice 102/102 complete; Ericsson–Simon 1993 citations retargeted; Brooke 1996 and Shneiderman 1982 read; access attempts recorded for five abstract-only sources; five reciprocal relations; WCAG record note. Review: docs/CYCLE_2_IB2_REVIEW.md — PASS WITH DOCUMENTED LIMITATIONS.
- Next: IB3 (five detailed diagrams, methods).

## Session 57 — Cycle 2, IB3 implemented and reviewed (D-129)
- IB2 pushed (`6c6fefb`). IB3 `8863945`: five Level-2 figures (usability-testing, cognitive-walkthrough, card-sorting, ab-testing, keystroke-level-model); visual target 92 → 97 of 102. Review: docs/CYCLE_2_IB3_REVIEW.md — PASS WITH DOCUMENTED LIMITATIONS.
- Next: IB4 (five figures: atomic-design, jobs-to-be-done, gulfs-of-execution-and-evaluation, working-memory-model, heart-framework), then one consolidated Cycle 2 improvement report.

## Session 58 — Cycle 2 improvement phase complete (IB2–IB4) (D-129)
- IB3 pushed (`c31dc36`). IB4 `4f844f5`: five Level-2 figures (atomic-design, jobs-to-be-done, gulfs-of-execution-and-evaluation, working-memory-model, heart-framework); D-129 visual target 102/102. Review: docs/CYCLE_2_IB4_REVIEW.md — PASS WITH DOCUMENTED LIMITATIONS.
- Consolidated report: docs/CYCLE_2_IMPROVEMENT_REPORT.md (visual 102/102, Practice 102/102, evidence 101/102, Editorial 101/102).
- The stop rule's improvement-only phase is done. No new topics selected.

## Session 59 — error-fix pass (owner request 2026-11-18)
- Ran the project workflow skill; no GitHub Actions workflows exist, so there was no failing CI. Errors found by audit and a site-wide plate sweep, fixed in `732077a`: Next.js security advisory (16.4.6), 152 clipped plate markers (fixed at the marker primitives), two plates with text under 10 px, one clipped label, duplicated numbering in Level-2 text versions, and a stale e2e expectation.
- All suites rerun (dependency change): check 588, build 995/995 first time, e2e 44, e2e-redesign 66, atlas 36, keyboard 45, devices 155, colour-studio 46, crawl 0, axe 0; npm audit 0.

## Session 60 — explorer labels fixed; Claude Design brief
- TD-5 fixed: explorer and dimension labels at `T.min`; Fitts labels stay inside the canvas at every slider value. Suites rerun (see ledger); site-wide plate sweep clean.
- Added docs/UX_ACADEMY_FOR_CLAUDE_DESIGN.md: one-file brief of the product, IA, tokens (light, dark, subject palettes), type, components, templates, illustration system, accessibility and content model, for designing live in Claude Design. Keep it in step with app/globals.css.

## Session 61 — Cycle 3 production, B6 topic 1: information foraging theory
- D-131 recorded (`7019450`); Cycle 3 pre-production checks recorded (`2225d1c`); owner authorised B6, first topic only.
- Published `information-foraging-theory` (103 published): entry, 6 sources (2 read in full, 4 abstracts), plate, Level-2 figure, practice (5 quiz, 3 exercises, 4 flashcards), relations to IA, tree testing, discoverability, plain language and information scent; back-link from `information-architecture`. Long-DOI wrap fix in `components/entry/references.tsx`. All suites rerun (ledger).

## Session 62 — Domain 1, UX & UI Fundamentals, completed (owner request 2026-11-19, D-132)
- Five batches, one commit each: `aa1311c` (usefulness, desirability; utility within usefulness), `218bb3d` (design thinking; feasibility and viability within it; human-centred design within user-centred design), `5a2678c` (design processes, UX lifecycle, UX maturity), `9eb3675` (product design, experience design), `55dc927` (history of interface design, evolution of digital experiences; history of HCI within HCI).
- Domain 1: 16 published, 5 addressed within, 0 planned (21/21). Site: 113 published, 23 addressed within. Ten plates, one Level-2 figure (`design-thinking.lenses`), 28 new sources in `content/sources/fundamentals.ts`.
- Each batch: sources verified, targeted checks, one focused review, one correction pass; no critical or major findings left open. Minors D1-2 to D1-5 in OPEN_ISSUES.

## Session 63 — Cycle 3, B6 topic 2: information scent
- Published `information-scent` (114 published): concept entry centred on scent as a pre-click estimate relative to a need; components (label, accompanying text and image, context, prior knowledge, social traces); expert/newcomer difference; mobile context; click bait; evaluation by task success and expectation match rather than click-through. Plate, register record, quick takeaway. All sources reused; Furnas et al. 1987 abstract read.

## Session 64 — B5 topic 1: default effect
- Published `default-effect` (115 published): defaults as decisions on inaction; opt-in, opt-out and active choice; effort, endorsement and reference dependence; distinction from status quo bias; the retirement, organ-donation and meta-analytic evidence with their limits; digital harms and remedies; an academy classification (beneficial, operational, commercial, manipulative) and seven review questions; evaluation beyond the keep rate. Plate in new `decision-sheets.tsx`; six sources.

## Session 65 — deployment and status reconciliation
- Found why production shows 6 of 21 for Domain 1: Vercel's production deployments come from the old `claude/pensive-cannon-t1o6sy` branch, never from `main`, and `main` lacks PR #3 (DEP-1).
- Domain page, coverage bar and coverage table now separate published, addressed within and planned; the taxonomy-doc generator marks addressed-within topics with their host (D1-3 closed).

## Session 66 — production release verified
- PR #3 merged into `main` (`9a51aa6`); the owner set Vercel's Production Branch to `main`. Production deployment `dpl_77Bpw7KyrCPPEEeHf5mMLcVYLwT7` built from `main` at `9a51aa6`, READY, serving ux-academy-eight.vercel.app.
- Live checks (Playwright, 390 and 1440 px): four routes 200, no overflow, axe 0, no page errors. Domain 1 on production: 16 published, 5 addressed within, 0 planned, 21/21 accounted for; subcategories 10/3, 4/1, 2/1; five host links resolve to the right entries. DEP-1 closed.

## Session 67 — Domain 1 audit and targeted improvements
- Inspected all 16 entries, the five addressed-within concepts, the glossary and the three fundamentals paths. Gates and D-129 targets were already met; fixes made only where a defect was found: D1-2 (ISO 9241-11 cited in HCI); 'Illustrative scenario' labels in HCI, Usability, UX and UCD; human-centred design taught and quizzed in UCD; seven relations (UX → experience design and product design; HCI → interaction design and evolution of digital experiences; usability → usefulness; design thinking → design processes; UCD → UX maturity); 13 glossary terms.
- Path findings for the owner (no path changed): D1-7, the HCI path shows History of HCI and Human-Centred Design as 'in development'; D1-8, the UX path uses only 4 Domain 1 entries, the UI path omits interaction design, the HCI path omits the two history entries.

## Session 68 — D1-7: addressed-within concepts on learning paths
- Path pages, cards and the curriculum map now classify each step from the taxonomy's `coveredBy`: lessons, concepts explained within other lessons ('Explained within {host} →', linking to the host's lesson in the same path), and steps in development. Three steps in two paths were affected. Lesson numbering, progress, completion and path data unchanged.
- QA: check, build, e2e, e2e-redesign (glossary count updated for the 13 new terms), keyboard, devices, direct checks at 390 and 1440. Pre-existing axe landmark finding on the desktop sidebar logged as A11Y-1.

## Session 69 — design reference library (documentation only)
- Added `docs/DESIGN_REFERENCE_LIBRARY.md`: five inspiration galleries (Refero Styles, CTA Gallery, Footer Design, Navbar Gallery, Scrolltide) and seven free implementation alternatives (awesome-design-md, HyperUI, Watermelon UI, Preline UI, GSAP, Lenis, React Bits), each with site, GitHub, purpose, access model, licence notes and verification date (2026-11-23). Nothing installed; usage bound by the design system, motion rules and the dependency policy. Not verified: Refero MCP pricing, GSAP licensing page.

## Next task (precise)
Owner: approve the push of the status fix, set Vercel's production branch to `main` (DEP-1), and approve merging PR #3. Then verify production serves the merge commit. Content: `loss-aversion` and `findability` await approval.

## Session 66 — owner-directed sequential domain completion and Domain 2 audit (2026-11-23)

- Owner instruction: complete all 20 domains one after another in canonical taxonomy order; finish each domain before moving to the next. Recorded as D-133. D-129 quality and source rules remain unchanged; sequencing is overridden for this owner-directed programme.
- Standing authorization: routine research, implementation, QA, records and push of completed/reviewed batches to a development branch without another approval prompt. No automatic merge to `main` or production deployment.
- GitHub reconciliation: PR #3 merged; `main` is `9a51aa6`; Vercel check for that commit is success. Live application and deployed production commit not independently verified (DEP-2).
- Domain 1 (UX & UI Fundamentals): already complete — 16 published, 5 addressed within, 0 planned; 21/21 accounted for.
- Domain 2 (UX Laws & Cognitive Effects): 14 published, 10 addressed within, 22 planned; 46 topics total. Domain inventory checked against `content/taxonomy.ts`, `content/knowledge/laws-effects/` and generated `docs/CONTENT_COVERAGE.md`.
- First approved batch: `loss-aversion`, `framing-effect` (the foundational items remaining after `default-effect`). Candidate literature researched; DOIs and URLs still require the repository's machine verification before source records or entries are created. Plan: `docs/DOMAIN_COMPLETION_PLAN.md`.
- Documentation-only plan and state changes are being pushed to `claude/domain-completion-20261123`; no content or application files changed in this session, so the code test matrix is not run for this planning commit.


## Session 67 — Domain 2 Batch 1 research synthesis (2026-11-23)

- Owner-approved Batch 1: `loss-aversion` and `framing-effect`.
- Research synthesis recorded in `docs/DOMAIN_2_BATCH_1_RESEARCH.md`; no source records or knowledge entries changed.
- Loss aversion: read relevant passages of the 1979 prospect-theory full text; confirmed reference-point value function and loss-side steepness; read abstracts / publisher records for 1991 and 1992 theory, Brown et al. 2024, Walasek et al. 2024, Gal & Rucker 2018, Ert & Erev 2013. Research synthesis preserves disagreement and heterogeneity; avoids the “twice as much” universal slogan.
- Framing: reviewed Tversky & Kahneman 1981 full-text extract and classic Asian disease example; reviewed Kühberger 1998 meta-analysis, Levin et al. 1998 typology, Kühberger 2023 review, and Composto et al. 2025 query-theory meta-analysis. Research synthesis distinguishes risky-choice, attribute and goal framing and keeps the sample design details accurate.
- One DOI (`10.2307/1914185`) was checked directly against Crossref; exact title, year, container matched. Other candidate metadata came from publisher / PubMed / institutional records but remains pending the repository script.
- **Gate not passed yet:** `npm run sources:verify -- <ids>` has not run, so no source records have been committed and no entries have been drafted. The current environment has GitHub file access but no usable local checkout/command runner; git clone failed because shell DNS could not resolve github.com. Do not mark source verification, check, build or browser suites PASS.
- Docs-only research handoff pushed to `claude/domain-completion-20261123`. Application tests/build not required for this documentation-only change; recorded NOT RUN for content gate and production runtime remains DEP-2.


## Session 68 — Domain 2 Batch 1 research deepening (2026-11-23)

- Read the full Tversky & Kahneman (1991) reference-dependent model paper. It differentiates reference dependence, loss aversion and diminishing sensitivity; it also states status quo bias can arise from thinking cost, transaction cost and psychological commitment without loss aversion.
- Read the full Walasek, Mullett & Stewart (2024) risky-context meta-analysis. It covers 17 published studies / 19 datasets; CI includes loss neutrality in 12/19 datasets; I² = 91.60%; pooled λ = 1.31 [1.10, 1.53]. Major caveats: limited available individual-level datasets, variation in incentive structures and elicitation, parameter/model specification dependencies.
- Corrected the framing 2025 query-theory summary to distinguish the 27 papers reviewed from the 33 effect sizes / 29 studies / 25 papers in the query-order analysis. Added Kühberger 1998 moderator details from PubMed abstract.
- Brown et al. 2024: AEA abstract/publisher record read; Caltech repository lists the full published PDF but PDF retrieval failed, so full text remains unread.
- No source registry or knowledge-entry files changed: automated repository verification is still required before drafting. Work remains documentation-only.


## Session 69 — Domain 2 Batch 1 lesson drafts and illustrations pushed (2026-11-23)

- Owner-approved Batch 1: `loss-aversion` and `framing-effect`.
- Added two complete three-level entry drafts with definitions, 2–4 observable objectives, conceptual distinctions, origin, application, limitations, misconceptions, typed relations, 3 exercises, 4 quizzes and 4 flashcards each.
- Registered 11 source records in `content/sources/cognitive-effects.ts`; recorded the direct Crossref match for `kahneman-tversky-1979` in `verification.json`. Other ten records remain bibliographic pending the repository verifier.
- Added two original teaching plates to `decision-sheets.tsx`, the illustration registry via its existing fragment import, and `visual-register.ts`; updated `content/knowledge/_index.ts` with both entries.
- Entry status intentionally set to `drafted`, not published, because the mandatory repository source verifier, content integrity checks, typecheck, tests, docs generation, plate render, entry browser review and production build have not run in this session.
- Pushed to `claude/domain-completion-20261123`; source work and lesson modules are on the branch. No merge to `main` or production deployment.
- Vercel check for the most recent branch commit was still pending when last queried; check target is available on the GitHub commit status.


## Session 70 — Domain 2 Batch 2 Anchoring Effect draft (2026-11-23)

- Owner-approved Batch 2 topic: anchoring-effect, the first remaining core-professional topic in Domain 2.
- Research review recorded in docs/DOMAIN_2_BATCH_2_RESEARCH.md; includes Tversky & Kahneman (1974), Epley & Gilovich (2006), selective accessibility, scale distortion, valuation research, and the 2026 Schley & Weingarten meta-analysis (2,601 effect sizes; Hedges' g = 0.825 [0.765, 0.884]; I² = 93.73%). The 2026 article was reviewed at publisher-abstract level, not full text.
- Added 9 source records to content/sources/cognitive-effects.ts; all marked bibliographic, not manually DOI-verified.
- Added content/knowledge/laws-effects/anchoring-effect.ts with 4 learning objectives, 3 exercises, 4 quizzes, 4 flashcards, 5 explained relations and 9 references; status is drafted pending the full gate.
- Added original plate and register record; generated knowledge index includes the entry. Taxonomy was already frozen with this slug; not modified.
- Manual GitHub-file integrity inspection: all cited Anchoring Effect source IDs exist in its reference list and source registry; its index/taxonomy/plate/register links exist. Manual inspection caught and fixed a missing source reference in Framing Effect (1992 source) and added reciprocal links between Anchoring, Loss Aversion and Framing Effect.
- Repository commands remain NOT RUN: no Vercel team-authorised command session in this connection. Latest observed Vercel check for commit 8c108b5 was pending; do not treat as a pass. Live production remains unverified.
- Pushed code and documentation updates to claude/domain-completion-20261123; no merge to main or production deployment.


## Session 71 — Domain 2 Batch 3: Social Proof published (2026-11-23)

- Topic: `social-proof` (cognitive-bias, `laws-effects/decision-biases`), the first remaining core-professional topic. File: `content/knowledge/laws-effects/social-proof.ts`; status `published`.
- Teaches the distinctions between social proof as a judgement shortcut, informational vs normative influence, descriptive vs injunctive norms, conformity, digital popularity signals and testimonials; norm conflict and backfire; provincial norms; underdetected influence; cumulative advantage and rating herding; ratings as constructed signals; culture; ethics of social statistics.
- 9 new sources, 9/9 DOI-verified; three read in full, five abstracts, one bibliographic only. Plate, register record, quick takeaway, back-link from `default-effect`.
- Repository command runner available this session: all gates run and passed (see ledger). Fixed three pre-existing gate blockers in the Batch 1–2 drafts (register technique value; two analogy openings) without changing their status.
- One targeted review, one correction pass (one moderate wording fix in the ethics paragraph). Minor follow-ups in OPEN_ISSUES (SP-1).
- **Next:** `goal-gradient-effect`; separately, verify and QA the three Domain 2 drafts.


## Session 72 — Domain 2 Batch 4: Goal-Gradient Effect published (2026-11-23)

- Topic: `goal-gradient-effect` (cognitive-bias, `laws-effects/decision-biases`). File: `content/knowledge/laws-effects/goal-gradient-effect.ts`; status `published`.
- 10 new sources, 10/10 DOI-verified (one read in full, one in relevant sections, seven abstracts, one bibliographic only). Plate, register record, quick takeaway, back-link from `loading-states`.
- All gates passed (ledger). One targeted review and one correction pass: four wording corrections to match sources, and two plate fixes (overflowing card title, marker over a curve) plus an x-axis label.
- **Next:** `zeigarnik-effect`.


## Session 73 — Domain 2 Batch 5: Zeigarnik Effect published (2026-11-23)

- Topic: `zeigarnik-effect`, a `concept` in `laws-effects/memory-attention-effects` per the frozen taxonomy (the brief assumed `psychology`; corrected in the plan). File: `content/knowledge/laws-effects/zeigarnik-effect.ts`; status `published`; evidence `contested`.
- Teaches recall (Zeigarnik, contested) vs resumption (Ovsiankina, better supported) vs unfulfilled-goal activation, planning and rumination, and treats open-loop UX patterns as design conventions, not evidence.
- 8 new sources (7 DOI-verified, 1 URL-reachable). Plate, register, takeaway, two back-links.
- All gates passed (ledger). One review and one correction pass. **Next:** `postels-law`.


## Session 74 — Domain 2 Batch 6: Postel's Law published (2026-11-24)

- Topic: `postels-law` (`principle`, `laws-effects/popular-ux-laws`), evidence `practitioner-recommendation`. File: `content/knowledge/laws-effects/postels-law.ts`; status `published`.
- 8 new sources (7 RFC DOIs verified, OWASP URL reachable) plus three reused W3C records. Plate, register record, takeaway, back-links from `error-prevention` and `teslers-law`.
- All gates passed (ledger). One review and one correction pass. **Next:** `power-law-of-practice` (`law`, `performance-laws`).


## Session 75 — Domain 1 final closeout (2026-11-24)

- Reconciled `content/taxonomy.ts`, `content/knowledge/foundations/`, `content/knowledge/_index.ts` and `docs/CONTENT_COVERAGE.md`: 21 topics; 16 published (core concepts 10, design approaches 4, history 2); 5 addressed within published hosts (utility → usefulness; feasibility, viability → design-thinking; human-centred-design → user-centred-design; history-of-hci → human-computer-interaction); 0 planned; no duplicate slugs or unindexed files. D-129 visual and evidence targets 16/16.
- D1-2 closed: `iso-9241-11-2018` now cited in HCI where it supports the claim; an inaccurate ISO attribution in the context-of-use vocabulary corrected.
- D1-4, D1-5, D1-6: bounded checks (ACM full texts 403; no open-access maturity-model evaluation; NN/g quiz TLS failure); unchanged, non-blocking.
- **Domain 1 remains COMPLETE (21/21).** Next authorised action unchanged: Domain 2 `power-law-of-practice`.


## Session 76 — Domain 2 Batch 7: Power Law of Practice published (2026-11-24)

- Topic: `power-law-of-practice` (`law`, `laws-effects/performance-laws`), evidence `contested`. File: `content/knowledge/laws-effects/power-law-of-practice.ts`; status `published`.
- 7 new sources; formula record and worked example; pure practice-curve functions with tests in `lib/formulas/experience.ts`; Level-1 plate and Level-2 model-comparison figure.
- All gates and all site-wide browser suites run (shared `lib/**` change). One stale e2e count updated (30 → 31 detailed diagrams); one pre-existing e2e failure recorded (LIB-1).
- **Next:** `webers-law`.

## Session 77 — Domain 2 Batch 8: Weber's Law published (2026-11-24)

- Topic: `webers-law` (`law`, `laws-effects/performance-laws`), evidence `original-empirical`. File: `content/knowledge/laws-effects/webers-law.ts`; status `published` after all gates passed (authored as `drafted`).
- 4 new sources: Weber 1834 (DataCite DOI stored as a doi.org URL; Latin original located, not read), Algom 2021 (abstract only), Haigh, Apthorp & Bizo 2021 (full text), Penconek 2025 (full text, computational evidence).
- New pure functions with tests in `lib/formulas/psychophysics.ts` (`weberThreshold`, `weberFraction`, `generalisedWeberThreshold`, `psychometricNormal`, `intensityAtCriterion`, `differenceThreshold`); Level-1 plate and Level-2 measurement figure computed from them.
- Back-links from `colour-contrast-ratio` and `feedback-principle`; `modular-type-scale` already linked and its "Weber–Fechner-type psychophysics" wording was corrected.
- All gates and every site-wide browser suite run (shared `lib/**` change). e2e count 31 → 32; LIB-1 still the only e2e-redesign failure.
- **Next:** `cognitive-ease`.

## Session 77 — Container loss; Domain 2 Batch 9 Cognitive Ease rebuilt and pushed (2026-12-04)

- The session container was replaced; the local branch holding four unpushed lessons (Cognitive Ease, Mere Exposure Effect, Decision Fatigue, Status Quo Bias; commits `f8fde56`, `6350cd2`, `6ed24b6`, `6b3e2ee`) was lost. GitHub had everything to `d96b423` (`main`).
- Owner decisions (2026-12-04): rebuild all four; push to the work branch after each passes its gates, accepting a Vercel preview; then fix known issues, LIB-1 first.
- Work branch recreated from `origin/main` (a fast-forward of the remote branch). Cognitive Ease restored from the reviewed text, DOIs re-verified (8/8), all gates re-run with the same results as the original batch.
- **Next:** rebuild `mere-exposure-effect`.

## Session 77 (cont.) — Domain 2 Batch 10 Mere Exposure Effect rebuilt and pushed (2026-12-04)

- Restored from the reviewed text (contributors as initials); 7 new sources re-verified live (7/7 DOIs) plus Reber et al. 2004; Level-1 plate and Level-2 figure (illustrative curve shapes) restored; back-links from `cognitive-ease` and `aesthetic-usability-effect`; e2e detailed-diagram count 33 → 34.
- All gates re-run with the same results as the original batch (QA ledger).
- **Next:** rebuild `decision-fatigue`.

## Session 77 (cont.) — Domain 2 Batch 11 Decision Fatigue rebuilt and pushed (2026-12-04)

- Restored from the reviewed text; 5 sources with bibliographic fields re-fetched from Crossref and DOI-verified 5/5; Level-1 plate (two-line card bodies after a render check found an overflow) and Level-2 figure; back-link from `default-effect`; e2e detailed-diagram count 34 → 35.
- All gates passed (QA ledger).
- **Next:** rebuild `status-quo-bias`.

## Session 77 (cont.) — Domain 2 Batch 12 Status Quo Bias rebuilt and pushed (2026-12-04)

- Restored from the reviewed text; 8 sources with bibliographic fields re-fetched from Crossref and DOI-verified 8/8; abstracts re-read, which tightened two attributions (switching costs → Kim & Kankanhalli; dropped an unsupported note on Han et al.); summary shortened to the 320-character limit; figure line weights made consistent; back-link from `mere-exposure-effect`; e2e detailed-diagram count 35 → 36.
- All four lost lessons are now rebuilt and pushed.
- **Next:** known issues, LIB-1 first (owner decision 2026-12-04). `confirmation-bias` is not authorised.
Owner: review the D1-7 commit; decide D1-8 (path recommendations) and A11Y-1. Content candidates awaiting approval: `loss-aversion`, `findability`.

## Session 66 — UX & UI Fundamentals educational quality audit (2026-11-23)
- Audited all 16 published Domain 1 entries against the renderer, three-level progression, schema checks, D-129 targets, D-131, evidence notes, practice and taxonomy coverage; full dispositions in `docs/DOMAIN_1_EDUCATIONAL_QUALITY_AUDIT.md`.
- Finding: the Domain 1 inventory and teaching structure were already complete; no blanket rewrite or word-count expansion was justified. Five covered-within decisions were preserved.
- Consolidated focused improvements from the wider Domain 1 review: human-centred design explained and assessed within UCD; eight illustrative scenarios labelled across HCI, Usability, UX and UCD; seven typed relations; 13 glossary terms and two aligned definitions.
- D1-2 corrected in `human-computer-interaction`: context-of-use vocabulary is now clean plain text; the ISO citation sits in Practitioner explanatory prose. The source note distinguishes the public catalogue/abstract and official ISO 9241-115:2024 cross-reference from the paid ISO 9241-11:2018 text, which was not accessed.
- Claude Desktop reported a targeted browser review with all viewport/theme, accessibility, overflow, console, plate, keyboard-flashcard and internal-link checks passing except the raw source token in Vocabulary. The review script had exited 0 despite that FAIL; the script is now corrected to set a non-zero exit code on any failed assertion. Post-fix rerun remains pending.
- `docs:generate` reportedly changed only date metadata in four generated files; restored afterwards. `sources:verify`, site-wide browser suites and plate renders were appropriately skipped for this change set. Other required check/build results were not supplied. No merge or deployment.


## Session 67 — Domain 1 QA follow-up and learning-path display (2026-11-23)
- Incorporated Claude Desktop's follow-up QA findings. The HCI Vocabulary field is plain text and must not contain a `{{src:...}}` token; the ISO citation remains in Practitioner explanatory prose. The source note describes the public ISO catalogue/abstract and official ISO 9241-115:2024 cross-reference without implying the paid ISO 9241-11:2018 text was read.
- Restored both HCI relations (to `interaction-design-discipline` and `evolution-of-digital-experiences`) and explicitly labelled both HCI scenarios as illustrative. Restored the Design Thinking → Design Processes relation.
- Added D1-7 learning-path presentation: taxonomy `coveredBy` topics appear as “Explained within {host}” and are counted separately from lessons and planned concepts. No path-step data, numbering, progress or completion rules changed. D1-7 closed.
- Updated `tests/browser/e2e-redesign.cjs` expected glossary count to 127; generated `docs/CONTENT_COVERAGE.md` committed with the 2026-11-23 generation date and updated counts; added `docs/DESIGN_REFERENCE_LIBRARY.md` as a future-use reading list only.
- Open decision D1-8 remains: whether the three Fundamentals learning paths should add further Domain 1 entries. No path content changed.
- Claude Desktop reported a post-correction visible-text review across four entries at 1440/768/390 px in light/dark, with no visible citation/link tokens, accessibility violations, overflow or console errors; all links resolved, figure text ≥10.2 px at phone width, and keyboard flashcards worked. HCI relations and the second scenario label were restored after that review, so HCI review still needs rerunning.
- The source branch `claude/batch1-constraints` has recorded PASS for D1-7 checks (612 tests, taxonomy, build, e2e 44/44, e2e-redesign 66/66 after glossary count 127, keyboard 45/45, devices 155/155). These are recorded as source-branch evidence only, not final combined-branch results.
- No merge or production deployment. Final consolidated branch still requires `npm run check`, `npm run test:taxonomy`, `npm run build`, relevant site-wide browser suites, and the final HCI browser review. Screen-reader, physical-device and independent expert testing remain outstanding.
## Session 75 — Design Systems Mastery Upgrade begins (2026-11-24)
- Created branch `codex/design-systems-mastery-build` from `main` at `777640d3f248743cbae2e60a145f8d942c26f240`. PR #4 / Domain 1 work remains separate. No merge or production deployment.
- Added `docs/design-systems/MASTERY_UPGRADE_PROGRAMME.md` defining the upgraded teaching promise, twelve topic-dossier dimensions, evidence and case-study rules, cumulative practical programme, three pilots and acceptance criteria.
- Added `docs/design-systems/TOPIC_UPGRADE_MATRIX.md` with retain/deepen/practice direction for all 29 existing canonical topics. No taxonomy additions or slug changes.
- Started Pilot 1, `design-tokens`: clarified token versus tool-variable distinction; explained DTCG versus architecture tiers; expanded source-to-output pipeline; added structured do/don't guidance and DTCG/CSS examples; labelled the theming scenario illustrative; added a token migration/pipeline exercise, questions and flashcards; connected `token-lab` directly to the lesson page.
- Updated the Style Dictionary source record to the exact official transform documentation checked 2026-11-24; added a precise Figma variables/modes locator to the lesson reference.
- Current source checks: official DTCG 2025.10 report, Figma variables/modes documentation and Style Dictionary transform documentation reviewed on 2026-11-24. DTCG 2025.10 remains the stable report; the 2026 preview explicitly says not to implement or cite it as authoritative.
- Not yet run: `npm run check`, `npm run sources:verify`, `npm run build`, generated-doc checks and browser review. The Style Dictionary URL changed in its source record; run source verification. The new lesson content needs normal content integrity and page rendering review before Pilot 1 is accepted.
- No global template/schema/component change. Preserve the five-stage path, topic IDs and existing `/system` implementation.

## Session 76 — Three Design Systems pilot topics enriched (2026-11-24)
- Design Tokens: added token-versus-variable clarity, DTCG tier caveat, source-to-output workflow, practice dos/don'ts, DTCG JSON and CSS examples, a same-role light/dark mapping with checked white-foreground contrast, a real UX Academy CSS/Tailwind excerpt from `app/globals.css`, a token pipeline assignment, assessment and flashcards; connected the existing Token Lab to the lesson.
- Component Architecture: preserved the existing compound Tabs example, presentational component/product wrapper, API alternatives, exercises and APG/React guidance; added an explicit same-task poor-versus-better BookCard architecture example.
- Design Governance: preserved centralised/federated/hybrid models, GOV.UK criteria, lifecycle, RFC template and governance exercises; added a same-request comparison between ad hoc chat approval and a criteria-led proposal.
- Added source locator detail for Figma variables/modes and updated the Style Dictionary transform reference record.
- These are focused pilot changes. No new taxonomy entries, schema fields or progress semantics were added. Two small shared UI adjustments were necessary: source locators wrap at narrow widths; lesson pages now expose the already-supported optional lab reference as an Interactive lab card. The existing editorial page design is preserved.
- Final QA completed in an isolated Vercel sandbox on `codex/design-systems-mastery-build`: `npm run check` PASS (23 files, 626 tests, TypeScript, ESLint); `npm run test:taxonomy` PASS (1,046 links; Design Systems 29/29); `npm run sources:verify -- style-dictionary-dtcg figma-learn` PASS; `npm run docs:generate` PASS with reviewed count and verification-date updates; `npm run build` PASS (998 static pages); `entry-review.cjs design-tokens component-architecture design-governance` PASS 24/24 across 1440/768/390 px, light/dark, axe 0, overflow 0, page/console errors 0, figure text >=10.2 px, no clipping/out-of-viewBox markers, internal links clean and keyboard flashcards pass. Token Lab direct link, theme switching and 12/12 dark-theme contrast pairs were verified separately.
- This is acceptance of the three-topic pilot, not completion of all 29 upgraded dossiers. No merge or production deployment.


## Session 77 — Design Systems three-topic pilot QA completed (2026-11-24)
- Re-ran `npm run check`: PASS — 23 test files, 626 tests; typecheck and ESLint pass.
- `npm run test:taxonomy`: PASS — 20 domains, 73 subcategories, 561 topics, 1,046 links, 119 published entries checked at three depths; Design Systems 29/29 published.
- `npm run sources:verify -- style-dictionary-dtcg figma-learn`: both PASS URL-reachable.
- `npm run docs:generate`: PASS. Reviewed the genuine generated changes: quiz 470→472, exercises 361→362, flashcards 472→476, linked labs 23→24, Design Tokens now references 9 sources and 6 exercises, and Figma/Style Dictionary URL verification dates refresh to 2026-11-24. The four generated files are retained for the feature branch.
- `npm run build`: PASS — Next.js 16.4.6, TypeScript, 998 static pages generated.
- `entry-review.cjs design-tokens component-architecture design-governance`: PASS 24/24, every page at 1440/768/390 px in light/dark; zero axe violations, overflow, console/page errors, clipped figure text or out-of-viewBox markers; figure text minimum 10.2 px; internal links resolve and no raw citation/link markup; keyboard flashcards pass 7/7, 4/4 and the script-reported Governance count.
- Direct Token Lab smoke test: lesson card present and links to `/labs/token-lab`; dark-theme switch reports 12/12 documented contrast pairs passing.
- No taxonomy/schema/progress-model change. Additive shared UI changes are limited to long-reference wrapping and rendering the existing optional lab link.
- Remaining: complete quality review and upgrade of the other 26 topics in evidence/dependency order; run full affected site-wide browser suites before final PR readiness. No merge or production deployment.

 
## Session 78 — Design Systems token-architecture batch completed (2026-11-24)
- Enriched `primitive-tokens`: distinguished Figma number variables from DTCG dimension objects with explicit units and added a same-task spacing comparison (ad hoc near-duplicates versus a deliberate scale). Existing DTCG colour/spacing ramp, deprecation and correction material retained.
- Enriched `semantic-tokens`: explained Figma DTCG mode-import constraints (common token across imported files, supported values/types and type consistency) and added a same-task error-message comparison (raw repeated colours versus one semantic role remapped per theme). Existing light/dark token files, resolver JSON, contrast calculations and CSS output retained.
- Enriched `theme-architecture`: distinguished Figma explicit/Auto inherited modes and collection-default fallback from DTCG Resolver resolution order; added a same-task comparison of per-component theme patches versus shared role variables. Existing resolver and Next.js/Tailwind first-paint example retained.
- Added Figma-specific source locators for variable type/mode import and mode inheritance in the relevant lessons. Last-verified dates refreshed to 2026-11-24. Figma details are labelled product-specific, not DTCG requirements or universal architecture rules.
- Generated coverage deltas: Primitive Tokens references 6→7; Semantic Tokens 9→10; Theme Architecture 12→13. Design Systems Level-2 figures 6→7. Generated coverage and illustration register rows were updated on this branch.
- QA in a fresh Vercel sandbox on the latest batch commit: `npm ci` PASS; `npm run check` PASS (23 test files, 626 tests, TypeScript, ESLint); `npm run test:taxonomy` PASS (20 domains, 73 subcategories, 561 topics, 1,046 links, 119 published entries at 3 depths, Design Systems 29/29); `npm run sources:verify -- style-dictionary-dtcg figma-learn` PASS; `npm run docs:generate` PASS; `npm run build` PASS (998 static pages); `entry-review.cjs primitive-tokens semantic-tokens theme-architecture` PASS 24/24 at 1440/768/390 px in light/dark, axe 0, overflow 0, console/page errors 0, figure text >=10.2 px, no clipped text/out-of-viewBox markers, internal links clean and keyboard flashcards pass.
- Total Design Systems lessons enriched under the new standard: 6/29. Remaining 23 topics are not complete. No taxonomy/schema/progress change and no production deployment.


## Session 79 — Design Systems foundations batch completed (2026-11-24)
- **Design Language:** added a sourced history strand (IBM corporate design programme, 1956; attributed practitioner history of themeable UI; Atomic Design and Kholmatova context), explicit definition of design language versus temporary visual fashion, origin narrative and two verified references.
- **Atomic Design:** added a same-task catalogue-search comparison showing the five atomic stages as a mental model alongside feature-based implementation. Clarifies that the model does not mandate atoms/molecules/organisms folders; accessible combobox remains a coordinated interaction.
- **Multi-Brand Systems:** added a same-request shared-contract versus component-fork comparison, documented the case for governed brand extensions, changed the DTCG multi-file annotated example to text-labelled files (not one misleading JSON snippet), and fixed the existing museum “0 px · serif” SVG label to remain inside its 400×300 canvas.
- New sources `ibm-design-program-history` and `frost-themeable-ui-history` are URL-reachable and recorded in `content/sources/verification.json` with checkedAt 2026-11-24. Generated registry reports 597 sources (279 URL-reachable); topic source counts Atomic Design 5, Design Language 9, Multi-Brand Systems 6.
- QA: `npm run check` PASS (23 files, 626 tests, TS, ESLint); taxonomy PASS (1,046 links; Design Systems 29/29); both new sources verified; `npm run docs:generate` PASS; `npm run build` PASS (998 static pages); `entry-review.cjs design-language atomic-design multi-brand-systems` PASS 24/24 on six viewport/theme contexts per entry, axe 0, overflow 0, page/console errors 0, plate text ≥10.2 px, no clipping/out-of-viewBox markers, links clean and keyboard flashcards pass. Multi-Brand was retested separately after an SVG label correction: 8/8 PASS.
- Total upgraded lessons: 9/29. Remaining: 20. No taxonomy/schema/progress change, merge or production deployment.

## Session 80 — Design Systems Spacing Scales enrichment (2026-11-24)

- Continued the existing codex/design-systems-mastery-build branch and draft PR #7; no duplicate PR, main-branch write, merge or production deployment.
- Enriched the existing spacing-scales lesson in place: spacing scale versus layout grid; Carbon 2x Grid relationship; Android dp/sp and Apple point mapping; discrete versus fluid spacing; container queries; semantic density modes; content-first sizing and text expansion; optical exceptions; same-task responsive catalogue comparison; advanced repair assignment; and two flashcards.
- Added the official Android grids-and-units source and updated current source notes for Carbon, Atlassian and related responsive/platform references. Eight relevant URLs passed sources:verify. Generated source registry now reports 598 sources (280 URL-reachable); Spacing Scales references 6→11, exercises 362→363 and flashcards 476→478.
- QA in a disposable Vercel sandbox cloned from the feature branch: npm ci PASS (0 vulnerabilities); npm run check PASS (23 test files / 626 tests, typecheck, lint); npm run test:taxonomy PASS (1,046 links; Design Systems 29/29); source verification PASS (8/8); npm run docs:generate PASS; npm run build PASS (998 static pages).
- Vercel Preview for the corrected feature-branch commit reached READY. The rendered /library/spacing-scales route returned HTTP 200 and contains the updated example, exercise and citations with no raw citation markup.
- Targeted browser review is now complete: `entry-review.cjs spacing-scales` PASS 8/8 across 1440/768/390 px in light/dark; axe 0, overflow 0, errors 0, figure clipping 0, internal links 14/14 and keyboard flashcards 6/6.
- Ten earlier lessons plus Spacing Scales are now accepted. No taxonomy/schema/progress identity changes; the broader 29-topic site-wide integration suite remains outstanding.
## Session 81 — Design Systems Typography Scales enrichment (2026-11-24)

- Enriched the existing `typography-scales` lesson in place on `codex/design-systems-mastery-build`; retained the canonical slug, taxonomy and learner progress identity.
- Clarified fixed/stepped, modular and fluid scale models and when a hybrid is appropriate. Added variable-font registered axes and standard CSS property mapping; script-aware font fallback, shaping, direction, line-breaking and translated text expansion; editorial reading measure versus dashboard density; and `ch`/`ic` definitions as font-relative glyph advances, not character counts.
- Added a same-task poor/better CSS example for an editorial book/article page and staff dashboard; variable-font, tabular-numeral and script-specific fallback examples; an editorial/dashboard implementation assignment; a multilingual systems reflection; two quiz items and three flashcards.
- Accessibility claims separate WCAG 2.2 SC 1.4.4 and 1.4.12 (AA) from 1.4.8 (AAA). The W3C 2026 internationalization Group Note is labelled informative/draft, not a normative standard.
- Added sources `mdn-variable-fonts`, `w3c-international-specs`, `android-font-scaling-200`, `mdn-css-length-units`, and `w3c-wcag-148`; refreshed Apple HIG Typography verification. Twelve relevant URLs passed `sources:verify`. Generated counts: registry 603 sources (285 URL-reachable); Typography Scales references 9→14, exercises 3→5 and flashcards 4→7.
- QA in the disposable Vercel sandbox cloned from the feature branch: `npm ci` PASS (0 vulnerabilities); `npm run check` PASS (23 test files / 626 tests, typecheck and lint); `npm run test:taxonomy` PASS (1,046 links; Design Systems 29/29); source verification PASS (12/12); `npm run docs:generate` PASS; `npm run build` PASS (998 static pages).
- Browser QA: `entry-review.cjs typography-scales` PASS 8/8 across 1440/768/390 px in light/dark; axe 0, overflow 0, page/console errors 0, clipped figure text 0, internal links 11/11 and keyboard flashcards 7/7.
- Re-ran the earlier `entry-review.cjs spacing-scales` in the same sandbox: PASS 8/8 across the same viewport/theme matrix; axe 0, overflow 0, page/console errors 0, clipped figure text 0, internal links 14/14 and keyboard flashcards 6/6. Spacing Scales is now accepted too.
- Accepted upgrades now total 11/29; 18 topics remain, plus the final site-wide change-impact suite. No taxonomy/schema/progress identity changes, main-branch write, merge or production deployment.
## Session 82 — Design Systems Colour Systems enrichment (2026-11-24)

- Enriched the existing `colour-systems` lesson in place on `codex/design-systems-mastery-build`; canonical slug, taxonomy and learner-progress identity are unchanged.
- Retained the four-layer model (ramps, semantic roles, documented pairs and themes); clarified USWDS's 40/50/70 grade-gap shortcuts and that they are valid only for its own luminance-bounded grade system.
- Added an OKLCH palette-generation and validation workflow; states that perceptual ramp generation does not guarantee WCAG contrast, gamut fit or colour-vision distinction.
- Added categorical, sequential and diverging chart palettes, colour-vision safeguards, redundant encoding (labels, markers and patterns), data-series/UI-status separation, brand-role boundaries and forced-colours guidance.
- Added a progressive CSS example with sRGB fallback and separate support guards for OKLCH, relative-colour syntax and color-mix, plus P3 enhancement and forced-colors handling.
- Added the library status-board worked example, redesign assignment, two quiz questions and three flashcards. The lesson now lists 16 references and generated coverage records five exercises.
- Added eight unique source records and reused the existing WAI SC 1.4.11 source. `sources:verify` PASS for 16/16 unique cited URLs. Generated source registry: 611 total, 293 URL-reachable.
- QA in disposable Vercel sandbox from the feature branch: `npm ci` PASS (0 vulnerabilities); `npm run check` PASS (23 test files / 626 tests, typecheck, lint); taxonomy PASS (1,046 links, Design Systems 29/29); `npm run docs:generate` PASS; `npm run build` PASS (998 static pages).
- Browser review: `entry-review.cjs colour-systems` PASS 8/8 across 1440/768/390 px in light/dark; axe 0, overflow 0, browser errors 0, clipped figure text 0, internal links 12/12 and keyboard flashcards 7/7.
- Accepted upgrades now total 12/29; 17 topics remain, plus the final site-wide change-impact suite. No taxonomy/schema/progress identity changes, main-branch write, merge or production deployment.

## Session 77 (cont.) — Known issue LIB-1 fixed (2026-12-04)

- The library built plates only for published entries while its default scope also lists drafted ones, so drafted cards had no plate and no status label, unlike their entry pages. Now every entry gets its plate and non-published cards show the existing `StatusMark` in grid and list views (D-134). Files: `app/library/page.tsx`, `components/knowledge/knowledge-card.tsx`, `components/library/library-explorer.tsx`.
- e2e-redesign 66/66 (was 65/66); all other suites unchanged.
- **Next:** the uncited-reference warnings, then the site-wide UI consistency audit (findings to the owner before any larger redesign).

## Session 77 (cont.) — Citation integrity fixed across the library (2026-12-04)

- Scanned all 128 entries: 9 substantive references were attributed in prose without a citation marker; markers added where the text already named the source (CIT-1). 30 further-reading references were being counted as integrity problems by `scripts/entry-integrity.ts`; the script now reports them separately, matching the schema's `further` role. Integrity: 0 problems in 128 entries.
- **Next:** site-wide UI consistency audit; findings to the owner before any larger redesign.

## Session 77 (cont.) — Site-wide UI consistency audit (2026-12-04)

- Rendered DOM audit of 22 routes at 390 and 1440 px plus source scans and screenshots, against the CLAUDE.md design rules. Six findings (UI-A1–A6) in `docs/UI_CONSISTENCY_AUDIT_2026-12-04.md`; none implemented, per the owner's instruction to list findings before any larger redesign. No overflow, transforms, gradients or third-party icons; axe 0 violations.
- **Next:** owner decides which findings to fix and the 11 px question (UI-A3).

## Session 78 — Block A: three drafts published (2026-12-14)

- `loss-aversion`, `framing-effect`, `anchoring-effect` verified and published (D-139). Every source DOI-verified; claims re-checked against abstracts; figures that could not be traced to text actually read were removed (SRC-2 lists the four unreadable sources).
- The loss-aversion plate did not show a steeper loss side. It is now computed from a new, tested `lib/formulas/decision.ts` (prospect-theory value function, T&K 1992 medians) with a dotted mirror of the gain side. Markers moved off text on all three plates.
- All gates and site-wide suites PASS (QA ledger). Domain 2: 27 published, 11 within, 8 planned.
- **Next:** `confirmation-bias`, then `availability-heuristic`, then the specialist topics; then ask the owner about the merge to `main`.

## Session 78 (cont.) — Confirmation Bias published (2026-12-14)

- New `cognitive-bias` entry in `decision-biases`: three stages (search, evaluation, testing), the positive-test-strategy qualification (Klayman & Ha), motivated and argumentative accounts, UX practice (interview questions, blind coding, pre-registered analysis, consider-the-opposite). 12 sources, all DOI-verified and read at abstract level; no figure cited beyond what the abstracts report.
- Plate: Wason's rule-discovery task as nested sets — tests inside a too-narrow guess always pass; only a test outside it reveals the error.
- All gates and suites PASS. Domain 2: 28 published, 11 within, 7 planned.
- **Next:** `availability-heuristic`.

## Session 78 (cont.) — Availability Heuristic published (2026-12-14)

- New `cognitive-bias` entry: content versus experience of recall (Schwarz et al. 1991, 6 vs 12 examples), the 2018 ease-of-retrieval meta-analysis (medium effect, ease mediates a third to half, publication bias), risk and product-failure evidence, and the regressed-frequency alternative (Hertwig et al. 2005). UX practice: count before concluding in synthesis, base rates in risk content, survey questions that ask for many examples.
- Plate: the 6-versus-12 task as two cards, with exposure, memorability and imaginability as sources of availability.
- All gates and suites PASS. Domain 2: 29 published, 11 within, 6 planned.
- **Next:** Block A specialist topics, starting with `endowment-effect` (decide first whether it is addressed within `loss-aversion`).

## Session 78 (cont.) — Endowment Effect published (2026-12-14)

- Owner decision: own entry rather than coverage within `loss-aversion` (D-140).
- New `cognitive-bias` entry, evidence `contested`: the WTP–WTA gap (Kahneman, Knetsch & Thaler 1990), the loss-aversion account, the procedural challenge (Plott & Zeiler 2005, 2007) and the replies (Isoni, Loomes & Sugden 2011; Plott & Zeiler 2011), expectation-based reference points (Ericson & Fuster 2014), felt ownership (Peck & Shu 2009; Reb & Connolly 2007), and the meta-analytic moderators (Tunçel & Hammitt 2014). UX practice: trials and customisation create felt ownership; WTP and WTA questions in research measure different things; cancellation flows must not exploit it.
- Three candidate sources (Morewedge & Giblin 2015; Morewedge et al. 2009; Horowitz & McConnell 2002) could not be read and were left out.
- Plate: one mug, buyer and owner, with WTP and WTA ticks on one value scale (labelled illustrative), and what the gap depends on.
- All gates and suites PASS. Domain 2: 30 published, 11 within, 5 planned.
- **Next:** `sunk-cost-effect`.

## Session 78 (cont.) — Sunk Cost Effect published (2026-12-14)

- New `cognitive-bias` entry, evidence `peer-reviewed` with qualifications: utilization versus progress decisions; the Roth, Robbert & Straus (2015) meta-analysis (d ≈ 0.50 over 100 effect sizes, highly heterogeneous; weaker with time since payment for things already paid for, stronger after long gaps in project funding); small or null results (Friedman et al. 2007; Ashraf, Berry & Shapiro 2010) and a small field effect (Ho, Png & Reza 2018); accounts: "don't waste", self-justification, project completion, rational reasons. UX practice: kill criteria for design projects, reading post-payment usage (payment depreciation, screening), honest cancellation flows.
- The meta-analysis was read in full from its open-access EconStor copy (the publisher page required sign-in, which was not bypassed). Staw 1976 and Arkes & Blumer 1985 had no readable abstract and are cited through it.
- Plate: a timeline split at "Now" (spent versus still to come) and the two decision types.
- Back-link added from `status-quo-bias`. All gates and suites PASS. Domain 2: 31 published, 11 within, 4 planned.
- **Next:** `ikea-effect`.

## Session 78 (cont.) — IKEA Effect published (2026-12-14)

- New `cognitive-bias` entry, evidence `peer-reviewed`: valuation of self-made products (Norton, Mochon & Ariely 2012), its completion boundary, the "I designed it myself" effect in mass customization (Franke, Schreier & Kaiser 2010), a conceptual replication (Sarstedt et al. 2017), and the debated mechanisms (competence, psychological ownership, self-concept). UX practice: completable setup and guided customization; discounting creators' ratings of their own designs; reading co-design ratings with care; no manufactured effort for retention.
- The 2011 HBS working-paper version of the original article was read but its figures are not cited (they may differ from the published version).
- Plate: build → finished → valued more, with a branch to failed or undone → effect fades; strip of proposed reasons.
- Back-link from `endowment-effect`. All gates and suites PASS. Domain 2: 32 published, 11 within, 3 planned.
- **Next:** `pareto-principle`.

## Session 78 (cont.) — Pareto Principle published (2026-12-14)

- New `rule-of-thumb` entry in `popular-ux-laws`, evidence `practitioner-recommendation`: 80/20 as a label, not a constant; the power-law share W = P^((α−2)/(α−1)) (Newman 2005, read in full); Pareto's income-distribution law (Persky 1992); testing claimed power laws (Clauset et al. 2009); fault concentration that shifts between releases (Fenton & Ohlsson 2000); search tools flattening sales concentration (Brynjolfsson et al. 2011). UX practice: Pareto charts of findings weighted by severity, re-measuring, not cutting the tail by default.
- New formula module `lib/formulas/distribution.ts` with unit tests; the plate draws its curves and the top-20% shares from it.
- The popular "80% of Italy's land" origin story (Laws of UX) is flagged as unconfirmed in the sources read.
- Found and fixed a lint error (unescaped apostrophe) in the sunk-cost plate committed in `a1e198a`; earlier QA greps had shown only the test summary. `npm run check` exit code is now checked explicitly.
- All gates and suites PASS. Domain 2: 33 published, 11 within, 2 planned.
- **Next:** `parkinsons-law`.

## Session 78 (cont.) — Parkinson's Law published (2026-12-14)

- New `rule-of-thumb` entry in `popular-ux-laws`, evidence `practitioner-recommendation`: the satirical 1955 maxim (origin as reported by Laws of UX; essay not read), the excess-time effect carrying over to later tasks (Aronson & Gerard 1966; replication by Aronson & Landy 1967, title-level), the goal-setting reading (Bryan & Locke 1967, title-level), workload changing speed and quality within limits (KC & Terwiesch 2009; Tan & Netessine 2014), the planning fallacy as the opposing bias (Buehler, Griffin & Ross 1994) and project-scheduling models (Gutierrez & Kouvelis 1991). UX practice: keep task time within what users expect by removing work (prefill, autofill); no countdown pressure; realistic timeboxes from past durations.
- Excluded: Ariely & Wertenbroch 2002 (retracted).
- Plate: excess time carried over to a self-paced next task (lengths labelled illustrative) and a strip on the limits of pressure.
- Back-link from `doherty-threshold`. All gates and suites PASS. Domain 2: 34 published, 11 within, 1 planned.
- **Next:** `occams-razor` (last Block A topic); then ask the owner to approve the merge to `main`.

## Session 78 (cont.) — Occam's Razor published; Block A complete (2026-12-14)

- New `rule-of-thumb` entry in `popular-ux-laws`, evidence `practitioner-recommendation`: the razor as a tie-breaker among options that fit equally well; history and the loose tie to Ockham, parsimony versus elegance (Stanford Encyclopedia of Philosophy, Baker); Domingos's two razors (comprehensibility defended, accuracy not universal); overfitting and generalisability (Pitt & Myung 2002); Bayesian model comparison (MacKay 1992); preference for simple explanations (Lombrozo 2007); overlooked subtraction (Adams et al. 2021); feature fatigue (Thompson, Hamilton & Rust 2005). UX practice: subtraction audits, 'what can we remove?' in critique, staging essential complexity, testing simple explanations rather than stopping at them.
- Plate: equal fit with two versus four causes, and the two readings.
- Back-link from `teslers-law`. All gates and suites PASS.
- **Block A complete:** Domain 2 has 35 published, 11 addressed within, 0 planned.
- **Next:** ask the owner to approve the merge to `main` (go-live, D-138); then Block B.

## Session 78 (cont.) — Block A released (2026-12-15)

- Owner approved the merge. ahkreddy10268-lang/UX-Academy#12 (21 commits) merged into `main` as `f85b6b0`; Vercel preview and production deployments succeeded; live pages checked (200). D-141.
- **Next:** Block B (empty subjects), per D-138 and `docs/V1_CONTENT_SCOPE.md`.

## Session 78 (cont.) — Block B begins: Service Design published (2026-12-15)

- New `discipline` entry `service-design` (subject: Service Design & Systems Thinking, previously empty). Roots in service marketing (Shostack 1982; Bitner, Ostrom & Morgan 2008) and design practice (Kimbell 2011, read); service-dominant logic (Vargo & Lusch 2004); Multilevel Service Design's concept, system and encounter levels (Patrício et al. 2011); case-study evidence (Yu & Sangiorgi 2018); customer journeys across touchpoints (Lemon & Verhoef 2016); transformation design and power (Sangiorgi 2011); GOV.UK Service Standard practice. Limits stated: contested definitions, case-based evidence, need for cross-team authority.
- New source file `content/sources/service-design.ts` and plate file `components/illustrations/concepts/service-sheets.tsx`.
- All gates and suites PASS; build 1001/1001.
- **Next:** `service-blueprints`.

## Session 78 (cont.) — Block B: Service Blueprints published (2026-12-15)

- New `technique` entry `service-blueprints` (Journeys, blueprints & mapping) with a `method` block. Origin in Shostack (1982, 1987); customer-focused blueprint and its five components and three lines (Bitner, Ostrom & Morgan 2008); Service Experience Blueprinting (Patrício, Fisk & Cunha 2008); multi-actor blueprints (Milton & Johnson 2012); practitioner procedure (Gibbons 2017, Nielsen Norman Group, read). Limits stated: evidence is case-based, a blueprint is a static snapshot of one scenario, and it goes stale without an owner.
- New plate `serviceBlueprintsPlate` in `service-sheets.tsx`; register record `ux-process` / `relationship`.
- All gates and suites PASS; build 1002/1002. The Service Design subject pair is complete.
- **Next:** `graphical-perception` (Data Visualisation), starting with source research.

## Session 78 (cont.) — Block B: Graphical Perception published (2026-12-15)

- New `theory` entry `graphical-perception` (subject: Data Visualisation, previously empty). Cleveland & McGill (1984) read in the theory and experiment sections: ten elementary perceptual tasks, the six-rank ordering with its ties, the psychophysical basis (Stevens' power law, Weber's law and the framed rectangle), and the two experiments. Replication and follow-ups: Heer & Bostock 2010 (read), Talbot, Setlur & Anand 2014; disputes over pies (Spence & Lewandowsky 1991; Skau & Kosara 2016); task and data dependence (Kim & Heer 2018); ensemble coding (Szafir et al. 2016); "beyond precision" (Bertini, Correll & Franconeri 2020); Mackinlay's APT (1986).
- New source file `content/sources/dataviz.ts`; new plate file `components/illustrations/concepts/dataviz-sheets.tsx`; back-link from `webers-law`.
- All gates and suites PASS; build 1002/1002.
- **Next:** `chart-selection`.

## Session 78 (cont.) — Block B: Chart Selection published (2026-12-15)

- New `technique` entry `chart-selection` (Data Visualisation › Chart design & practice). Question first (Moran 2022, NN/g, read), relationship categories (FT Visual Vocabulary, read), task-based effectiveness of five chart types across Amar et al.'s ten tasks (Saket, Endert & Demiralp 2019, preprint read), bars for discrete comparisons and lines for trends (Zacks & Tversky 1999), task typologies (Amar et al. 2005; Brehmer & Munzner 2013), data-distribution effects (Kim & Heer 2018) and recommenders (Mackinlay 1986; Show Me 2007; Voyager 2016; Draco 2019).
- New plate `chartSelectionPlate` in `dataviz-sheets.tsx`.
- Fixed `scripts/verify-sources.ts`: a Crossref `[[null]]` issued date was written as `registeredYear: null`, which broke the typecheck of `verification.json`.
- All gates and suites PASS; build 1002/1002. The Data Visualisation pair is complete.
- **Next:** `ethical-design` (Ethical & Responsible Design), starting with source research.

## Session 78 (cont.) — Block B: Ethical Design published (2026-12-15)

- New `concept` entry `ethical-design` (Ethical & Responsible Design › Ethical frameworks & responsibility, previously empty subject). Three questions: values and whose values count (Shilton 2018), affected people including indirect stakeholders (Friedman & Hendry 2019), and the kind of influence used: persuasion, coercion or manipulation, with manipulation's harm to autonomy (Susser, Roessler & Nissenbaum 2019, read in the relevant sections). Practice research on ethical mediation and dark patterns (Gray & Chivukula 2019; Chivukula et al. 2020; Gray et al. 2018), early persuasive-technology ethics (Berdichevsky & Neuenschwander 1999), trade-offs between principles (UK Data and AI Ethics Framework, DSIT 2025, read), and critiques of VSD (Le Dantec, Poole & Wyche 2009; Borning & Muller 2012). The entry states that no source read measures whether ethical design practices change outcomes.
- New source file `content/sources/ethics.ts`; new plate file `components/illustrations/concepts/ethics-sheets.tsx`; back-link from `default-effect`.
- All gates and suites PASS; build 1002/1002.
- **Next:** `deceptive-patterns`, starting with source research (Gray et al. 2018 and the CMA 2022 evidence review are already registered).

## Session 78 (cont.) — Block B: Deceptive Patterns published (2026-12-15)

- New `anti-pattern` entry `deceptive-patterns` (Ethical & Responsible Design › Privacy, consent & manipulation), the first entry of that type. Definition and terminology (Mathur et al. 2019; Brignull's site; EDPB 2023), families of patterns converging in the 2024 ontology (Gray et al. 2024), attributes and the two mechanisms of decision space and information flow (Mathur et al. 2019; Mathur, Kshirsagar & Mayer 2021), prevalence on shopping sites, consent banners and mobile apps (Mathur et al. 2019; Nouwens et al. 2020; Di Geronimo et al. 2020), effectiveness (Luguri & Strahilevitz 2021, abstract; Nouwens et al. 2020), four normative lenses, and fixes (symmetry, honest signals, early disclosure, exit like entry).
- 9 sources appended to `content/sources/ethics.ts`; new plate in `ethics-sheets.tsx`. The editorial gate caught a stock analogy opening ('Think of'), which was rewritten.
- All gates and suites PASS; build 1002/1002. The Ethical & Responsible Design pair is complete.
- **Next:** `human-ai-interaction` (Emerging), starting with source research.

## Session 78 (cont.) — Block B: Human-AI Interaction Guidelines published (2026-12-15)

- New `guideline` entry `human-ai-interaction` (Emerging › Human-AI interaction), the first Emerging entry. The eighteen guidelines in four moments and how they were derived and evaluated (Amershi et al. 2019, read in full: 168 recommendations → 20 → 18; 49 practitioners, 20 products, 785 examples; relevance and clarity, not outcomes), mixed-initiative and human factors roots (Horvitz 1999; Parasuraman & Riley 1997; Parasuraman, Sheridan & Wickens 2000; Lee & See 2004), appropriate reliance and algorithm aversion (Dietvorst et al. 2015), explanations and overreliance (Bansal et al. 2021; Buçinca et al. 2021; Vasconcelos et al. 2023), why AI is hard to design for (Yang et al. 2020), and two-dimensional human-centred AI (Shneiderman 2020); vendor guidance from Microsoft, Google and Apple.
- New source file `content/sources/human-ai.ts` (9 records); notes on `amershi-et-al-2019` and `shneiderman-2020` updated to record what was read. New plate file `emerging-sheets.tsx`.
- All gates and suites PASS; build 1004/1004.
- **Next:** `conversational-ux` (Emerging), starting with source research.

## Session 78 (cont.) — Block B: Conversational UX published (2026-12-15)

- New `discipline` entry `conversational-ux` (Emerging › New modalities). Turn-taking and repair from conversation analysis (Sacks, Schegloff & Jefferson 1974; Schegloff, Jefferson & Sacks 1977), early chatbots (Weizenbaum 1966), social responses to computers (Nass & Moon 2000), the gap between expectation and experience in voice assistants (Luger & Sellen 2016; Cowan et al. 2017; Porcheron et al. 2018; Clark et al. 2019, read in full), chatbot social characteristics and repair (Chaves & Gerosa 2020; Ashktorab et al. 2019; Rapp, Curti & Boldi 2021), voice design guidance (Murad & Munteanu 2019), conversation analysis applied to design (Moore & Arar 2019), and practitioner guidance from Google (deprecated 2023) and NN/g.
- New source file `content/sources/conversational.ts` (16 records); new plate in `emerging-sheets.tsx`.
- All gates and suites PASS; build 1005/1005. The Emerging pair is complete.
- **Next:** `design-critique` (Design Practice), starting with source research.

## Session 78 (cont.) — Block B: Design Critique published (2026-12-15)

- New `technique` entry `design-critique` (Design Practice › Professional practice & documentation), the first Design Practice entry. Critique versus design review and approval (Gibbons 2016; Levin 2019), why feedback can lower performance (Kluger & DeNisi 1996; Hattie & Timperley 2007), what makes a comment useful (Yuan et al. 2016; Krause et al. 2017), alternatives and parallel prototyping (Tohidi et al. 2006; Dow et al. 2010, read in full), psychological safety (Edmondson 1999), the studio genre (Dannels & Martin 2008), self-regulation (Nicol & Macfarlane-Dick 2006) and critique at scale (Xu, Huang & Bailey 2014; Luther et al. 2015; Kulkarni et al. 2013).
- New source file `content/sources/critique.ts` (14 records); new plate file `practice-sheets.tsx`.
- All gates and suites PASS; build 1005/1005.
- **Next:** `prototyping` (Design Practice), starting with source research; it completes Block B.

## Session 78 (cont.) — Block B: Prototyping published; Block B complete (2026-12-15)

- New `technique` entry `prototyping` (Design Practice › Professional practice & documentation). What prototypes prototype — role, look and feel, implementation, integration (Houde & Hill 1997, read in full); fidelity by interactivity, visuals and content, Wizard of Oz and paper testing (Pernice 2016); low versus high fidelity in usability testing (Virzi, Sokolov & Karis 1996; Walker, Takayama & Landay 2002); parallel prototyping and sunk-cost fixation (Dow et al. 2010; Viswanathan & Linsey 2013); prototypes as filters and manifestations (Lim, Stolterman & Tenenberg 2008); objectives and prototyping cultures (Camburn et al. 2017); code prototypes in public services (GOV.UK).
- New source file `content/sources/prototyping.ts` (8 records); second plate in `practice-sheets.tsx`.
- All gates and suites PASS; build 1006/1006.
- **Block B complete:** all five previously empty subjects (Service Design, Data Visualisation, Ethical & Responsible Design, Emerging, Design Practice) have their foundation and practical entries.
- **Next:** owner decision on a PR and merge of `claude/domain-completion-20261123` to `main`.

## Session 78 (cont.) — Block B released to production (2026-12-15, D-142)

- PR ahkreddy10268-lang/UX-Academy#13 (12 commits) merged into `main` as `52c4fb1` with the owner's approval, after the Vercel preview succeeded. Production deployment succeeded; all ten Block B entries return 200 on the live site.
- Work branch `claude/domain-completion-20261123` fast-forwarded to `main`.
- **Next:** Block C, starting with `inclusive-design`, once the owner says go.

## Session 78 (cont.) — Block C: Inclusive Design published (2026-12-15)

- New `concept` entry `inclusive-design` (Accessibility & Inclusive Design › Foundations), the first Block C entry. Definitions and principles from BSI via Cambridge's toolkit, Microsoft's toolkit and the IDRC; exclusion as a mismatch and its estimation (Waller et al. 2015, read in full); permanent, temporary and situational exclusion (Microsoft; Wobbrock 2019); simulation versus participation (Silverman, Gwinn & Van Boven 2014; Bennett & Rosner 2019); the social meaning of assistive technology (Shinohara & Wobbrock 2011); roots and schools (Newell & Gregor 2000; Wobbrock et al. 2011; Mankoff, Hayes & Kasnitz 2010).
- New source file `content/sources/inclusive.ts` (11 records); new plate file `accessibility-sheets.tsx` (captions decision checked against permanent, temporary and situational exclusion, and "who is still missing?").
- All gates and suites PASS; build 1007/1007.
- **Next:** `semantic-html` (Block C), starting with source research.

## Session 78 (cont.) — Block C: Semantic HTML published (2026-12-15)

- New `technique` entry `semantic-html` (Accessibility & Inclusive Design › Techniques & assistive technology). Element semantics and the div of last resort (HTML Living Standard); browser mappings to accessibility APIs (HTML-AAM, Working Draft); native first and the limits of ARIA (ARIA in HTML, Recommendation); WCAG 1.3.1 and 4.1.2; headings and landmarks in WebAIM's 2024 screen-reader survey; the 2026 WebAIM Million; user studies by Lazar et al. 2007, Power et al. 2012 and Borodin et al. 2010.
- New source file `content/sources/semantic.ts` (13 records); second plate in `accessibility-sheets.tsx` (one card, div build versus element build).
- All gates and suites PASS; build 1008/1008.
- **Next:** `keyboard-accessibility` (Block C), starting with source research.

## Session 78 (cont.) — Block C: Keyboard Accessibility published (2026-12-15)

- New `technique` entry `keyboard-accessibility` (Accessibility & Inclusive Design › Techniques & assistive technology). The keyboard interface as a shared channel for keyboard emulators (WCAG 2.1.1); traps, order, visible and unobscured focus (2.1.2, 2.4.3, 2.4.7, 2.4.11); bypass blocks (2.4.1); character-key shortcuts and speech input (2.1.4); tabindex (HTML standard); Tab-between, arrows-within and roving tabindex (ARIA Authoring Practices); WebAIM's keyboard guidance; automated barrier detection (Chiou et al. 2023, abstract).
- New source file `content/sources/keyboard.ts` (10 records); third plate in `accessibility-sheets.tsx` (product page and its tab order).
- All gates and suites PASS; build 1009/1009. One overstatement about speech input corrected during fact-checking (QA ledger).
- **Next:** `focus-management` (Block C), starting with source research.

## Session 78 (cont.) — Block C: Focus Management published (2026-12-15)

- New `technique` entry `focus-management` (Accessibility & Inclusive Design › Techniques & assistive technology). Focus moves as changes of context and their triggers (WCAG 3.2.1, 3.2.2); the modal dialog lifecycle — move in, contain, exit, return (ARIA Authoring Practices); the native `dialog` element, close requests and the `inert` attribute (HTML Living Standard); focus order for non-modal content (2.4.3); error summaries (GOV.UK); move versus announce (4.1.3); route changes in single-page apps (Sutton 2019, a five-session practitioner study); conformance versus behaviour (Carvalho et al. 2016, abstract).
- New source file `content/sources/focus.ts` (7 records); fourth plate in `accessibility-sheets.tsx` (a delete dialog's focus path, from trigger into the dialog and back).
- All gates and suites PASS; build 1010/1010.
- **Next:** `aria` (Block C), starting with source research.

## Session 78 (cont.) — Block C: WAI-ARIA published (2026-12-15)

- New `standard` entry `aria` (Accessibility & Inclusive Design › Standards & conformance), WAI-ARIA 1.2 (W3C Recommendation, 6 June 2023; 1.3 a Working Draft). Roles, states and properties and the role categories; native first and the ARIA in HTML rules; the accessible name computation order; aria-hidden, live regions and landmarks; WCAG 4.1.2, 2.5.3 and 4.1.3; 'a role is a promise' and cloak versus enhance (Authoring Practices); the WebAIM Million 2026 association between ARIA and detected errors (not causal); conformant components failing with mobile screen readers (Carvalho et al. 2016); inconsistent landmark use (Aydin et al. 2020).
- New source file `content/sources/aria.ts` (6 records); fifth plate in `accessibility-sheets.tsx` (a Mute toggle traced from markup to announcement, beside a div that claims the button role).
- All gates and suites PASS; build 1011/1011.
- **Next:** `screen-readers` (Block C), starting with source research.
