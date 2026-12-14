# v1.0 content scope — draft shortlist for owner editing

_Drafted 2026-12-14. Status: **proposal, awaiting the owner's edits.** Nothing here changes the frozen taxonomy, D-129 or the learning paths. Recorded as D-135 in `docs/DECISION_LOG.md`._

## Why a v1.0 scope

The taxonomy (561 topics) is a map of the whole discipline. It is not a backlog. Measured against it, the academy reads as 22 % complete and will for years. A v1.0 scope sets a finish line you can reach, a clear moment to take the site live, and an honest public claim: "the core of the discipline, fully researched". Everything outside it becomes ongoing growth, not unfinished work.

**What v1.0 promises a learner:**
1. Every subject has at least one real, published entry, so no subject page is empty.
2. The subjects a working designer uses every week have a usable core: Accessibility, UI & Visual Design, UX Research, Typography & Colour and Product Strategy.
3. Domain 2 (UX Laws & Cognitive Effects) is complete.

**What does not change:** the quality bar (D-129/D-131), one entry at a time, sources verified first, and a plate for every entry. Order inside each block follows foundational → core → specialist.

## Relation to D-133 (sequential domain completion)

- **Domain 2 continues first, as D-133 already says.** This needs no change.
- **After Domain 2, v1.0 replaces strict domain-by-domain order with the blocks below.** This is the change the owner needs to confirm. Within a block, D-133's working method (batches of up to four, review pass, push) stays as it is.

## The shortlist (62 entries)

How to edit: strike a row to drop it, or add a slug from `docs/KNOWLEDGE_TAXONOMY.md`. A topic may still end up "addressed within" another entry if the host really teaches it; that counts as done.

### Block A — finish Domain 2, UX Laws & Cognitive Effects (12)

| # | Topic | State |
|---|---|---|
| 1 | `loss-aversion` | drafted, sources to verify |
| 2 | `framing-effect` | drafted, sources to verify |
| 3 | `anchoring-effect` | drafted, sources to verify |
| 4 | `confirmation-bias` | planned |
| 5 | `availability-heuristic` | planned |
| 6 | `endowment-effect` | planned; may be addressed within `loss-aversion` |
| 7 | `sunk-cost-effect` | planned |
| 8 | `ikea-effect` | planned |
| 9 | `fechners-law` | planned; may be addressed within `webers-law` |
| 10 | `pareto-principle` | planned |
| 11 | `parkinsons-law` | planned |
| 12 | `occams-razor` | planned |

### Block B — a core for the five empty subjects (10, two each)

The first entry in each pair is that subject's foundation; the second is its most-used practical topic.

| Subject | Foundation | Practical |
|---|---|---|
| Service Design & Systems Thinking | `service-design` | `service-blueprints` |
| Data Visualisation | `graphical-perception` | `chart-selection` |
| Ethical & Responsible Design | `ethical-design` | `deceptive-patterns` |
| Emerging & Specialised Disciplines | `human-ai-interaction` | `conversational-ux` |
| Design Practice & Technical Literacy | `design-critique` | `prototyping` |

### Block C — Accessibility & Inclusive Design core (10) → 12 published

`pour` · `inclusive-design` · `semantic-html` · `keyboard-accessibility` · `focus-management` · `aria` · `screen-readers` · `accessible-forms` · `non-colour-indicators` · `cognitive-accessibility`

### Block D — UI & Visual Design core (10) → 11 published

`visual-design-principles` · `alignment` · `visual-contrast` · `white-space` · `scale` · `repetition` · `grid-systems` · `information-density` · `iconography` · `graphic-design`

### Block E — UX Research core (10) → 19 published

`research-questions` · `participant-recruitment` · `research-ethics` · `informed-consent` · `surveys` · `diary-studies` · `moderated-testing` · `affinity-mapping` · `thematic-analysis` · `personas`

### Block F — Typography & Colour and Product Strategy (10, five each)

- **Typography & Colour:** `typographic-hierarchy` · `legibility` · `line-length` · `perceptual-colour-spaces` · `colour-vision-differences`
- **Product Strategy:** `product-discovery` · `problem-framing` · `prioritisation` · `ux-strategy` · `outcome-metrics`

## What v1.0 looks like when done

| Measure | Now | v1.0 |
|---|---|---|
| Published entries | 125 | about 187 |
| Subjects with no published entry | 5 | 0 |
| Domains complete | 2 (Fundamentals, Design Systems) | 3 (+ UX Laws) |
| Share of the 561-topic map | 22 % | about 33 % (37 % with topics addressed within) |

The last row is deliberately not the headline. v1.0 is defined by the three promises above, not by a percentage.

## Suggested release points

1. **After Block A:** Domain 2 complete. This is a natural point to merge to `main` and take the site live, if the owner approves.
2. **After Block B:** no empty subject pages.
3. **After Blocks C–F:** v1.0.

## Open questions for the owner

1. Is the order of blocks right? An alternative is to do Block C (Accessibility) before Block B: it has the larger everyday value, but it leaves empty subject pages for longer.
2. Is the block size right? Ten entries is a usable core for C, D and E; for F, five each is a starting point only.
3. Should v1.0 go live after Block A, or only once all blocks are done?
