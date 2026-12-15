# UI consistency audit — 2026-12-04

Owner request (2026-12-04): after the known issues, audit the whole site for UI inconsistencies and **list findings before any larger redesign**. Nothing below has been changed yet.

**Checklist used:** the design rules in `CLAUDE.md` (v4 Monochrome Editorial Workspace) and the shared classes in `app/globals.css` (`.btn` family, `.field`, `.chip`, `.label`, `.subject-tag`). **Who checked:** this session, not a separate reviewer agent. The same session changed one of the audited components today (the library card's status mark, LIB-1), so treat this as a self-check.

**Method:**
- Rendered DOM audit of 22 routes at 390 px and 1440 px on the production build (`next start`). Collected buttons without a `btn`/`chip` class, text inputs without `.field`, text rendered below 12 px outside figures, interactive targets below 24 px, and horizontal overflow.
- Source scans for hex literals, hover transforms, gradients and third-party icon libraries.
- 390 px screenshots of home, library, an entry and a subject page.

**Clean:**
- No horizontal overflow on any route at either width.
- No hover transforms or decorative gradients.
- No third-party icon libraries.
- axe: 0 violations, and the keyboard and device suites pass (from today's runs).

## Findings, by impact

| ID | Finding | Evidence | Rule it breaks | Suggested fix | Size |
|---|---|---|---|---|---|
| UI-A1 | **Buttons built from raw utilities instead of the `.btn` family.** About half of the rendered buttons have no `btn` or `chip` class. Main clusters:<br>• bookmark icon toggle (`h-9 w-9 rounded-xs border`)<br>• sidebar/theme controls (`h-10 … rounded-sm px-2.5`)<br>• library type filters (`rounded-full h-9`, a second chip style beside `.chip`, which is `rounded-xs`)<br>• search trigger<br>• two different tab styles: `level-tabs.tsx` (`pb-2.5 pt-1`) and Colour Studio (`min-h-11 pb-2 pt-1.5`)<br>• text-link buttons that duplicate `.btn-text`. | DOM audit: e.g. 46 such buttons on `/library` at 390 px. Files: `knowledge/bookmark-toggle.tsx`, `shell/sidebar.tsx`, `shell/theme-toggle.tsx`, `library/library-explorer.tsx`, `search/search-trigger.tsx`, `entry/level-tabs.tsx`, `labs/colour-studio/colour-studio.tsx`, `labs/simple-labs.tsx`, `me/dashboard.tsx`, `practice/*`. | "Buttons: only the `.btn` family … Never style a button … from raw utilities." | Add the missing shared variants to `globals.css`: a pressed/toggle state for `.btn`, a `.tab` and a filter-chip variant of `.chip`. Then migrate component by component, keeping behaviour. | Medium–large (≈ 20 files) |
| UI-A2 | **Visible mismatch in the entry action row.** "Save", "Mark complete" and "Add n flashcards" are hand-styled (`h-9`, medium weight, `border-rule`). "Collections" beside them is `btn btn-secondary btn-sm` (`h-8`, semibold, darker border). They look like two button systems side by side. | 390 px screenshot of `/library/status-quo-bias`; `components/entry/entry-actions.tsx:14–16, 62`. | Same as UI-A1; one control group should share one style. | Move all four to `.btn btn-secondary btn-sm` with a shared pressed state, as part of UI-A1 or on its own first. | Small |
| UI-A3 | **Two label styles and a sub-scale size.**<br>• `.label` is 12 px (`--text-2xs`, tracking 0.08em). A hand-written `font-mono text-[11px] uppercase tracking-[0.06em]` duplicates it at 11 px in `app/ai/page.tsx`, `app/sources/page.tsx` and `app/system/page.tsx`; it renders about 650 times on `/sources`.<br>• `.subject-tag` itself is set to `0.6875rem` (11 px) as a literal, below `--text-2xs`, which the token file comments as the smallest size ("labels only").<br>• 57 `text-[11px]` literals and 3 `text-[10px]` literals in about 29 files. | DOM audit "small text": 1,302 renders of the 11 px mono label; `.subject-tag` on every card. | Tokens only in `globals.css`; no hard-coded sizes in components; one label style. | Use `.label` for the duplicated style; decide whether 11 px is a real step (add a token) or should be 12 px. Then replace literals. | Small–medium. **Owner decision:** 11 px token or 12 px |
| UI-A4 | **Text inputs hand-styled instead of `.field`**, at two different heights (`h-10` and `h-11`). | DOM audit: e.g. 9 on `/library` at 1440 px; `library-explorer.tsx`, `atlas-explorer.tsx`, `simple-labs.tsx`, `quiz-builder.tsx`, `formula/kit.tsx`. | "inputs: `.field` …" | Replace with `.field` (`min-height: 2.5rem`), or add a `.field-lg` if 44 px is intended for primary search. | Small–medium |
| UI-A5 | **Subject page eyebrow names a different thing from its title.** `/topics/laws-effects` reads "SUBJECT 02 · UX LAWS & HEURISTICS" above "UX Laws & Cognitive Effects". The eyebrow uses the colour-palette group label (`PALETTE_LABEL`), which is not the subject's name and is shared by several subjects. | `app/topics/[domain]/page.tsx:42`; `lib/content/categories.ts:32–44`. | Subject palettes are "for identity only"; one name for one thing. | Show the subject's own short title, or nothing, in the eyebrow. Keep palette labels internal. | Small |
| UI-A6 | **Home search placeholder is clipped at 390 px** ("Search concepts, f…"). | 390 px screenshot of `/`. | Phone layouts verified at real width. | Shorten the placeholder at small widths, e.g. "Search concepts". | Trivial |

## True, but intentional (not findings)

- **Hex literals:**
  - The brand kit (`components/brand/*`) is fixed by the logo kit.
  - Colour Studio, CVD and contrast-lab defaults are sample colours that the user edits, so they must be literal values.
- **Bookmark, completion and similar toggles use the accent wash for their "on" state.** This is consistent across those toggles. UI-A1 would turn it into a shared `.btn` pressed state rather than remove it.

## Not evaluated

- **18 px-high text links outside paragraphs.** Notably about 1,250 on `/graph` and 20–35 on entry and subject pages. axe's target-size rule passes, which suggests that SC 2.5.8's spacing exception applies, but spacing was not measured by hand.
- Dark theme was not screenshotted in this audit; the token contrast test and today's colour-studio suite cover token pairs.
- Interactive states beyond the default render (open drawers, menus, dialogs) were not audited in the DOM scan.
- Routes not in the 22 sampled: individual guides, AI patterns, system sections, labs other than Colour Studio, compare pairs, and most entries.

**Cost:** 22 routes × 2 widths rendered, 4 screenshots reviewed, about 15 project files opened and about 20 searches run.

## Recommended order

1. **Small, no-decision fixes:** UI-A2, UI-A5, UI-A6.
2. **Decide the 11 px question (UI-A3).** Then do UI-A3 and UI-A4.
3. **UI-A1 as a planned migration:** add the shared variants first, then one component per commit, with the keyboard and devices suites after each.

## Status (2026-12-14)

All six findings are fixed: A2, A5 and A6 on their own; A3 and A4 under D-136 (the owner chose 12 px); A1 under D-137. Verifying A1 also found and fixed FORM-1 (calculator layout).
