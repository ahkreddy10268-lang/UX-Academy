# v1.0 content scope — draft shortlist for owner editing

_Drafted 2026-12-14. Status: **approved by the owner 2026-12-14, with four trims** (below). Nothing here changes the frozen taxonomy structure, D-129 or the learning paths. Recorded as D-135 and D-138 in `docs/DECISION_LOG.md`._

## Why a v1.0 scope

The taxonomy (561 topics) is a map of the whole discipline. It is not a backlog. Measured against it, the academy reads as 22 % complete and will for years. A v1.0 scope sets a finish line you can reach, a clear moment to take the site live, and an honest public claim: "the core of the discipline, fully researched". Everything outside it becomes ongoing growth, not unfinished work.

**What v1.0 promises a learner:**
1. Every subject has at least one real, published entry, so no subject page is empty.
2. The subjects a working designer uses every week have a usable core: Accessibility, UI & Visual Design, UX Research, Typography & Colour and Product Strategy.
3. Domain 2 (UX Laws & Cognitive Effects) is complete.

**What does not change:** the quality bar (D-129/D-131), one entry at a time, sources verified first, and a plate for every entry. Order inside each block follows foundational → core → specialist.

## Relation to D-133 (sequential domain completion)

- **Domain 2 continues first, as D-133 already says.** This needs no change.
- **After Domain 2, v1.0 replaces strict domain-by-domain order with the blocks below** (owner-confirmed 2026-12-14). Order: A → B → C → D → E → F. Within a block, D-133's working method (batches of up to four, review pass, push) stays as it is.

## The shortlist (55 entries, after the owner's trims)

**Owner trims (2026-12-14).** These topics are taught inside a stronger host entry and count as "addressed within":
- `fechners-law` → `webers-law`. Applied.
- `pour` → `wcag`. Applied.
- `informed-consent` → `research-ethics`. Applied when the host is published.
- `alignment`, `repetition` and `scale` → `visual-design-principles`. Applied when the host is published.

The reasons are in `docs/CONTENT_AUDIT.md` (session 2026-12-14). A further topic may still end up addressed within another entry if the host really teaches it; that counts as done.

### Block A — finish Domain 2, UX Laws & Cognitive Effects (11)

| # | Topic | State |
|---|---|---|
| 1 | `loss-aversion` | published 2026-12-14 |
| 2 | `framing-effect` | published 2026-12-14 |
| 3 | `anchoring-effect` | published 2026-12-14 |
| 4 | `confirmation-bias` | published 2026-12-14 |
| 5 | `availability-heuristic` | published 2026-12-14 |
| 6 | `endowment-effect` | published 2026-12-14 (own entry, owner decision; D-140) |
| 7 | `sunk-cost-effect` | published 2026-12-14 |
| 8 | `ikea-effect` | published 2026-12-14 |
| — | ~~`fechners-law`~~ | addressed within `webers-law` (applied) |
| 9 | `pareto-principle` | published 2026-12-14 |
| 10 | `parkinsons-law` | published 2026-12-14 |
| 11 | `occams-razor` | published 2026-12-14 |

### Block B — a core for the five empty subjects (10, two each)

The first entry in each pair is that subject's foundation; the second is its most-used practical topic.

| Subject | Foundation | Practical |
|---|---|---|
| Service Design & Systems Thinking | `service-design` (published 2026-12-15) | `service-blueprints` (published 2026-12-15) |
| Data Visualisation | `graphical-perception` (published 2026-12-15) | `chart-selection` (published 2026-12-15) |
| Ethical & Responsible Design | `ethical-design` (published 2026-12-15) | `deceptive-patterns` (published 2026-12-15) |
| Emerging & Specialised Disciplines | `human-ai-interaction` (published 2026-12-15) | `conversational-ux` (published 2026-12-15) |
| Design Practice & Technical Literacy | `design-critique` (published 2026-12-15) | `prototyping` (published 2026-12-15) |

### Block C — Accessibility & Inclusive Design core (9) → 11 published

~~`pour`~~ (addressed within `wcag`) · `inclusive-design` (published 2026-12-15) · `semantic-html` (published 2026-12-15) · `keyboard-accessibility` (published 2026-12-15) · `focus-management` (published 2026-12-15) · `aria` (published 2026-12-15) · `screen-readers` · `accessible-forms` · `non-colour-indicators` · `cognitive-accessibility`

### Block D — UI & Visual Design core (6) → 7 published

`visual-design-principles` (host for alignment, repetition and scale) · `visual-contrast` · `white-space` · `grid-systems` · `information-density` · `iconography`

`graphic-design` moves out of v1.0 (a discipline overview; it is better written after the principles it summarises).

### Block E — UX Research core (9) → 18 published

`research-questions` · `participant-recruitment` · `research-ethics` (host for informed consent) · `surveys` · `diary-studies` · `moderated-testing` · `affinity-mapping` · `thematic-analysis` · `personas`

### Block F — Typography & Colour and Product Strategy (10, five each)

- **Typography & Colour:** `typographic-hierarchy` · `legibility` · `line-length` · `perceptual-colour-spaces` · `colour-vision-differences`
- **Product Strategy:** `product-discovery` · `problem-framing` · `prioritisation` · `ux-strategy` · `outcome-metrics`

## What v1.0 looks like when done

| Measure | Now | v1.0 |
|---|---|---|
| Published entries | 125 | about 180 |
| Subjects with no published entry | 5 | 0 |
| Domains complete | 2 (Fundamentals, Design Systems) | 3 (+ UX Laws) |
| Share of the 561-topic map | 22 % | about 32 % (37 % with topics addressed within) |

The last row is deliberately not the headline. v1.0 is defined by the three promises above, not by a percentage.

## Suggested release points

1. **After Block A:** Domain 2 complete. This is a natural point to merge to `main` and take the site live, if the owner approves.
2. **After Block B:** no empty subject pages.
3. **After Blocks C–F:** v1.0.

## Owner answers (2026-12-14)

1. **Order:** empty subjects (Block B) before Accessibility (Block C).
2. **Trims:** all four proposed trims accepted (above).
3. **Release:** go live after Block A (Domain 2 complete), then after each block. Each merge to `main` still needs the owner's explicit go-ahead at that time.
