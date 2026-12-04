import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "decision-fatigue",
  slug: "decision-fatigue",
  title: "Decision Fatigue",
  alternateNames: ["Decision-making fatigue", "Fatigue from repeated decisions"],
  summary:
    "After many effortful decisions, people may shift toward easier choices: accepting defaults, deferring, or choosing the simplest option. The idea is plausible and widely cited, but the evidence is mixed, its best-known study is disputed, and the theory most often used to explain it failed a large replication.",
  definition:
    "**Decision fatigue** is 'the tendency towards making less effortful decisions as the cumulative mental burden of effortful decision-making increases' {{src:maier-et-al-2025}}. It describes an observed pattern, not a mechanism. In a 2025 systematic review of healthcare professionals, 82 studies were included and decision fatigue was supported in 45% of the quantitatively tested cases, with inconsistent definitions across studies {{src:maier-et-al-2025}}. The most common explanation, that self-control draws on a limited resource that decisions use up (ego depletion), was not supported by a large multilab replication {{src:hagger-et-al-2016}}.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["decision fatigue", "decision effort", "ego depletion", "defaults", "deferral", "breaks", "replication", "hungry judge"],
  difficulty: "intermediate",
  disciplines: ["Health psychology", "Behavioural economics", "Social psychology", "Product design", "Service design"],
  learningObjectives: [
    "Define decision fatigue as an observed tendency toward less effortful decisions, and distinguish it from choice overload, cognitive load, mental fatigue and ego depletion.",
    "Summarise the evidence, including the 2025 systematic review, and explain why a share of supported tests is not an effect size.",
    "Critique the parole-board study, explaining how case order and session timing could produce the pattern without fatigue.",
    "Design product flows and studies that reduce unnecessary decisions without assuming a fixed daily decision budget.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "Think of the end of a long day of choices: which supplier, which candidate, which email to answer first. By evening, some people find themselves picking whatever is easiest, accepting the suggested option or putting the decision off. **Decision fatigue** is the name for that pattern: a tendency toward less effortful decisions as effortful decisions pile up {{src:maier-et-al-2025}}.",
        "It is a description of behaviour, not an explanation. People may be tired, less motivated, short of time, or simply following a sensible rule of thumb late in a task. Studies do not agree on why the shift happens, or even on how to measure it {{src:maier-et-al-2025}}.",
        "The evidence is mixed. A review of studies of doctors and nurses found support in fewer than half of the tests {{src:maier-et-al-2025}}. A famous study of judges is disputed {{src:glockner-2016}}, and the 'limited willpower' theory behind many popular claims failed a large replication {{src:hagger-et-al-2016}}. Treat it as a possibility worth designing for, not a law.",
      ],
      analogy:
        "A shopper at the end of a long grocery trip who stops comparing prices and grabs the familiar brand. They may be tired, hungry, in a hurry or simply done; the shortcut alone does not tell you which.",
      everydayExamples: [
        "Accepting the default settings after a long sign-up flow with many choices.",
        "Postponing a decision about insurance after a day of work decisions.",
        "Choosing the first acceptable option late in a long online comparison.",
        "Approving routine requests more quickly at the end of a shift.",
      ],
      vocabulary: [
        { term: "Decision fatigue", meaning: "A tendency toward less effortful decisions as effortful decisions accumulate; a description, not a mechanism." },
        { term: "Choice overload", meaning: "Difficulty or dissatisfaction caused by too many options in a single decision." },
        { term: "Cognitive load", meaning: "The demand a task places on working memory at a given moment." },
        { term: "Mental fatigue", meaning: "A state of tiredness after sustained mental effort; one possible contributor, not the same as decision fatigue." },
        { term: "Ego depletion", meaning: "A contested theory that self-control draws on a limited resource; one proposed explanation." },
        { term: "Deferral", meaning: "Postponing or avoiding a decision; one form of a less effortful choice." },
      ],
    },
    intermediate: {
      explanation: [
        "**What the review found.** Maier and colleagues screened 14,740 records and included 82 studies of healthcare professionals (72 quantitative) {{src:maier-et-al-2025}}. Decision fatigue was supported in 45% of quantitatively tested cases. That figure is a share of tests, not an effect size: it says nothing about how large any change was, and tests differed in design and measures. The authors found that definitions and measures were inconsistent and call for clearer definitions {{src:maier-et-al-2025}}.",
        "**The parole-board study.** Danziger, Levav and Avnaim-Pesso reported that the share of favourable parole rulings fell from about 65% to nearly zero within each session and returned to about 65% after a food break, and interpreted it as judges defaulting to the status quo {{src:danziger-levav-avnaim-pesso-2011}}. Glöckner re-examined the 1,112 rulings. He reports Weinshall-Margel and Shapard's critique that case order was not random, for example prisoners without legal representation tended to come last, and notes that the original authors' reply controlled for representation {{src:glockner-2016}}.",
        "**A simpler explanation.** Favourable rulings took longer on average (7.37 versus 5.21 minutes). Glöckner's simulations show that if judges end a session at a time limit rather than after a set number of cases, longer favourable cases are less likely to fit before the break, producing a declining pattern with no fatigue at all {{src:glockner-2016}}. This explains much but not all of the reported effect; he concludes that its magnitude is overestimated {{src:glockner-2016}}.",
        "**Related but different concepts.** [[choice-overload|Choice overload]] concerns too many options in one decision; decision fatigue concerns many decisions over time. [[cognitive-load-theory|Cognitive load]] concerns working-memory demand within a task. Mental fatigue is a state that may contribute {{src:pignatiello-martin-hickman-2018}}. Ego depletion is one contested explanation {{src:hagger-et-al-2016}}.",
      ],
      howItWorks: [
        "A person makes a series of effortful decisions, for example many clinical or approval decisions in a shift {{src:maier-et-al-2025}}.",
        "In some studies, later decisions are more often the less effortful option: a default, a deferral, or the status quo {{src:maier-et-al-2025}}.",
        "Possible reasons include fatigue, reduced motivation, time pressure and simple rules of thumb; the evidence does not settle which {{src:pignatiello-martin-hickman-2018}} {{src:hagger-et-al-2016}}.",
        "Context such as case order, breaks and session limits can produce similar patterns without any fatigue {{src:glockner-2016}}.",
      ],
      implementation: [
        "Remove decisions that do not need to be made: sensible defaults, remembered preferences and progressive disclosure reduce the number of choices (design interpretation; this is good practice whether or not decision fatigue is the cause).",
        "Put consequential decisions earlier in a flow, and let people save and return rather than forcing many choices in one sitting (design interpretation).",
        "Make the easy option a good option: if people may accept defaults late in a flow, defaults should be safe, reversible and in the person's interest (design interpretation).",
        "In professional tools, record time, order and workload alongside decisions so patterns can be tested rather than assumed.",
      ],
      scenarios: [
        "Illustrative scenario: an onboarding flow asks twelve preference questions. Analytics show that later questions are skipped or left at the default more often. The team does not assume decision fatigue: they check whether later questions are less relevant, harder to understand or simply further from the goal, then remove four questions and default the rest safely.",
        "Illustrative scenario: a claims tool shows that approvals become faster late in reviewers' shifts. Before calling it fatigue, the team checks whether harder claims are queued earlier and whether reviewers stop at fixed times, then randomises queue order in a pilot.",
        "Illustrative scenario: a checkout asks for insurance, delivery, packaging and newsletter choices in sequence. The team moves the important choice (delivery) first, defaults packaging, and makes the newsletter opt-in unticked, then measures completion and correction rates.",
      ],
    },
    advanced: {
      explanation: [
        "**Concept analysis.** Pignatiello, Martin and Hickman describe decision fatigue through behavioural attributes (impaired self-regulation, decision avoidance, impulsivity), cognitive and physiological attributes, and antecedents including the number and complexity of decisions and personal factors such as sleep and stress {{src:pignatiello-martin-hickman-2018}}. They frame it largely through ego depletion and propose a process model, while acknowledging doubts about that theory {{src:pignatiello-martin-hickman-2018}}. They also note that the widely repeated '35,000 decisions a day' figure comes from a business-press source, not research {{src:pignatiello-martin-hickman-2018}}.",
        "**The ego-depletion problem.** A Registered Replication Report across 23 laboratories (N = 2,141) found an ego-depletion effect close to zero, d = 0.04 (95% CI −0.07 to 0.15) {{src:hagger-et-al-2016}}. This does not show that decision fatigue is absent; it weakens the most popular explanation of it, and with it the idea of a fixed daily budget of decisions.",
        "**Separating observation from explanation.** An observed shift toward easier choices can come from fatigue, motivation, time pressure, learning, sensible rules of thumb, or from how cases are ordered and sessions are ended {{src:glockner-2016}}. Studies need designs that rule these out, such as randomised order and controls for case type, before attributing the shift to fatigue {{src:maier-et-al-2025}}.",
      ],
      evidence: [
        "Systematic review of healthcare professionals: 82 studies, support in 45% of quantitatively tested cases, inconsistent definitions {{src:maier-et-al-2025}}. Abstract only.",
        "Parole decisions: favourable rulings fell within sessions and recovered after breaks {{src:danziger-levav-avnaim-pesso-2011}}. Abstract only.",
        "Re-analysis and simulations: case order and session timing can explain much of the parole pattern; magnitude overestimated {{src:glockner-2016}}. Read in full.",
        "Ego depletion: multilab replication found an effect near zero {{src:hagger-et-al-2016}}. Abstract only.",
        "Concept analysis: attributes, antecedents and a process model {{src:pignatiello-martin-hickman-2018}}. Read in full.",
        "No source here tests decision fatigue in software interfaces; every UX application in this entry is an informed design interpretation.",
      ],
      debates: [
        "**Is it fatigue?** The parole pattern may be largely an artefact of case order and session timing {{src:glockner-2016}}.",
        "**Is there a limited resource?** The large replication of ego depletion found nothing {{src:hagger-et-al-2016}}, though concept analyses still use the framing {{src:pignatiello-martin-hickman-2018}}.",
        "**How general is it?** Support in fewer than half of tests in one professional field, with inconsistent measures {{src:maier-et-al-2025}}.",
      ],
      alternativeModels: [
        "**Resource depletion (ego depletion)**: decisions use up a limited capacity; not supported by the multilab replication {{src:hagger-et-al-2016}}.",
        "**Attention and motivation shifts**: people reallocate effort as a task goes on; needs testing.",
        "**Rules of thumb**: defaulting late in a session may be a reasonable strategy rather than a failure.",
        "**Context artefacts**: case order and session limits produce the same pattern without fatigue {{src:glockner-2016}}.",
      ],
    },
  },

  formulas: [],

  origin: {
    contributors: ["S. Danziger", "J. Levav", "L. Avnaim-Pesso", "A. Glöckner", "M. S. Hagger", "G. A. Pignatiello", "M. Maier"],
    period: "Parole study 2011; critique and replication 2016; concept analysis 2018; systematic review 2025",
    problem: "Whether making many decisions makes later decisions less effortful, and why.",
    narrative: [
      "The idea grew alongside ego-depletion research. A widely publicised parole-board study suggested judges' rulings depended on time since a break {{src:danziger-levav-avnaim-pesso-2011}}; critiques and simulations questioned that interpretation {{src:glockner-2016}}; a multilab replication failed to find ego depletion {{src:hagger-et-al-2016}}.",
      "A concept analysis organised the idea for health research {{src:pignatiello-martin-hickman-2018}}, and a systematic review assessed it across healthcare studies {{src:maier-et-al-2025}}.",
    ],
    attributionNote:
      "Glöckner (2016) and Pignatiello et al. (2018) were read in full; the other sources as abstracts. Contributors are authors of the cited sources, not a complete history.",
  },

  application: {
    summary: [
      "Use the idea as a reason to remove unnecessary decisions, order important ones early and make easy options safe, all of which are good practice whatever the mechanism. Do not claim a fixed decision budget, and do not label a late-session pattern as fatigue without ruling out order, timing and task differences. Every UX application here is an informed design interpretation.",
    ],
    web: [
      "Long forms and checkouts: remove optional choices, default safely and place important choices first (interpretation).",
    ],
    mobile: [
      "Settings and onboarding: ask only what is needed now; remember choices and let people return (interpretation).",
    ],
    enterprise: [
      "Review and approval tools: show queue position and time, allow breaks, randomise order where fair, and log context so patterns can be tested (interpretation).",
    ],
    services: [
      "Clinical and casework services: schedule demanding decisions with breaks and support; evidence is mixed, so evaluate changes (interpretation).",
    ],
    steps: [
      "List every decision a flow or role requires.",
      "Remove, default or defer decisions that do not need to be made now.",
      "Order consequential decisions early, and make easy options safe and reversible.",
      "Record time, order and context alongside decisions.",
      "Test for late-session shifts with designs that rule out order and task differences.",
      "Do not attribute a pattern to fatigue without that evidence.",
    ],
  },

  whenToUse: [
    "Reviewing long flows or roles with many sequential decisions.",
    "Deciding where to place consequential choices and safe defaults.",
    "Planning studies of decision quality over sessions or shifts.",
  ],
  whenNotToUse: [
    "To claim a fixed number of decisions people can make per day; the '35,000 decisions' figure is not from research {{src:pignatiello-martin-hickman-2018}}.",
    "As settled science; support is mixed and its main explanation failed replication {{src:maier-et-al-2025}} {{src:hagger-et-al-2016}}.",
    "To explain a late-session pattern without ruling out order, timing and task differences {{src:glockner-2016}}.",
    "To justify placing self-serving defaults late in a flow where people are less likely to change them.",
  ],
  advantages: [
    "Encourages removing unnecessary decisions, which helps whatever the mechanism.",
    "Prompts attention to order, breaks and workload in professional tools.",
    "Its contested history is a useful case study in separating observation from explanation {{src:glockner-2016}}.",
  ],
  limitations: [
    "Supported in fewer than half of quantitatively tested cases in one systematic review {{src:maier-et-al-2025}}.",
    "Definitions and measures are inconsistent {{src:maier-et-al-2025}}.",
    "The best-known demonstration is disputed {{src:glockner-2016}}.",
    "The most common explanation, ego depletion, was not supported by a large replication {{src:hagger-et-al-2016}}.",
    "No cited study tests software interfaces; several sources were read as abstracts.",
  ],
  misconceptions: [
    {
      myth: "Everyone has a fixed daily budget of decisions.",
      reality: "There is no evidence for a fixed budget; the resource theory behind it failed replication {{src:hagger-et-al-2016}}, and the '35,000 decisions a day' figure is not from research {{src:pignatiello-martin-hickman-2018}}.",
    },
    {
      myth: "Hungry judges prove decision fatigue.",
      reality: "Case order and session timing can explain much of the pattern; its size is overestimated {{src:glockner-2016}}.",
    },
    {
      myth: "Decision fatigue is the same as choice overload.",
      reality: "Choice overload concerns many options in one decision; decision fatigue concerns many decisions over time.",
    },
    {
      myth: "45% support means decisions get 45% worse.",
      reality: "It is the share of tests that supported the effect, not an effect size {{src:maier-et-al-2025}}.",
    },
  ],

  relations: [
    { target: "choice-overload", type: "contrasts-with", note: "Choice overload concerns many options in a single decision; decision fatigue concerns many decisions over time." },
    { target: "cognitive-load-theory", type: "contrasts-with", note: "Cognitive load is working-memory demand within a task; decision fatigue is a proposed effect of accumulated decisions." },
    { target: "default-effect", type: "related-to", note: "Accepting a default is one of the less effortful decisions decision fatigue describes; defaults should therefore be safe." },
    { target: "hick-hyman-law", type: "contrasts-with", note: "Hick-Hyman concerns reaction time for one choice among options; decision fatigue concerns a sequence of decisions." },
    { target: "cognitive-ease", type: "contrasts-with", note: "Cognitive ease is a feeling of fluent processing in one moment; decision fatigue is a proposed shift after many effortful decisions." },
    { target: "progressive-disclosure", type: "applied-in", note: "Deferring options until needed reduces the number of decisions asked at once (design interpretation)." },
  ],

  exercises: [
    {
      id: "decision-fatigue-ex-distinguish",
      kind: "scenario",
      level: "beginner",
      title: "Name the concept",
      prompt: [
        "For each case, say whether it best fits decision fatigue, choice overload, cognitive load or none, and why.",
        "(a) A shopper faced with 40 similar jams buys none. (b) A reviewer approves more requests at the end of a long shift. (c) A user forgets a code while switching apps. (d) A user picks the default plan because it suits them.",
      ],
      deliverable: "A four-row table with a one-line reason each.",
      criteria: [
        "(a) choice overload: many options in one decision",
        "(b) possibly decision fatigue, but order and timing must be ruled out",
        "(c) cognitive load: working-memory demand",
        "(d) none: a default can simply be the right choice",
      ],
    },
    {
      id: "decision-fatigue-ex-critique",
      kind: "critique",
      level: "intermediate",
      title: "Critique the hungry judge claim",
      prompt: [
        "A blog post says: 'Judges grant parole 65% of the time after lunch and almost never before it, proving that willpower runs out.'",
        "Write a critique using what you know about case order, session timing and the ego-depletion replication.",
      ],
      deliverable: "A short written critique.",
      criteria: [
        "Notes that case order was not random",
        "Explains how ending sessions at a time limit can produce the pattern",
        "Notes that the ego-depletion replication found an effect near zero",
        "Distinguishes the observed pattern from the explanation",
      ],
    },
    {
      id: "decision-fatigue-ex-redesign",
      kind: "assignment",
      level: "advanced",
      title: "Reduce decisions in a long flow and test it",
      prompt: [
        "Choose a flow with many decisions (onboarding, checkout or an approval tool).",
        "List every decision. Remove, default or defer what you can, and order the important ones first. Then design a study that could detect a late-flow shift toward easier options while ruling out order and task differences.",
      ],
      deliverable: "A before-and-after decision list and a one-page study plan.",
      criteria: [
        "Removes or defaults unnecessary decisions, with safe defaults",
        "Places consequential decisions early",
        "Randomises or controls order in the study",
        "Does not assume a fixed decision budget",
      ],
    },
  ],

  quiz: [
    {
      id: "decision-fatigue-q-define",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which best describes decision fatigue?",
      options: [
        { text: "A tendency toward less effortful decisions as effortful decisions accumulate", correct: true, explanation: "This is the definition used in the 2025 review." },
        { text: "A fixed daily limit on the number of decisions a person can make", correct: false, explanation: "There is no evidence for a fixed budget." },
        { text: "Difficulty choosing among too many options in one decision", correct: false, explanation: "That is choice overload." },
        { text: "Proven loss of willpower after any decision", correct: false, explanation: "The willpower theory failed a large replication." },
      ],
      explanation: "It describes a pattern, not a mechanism.",
    },
    {
      id: "decision-fatigue-q-share",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "A review reports decision fatigue was supported in 45% of tests. What does this mean?",
      options: [
        { text: "Fewer than half of the tests supported it; the figure is not an effect size", correct: true, explanation: "It is a share of tests." },
        { text: "Decisions become 45% worse when fatigued", correct: false, explanation: "That misreads a share of tests as an effect size." },
        { text: "45% of people experience decision fatigue", correct: false, explanation: "It counts tests, not people." },
        { text: "The effect is proven", correct: false, explanation: "Support was mixed." },
      ],
      explanation: "Read what a number counts before using it.",
    },
    {
      id: "decision-fatigue-q-judges",
      kind: "scenario",
      level: "intermediate",
      prompt: "Favourable parole rulings took longer and sessions ended at set times. Why does this matter?",
      options: [
        { text: "Longer favourable cases are less likely to fit before a break, so rulings can decline within a session without fatigue", correct: true, explanation: "Glöckner's simulations show this." },
        { text: "It proves judges were hungry", correct: false, explanation: "It offers an explanation without hunger or fatigue." },
        { text: "It does not matter", correct: false, explanation: "It can produce the pattern by itself." },
        { text: "It shows the effect is larger than reported", correct: false, explanation: "The simulations suggest it is overestimated." },
      ],
      explanation: "Context can mimic fatigue.",
    },
    {
      id: "decision-fatigue-q-depletion",
      kind: "critique",
      level: "advanced",
      prompt: "What did the multilab replication of ego depletion find, and what does it imply?",
      options: [
        { text: "An effect near zero, weakening the limited-resource explanation of decision fatigue without proving decision fatigue absent", correct: true, explanation: "It tests the mechanism, not the observation." },
        { text: "A large effect, confirming decision fatigue", correct: false, explanation: "The effect was near zero." },
        { text: "That decision fatigue does not exist", correct: false, explanation: "It tested ego depletion, not decision fatigue directly." },
        { text: "That breaks restore a fixed resource", correct: false, explanation: "No resource effect was found." },
      ],
      explanation: "Separate the explanation from the observation.",
    },
    {
      id: "decision-fatigue-q-ux",
      kind: "critique",
      level: "advanced",
      prompt: "A team proposes putting a paid add-on, pre-selected, at the end of a long checkout 'because users will be too fatigued to untick it'. What is the best response?",
      options: [
        { text: "Reject it: it exploits a possible weakness against users' interests; important choices should come early with safe, unticked defaults", correct: true, explanation: "Ethical design makes the easy option a good option." },
        { text: "Approve it; decision fatigue is proven", correct: false, explanation: "It is neither proven nor an acceptable reason." },
        { text: "Move it to the start, still pre-selected", correct: false, explanation: "A pre-selected paid add-on is still against the user's interest." },
        { text: "Add more steps so users are more fatigued", correct: false, explanation: "This is manipulative." },
      ],
      explanation: "Use the idea to reduce burden, not to exploit it.",
    },
  ],

  flashcards: [
    { id: "decision-fatigue-fc-1", front: "Decision fatigue", back: "A tendency toward less effortful decisions as effortful decisions accumulate (Maier et al., 2025); a pattern, not a mechanism." },
    { id: "decision-fatigue-fc-2", front: "Evidence (Maier et al., 2025)", back: "82 studies of healthcare professionals; supported in 45% of tested cases (a share of tests, not an effect size); inconsistent definitions." },
    { id: "decision-fatigue-fc-3", front: "Hungry judge study", back: "Rulings fell within sessions and recovered after breaks; case order and session timing can explain much of it (Glöckner, 2016)." },
    { id: "decision-fatigue-fc-4", front: "Ego depletion replication", back: "23 labs, N = 2,141, d = 0.04 [−0.07, 0.15]: the limited-resource explanation was not supported (Hagger et al., 2016)." },
  ],

  references: [
    { source: "maier-et-al-2025", role: "primary", note: "Systematic review in healthcare; abstract only." },
    { source: "danziger-levav-avnaim-pesso-2011", role: "primary", note: "Parole-board study; abstract only." },
    { source: "glockner-2016", role: "primary", note: "Re-analysis and simulations of the parole study; read in full." },
    { source: "hagger-et-al-2016", role: "primary", note: "Multilab replication of ego depletion; abstract only." },
    { source: "pignatiello-martin-hickman-2018", role: "explanatory", note: "Concept analysis; read in full." },
  ],
  evidence: "contested",
  evidenceNote:
    "Contested. Observed in some studies: a shift toward less effortful decisions as decisions accumulate, supported in 45% of quantitatively tested cases in one systematic review (abstract). Disputed: the parole-board demonstration, where case order and session timing explain much of the pattern (read in full). Not supported: the ego-depletion explanation, which a multilab replication found near zero (abstract). Not established: a fixed decision budget, or any result for software interfaces. UX applications are informed design interpretations.",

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
