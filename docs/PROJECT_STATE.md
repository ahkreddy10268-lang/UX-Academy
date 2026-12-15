# Project state

The current state in one page. Read it first every session, then verify it against `git` (the repo wins; record any discrepancy here). Update it at the end of every meaningful task. History lives in `docs/PROGRESS.md`; decisions in `docs/DECISION_LOG.md`; open items in `docs/OPEN_ISSUES.md`; test results in `docs/QA_VERIFICATION_LEDGER.md`.

Last updated: **2026-12-15** (Block B: `service-design` and `service-blueprints` published — the Service Design subject pair is complete). Earlier the same day (**Block A merged to `main` and live, D-141**: PR #12 merged as `f85b6b0`, production deploy succeeded). Previously **2026-12-14** (Block A: `confirmation-bias`, `availability-heuristic`, `endowment-effect`, `sunk-cost-effect`, `ikea-effect`, `pareto-principle`, `parkinsons-law` and `occams-razor` published — **Block A complete, Domain 2 has no planned topics**; earlier the same day `loss-aversion`, `framing-effect`, `anchoring-effect`, D-139). Previously: **2026-12-04** (Domain 2 Batches 9–12 `cognitive-ease`, `mere-exposure-effect`, `decision-fatigue` and `status-quo-bias` rebuilt and pushed to `claude/domain-completion-20261123`. The four lessons first built on 2026-11-24 — Cognitive Ease, Mere Exposure Effect, Decision Fatigue, Status Quo Bias — were lost with an unpushed local branch when the session container was replaced; the owner chose to rebuild all four and push after each passes its gates, accepting a Vercel preview build per push. No production deployment or merge to `main`.)

**Merge note (2026-11-24):** the three branches were merged on the owner's instruction. Conflicts: `human-computer-interaction.ts` kept `main`'s Domain 1 closeout wording (context-of-use vocabulary without the detailed ISO attribution, D1-2 closed); log files kept both sides, then duplicate issue rows were reduced to `main`'s current row; generated docs were regenerated. Sections below dated before 2026-11-24 that came from those branches (for example 'Current approved work (2026-11-23)' and its 'Next authorised action') are historical; the current next action is the D-133 line in the Owner direction section.

## Repository

| Item | Value | Verified |
|---|---|---|
| Default branch | `main` at `9a51aa6` (merge of PR #3) | 2026-11-23 (GitHub API) |
| PR #3 | `claude/batch1-constraints` → `main`: merged 2026-11-20; merge commit `9a51aa6` | 2026-11-23 |
| PR #2 | merged 2026-11-20 | 2026-11-23 |
| Domain-completion work branch | `claude/domain-completion-20261123`, based on `main` at `9a51aa6`, 33 commits ahead at `f712e38` before this session; Social Proof `4af404b`, Goal-Gradient Effect `831eaf9`, Zeigarnik Effect `0005df9` (merged to `main` via PR #5 as `ef887a0`, production deployment verified 2026-11-24) and Postel's Law batches committed on top (QA ledger records the SHAs) | 2026-11-23 (`git fetch`) |
| Vercel production branch setting | `main` (owner reported setting this on 2026-11-20) | 2026-11-20 |
| Vercel check on latest `main` commit | Success; check target `https://vercel.com/ambati-re-dd/ux-academy/77Bpw7KyrCPPEEeHf5mMLcVYLwT7` | 2026-11-23 |
| Vercel check on domain-completion branch | Pending on last query for `89a36dc`; not a build pass | 2026-11-23 |
| Production runtime / deployed commit | Not independently confirmed from the supplied live URL in this session; do not treat the GitHub check alone as a live-page audit | 2026-11-23 |

## Owner direction — domain-by-domain completion (D-133, 2026-11-23)

The owner has directed completion of all 20 domains in the canonical taxonomy order, one domain at a time. This is a sequencing override to the portfolio order in D-129; D-129's quality, evidence, source verification, target, review and stop-rule requirements remain in force. Routine batches may be researched, implemented, QA-checked, documented and pushed to a development branch without a separate approval prompt. This does not authorize merges to `main` or production deployment.

- Domain 1, UX & UI Fundamentals: **COMPLETE — 21/21 accounted for; 16 published, 5 addressed within, 0 planned.** Final closeout 2026-11-24: taxonomy, index, files and generated coverage reconciled (core concepts 10+3, design approaches 4+1, history 2+1); D1-2 closed; D1-4, D1-5, D1-6 remain open as non-blocking source/resource limits after bounded checks.
- Domain 2, UX Laws & Cognitive Effects: active — generated 2026-11-24: **20 published, 3 drafted, 10 addressed within, 13 planned (46)**. Published on the branch this programme: `social-proof`, `goal-gradient-effect`, `zeigarnik-effect`, `postels-law` (all four also on production), `power-law-of-practice` and `webers-law` (branch only); `loss-aversion`, `framing-effect` and `anchoring-effect` remain drafted.
- Active branch: claude/domain-completion-20261123, based on main at 9a51aa6.
- Batch 1 (foundational): loss-aversion and framing-effect are drafted, indexed and illustrated; 11 source records registered, with only kahneman-tversky-1979 matched to Crossref so far. Batch 2 (first core professional): anchoring-effect is drafted, indexed and illustrated; 9 source records registered, all pending automated verification. All three remain drafted until source verification, content integrity, check, taxonomy, docs generation, plate render, entry review and build pass. Research records: docs/DOMAIN_2_BATCH_1_RESEARCH.md and docs/DOMAIN_2_BATCH_2_RESEARCH.md; blockers: OPEN_ISSUES D2-B1-1 and D2-B2-1.
- Batch 3 (core professional): **social-proof published** — 9 new sources, 9/9 DOI-verified; all gates PASS on this session's tree (QA ledger). Three pre-existing gate blockers in the Batch 1–2 drafts were fixed so the shared gates could run; those drafts still lack their own verification (D2-B1-1, D2-B2-1).
- Batch 4 (core professional): **goal-gradient-effect published** — 10 new sources, 10/10 DOI-verified; all gates PASS (QA ledger). No drafts modified.
- Batch 5: **zeigarnik-effect published** — a `concept` in `laws-effects/memory-attention-effects` (taxonomy home; the plan's core-professional row is a priority queue, not a classification, and a planning brief that placed it in `psychology` was corrected against the taxonomy). 8 new sources; all gates PASS. No drafts modified.
- Batch 6: **postels-law published** — `principle` in `popular-ux-laws`, 8 new sources, all gates PASS; merged to `main` via PR #6 (`777640d`, owner-approved) and verified on production.
- Batch 7: **power-law-of-practice published** — `law`, contested evidence, 7 new sources, formula functions in `lib/formulas`, Level-1 plate and Level-2 figure; all gates and site-wide suites run.
- Batch 8: **webers-law published** — `law` in `performance-laws`, evidence `original-empirical`, 4 new sources (Weber 1834 located but not read; Algom 2021 abstract only), formula functions in `lib/formulas/psychophysics.ts`, Level-1 plate and Level-2 measurement figure; `modular-type-scale` misnomer corrected; all gates and site-wide suites run (QA ledger).
- Batch 9: **cognitive-ease published** (rebuilt 2026-12-04) — `concept` in `memory-attention-effects`, 9 sources, Level-1 plate and Level-2 figure; all gates and site-wide suites re-run (QA ledger). Pushed.
- Batch 10: **mere-exposure-effect published** (rebuilt 2026-12-04) — `concept` in `memory-attention-effects`, 8 sources (7 new), Level-1 plate and Level-2 figure; all gates re-run (QA ledger). Pushed.
- Batch 11: **decision-fatigue published** (rebuilt 2026-12-04) — `cognitive-bias` in `decision-biases`, evidence `contested`, 5 sources, Level-1 plate and Level-2 figure; all gates re-run (QA ledger). Pushed.
- Batch 12: **status-quo-bias published** (rebuilt 2026-12-04) — `cognitive-bias` in `decision-biases`, 8 sources, Level-1 plate and Level-2 figure; all gates re-run (QA ledger). Pushed.
- LIB-1 **fixed** 2026-12-04 (D-134): library cards show plates and a status mark for drafted entries, as the entry page does; e2e-redesign 66/66.
- Uncited references **fixed** 2026-12-04 (CIT-1): 9 citation markers added; integrity script treats further reading as designed; 0 problems in 128 entries.
- UI consistency audit **done** 2026-12-04: six findings (UI-A1–A6) in `docs/UI_CONSISTENCY_AUDIT_2026-12-04.md`, none implemented.
- 2026-12-14: owner accepted the recommendations. **UI-A2, UI-A5, UI-A6 fixed.** **v1.0 content scope drafted** (`docs/V1_CONTENT_SCOPE.md`, D-135; 62 entries in six blocks, awaiting the owner's edits).
- 2026-12-14: owner chose 12 px. **UI-A3 and UI-A4 fixed** (D-136). Of the audit, only UI-A1 (button migration, about 20 files) remains.
- 2026-12-14: **UI-A1 fixed** (D-137). All six audit findings are closed. Also fixed FORM-1: calculator controls were covered by the results panel at 1200–1920 px.
- 2026-12-14: **v1.0 scope approved** (D-138), with 55 entries in Blocks A–F. `fechners-law` is now addressed within `webers-law` and `pour` within `wcag`. Release after Block A, then after each block; each merge needs the owner's go-ahead.
- 2026-12-14: **the three Block A drafts are published** (D-139): all sources DOI-verified and claims re-checked against abstracts; the loss-aversion plate is now computed from `lib/formulas/decision.ts`; all gates and suites PASS. D2-B1-1 and D2-B2-1 resolved; four unreadable sources logged as SRC-2 (non-blocking). Domain 2 generated: 27 published, 11 within, 8 planned (46).
- 2026-12-14: **`confirmation-bias` published** — `cognitive-bias` in `decision-biases`, 12 new sources (12/12 DOI-verified, all read at abstract level), plate in `decision-sheets.tsx` (Wason rule-discovery task as nested sets); all gates and suites PASS. Domain 2: 28 published, 11 within, 7 planned.
- 2026-12-14: **`availability-heuristic` published** — `cognitive-bias` in `decision-biases`, 7 new sources (7/7 DOI-verified; T&K 1973 has no readable abstract and is cited only for origin), plate shows the 6-versus-12 ease-of-retrieval task; all gates and suites PASS. Domain 2: 29 published, 11 within, 6 planned.
- 2026-12-14: **`endowment-effect` published** as its own entry (owner decision, D-140) — `cognitive-bias` in `decision-biases`, evidence `contested`, 10 new sources (10/10 DOI-verified; Thaler 1980 cited only for origin), plate shows the WTP–WTA gap and what it depends on; all gates and suites PASS. Domain 2: 30 published, 11 within, 5 planned.
- 2026-12-14: **`sunk-cost-effect` published** — `cognitive-bias` in `decision-biases`, evidence `peer-reviewed` with qualifications, 13 new sources (13/13 DOI-verified; the Roth, Robbert & Straus 2015 meta-analysis read in full from its open-access EconStor copy; Staw 1976 and Arkes & Blumer 1985 not readable and cited through it); plate separates spent cost from what is still to come and contrasts the two decision types; back-link from `status-quo-bias`; all gates and suites PASS. Domain 2: 31 published, 11 within, 4 planned.
- 2026-12-14: **`ikea-effect` published** — `cognitive-bias` in `decision-biases`, evidence `peer-reviewed`, 9 new sources (9/9 DOI-verified, all read at abstract level; the original article's figures not cited); plate shows build → finished → valued more with the failed/undone branch; back-link from `endowment-effect`; all gates and suites PASS. Domain 2: 32 published, 11 within, 3 planned.
- 2026-12-14: **`pareto-principle` published** — `rule-of-thumb` in `popular-ux-laws`, evidence `practitioner-recommendation`, 6 new sources (6/6 DOI-verified; Newman 2005 read in full from arXiv) plus `laws-of-ux`; new `lib/formulas/distribution.ts` (`paretoTopShare`, `paretoAlphaFor`, `paretoShareCurve`, Newman Eq. 28; 4 unit tests); plate draws computed concentration curves for α = 2.1 and 3. A lint error in the sunk-cost plate (unescaped apostrophe, introduced in `a1e198a`) was found and fixed. All gates and suites PASS. Domain 2: 33 published, 11 within, 2 planned.
- 2026-12-14: **`parkinsons-law` published** — `rule-of-thumb` in `popular-ux-laws`, evidence `practitioner-recommendation`, 7 new sources (7/7 DOI-verified; five read at abstract level, Aronson & Landy 1967 and Bryan & Locke 1967 cited for title-level claims only) plus `laws-of-ux` for the statement and origin (the 1955 essay was not read). Separates the satirical maxim from the excess-time effect, the goal-setting reading and field evidence that workload changes speed and quality within limits; UX advice framed as removing work (prefill, autofill), not adding time pressure. Plate: excess time carried over to a self-paced next task (illustrative lengths) and the limits of pressure. Back-link from `doherty-threshold`. All gates and suites PASS. Domain 2: 34 published, 11 within, 1 planned.
- 2026-12-14: **`occams-razor` published** — `rule-of-thumb` in `popular-ux-laws`, evidence `practitioner-recommendation`, 7 new sources (6 DOI-verified; the Stanford Encyclopedia of Philosophy article 'Simplicity' read; Domingos 1999 author's preprint read in part; others at abstract level via OpenAlex/PubMed) plus `laws-of-ux`. Separates the tie-breaker (other things equal) from the claim that simpler is more accurate (Domingos's two razors), covers parsimony versus elegance, overfitting and Bayesian model comparison, the preference for simple explanations (Lombrozo 2007), overlooked subtraction (Adams et al. 2021) and feature fatigue. Plate: equal fit with fewer assumptions, and the two readings. Back-link from `teslers-law`. All gates and suites PASS. **Domain 2: 35 published, 11 within, 0 planned — Block A complete.**
- 2026-12-15: **Block A released (D-141).** The owner approved the merge; ahkreddy10268-lang/UX-Academy#12 merged into `main` as `f85b6b0` (merge commit). Vercel preview and production deployments succeeded; the production site returns 200 for `/library/occams-razor`, `/library/parkinsons-law`, `/library/pareto-principle` and `/coverage`. The work branch was fast-forwarded to `main`.
- 2026-12-15: **Block B started — `service-design` published** — `discipline` in `service/service-design`, evidence `peer-reviewed`, 9 new sources in the new `content/sources/service-design.ts` (7 DOI-verified, 2 open-access International Journal of Design articles; Kimbell 2011 read in its main sections, the rest at abstract level) plus `govuk-service-standard` (index and point 2 read). Covers the two roots (service marketing blueprinting, design practice), the contested definition of service, Multilevel Service Design's three levels, practice evidence (ethnography, case studies) and its limits (no controlled outcome comparisons), and transformation design. New plate file `components/illustrations/concepts/service-sheets.tsx` (registered in `registry/_fragments.ts`): three nested service levels and who it is designed with. All gates and suites PASS; build 1001/1001. Service Design subject: 1 published, 15 planned.
- 2026-12-15: **`service-blueprints` published** — `technique` in `service/journeys`, evidence `peer-reviewed`, with a `method` block (both generative and evaluative, qualitative). 4 new sources appended to `content/sources/service-design.ts` (Shostack 1987, Patrício, Fisk & Cunha 2008, Milton & Johnson 2012 DOI-verified at abstract level; Gibbons 2017 for Nielsen Norman Group read in full). Covers the five rows and three lines, the origin in Shostack's operations blueprints, the Bitner et al. customer-focused form, Service Experience Blueprinting, multi-actor blueprints, how to run a blueprinting workshop, and the limits (case-based evidence, static snapshot, hard to keep current). New plate `serviceBlueprintsPlate` (illustrative account-opening blueprint with the three lines and a backstage failure point). All gates and suites PASS; build 1002/1002. Service Design subject: 2 published, 14 planned.
- **Next authorised action (D-138):** Block B continues with the other four subjects' pairs (`graphical-perception`, `chart-selection`, `ethical-design`, `deceptive-patterns`, `human-ai-interaction`, `conversational-ux`, `design-critique`, `prototyping`), one fully researched entry at a time.
- Superseded: Block B (empty subjects) per `docs/V1_CONTENT_SCOPE.md`, one fully researched entry at a time. The next merge to `main` needs the owner's explicit go-ahead at the time.
- Superseded: ask the owner to approve the Block A merge to `main`.
- Superseded: Block A continued with the specialist topics (parkinsons-law, occams-razor). When Block A is complete, ask the owner to approve the merge to `main`. Done: verify and finish the three drafts (`loss-aversion`, `framing-effect`, `anchoring-effect`; OPEN_ISSUES D2-B1-1, D2-B2-1). Then `confirmation-bias` and `availability-heuristic`, then the specialist topics. When Block A is complete, ask the owner to approve the merge to `main`. Superseded wording: await the owner's choice of audit fixes (recommended order in the audit doc). Previously: a site-wide UI consistency audit reported to the owner before any larger redesign (owner decision 2026-12-04). `confirmation-bias` is next in the D-133 plan but not authorised. Separately outstanding: the three drafts (D2-B1-1, D2-B2-1).
- Domain inventory and priority order: `docs/DOMAIN_COMPLETION_PLAN.md`.
| Working branch | `claude/batch1-constraints` | 2026-11-19 |
| Local HEAD | `bdfa5ee` plus this records commit (local until approved) | 2026-11-20 |
| Remote branch HEAD | `bdfa5ee` (records), merged into `main` by PR #3 | 2026-11-20 (`git ls-remote`) |
| `origin/main` | `9a51aa6e3ba2520ffc0f3e73f2e84479dbc5f38e` — merge of PR #3 | 2026-11-20 (`git ls-remote`) |
| PR #3 | `claude/batch1-constraints` → `main`: **merged** as `9a51aa6` (branch head at merge `bdfa5ee`) | 2026-11-20 |
| PR #2 | open, not merged; head `a1f6373` unchanged | 2026-11-19 (`git ls-remote refs/pull/2/head`) |
| Vercel preview | `6b030cf` → `dpl_5khooyWoQQZHJaHJYeePWMHRiY4Z`, READY; Domain 1 shows 16 published, 5 addressed within, 0 planned, 21 of 21 accounted for; five addressed-within links resolve | 2026-11-20 |
| Vercel production branch | `main` (set by the owner in the dashboard, confirmed by screenshot; borne out by the production build from `main`) | 2026-11-20 |
| Vercel production | `dpl_77Bpw7KyrCPPEEeHf5mMLcVYLwT7`, branch `main`, commit `9a51aa6e3ba2520ffc0f3e73f2e84479dbc5f38e`, READY, assigned to `ux-academy-eight.vercel.app`; live site verified. Previous production `dpl_7s6R4…` (`a1f6373`) remains a rollback candidate | 2026-11-20 |
| Active audit branch | `codex/domain-1-educational-quality` (created from current `main`; latest audited change `ff62feaf`) | 2026-11-23 (GitHub API) |
| Local HEAD | Not available in this remote GitHub session | 2026-11-23 |
| `main` | `9a51aa6e3ba2520ffc0f3e73f2e84479dbc5f38e` | 2026-11-23 (GitHub API) |
| PR #3 | `claude/batch1-constraints` → `main`: closed and merged | 2026-11-20 (GitHub API) |
| PR #2 | `claude/pensive-cannon-t1o6sy` → `main`: closed and merged | 2026-11-20 (GitHub API) |
| Vercel preview | `6b030cf` → `dpl_5khooyWoQQZHJaHJYeePWMHRiY4Z`, READY; Domain 1 shows 16 published, 5 addressed within, 0 planned, 21 of 21 accounted for; five addressed-within links resolve | 2026-11-20 |
| Vercel production branch | `main`, set by the owner in the dashboard and confirmed by screenshot (the connector cannot read this setting) | 2026-11-20 |
| Vercel production | Last directly verified deployment was `dpl_7s6R4AxHziGx3GvQY2VyQhGzKPCv` (`a1f6373`) before PR #3 merged; post-merge production deployment not verified in this audit (Vercel API returned 403 for the team scope) | 2026-11-23 audit note |

## Content strategy and cycle

- Strategy: **D-129** (`docs/BALANCED_DEVELOPMENT_PLAN.md`). Taxonomy v1.0 frozen.
- **Cycle 1 complete** (Batches 1–3 reviewed; 88 → 102 published). Cycle 1 review: IMPROVEMENT REQUIRED (`docs/CYCLE_1_BALANCE_REVIEW.md`).
- **Owner decisions 2026-11-17:** (1) Cycle 2 begins with an improvement-only batch under the § 9.3 stop rule; no Cycle 2 topics selected; (2) I1 coveredBy checks authorised and done; (3) push of the three commits approved and done.
- **I1 result:** 13 candidates verified; 8 now `coveredBy`, 5 deferred and left planned (addressed within 10 → 18; published still 102). Details in `docs/CONTENT_AUDIT.md` session 51.

## Latest task (2026-11-19)

**D-131 Excellence standard recorded** (owner approval 2026-11-19; proposed as "D-130", renumbered because D-130 was already taken). Rule: `docs/CONTENT_MODEL.md` § Excellence standard; checklists: workflow skill § 2a. Subordinate to D-129, which is unchanged. Documentation only.

**Cycle terminology (owner decision 2026-11-19):** **Cycle 2** = the completed improvement phase IB1–IB4. **Cycle 3** = the next new-topic production cycle. Earlier records that say "Cycle 2 new-topic planning" (the IB plan and report) mean Cycle 3; they are historical and left as written.

**Owner decisions 2026-11-19 (after D-131):** (1) B4 Accessibility in code is the **G-slot batch of Cycle 4**, subject to the dependency check, an explicit planned priority; no fourth batch in Cycle 3, no silent replacement. (2) **Improvement-only cycles do not count toward the two-cycle cluster rotation**; the rule applies to new-topic cycles. (3) Cycle 3 stays H → R → G: H = B6 Findability, R = B5 Decision biases, G = B8 Service design foundations.

## Domain 1 completion — UX & UI Fundamentals (owner request 2026-11-19, D-132) — progress ledger

Cycle 3 paused after B6 topic 1. Plan: 11 entries + 4 topics addressed within a host (decided only after the host explains them). Coverage decisions and reasons: CONTENT_AUDIT session 62.

| Batch | Topics | Status |
|---|---|---|
| 1 | `usefulness` (published), `utility` (addressed within `usefulness`), `desirability` (published) | Done — `aa1311c` |
| 2 | `design-thinking` (published); `feasibility`, `viability` (addressed within `design-thinking`); `human-centred-design` (addressed within `user-centred-design`) | Done — `218bb3d` |
| 3 | `design-processes`, `ux-lifecycle`, `ux-maturity` (all published) | Done — `5a2678c` |
| 4 | `product-design`, `experience-design` (both published) | Done — `9eb3675` |
| 5 | `history-of-interface-design`, `evolution-of-digital-experiences` (published); `history-of-hci` (addressed within `human-computer-interaction`) | Done — `55dc927` |

**Result: Domain 1 complete and validated.** 21/21 topics accounted for: 16 published (6 before + 10 new), 5 addressed within a host (utility, feasibility, viability, human-centred design, history of HCI), 0 planned. Published 103 → 113, addressed within 18 → 23. Open minors: D1-4 to D1-6 in OPEN_ISSUES; D1-2 was resolved in the Domain 1 educational audit (see `docs/DOMAIN_1_EDUCATIONAL_QUALITY_AUDIT.md`). **Design skills installed (2026-11-20):** eight third-party Claude Code skills in `.claude/skills/` (see `docs/DESIGN_SKILLS_WORKFLOW.md`); not yet applied to the interface. **Resource enrichment (2026-11-20):** further reading added to 6 entries (QA ledger). Domain 2 not started.

## D1-7 learning-path display fix (2026-11-20)

Learning paths now show concepts addressed within another entry as 'Explained within {host}', separate from lessons and planned steps, using the taxonomy's `coveredBy`; numbering, progress, completion and path data unchanged. D1-7 closed. Pre-existing axe `landmark-unique` on the desktop sidebar logged as A11Y-1. D1-8 (path recommendations) still awaits the owner. Commit local, not pushed.

## Domain 1 audit (2026-11-20)

Pushed `58de5b5` on owner approval; preview verified. All 16 entries and five addressed-within concepts inspected against the gates, D-129 targets and the D-131 checklist; all gates and targets were already met. Targeted fixes: D1-2 closed; illustrative scenarios labelled in four older entries; human-centred design taught and assessed in `user-centred-design`; seven navigation relations; 13 glossary terms. Coverage unchanged: 16 published, 5 addressed within, 0 planned. Learning paths not changed: D1-7 (addressed-within steps shown as 'in development') and D1-8 (path recommendations) await the owner. Commit local, not pushed.

## Production release verified (2026-11-20)

**PR #3 merged** into `main` as `9a51aa6e3ba2520ffc0f3e73f2e84479dbc5f38e`. **Production branch: `main`.** Vercel production deployment `dpl_77Bpw7KyrCPPEEeHf5mMLcVYLwT7` was built from `main` at that commit, reached READY and is assigned to https://ux-academy-eight.vercel.app. **Production verified live:** `/`, `/topics`, `/topics/foundations` and `/coverage` return 200 at 390 and 1440 px with no overflow, no axe violations and no page errors. **Domain 1 on production: 16 published, 5 addressed within, 0 planned, 21/21 accounted for** (76 % with their own entry); subcategories 10/3/0, 4/1/0, 2/1/0; the five addressed-within topics link to Usefulness, Design Thinking (×2), User-Centred Design and Human-Computer Interaction (HCI), all 200. DEP-1 closed. **Next authorised action: none.** Content (`loss-aversion`, `findability`) awaits owner approval.

## Deployment and status reconciliation (2026-11-20)

**Root cause:** Vercel production for project `ux-academy` is built from `claude/pensive-cannon-t1o6sy` (production deployment of `a1f6373`); nothing has ever been deployed from `main`, and `main` (`b788511`) lacks the 55 commits in PR #3. Production shows the pre-Domain-1 state. **Fixed on the branch:** status presentation (domain page, coverage bar, coverage table) and the taxonomy-doc generator (D1-3 closed). **Blocked on the owner (DEP-1):** set Vercel's production branch to `main`, then merge PR #3. Nothing pushed, merged or deployed in this task.

**Update (2026-11-23):** PR #3 was merged into `main` on 2026-11-20 at `9a51aa6`. GitHub reports a successful Vercel check for that commit. The supplied deployment URL and the project dashboard could not be independently fetched in this session, so the live runtime, production alias and deployed commit remain unconfirmed. Verify `/topics/foundations`, `/coverage` and `/topics/laws-effects` on the actual production domain; expected Domain 1 status is 16 published + 5 addressed within + 0 planned (21/21). See DEP-2 in `docs/OPEN_ISSUES.md`.
## Deployment and status reconciliation (historical record, 2026-11-20)

**Historical root cause:** Vercel production was built from `claude/pensive-cannon-t1o6sy` (`a1f6373`) while the corrected Domain 1 status pages and generator fixes were on the `claude/batch1-constraints` branch. The owner changed Vercel's production branch to `main` on 2026-11-20. PR #3 was subsequently merged into `main` on 2026-11-20 (GitHub API). The last confirmed production deployment in the earlier record was still `a1f6373`; this audit did not verify the post-merge production deployment because Vercel API access returned 403 for the team scope. DEP-1's branch-setting and merge prerequisites are complete; post-merge production verification remains outstanding. No production settings or deployment were changed by this audit.

## B5 topic 1 — `default-effect` (2026-11-20)

**`default-effect` published** (owner authorised this topic only, 2026-11-20; B5 Decision biases, the next foundational topic after Domain 1). Entry (cognitive-bias, `laws-effects/decision-biases`, peer-reviewed), plate in the new `decision-sheets.tsx` (registered in `_fragments.ts`), register record, quick takeaway; no Level-2 figure (plate is the D-129 minimum). Six new sources in `cognitive-effects.ts`. Published 114 → 115. One targeted review, one correction pass; no critical or major findings. Findability (B6 topic 3) still awaits approval. **Next authorised action: none.** Wait for the owner's approval before `loss-aversion`. Pushed 2026-11-20 on owner approval (`e44f8ce`).

## Cycle 3 production — B6, topic 2 (2026-11-20)

**`information-scent` published** (owner authorised this topic only, 2026-11-20). Entry (concept, `ia/findability`, established-theory), plate in `findability-sheets.tsx` with register record and quick takeaway; no Level-2 figure (concept: plate is the D-129 minimum). Sources: all reused; `furnas-et-al-1987` abstract read and noted. Published 113 → 114. One targeted review, one correction pass; no critical or major findings. Pushed on owner approval (`1409093`).

## Cycle 3 production — B6, topic 1 (2026-11-19)

**`information-foraging-theory` published** (owner authorised B6, first topic only). Entry, 6 new source records (`content/sources/findability.ts`) plus notes on `pirolli-card-1999`, plate (`findability-sheets.tsx`), Level-2 figure (`information-foraging-theory.decisions`), visual-register record, quick takeaway, one back-link from `information-architecture`. Published 102 → 103; D-129 visual and evidence targets met; Practice and Editorial complete.

- **Source access:** two NN/g articles read in full (Nielsen 2003; Budiu 2020); abstracts only for Pirolli 2007, Fu & Pirolli 2007, Chi et al. 2001, Bates 1989; **Pirolli & Card 1999 bibliographic only** (no abstract readable). The entry limits its claims accordingly and says so. A mirror search for paywalled papers was stopped by the auto-mode classifier and not pursued (project rule: no paywall bypass).
- **Out-of-entry change:** `components/entry/references.tsx` — long DOIs now wrap (`[overflow-wrap:anywhere]`); the book's DOI caused a 17 px overflow at 390 px. Full browser suites rerun (see ledger).
- **Review:** one targeted review, one correction pass (two precision edits); no critical or major findings. Minor items logged: C3-4, C3-5.
- Stopped after this topic, as instructed. **Information Scent not started.**

## Cycle 3 pre-production checks (2026-11-19) — result: PASS, order confirmed

No content was written or researched beyond source existence checks. Candidate source lists were held outside the repository (not added to `content/sources/`, `verification.json` or the topic ledger); they are re-derived and registered at production start.

- **Order confirmed: H (B6) → R (B5) → G (B8).** Within batches (recommended): B6 foraging theory → information scent → findability → navigation patterns; B5 loss aversion (hosts prospect theory) → framing → default → anchoring → social proof; B8 service design (vocabulary) → touchpoints → journey mapping → service blueprints.
- **Demand re-run** (D-129 formula, recomputed on today's content): B6 63 (information-scent rank 1, navigation-patterns rank 2 of 459 planned), B8 28, B5 16. B5's slot rests on the cluster rule and the B7 prerequisite chain (deceptive-patterns, rank 3, follows it), not on demand.
- **Balance:** three domains, 4 + 5 + 4 = 13 entries; largest share B5 at 5/13 = 38.5 % (cap 40 %). Clusters C, A, E; with Cycle 1 (B, D, C) all five clusters are touched across the two new-topic cycles. Empty domains 5 → 4; empty subcategories 39 → 35. **Margin rule:** if B6 or B8 loses a topic, B5 must be cut to 4 (5/12 = 41.7 % breaches the cap).
- **Sources:** all 13 topics have ≥ 2 primary or standard sources and ≥ 1 machine-verified primary (56 candidates checked against Crossref/HTTP: 48 DOIs verified, 7 URLs reachable, 1 book with no machine check). Eight DOIs recalled from memory were wrong and were corrected against Crossref. No topic failed; no replacement needed. Full-text access to paywalled originals was **not** tested.
- **B4 (Accessibility in code) to Cycle 4: no critical gap.** No published entry lists a B4 topic as a prerequisite; no Cycle 3 topic depends on one; the published `wcag` entry explains the four principles (the `pour` step); the Accessibility path stays at 20 % (no regression) and reaches ~53 % with B4. See OPEN_ISSUES C3-1.
- **Cycle 4 constraint (not decided):** with Cycle 3 touching A, C, E, Cycle 4 must touch clusters B and D; B4 is cluster C. See OPEN_ISSUES C3-2.

## Earlier task (2026-11-18)

**Explorer labels (TD-5) fixed and Claude Design brief added** (`docs/UX_ACADEMY_FOR_CLAUDE_DESIGN.md`), after the error-fix pass below.

**Error-fix pass** at the owner's request: Next.js security upgrade to 16.4.6 (`npm audit` 0), all clipped plate markers fixed at the source (site-wide 0 outside the viewBox), undersized and clipped plate text fixed, Level-2 text-version numbering fixed, stale e2e expectation updated. Commit `732077a` plus this records commit, pushed to `claude/batch1-constraints`; see PROGRESS session 59 and the QA ledger.

## Current approved work (2026-11-23) — historical (from PR #4 branch)

**Domain 2 — UX Laws & Cognitive Effects.** Owner-approved sequence is domain-by-domain (D-133). Domain 1 is complete at 21/21 accounted for. Domain 2's last generated coverage baseline is 14 published, 10 addressed within, 22 planned. Batch 1 (loss-aversion, framing-effect) and Batch 2 (anchoring-effect) are drafted, indexed and illustrated on the development branch. Expected status, pending docs generation: 14 published, 3 drafted, 10 addressed within, 19 planned. There are 20 new source records across these batches; only kahneman-tversky-1979 has a recorded Crossref match. All three entries intentionally remain drafted until source verification and all QA gates pass. Research records: docs/DOMAIN_2_BATCH_1_RESEARCH.md, docs/DOMAIN_2_BATCH_2_RESEARCH.md; open blockers: D2-B1-1 and D2-B2-1.

**Standing authorization:** routine implementation, QA, records and push of completed batches to a development branch are approved. Merge to `main` and production deployment are not included.
**Domain 1 educational quality audit** on `codex/domain-1-educational-quality` (owner-directed in this conversation). All 16 published UX & UI Fundamentals entries reviewed. The consolidated branch includes HCD teaching and practice in UCD, eight illustrative scenario labels, 13 glossary terms, seven typed relations, the corrected HCI context-of-use citation, and the D1-7 learning-path display for addressed-within topics. The `e2e-redesign` glossary expectation is 127; the generated coverage file and future-use `DESIGN_REFERENCE_LIBRARY.md` are included. HCI's two relations and both scenario labels are restored. D1-8 learning-path recommendations remain open for owner decision. PR #4 is open as a draft against `main`; no merge or deployment. Claude Desktop reported a four-entry, six-viewport/theme review with no visible token leaks, accessibility violations, overflow or console errors; HCI review should be rerun after its last relation/scenario edits. D1-7 test results from `claude/batch1-constraints` are recorded as source-branch evidence, not final-branch passes. Final consolidated branch check/build/browser verification and Vercel preview remain outstanding. See `docs/QA_VERIFICATION_LEDGER.md`.

## Next authorised action — historical (from PR #4 branch; superseded by the D-133 line above)

Run the required repository-local QA on `codex/domain-1-educational-quality`: `npm run check`, `npm run test:taxonomy`, `npm run docs:generate` (review generated count changes), entry integrity for all changed entries, `npm run build`, full browser suites affected by the learning-path route/components, and the final HCI entry review. Confirm `e2e-redesign` uses the current 127-term glossary count and passes. Then inspect the full PR diff and Vercel preview. Do not merge until final-branch checks pass and the owner has reviewed the result.

## Open follow-ups

- **DEP-2:** verify that Vercel production is serving the merged `main` commit and the corrected Domain 1 coverage display.
- Research limits and minor editorial follow-ups remain in `docs/OPEN_ISSUES.md`; keep documented limitations rather than reopening completed entries without new evidence.
