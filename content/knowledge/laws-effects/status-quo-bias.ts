import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "status-quo-bias",
  slug: "status-quo-bias",
  title: "Status Quo Bias",
  alternateNames: ["Status quo effect", "Preference for the current state", "Status quo preservation"],
  summary:
    "People tend to stay with the current option more than its merits explain. The bias replicates in several decision scenarios, but staying is often reasonable because switching has real costs. Diagnose why people stay before calling it bias, and never use it to trap people.",
  definition:
    "**Status quo bias** is a preference to stick with, or continue, a previously chosen or current option {{src:xiao-et-al-2021}}. Samuelson and Zeckhauser introduced the term and gave the first experimental demonstration {{src:samuelson-zeckhauser-1988}}; a pre-registered replication supported the bias in three of four of their scenarios {{src:xiao-et-al-2021}}. Research groups its causes as rational decision making, cognitive misperception and psychological commitment {{src:godefroid-plattfaut-niehaves-2022}}. Real switching costs can make staying reasonable, as in resistance to a new information system {{src:kim-kankanhalli-2009}}; staying is a bias only when it exceeds what such costs justify.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["status quo bias", "switching costs", "inertia", "decision avoidance", "regret", "change management", "migration", "loss aversion"],
  difficulty: "intermediate",
  disciplines: ["Behavioural economics", "Social psychology", "Information systems", "Product design", "Change management"],
  learningObjectives: [
    "Define status quo bias and distinguish it from the default effect, mere exposure and rational continuity.",
    "Explain the three families of causes (rational decision making, cognitive misperception, psychological commitment) and why only part of staying is bias.",
    "Interpret the replication and meta-analytic evidence, including where the bias did not appear and its link to reduced regret.",
    "Design product changes and migrations that respect reasonable reasons to stay while removing unnecessary switching costs.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "Imagine being offered the same choice twice: once as a fresh choice between two plans, and once with one plan described as the one you already have. People choose the 'current' plan more often in the second version, even though the plans are identical. That tendency is **status quo bias** {{src:xiao-et-al-2021}}.",
        "Staying is not always a mistake. Changing a bank, a tool or a workflow takes time, carries risk and means learning something new. Those are good reasons to stay {{src:kim-kankanhalli-2009}}. Status quo bias is the extra pull toward the current option beyond what those costs justify.",
        "Part of the pull is emotional. People tend to feel worse about a bad outcome they caused by changing than one that followed from leaving things as they were; a meta-analysis found that keeping the status quo reliably reduced regret {{src:han-quadflieg-ludwig-2023}}. People can also treat the fact that something exists, and has existed for a long time, as a sign that it is good {{src:eidelman-crandall-2012}}.",
      ],
      analogy:
        "Staying with your phone contract even though a cheaper one exists. Part of it may be sensible: the hassle of porting your number and the risk of worse coverage. Part may be the feeling that changing is riskier than it is. The bias is the second part.",
      everydayExamples: [
        "Keeping the same pension allocation for years without reviewing it.",
        "Preferring the old version of an app after a redesign, before trying the new one.",
        "Renewing an insurance policy rather than comparing alternatives.",
        "Teams resisting a new enterprise tool when the old one 'works well enough'.",
      ],
      vocabulary: [
        { term: "Status quo bias", meaning: "A preference for the current option beyond what its merits and the costs of switching justify." },
        { term: "Switching costs", meaning: "The real time, money, effort and risk involved in changing; a rational reason to stay." },
        { term: "Rational continuity", meaning: "Staying because switching costs or uncertainty genuinely outweigh the benefits; not a bias." },
        { term: "Decision avoidance", meaning: "Not making an active choice: staying, deferring, delegating or doing nothing." },
        { term: "Regret", meaning: "The negative feeling after a bad outcome, often stronger when the outcome followed an active change." },
        { term: "Default effect", meaning: "The tendency to accept a pre-set option someone designated; related but not identical." },
      ],
    },
    intermediate: {
      explanation: [
        "**The replication.** Xiao and colleagues ran two pre-registered experiments (n = 311 and n = 316) repeating four scenarios from Samuelson and Zeckhauser {{src:xiao-et-al-2021}}. Describing one option as the current state shifted choices toward it in budget allocation, investment portfolios and college jobs, but not in a scenario about choosing a wagon colour {{src:xiao-et-al-2021}}. The bias is robust in some decisions and absent in others.",
        "**Three families of causes.** A literature review organised research on the bias along three aspects: rational decision making, cognitive misperception and psychological commitment, and identified four measurement approaches and 13 countermeasures {{src:godefroid-plattfaut-niehaves-2022}}. Rational decision making covers real costs and risks of changing, such as switching costs {{src:kim-kankanhalli-2009}}. Cognitive misperception includes losses looming larger than gains, the link drawn by Kahneman, Knetsch and Thaler between status quo bias and loss aversion {{src:kahneman-knetsch-thaler-1991}}. Psychological commitment covers attachment to past choices and social influences.",
        "**Evidence from information systems.** In a study of user resistance before an enterprise system rollout, switching costs played the central role in increasing resistance, and they mediated the effects of colleagues' opinions and users' self-efficacy for change; perceived value and organisational support reduced resistance {{src:kim-kankanhalli-2009}}. This is one survey-based model in one organisation, but it is closer to software than most of the evidence.",
        "**Related but different concepts.** The [[default-effect|default effect]] concerns an option someone designated; status quo bias concerns the current state, though they overlap when a default feels like the status quo. The [[mere-exposure-effect|mere exposure effect]] concerns liking from repetition, one of several mechanisms proposed for preferring the familiar {{src:eidelman-crandall-2012}}. [[decision-fatigue|Decision fatigue]] describes a shift toward easier options, including staying, after many decisions.",
      ],
      howItWorks: [
        "A choice is framed with one option as the current state, explicitly or because the person already has it {{src:xiao-et-al-2021}}.",
        "Real switching costs make staying reasonable up to a point {{src:kim-kankanhalli-2009}}.",
        "Losses from changing can weigh more than equal gains, and existence and longevity can be taken as signs of goodness {{src:kahneman-knetsch-thaler-1991}} {{src:eidelman-crandall-2012}}.",
        "Staying can reduce anticipated regret, which makes it emotionally attractive {{src:han-quadflieg-ludwig-2023}}.",
        "The result is a pull toward the current option beyond what its merits and costs justify, in some decisions but not all {{src:xiao-et-al-2021}}.",
      ],
      implementation: [
        "Before labelling resistance as bias, list the real switching costs: data migration, retraining, lost customisation, risk of failure. Remove or reduce them where possible (design interpretation, supported by the IS study's emphasis on switching costs {{src:kim-kankanhalli-2009}}).",
        "Show the concrete value of changing and provide support for change, which reduced resistance in the IS study {{src:kim-kankanhalli-2009}}.",
        "Make change reversible: trials, side-by-side modes and easy rollback reduce the risk that makes staying attractive (design interpretation).",
        "Never exploit the bias to keep people in options that no longer serve them, such as hard-to-cancel subscriptions or auto-renewals people did not understand.",
      ],
      scenarios: [
        "Illustrative scenario: a company migrates staff from an old ticketing tool to a new one. Early surveys show strong preference for the old tool. Instead of dismissing it as bias, the team lists switching costs, migrates saved views and shortcuts, runs both tools in parallel for a month and assigns change champions, then measures task time and errors in both.",
        "Illustrative scenario: a savings app wants users to review an outdated allocation. It shows the current allocation, a suggested one and the projected difference, makes the change one tap with an undo, and does not pre-select the new allocation for people.",
        "Illustrative scenario: a subscription renews automatically. The team sends a clear reminder before renewal with the price, a one-click cancel and a comparison of plans, so continuing is an informed choice rather than inertia.",
      ],
    },
    advanced: {
      explanation: [
        "**Status quo bias as decision avoidance.** Anderson treats status quo bias as one of several forms of decision avoidance, alongside omission bias, inaction inertia and choice deferral, and argues that they arise from both reason and emotion, including anticipated regret {{src:anderson-2003}}. A meta-analysis of 59 effects from 13 papers tested whether avoidance reduces regret: overall the trend was not significant (Hedges' g = −0.23, p = .063), but status quo preservation reduced regret reliably (g = −0.45, p = .006) {{src:han-quadflieg-ludwig-2023}}. When the same choice had previously led to a bad outcome, choosing the avoidance option increased regret {{src:han-quadflieg-ludwig-2023}}.",
        "**Existence and longevity.** Eidelman and Crandall argue that, beyond rational explanations and mechanisms such as loss aversion, regret avoidance, repeated exposure and rationalisation, people treat existence as a prima facie case for goodness, and longevity strengthens the preference; these heuristics form barriers to change {{src:eidelman-crandall-2012}}.",
        "**Measurement and boundaries.** The bias did not appear in every replicated scenario {{src:xiao-et-al-2021}}, and research uses several measurement approaches {{src:godefroid-plattfaut-niehaves-2022}}. Separating rational continuity from bias requires measuring switching costs and benefits, which most product data cannot do on its own. Claims that a specific product decision shows status quo bias need that separation.",
      ],
      evidence: [
        "Pre-registered replication: support in three of four scenarios, none for wagon colour {{src:xiao-et-al-2021}}. Read in full.",
        "Original demonstration {{src:samuelson-zeckhauser-1988}}. Not read; described via the replication.",
        "Link to loss aversion and the endowment effect {{src:kahneman-knetsch-thaler-1991}}. Opening only.",
        "Decision avoidance from reason and emotion {{src:anderson-2003}}. Abstract only.",
        "Existence and longevity as signs of goodness {{src:eidelman-crandall-2012}}. Abstract only.",
        "IS resistance: switching costs central; value and support reduce resistance {{src:kim-kankanhalli-2009}}. Abstract only.",
        "Review of measurement approaches and countermeasures {{src:godefroid-plattfaut-niehaves-2022}}. Abstract only.",
        "Meta-analysis: status quo preservation reliably reduced regret {{src:han-quadflieg-ludwig-2023}}. Read in full.",
      ],
      debates: [
        "**Bias or reason?** Much staying reflects real switching costs {{src:kim-kankanhalli-2009}}; the bias is the remainder, which is hard to measure in practice, and research uses several measurement approaches {{src:godefroid-plattfaut-niehaves-2022}}.",
        "**How general is it?** It replicated in three of four scenarios but not in all {{src:xiao-et-al-2021}}.",
        "**Which mechanism?** Loss aversion {{src:kahneman-knetsch-thaler-1991}}, regret {{src:han-quadflieg-ludwig-2023}}, and existence and longevity {{src:eidelman-crandall-2012}} are all proposed; they may combine.",
      ],
      alternativeModels: [
        "**Rational continuity**: switching costs make staying the right choice {{src:kim-kankanhalli-2009}}.",
        "**Loss aversion**: losses from changing weigh more than equal gains {{src:kahneman-knetsch-thaler-1991}}.",
        "**Regret avoidance**: staying protects against regret for an active change {{src:han-quadflieg-ludwig-2023}}.",
        "**Existence bias**: what exists, and has existed longer, is assumed good {{src:eidelman-crandall-2012}}.",
      ],
    },
  },

  formulas: [],

  origin: {
    contributors: ["W. Samuelson", "R. Zeckhauser", "D. Kahneman", "J. L. Knetsch", "R. H. Thaler", "C. J. Anderson", "S. Eidelman", "C. S. Crandall", "Q. Xiao", "G. Feldman"],
    period: "Proposed 1988; replicated 2021; meta-analysis of regret 2023",
    problem: "Why people stay with the current option more than its merits explain, and when staying is a bias rather than a reasonable choice.",
    narrative: [
      "Samuelson and Zeckhauser introduced the term with experiments and field evidence {{src:samuelson-zeckhauser-1988}}; Kahneman, Knetsch and Thaler connected it to loss aversion and the endowment effect {{src:kahneman-knetsch-thaler-1991}}; Anderson placed it among forms of decision avoidance {{src:anderson-2003}}; Eidelman and Crandall added existence and longevity {{src:eidelman-crandall-2012}}.",
      "Applied work examined resistance to new information systems {{src:kim-kankanhalli-2009}} and measurement and countermeasures {{src:godefroid-plattfaut-niehaves-2022}}; a pre-registered replication {{src:xiao-et-al-2021}} and a meta-analysis of regret {{src:han-quadflieg-ludwig-2023}} followed.",
    ],
    attributionNote:
      "Xiao et al. (2021) and Han et al. (2023) were read in full. Samuelson and Zeckhauser (1988) was not read and is described via the replication; Kahneman et al. (1991) only its opening; the others as abstracts. Contributors are authors of the cited sources, not a complete history.",
  },

  application: {
    summary: [
      "Use the bias to anticipate resistance to change and to design changes that are worth making and easy to undo. Start by diagnosing reasons to stay: many are rational. Remove unnecessary switching costs, show concrete value and support the change. Never use the bias to keep people in options that no longer serve them. UX applications are informed design interpretations, except where the IS study is cited.",
    ],
    web: [
      "Redesigns: offer a preview or side-by-side period and a way back, and measure performance as well as preference (interpretation).",
    ],
    mobile: [
      "Settings and plans: present the current option alongside alternatives with concrete differences; do not pre-select a change for people (interpretation).",
    ],
    enterprise: [
      "System migrations: reduce switching costs (data, views, shortcuts), show value and provide organisational support, which reduced resistance in one IS study {{src:kim-kankanhalli-2009}}.",
    ],
    services: [
      "Renewals and subscriptions: remind before renewal with price and an easy cancel, so continuing is informed rather than inertia (interpretation).",
    ],
    steps: [
      "Identify which option is the status quo for the person.",
      "List rational reasons to stay: switching costs, uncertainty, risk.",
      "Remove or reduce the costs that are not necessary.",
      "Show the concrete value of changing, and support people through it.",
      "Make change reversible.",
      "Treat remaining resistance as information, and do not exploit inertia.",
    ],
  },

  whenToUse: [
    "Planning migrations, redesigns and changes to existing behaviour.",
    "Diagnosing why people do not adopt a better option.",
    "Reviewing renewals, subscriptions and defaults for informed choice.",
  ],
  whenNotToUse: [
    "To dismiss users' reasons for preferring the current system without examining switching costs {{src:kim-kankanhalli-2009}}.",
    "To design hard-to-cancel subscriptions or unexplained auto-renewals.",
    "As proof that people will always stay; the bias did not appear in every scenario {{src:xiao-et-al-2021}}.",
    "As a single explanation when rational continuity, loss aversion, regret and existence bias may all play a part.",
  ],
  advantages: [
    "Explains why even better options are often not adopted {{src:samuelson-zeckhauser-1988}}.",
    "Replicated in pre-registered experiments {{src:xiao-et-al-2021}}.",
    "Points to actionable levers: switching costs, value and support {{src:kim-kankanhalli-2009}}.",
  ],
  limitations: [
    "Not found in every decision scenario {{src:xiao-et-al-2021}}.",
    "Hard to separate from rational continuity without measuring costs and benefits {{src:godefroid-plattfaut-niehaves-2022}}.",
    "Mechanisms are several and debated.",
    "Software evidence is limited to a survey-based IS model in one organisation {{src:kim-kankanhalli-2009}}.",
    "The original article was not read; several sources were read as abstracts.",
  ],
  misconceptions: [
    {
      myth: "Any preference for the current option is a bias.",
      reality: "Switching costs can make staying the right choice {{src:kim-kankanhalli-2009}}; the bias is the pull beyond what those justify.",
    },
    {
      myth: "Status quo bias is the same as the default effect.",
      reality: "Defaults are designated options; the status quo is the current state. They overlap when a default feels like the status quo.",
    },
    {
      myth: "People always stick with what they have.",
      reality: "The bias replicated in three of four scenarios, not all {{src:xiao-et-al-2021}}.",
    },
    {
      myth: "Resistance to a new system is just bias to be overcome.",
      reality: "In one IS study, switching costs were central, and value and support reduced resistance {{src:kim-kankanhalli-2009}}.",
    },
  ],

  relations: [
    { target: "default-effect", type: "contrasts-with", note: "Defaults are options someone designated; status quo bias concerns the current state. They overlap when a default feels like the status quo." },
    { target: "mere-exposure-effect", type: "contrasts-with", note: "Repeated exposure can raise liking for the familiar; status quo bias is a preference for the current option with several proposed causes, of which exposure is one." },
    { target: "decision-fatigue", type: "related-to", note: "Staying with the status quo is one of the less effortful choices decision fatigue describes." },
    { target: "choice-overload", type: "related-to", note: "Difficult choices can lead people to avoid deciding, which often means keeping the status quo." },
    { target: "jakobs-law", type: "related-to", note: "Users' preference for familiar conventions partly reflects real switching costs of learning new patterns." },
    { target: "sunk-cost-effect", type: "related-to", note: "Both favour continuing the current course; the sunk cost effect ties persistence specifically to past, unrecoverable investment." },
    { target: "user-control-and-freedom", type: "applied-in", note: "Undo, previews and easy rollback lower the risk of change, so staying is a choice rather than a trap (design interpretation)." },
  ],

  exercises: [
    {
      id: "status-quo-bias-ex-diagnose",
      kind: "scenario",
      level: "beginner",
      title: "Reason or bias?",
      prompt: [
        "For each case, list the rational reasons to stay and say what, if anything, might be bias.",
        "(a) A team keeps using a spreadsheet instead of a new project tool. (b) A customer renews the same insurance every year without comparing. (c) A user prefers the old app layout on the first day of a redesign.",
      ],
      deliverable: "A short table: case, rational reasons, possible bias.",
      criteria: [
        "Identifies real switching costs (migration, learning, risk)",
        "Separates them from preference beyond those costs",
        "Notes that the first-day preference may also reflect familiarity",
      ],
    },
    {
      id: "status-quo-bias-ex-replication",
      kind: "critique",
      level: "intermediate",
      title: "Read the replication",
      prompt: [
        "A slide says: 'Research proves people always prefer the status quo.' Using the pre-registered replication and the regret meta-analysis, write a correction.",
      ],
      deliverable: "A short written critique.",
      criteria: [
        "Notes support in three of four scenarios, not all",
        "Notes that status quo preservation reliably reduced regret, while the overall avoidance effect was not significant",
        "Avoids claiming a universal effect",
      ],
    },
    {
      id: "status-quo-bias-ex-migration",
      kind: "assignment",
      level: "advanced",
      title: "Plan an ethical migration",
      prompt: [
        "Plan the migration of a team from an old internal tool to a new one.",
        "List switching costs and how you will reduce each, how you will show value and support people, how change can be reversed, and how you will measure performance as well as preference. State what you will not do to push people to switch.",
      ],
      deliverable: "A one-page migration plan.",
      criteria: [
        "Addresses switching costs concretely",
        "Includes value, support and reversibility",
        "Measures performance and preference separately",
        "Rules out manipulative tactics",
      ],
    },
  ],

  quiz: [
    {
      id: "status-quo-bias-q-define",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which best describes status quo bias?",
      options: [
        { text: "A preference for the current option beyond what its merits and switching costs justify", correct: true, explanation: "Staying for real costs is rational; the bias is the extra pull." },
        { text: "Any decision to keep the current option", correct: false, explanation: "Staying can be rational." },
        { text: "Accepting a pre-selected option", correct: false, explanation: "That is the default effect." },
        { text: "Liking something more after seeing it often", correct: false, explanation: "That is the mere exposure effect." },
      ],
      explanation: "Separate reasons from bias.",
    },
    {
      id: "status-quo-bias-q-replication",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did the pre-registered replication of Samuelson and Zeckhauser find?",
      options: [
        { text: "Support in three of four scenarios, but not for wagon colour", correct: true, explanation: "Robust in some decisions, absent in others." },
        { text: "No support at all", correct: false, explanation: "Three scenarios were supported." },
        { text: "Support in every scenario", correct: false, explanation: "The wagon colour scenario was not supported." },
        { text: "That the bias only occurs in software", correct: false, explanation: "The scenarios were not about software." },
      ],
      explanation: "Replications show where an effect holds and where it does not.",
    },
    {
      id: "status-quo-bias-q-regret",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did the meta-analysis of decision avoidance and regret find about status quo preservation?",
      options: [
        { text: "It reliably reduced regret, while the overall effect of avoidance strategies was not significant", correct: true, explanation: "g = −0.45 for status quo preservation; overall g = −0.23, p = .063." },
        { text: "It increased regret in all cases", correct: false, explanation: "It increased regret only when the same choice had previously gone badly." },
        { text: "All avoidance strategies reliably reduced regret", correct: false, explanation: "Only status quo preservation did." },
        { text: "It had no relation to regret", correct: false, explanation: "It reliably reduced regret." },
      ],
      explanation: "Regret is one reason staying is emotionally attractive.",
    },
    {
      id: "status-quo-bias-q-is",
      kind: "scenario",
      level: "advanced",
      prompt: "Staff resist a new enterprise system. Based on the IS study, what should the team focus on first?",
      options: [
        { text: "Reducing switching costs, showing value and providing support for change", correct: true, explanation: "Switching costs were central; value and support reduced resistance." },
        { text: "Removing the old system without notice", correct: false, explanation: "This ignores real costs and support." },
        { text: "Assuming staff are biased and ignoring their concerns", correct: false, explanation: "Many concerns are rational." },
        { text: "Pre-selecting the new system for everyone and hiding the old one", correct: false, explanation: "This exploits inertia rather than addressing it." },
      ],
      explanation: "Address reasons before labelling bias.",
    },
    {
      id: "status-quo-bias-q-ethics",
      kind: "critique",
      level: "advanced",
      prompt: "A team proposes making cancellation hard 'because users tend to stay anyway'. What is the best response?",
      options: [
        { text: "Reject it: exploiting inertia against users' interests is manipulative; make continuing an informed choice with easy cancellation", correct: true, explanation: "Respect autonomy and informed choice." },
        { text: "Approve it; status quo bias is natural", correct: false, explanation: "A natural tendency does not justify exploiting it." },
        { text: "Hide the cancel option only for new users", correct: false, explanation: "Still manipulative." },
        { text: "Add auto-renewal without reminders", correct: false, explanation: "This removes informed choice." },
      ],
      explanation: "Design for informed choice, not trapped users.",
    },
  ],

  flashcards: [
    { id: "status-quo-bias-fc-1", front: "Status quo bias", back: "A preference for the current option beyond what its merits and switching costs justify." },
    { id: "status-quo-bias-fc-2", front: "Three families of causes", back: "Rational decision making, cognitive misperception, psychological commitment (Godefroid et al., 2022)." },
    { id: "status-quo-bias-fc-3", front: "Replication (Xiao et al., 2021)", back: "Supported in 3 of 4 Samuelson & Zeckhauser scenarios; not for wagon colour." },
    { id: "status-quo-bias-fc-4", front: "Regret (Han et al., 2023)", back: "Status quo preservation reliably reduced regret (g = −0.45); the overall avoidance effect was not significant." },
  ],

  references: [
    { source: "xiao-et-al-2021", role: "primary", note: "Pre-registered replication; read in full." },
    { source: "samuelson-zeckhauser-1988", role: "primary", note: "Original article; not read, described via the replication." },
    { source: "kahneman-knetsch-thaler-1991", role: "explanatory", note: "Link to loss aversion and endowment; opening only." },
    { source: "anderson-2003", role: "explanatory", note: "Decision avoidance from reason and emotion; abstract only." },
    { source: "eidelman-crandall-2012", role: "explanatory", note: "Existence and longevity; abstract only." },
    { source: "kim-kankanhalli-2009", role: "primary", note: "IS resistance and switching costs; abstract only." },
    { source: "godefroid-plattfaut-niehaves-2022", role: "explanatory", note: "Review of measurement and countermeasures; abstract only." },
    { source: "han-quadflieg-ludwig-2023", role: "primary", note: "Meta-analysis of decision avoidance and regret; read in full." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: a preference for the current option in several decision scenarios, replicated in pre-registered experiments (read in full), though not in all; status quo preservation reliably reduces regret (meta-analysis, read in full). Qualified: much staying reflects rational switching costs and uncertainty, and the bias is the remainder. Debated: the relative roles of loss aversion, regret and existence bias. Limited: software evidence is one survey-based IS model (abstract). The original article was not read. UX applications are informed design interpretations unless the IS study is cited.",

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
  lastVerifiedAt: "2026-11-24",
});
