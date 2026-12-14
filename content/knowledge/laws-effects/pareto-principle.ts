import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "pareto-principle",
  slug: "pareto-principle",
  title: "Pareto Principle",
  alternateNames: ["80/20 rule", "Law of the vital few", "Principle of factor sparsity"],
  summary:
    "In many systems a small share of causes accounts for a large share of effects. '80/20' is a label, not a constant: the actual split depends on the distribution, has to be measured, and is sometimes nearly even.",
  definition:
    "The **Pareto principle** is the rule of thumb that, for many outcomes, roughly 80% of the effects come from 20% of the causes, as the popular UX collection Laws of UX puts it {{src:laws-of-ux}}. It is not a law of nature but a reminder that inputs and outputs are often unevenly distributed. When a quantity follows a power-law (Pareto) distribution, the share held by the top fraction can be calculated from the distribution's exponent {{src:newman-2005}}; an 80/20 split is one case among many. Whether a given data set is concentrated, and how much, is an empirical question {{src:clauset-shalizi-newman-2009}} {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
  primaryType: "rule-of-thumb",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "popular-ux-laws",
  tags: ["80/20", "prioritisation", "power law", "long tail", "Pareto chart", "analytics", "usability findings", "concentration"],
  difficulty: "beginner",
  disciplines: ["Statistics", "Economics", "Quality management", "Software engineering", "Product management"],
  learningObjectives: [
    "State the Pareto principle and why '80/20' is a label rather than a constant.",
    "Explain how a power-law exponent determines how concentrated a distribution is, and calculate a top share.",
    "Use a Pareto chart to prioritise usability issues, defects or support requests, and recognise when the data are not concentrated.",
    "Avoid common misuses: cutting the long tail by default and treating the split as fixed.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "If you count support tickets by topic, a handful of topics usually account for most tickets. The **Pareto principle** names this pattern: a few causes often produce most of the effect {{src:laws-of-ux}}.",
        "The numbers 80 and 20 are a shorthand. Under one common mathematical model, the share held by the top 20% can be 86%, 66% or almost anything, depending on how skewed the data are {{src:newman-2005}}. The two numbers also do not need to add up to 100.",
        "So the useful habit is not 'assume 80/20' but 'sort the causes by size and look'. Sometimes a few causes dominate; sometimes the distribution is nearly flat and no small group stands out {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
      ],
      analogy:
        "In most wardrobes a few garments are worn most days. That does not mean the rest are useless: some are worn rarely but matter a lot when they are, like a winter coat.",
      everydayExamples: [
        "A few apps on your phone take most of your screen time.",
        "A few questions make up most of what a help desk is asked.",
        "A few bugs cause most crash reports.",
      ],
      vocabulary: [
        { term: "Pareto principle", meaning: "The rule of thumb that a minority of causes often accounts for a majority of effects." },
        { term: "Pareto chart", meaning: "A bar chart of causes sorted from largest to smallest, often with a cumulative-share line." },
        { term: "Power law", meaning: "A distribution in which the frequency of a value falls as a power of the value, giving a few very large cases and many small ones." },
        { term: "Long tail", meaning: "The many small items in a skewed distribution, which together can still hold a large share." },
        { term: "Concentration", meaning: "How much of the total is held by the largest items." },
      ],
    },
    intermediate: {
      explanation: [
        "**Where the numbers come from.** For a quantity that follows a power law with exponent α greater than 2, the fraction W of the total held by the largest fraction P of items is W = P^((α−2)/(α−1)) {{src:newman-2005}}. With α = 2.1 the top 20% hold about 86%; an exact 80/20 split corresponds to α ≈ 2.16; with α = 3 the top 20% hold about 45%.",
        "**The original observation.** Vilfredo Pareto plotted cumulative income distributions for several countries and cities on double-logarithmic paper, found roughly straight lines with similar slopes and proposed a law of income distribution {{src:persky-1992}}. Laws of UX gives the popular version: Pareto noticed that 80% of Italy's land was owned by 20% of the population {{src:laws-of-ux}}.",
        "**Not every data set is a power law.** Detecting power laws is difficult because the largest, rarest cases fluctuate a lot. Common methods such as least-squares fitting on log-log plots can give badly wrong estimates and say nothing about whether the data follow a power law at all. Of 24 data sets that had been claimed to follow power laws, some were consistent with one and others were not {{src:clauset-shalizi-newman-2009}}.",
        "**Concentration in software.** In a study of two releases of a large commercial system, a small number of modules contained most faults found before release, and a very small number contained most faults found in operation. The modules most fault-prone before release were among the least fault-prone afterwards {{src:fenton-ohlsson-2000}}. Concentration can be real yet shift over time.",
        "**Design changes the distribution.** At a retailer selling the same products at the same prices online and offline, online sales were significantly less concentrated, and use of search and recommendation tools was associated with a larger share for niche products {{src:brynjolfsson-hu-simester-2011}}. Interfaces do not only reveal a distribution; they can shape it.",
      ],
      howItWorks: [
        "**Skewed distributions put most of the total in a few items.** The smaller the power-law exponent (closer to 2), the more top-heavy the distribution {{src:newman-2005}}.",
        "**Sorting makes the skew visible.** A Pareto diagram ranks causes by frequency so the few large ones are seen first; it is less informative when frequencies are almost uniform {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
        "**Effort follows the ranking.** The managerial method classifies items, differentiates them and allocates resources accordingly {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
      ],
      implementation: [
        "**Rank findings before fixing.** For usability-test findings, support tickets or defects, count occurrences per cause, sort them and plot the cumulative share. Fix the causes at the top first, and say how concentrated the data actually are rather than assuming 80/20 {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
        "**Weight frequency by severity.** A rare problem that blocks a critical task can matter more than a frequent cosmetic one. Rank by frequency × impact, not frequency alone.",
        "**Re-measure after each release.** Fault-prone areas can change between releases {{src:fenton-ohlsson-2000}}; rebuild the chart with current data.",
        "**Do not cut the tail by default.** Rarely used features may be essential to a small group, such as accessibility settings or administrator tools. Before removing them, check who relies on them and what it costs them to lose them.",
        "**Remember that design shapes usage.** Navigation, search and recommendations affect which items get used {{src:brynjolfsson-hu-simester-2011}}. Low usage of a feature can reflect poor findability rather than low value.",
      ],
      scenarios: [
        "After a round of usability tests, a team logs 46 issues. Sorting them by how many participants hit each one shows that 6 issues account for about two-thirds of all occurrences. The team fixes those first and records the actual split in the report.",
        "A product manager proposes removing the 80% of features that 'only 20% of users use'. Analysis shows that several low-use features are used by every administrator and by users of assistive technology. The team removes two features after interviews and keeps the rest.",
        "Support tickets are spread almost evenly over 30 topics. The chart is nearly flat, so instead of chasing 'the vital few', the team looks for a shared root cause, such as unclear error messages, across topics.",
      ],
    },
    advanced: {
      explanation: [
        "**From rule of thumb to model.** The principle becomes testable once a distribution is specified. Under a power law with α > 2 the top share is a closed-form function of the exponent; for α ≤ 2 the mean diverges and the share held by the top depends on the largest sample {{src:newman-2005}}. Saying '80/20' without data asserts a particular exponent without evidence.",
        "**Estimation pitfalls.** Exponents fitted by least squares on log-log plots can be substantially inaccurate, and a straight-looking plot does not show that the data follow a power law. Maximum-likelihood fitting with goodness-of-fit tests and comparison against alternative distributions is the defensible approach {{src:clauset-shalizi-newman-2009}}.",
        "**Concentration is not stable.** In software faults, the modules that dominated before release were not those that dominated in operation {{src:fenton-ohlsson-2000}}. In retail, the channel and its search tools changed sales concentration for the same catalogue {{src:brynjolfsson-hu-simester-2011}}. A Pareto ranking describes one data set at one time.",
        "**What the UX literature claims.** Practitioner collections present the principle with takeaways such as focusing effort on what brings the largest benefits to most users {{src:laws-of-ux}}. No cited source measures an 80/20 split in usability problems or feature use; such claims should be checked against one's own data.",
      ],
      evidence: [
        "Mathematics: under a power law with α > 2, the top fraction P holds W = P^((α−2)/(α−1)) of the total; α = 2.1 gives about 86% for the top 20% {{src:newman-2005}}.",
        "Origin: Pareto's log-log plots of income distributions and his proposed law {{src:persky-1992}}.",
        "Empirical tests: of 24 data sets conjectured to follow power laws, some were consistent and others were ruled out {{src:clauset-shalizi-newman-2009}}.",
        "Software: a small number of modules contained most faults, but the concentrated modules differed before and after release {{src:fenton-ohlsson-2000}}.",
        "Retail: the online channel had significantly less concentrated sales, associated with search and recommendation use {{src:brynjolfsson-hu-simester-2011}}.",
      ],
      debates: [
        "**Universal pattern or selective reporting?** Many claimed power laws do not survive rigorous tests {{src:clauset-shalizi-newman-2009}}.",
        "**Head or tail?** Focusing on the vital few competes with evidence that tools can shift demand toward the tail {{src:brynjolfsson-hu-simester-2011}}.",
        "**Is prioritising by frequency enough?** Pareto diagrams rank by frequency; when frequencies are near uniform the method gives little guidance {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
      ],
      alternativeModels: [
        "**Power-law (Pareto) distribution** with a measured exponent {{src:newman-2005}}.",
        "**Other heavy-tailed distributions** that can fit claimed power-law data as well or better {{src:clauset-shalizi-newman-2009}}.",
        "**ABC classification** into three priority groups rather than a single 80/20 cut {{src:grosfeld-nir-ronen-kozlovsky-2007}}.",
      ],
    },
  },

  origin: {
    contributors: ["Vilfredo Pareto"],
    period: "Late 19th century (income distributions); later popularised as the 80/20 rule",
    problem: "Pareto sought a regularity in how income is distributed across a population.",
    narrative: [
      "Pareto plotted cumulative income distributions on double-logarithmic paper, saw roughly straight lines with similar slopes and asserted a law of income distribution; the law was later attacked and defended {{src:persky-1992}}.",
      "Power-law (Pareto) distributions were later identified in many domains, and the 80/20 split was shown to be one case of the general relationship between exponent and concentration {{src:newman-2005}}.",
      "UX writing adopted the principle as a prioritisation rule {{src:laws-of-ux}}.",
    ],
    attributionNote: "The popular story that Pareto observed 80% of Italy's land owned by 20% of people is repeated in Laws of UX but was not confirmed in the sources read here; Persky's abstract describes income distributions. Who first called it the 'Pareto principle' is not established in the sources cited.",
  },

  application: {
    summary: [
      "The Pareto principle is useful as a prompt to rank and measure, not as a ratio to assume. In UX it supports prioritising findings and fixes, while warning against cutting rarely used features without checking who depends on them.",
    ],
    web: [
      "Analytics: chart page views, errors or search queries by cause and report the actual concentration.",
      "Discovery: search and recommendations can change which items get used {{src:brynjolfsson-hu-simester-2011}}; judge low-use features with that in mind.",
    ],
    mobile: [
      "Crash and error reports: rank by occurrence and affected users, and rebuild the ranking each release {{src:fenton-ohlsson-2000}}.",
    ],
    enterprise: [
      "Support and onboarding: the most common requests point to the first fixes or help content; rare requests from administrators may still be critical.",
    ],
    services: [
      "Service blueprints: identify the few touchpoints that generate most failures or complaints, then check whether the rest share a root cause.",
    ],
    steps: [
      "Collect counts per cause (issue, ticket topic, defect, feature).",
      "Sort and chart them with a cumulative-share line.",
      "Report the actual split; do not assume 80/20.",
      "Weight by severity and by who is affected.",
      "Act on the top causes; check the tail for critical, low-frequency needs.",
      "Re-measure after changes.",
    ],
  },

  whenToUse: [
    "When prioritising usability findings, defects, support topics or analytics events.",
    "When explaining why a few causes deserve attention first.",
    "When deciding where to invest limited design or engineering time.",
  ],
  whenNotToUse: [
    "Do not quote 80/20 as a fact about your product without measuring it.",
    "Do not remove low-use features without checking who depends on them and why usage is low.",
    "Do not fit a power law by eye or by least squares on a log-log plot and treat the result as established {{src:clauset-shalizi-newman-2009}}.",
  ],
  advantages: [
    "Turns a vague backlog into a ranked, visual priority list.",
    "Connects to a calculable model of concentration.",
    "Encourages measuring before deciding.",
  ],
  limitations: [
    "The 80/20 ratio is arbitrary; actual splits vary widely {{src:newman-2005}}.",
    "Many data sets claimed to be power laws are not {{src:clauset-shalizi-newman-2009}}.",
    "Frequency rankings ignore severity and who is affected.",
    "Concentration can shift over time and with design {{src:fenton-ohlsson-2000}} {{src:brynjolfsson-hu-simester-2011}}.",
    "No cited source measures 80/20 splits in usability problems or feature use; most sources were read at abstract level.",
  ],
  misconceptions: [
    {
      myth: "It is always 80/20.",
      reality: "The split depends on the distribution; under a power law the top 20% can hold 86% with α = 2.1 or about 45% with α = 3 {{src:newman-2005}}.",
    },
    {
      myth: "The 80 and the 20 must add up to 100.",
      reality: "They describe different things, a share of causes and a share of effects, so any pair is possible.",
    },
    {
      myth: "The 80% of rarely used features can be removed.",
      reality: "Low use can reflect findability rather than value {{src:brynjolfsson-hu-simester-2011}}, and rare features may be essential to some users.",
    },
    {
      myth: "Pareto discovered the 80/20 rule by studying land ownership.",
      reality: "That popular story is not confirmed in the sources read here; Pareto's documented work concerned income distributions {{src:persky-1992}}.",
    },
  ],

  relations: [
    { target: "power-law-of-practice", type: "contrasts-with", note: "Despite the shared 'power law' name, the power law of practice describes how task time falls with practice, not how a total is distributed across causes." },
    { target: "usability-testing", type: "applied-in", note: "Ranking test findings by frequency and severity is a common use of Pareto analysis." },
    { target: "heuristic-evaluation", type: "applied-in", note: "Findings from several evaluators can be ranked by frequency and severity to decide what to fix first." },
    { target: "availability-heuristic", type: "contrasts-with", note: "Vivid, memorable issues can seem more common than they are; counting and ranking corrects for this." },
  ],

  exercises: [
    {
      id: "pareto-principle-ex-chart",
      kind: "calculation",
      level: "beginner",
      title: "Build a Pareto chart",
      prompt: [
        "Ticket counts by topic: Login 120, Billing 85, Export 40, Notifications 25, Search 15, Profile 10, Other 5.",
        "Sort the topics, compute the cumulative share and state what share of tickets the top two topics account for. Is this an 80/20 split?",
      ],
      deliverable: "A sorted table with cumulative percentages and a one-sentence conclusion.",
      criteria: ["Sorts correctly", "Computes cumulative shares (top two = 205 of 300, about 68%)", "Reports the actual split rather than assuming 80/20"],
    },
    {
      id: "pareto-principle-ex-tail",
      kind: "scenario",
      level: "intermediate",
      title: "Decide what to do with the tail",
      prompt: [
        "Usage data show that 30 of 40 settings are used by fewer than 5% of users. A stakeholder wants to remove them.",
        "Plan how you would decide which to keep, merge or remove, including who you would talk to and what you would measure.",
      ],
      deliverable: "A short decision plan.",
      criteria: ["Checks who uses low-use settings", "Considers findability as a cause of low use", "Considers accessibility and admin needs", "Defines a reversible rollout"],
    },
    {
      id: "pareto-principle-ex-exponent",
      kind: "calculation",
      level: "advanced",
      title: "From exponent to split",
      prompt: [
        "Using W = P^((α−2)/(α−1)), calculate the share held by the top 20% for α = 2.1, 2.5 and 3. Then find α for an exact 80/20 split.",
        "Explain what your results mean for anyone who quotes '80/20' without data, and why fitting α from a log-log plot by least squares is risky.",
      ],
      deliverable: "Three shares, one exponent and a short explanation.",
      criteria: ["Top 20% ≈ 86%, 58% and 45%", "α ≈ 2.16 for 80/20", "Explains that the split depends on the exponent", "Mentions maximum-likelihood fitting and goodness-of-fit testing"],
    },
  ],

  quiz: [
    {
      id: "pareto-principle-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does the Pareto principle claim?",
      options: [
        { text: "A small share of causes often produces a large share of effects.", correct: true, explanation: "That is the rule of thumb; 80/20 is a label." },
        { text: "Exactly 80% of effects always come from exactly 20% of causes.", correct: false, explanation: "The split varies; 80/20 is a shorthand." },
        { text: "Effects are spread evenly across causes.", correct: false, explanation: "That is the opposite." },
        { text: "The 20% of features that are least used should be removed.", correct: false, explanation: "That is a misuse." },
      ],
      explanation: "It is a prompt to look for concentration, not a constant.",
    },
    {
      id: "pareto-principle-q-flat",
      kind: "scenario",
      level: "intermediate",
      prompt: "Your Pareto chart of usability issues is almost flat: every issue occurs about equally often. What should you conclude?",
      options: [
        { text: "No small group of causes dominates; look for shared root causes or rank by severity instead.", correct: true, explanation: "Pareto diagrams are less informative when frequencies are nearly uniform." },
        { text: "Fix the first 20% of issues; they must cause 80% of problems.", correct: false, explanation: "The data show they do not." },
        { text: "The chart must be wrong.", correct: false, explanation: "Flat distributions occur." },
        { text: "Collect data until it becomes 80/20.", correct: false, explanation: "That is looking for a preferred answer." },
      ],
      explanation: "Report the distribution you have.",
    },
    {
      id: "pareto-principle-q-exponent",
      kind: "formula",
      level: "advanced",
      prompt: "Under a power law with exponent α = 3, about what share does the top 20% hold, using W = P^((α−2)/(α−1))?",
      options: [
        { text: "About 45%.", correct: true, explanation: "0.2^(1/2) ≈ 0.447." },
        { text: "About 80%.", correct: false, explanation: "That needs α ≈ 2.16." },
        { text: "About 20%.", correct: false, explanation: "That would mean no concentration." },
        { text: "About 86%.", correct: false, explanation: "That is the value for α = 2.1." },
      ],
      explanation: "The larger the exponent, the less top-heavy the distribution.",
    },
    {
      id: "pareto-principle-q-tail",
      kind: "critique",
      level: "advanced",
      prompt: "A team cites the Pareto principle to justify removing a low-use export feature. Which response is strongest?",
      options: [
        { text: "Check who relies on it and whether low use reflects poor findability before deciding.", correct: true, explanation: "Design affects usage, and rare features can be critical." },
        { text: "Agree: low use proves low value.", correct: false, explanation: "Usage depends on discoverability as well as value." },
        { text: "Keep every feature forever.", correct: false, explanation: "Removal can be right after checking." },
        { text: "Remove it, since 80/20 is a law.", correct: false, explanation: "It is a rule of thumb, not a law." },
      ],
      explanation: "Use the principle to prioritise, not to skip checking.",
    },
  ],

  flashcards: [
    { id: "pareto-principle-fc-1", front: "Pareto principle", back: "A rule of thumb: a small share of causes often accounts for a large share of effects. 80/20 is a label, not a constant." },
    { id: "pareto-principle-fc-2", front: "Top share under a power law (Newman 2005)", back: "W = P^((α−2)/(α−1)) for α > 2; α = 2.1 gives ~86% for the top 20%; 80/20 needs α ≈ 2.16." },
    { id: "pareto-principle-fc-3", front: "Pareto chart", back: "Causes sorted from largest to smallest with a cumulative-share line; uninformative when frequencies are nearly equal." },
    { id: "pareto-principle-fc-4", front: "Clauset, Shalizi & Newman 2009", back: "Least-squares fits on log-log plots are unreliable; many claimed power laws fail goodness-of-fit tests." },
    { id: "pareto-principle-fc-5", front: "Long tail and search", back: "Search and recommendation tools were associated with less concentrated sales (Brynjolfsson, Hu & Simester 2011)." },
  ],

  references: [
    { source: "newman-2005", role: "primary", note: "Power-law concentration and the 80/20 rule; full text read 2026-12-14 (arXiv preprint)." },
    { source: "persky-1992", role: "explanatory", note: "History of Pareto's law; abstract read 2026-12-14." },
    { source: "clauset-shalizi-newman-2009", role: "primary", note: "Testing power laws in data; abstract read 2026-12-14." },
    { source: "fenton-ohlsson-2000", role: "primary", note: "Fault concentration in software modules; abstract read 2026-12-14." },
    { source: "grosfeld-nir-ronen-kozlovsky-2007", role: "explanatory", note: "Pareto managerial method and its limits; abstract read 2026-12-14." },
    { source: "brynjolfsson-hu-simester-2011", role: "primary", note: "Search costs and sales concentration; abstract read 2026-12-14." },
    { source: "laws-of-ux", role: "further", note: "Popular UX statement and origin story; page read 2026-12-14." },
  ],
  evidence: "practitioner-recommendation",
  evidenceNote:
    "Established: under a power-law distribution the share held by the top fraction follows from the exponent, and 80/20 is one case among many. Qualified: many data sets claimed to follow power laws do not, and concentration can change over time and with design. Practitioner: the UX rule to focus effort on the few causes with most effect is a recommendation; no cited source measures 80/20 splits in usability problems or feature use. Most sources were read at abstract level; Newman 2005 was read in full.",

  status: "published",
  quality: {
    classification: true,
    explanation: true,
    research: true,
    beginner: true,
    professional: true,
    examples: true,
    limitations: true,
    relationships: true,
    sources: true,
    activities: true,
  },
  lastVerifiedAt: "2026-12-14",
});
