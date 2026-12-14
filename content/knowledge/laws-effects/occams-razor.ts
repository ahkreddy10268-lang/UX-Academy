import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "occams-razor",
  slug: "occams-razor",
  title: "Occam's Razor",
  alternateNames: ["Ockham's razor", "Principle of parsimony", "Lex parsimoniae"],
  summary:
    "When two explanations or designs work equally well, prefer the one with fewer assumptions or parts. It is a tie-breaker, not proof that simpler is right: simplicity aids understanding, but whether it improves accuracy or usability must be tested.",
  definition:
    "**Occam's razor** is the principle that, among competing hypotheses that predict equally well, the one with the fewest assumptions should be selected; Laws of UX applies it to design as advice to avoid unnecessary complexity {{src:laws-of-ux}}. Simplicity principles go back to Aristotle and appear in Aquinas, Galileo and Newton, while the usual modern wording, that entities are not to be multiplied beyond necessity, is connected only tenuously to William of Ockham {{src:baker-sep-simplicity}}. The razor has two readings: simplicity as a goal in itself, valued because simple models are easier to understand, and simplicity as a route to accuracy. The first is defensible; the second does not hold as a universal rule {{src:domingos-1999}}.",
  primaryType: "rule-of-thumb",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "popular-ux-laws",
  tags: ["simplicity", "parsimony", "minimalism", "feature creep", "subtraction", "model selection", "overfitting", "explanation"],
  difficulty: "beginner",
  disciplines: ["Philosophy of science", "Statistics", "Machine learning", "Cognitive psychology", "Product design"],
  learningObjectives: [
    "State Occam's razor and the 'other things being equal' condition that limits it.",
    "Distinguish simplicity as comprehensibility from simplicity as a guarantee of accuracy.",
    "Use the razor to remove design elements that do no work, and recognise when removal would harm function.",
    "Recognise biases around simplicity: favouring simple explanations too strongly and overlooking subtraction.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "If two explanations fit what you see equally well, start with the one that needs fewer assumptions. That is **Occam's razor** {{src:laws-of-ux}}. The 'razor' shaves away what an explanation does not need.",
        "The important words are **equally well**. The razor does not say the simplest idea is always true. It is a tie-breaker between options that do the job equally well {{src:baker-sep-simplicity}}.",
        "In design, the same idea becomes a question for every element: does this button, field, option or animation do work for the user? If removing it costs nothing, remove it {{src:laws-of-ux}}. People often forget to ask this: when improving something, they tend to add rather than take away {{src:adams-et-al-2021}}.",
      ],
      analogy:
        "Packing for a trip: if two bags would get you through the week equally well, take the lighter one. But do not leave the charger behind just to save weight.",
      everydayExamples: [
        "A doctor first considers a common cause that explains all the symptoms before a rare combination of illnesses.",
        "A remote control with five buttons that do everything you need is easier than one with forty.",
        "Editing a paragraph by cutting words, not adding them.",
      ],
      vocabulary: [
        { term: "Occam's razor", meaning: "The principle that, among explanations that fit equally well, the one with fewer assumptions should be preferred." },
        { term: "Parsimony", meaning: "Using as few entities or assumptions as possible." },
        { term: "Elegance", meaning: "A theory or design stated concisely, with few rules; it can conflict with parsimony." },
        { term: "Overfitting", meaning: "When a model fits the data it was built on closely but predicts new data poorly." },
        { term: "Feature creep", meaning: "The gradual addition of features until a product becomes hard to use." },
      ],
    },
    intermediate: {
      explanation: [
        "**Where it comes from.** Aristotle preferred demonstrations from fewer postulates, Aquinas held that nature does not use two instruments where one suffices, and Newton's first rule of reasoning was to admit no more causes than are true and sufficient. The familiar phrase about not multiplying entities is a later formulation only loosely tied to Ockham {{src:baker-sep-simplicity}}.",
        "**Two kinds of simplicity.** *Parsimony* counts the things a theory says exist; *elegance* counts how many rules it needs. They can pull in different directions: postulating the unseen planet Neptune added an entity but kept the laws of celestial mechanics simple {{src:baker-sep-simplicity}}. In design, a single flexible control may need complex rules, while several simple controls add parts.",
        "**Two razors.** Preferring simpler models because they are easier to understand is defensible. Claiming that simpler models are therefore more accurate is not supported as a universal principle and fails as a practical heuristic in machine learning, according to Domingos's review {{src:domingos-1999}}.",
        "**Simplicity done properly.** In model selection, a good fit can mislead because flexible models also fit noise; methods that measure how well a model generalises are preferred over fit alone {{src:pitt-myung-2002}}. Bayesian model comparison builds in Occam's razor: it compares the evidence for each model, and the penalty for unnecessary complexity follows from the calculation {{src:mackay-1992}}.",
        "**How people use it.** In four experiments, people preferred explanations with fewer causes and treated them as more probable, needed disproportionate evidence before accepting a more complex one, and sometimes overestimated how common the simple cause was. Clear probability information could overcome the preference {{src:lombrozo-2007}}.",
        "**Why subtraction is hard.** Across eight experiments, people defaulted to adding components when improving objects, ideas or situations, and overlooked advantageous subtractions, especially when the task did not cue subtraction or they were under higher cognitive load {{src:adams-et-al-2021}}. In product choice, people weight capability over usability before use and so pick products with more features than satisfy them in use {{src:thompson-hamilton-rust-2005}}.",
      ],
      howItWorks: [
        "**Compare options that perform equally.** The razor applies only after the options have been shown to do the job equally well {{src:baker-sep-simplicity}}.",
        "**Prefer fewer parts or assumptions.** Fewer parts are easier to understand, explain and maintain {{src:domingos-1999}}.",
        "**Test before trusting the simple option.** Simpler is not guaranteed to be more accurate; generalisation or evidence decides {{src:pitt-myung-2002}} {{src:mackay-1992}}.",
        "**Ask about subtraction explicitly.** Prompting people to consider removing things makes them more likely to find useful subtractions {{src:adams-et-al-2021}}.",
      ],
      implementation: [
        "**Audit for elements that do no work.** For each field, option, step and visual element, ask what the user would lose without it. Remove it if the answer is nothing {{src:laws-of-ux}}.",
        "**Make 'remove' a standard critique question.** Ask 'what can we take away?' as well as 'what should we add?', since people tend not to consider subtraction unless cued {{src:adams-et-al-2021}}.",
        "**Resist feature-count thinking.** Features that look attractive before use can reduce satisfaction in use {{src:thompson-hamilton-rust-2005}}; judge additions by use, not by appeal in a list.",
        "**Keep essential complexity.** Some complexity belongs to the task and cannot be removed, only moved. Hide or stage advanced options instead of deleting them.",
        "**Diagnose problems with care.** When users struggle, start with the simplest explanation that fits the evidence, then test it; do not stop there because it is simple {{src:lombrozo-2007}}.",
      ],
      scenarios: [
        "Two navigation designs perform equally well in a usability test. One has seven top-level items, the other four. The team ships the four-item version and records the tie-break reason.",
        "A sign-up form asks for date of birth, phone and company. Nobody can name a use for the phone number. The team removes it, keeps date of birth for age checks and makes company optional.",
        "Task completion drops after a release. The team's first idea is a single new bug. Before fixing only that, they check the funnel and find two separate causes, which the simple story would have missed.",
      ],
    },
    advanced: {
      explanation: [
        "**A tie-breaker with a hidden condition.** The 'other things being equal' version of the razor is much weaker than the informal slogan, and cases where competing theories are truly equal are rare {{src:baker-sep-simplicity}}. In design, two options seldom perform identically, so the razor is most useful for elements whose contribution is near zero.",
        "**Simplicity has no single measure.** Simplicity can be counted as parts, parameters, rules or entities, and no fully satisfactory computable definition exists {{src:domingos-1999}}. Parsimony and elegance can trade off {{src:baker-sep-simplicity}}. Claims that a design is 'simpler' should say which measure is meant.",
        "**When simplicity predicts better, and why.** Penalising complexity improves prediction when it reflects generalisation: flexible models fit noise {{src:pitt-myung-2002}}, and Bayesian evidence penalises unnecessary complexity {{src:mackay-1992}}. Simplicity as such is not the reason; domain constraints can do the same job {{src:domingos-1999}}.",
        "**Simplicity as a bias.** People treat simple explanations as more probable and need disproportionate evidence to accept complex ones {{src:lombrozo-2007}}, while overlooking subtraction when improving designs {{src:adams-et-al-2021}}. The razor can be over-applied to explanations and under-applied to products.",
        "**What the UX literature claims.** Laws of UX advises reducing complexity and removing elements that do not compromise function {{src:laws-of-ux}}. No cited study shows that fewer interface elements always improve usability; the evidence here concerns explanation, model selection, subtraction and feature choice.",
      ],
      evidence: [
        "History and formulations: simplicity principles from Aristotle to Newton; the modern razor tenuously tied to Ockham; parsimony versus elegance {{src:baker-sep-simplicity}}.",
        "Machine learning: simplicity as comprehensibility defended; simplicity as accuracy rejected as a universal principle {{src:domingos-1999}}.",
        "Model selection: good fits can mislead through overfitting; generalisability is the goal {{src:pitt-myung-2002}}; Bayesian evidence embodies the razor {{src:mackay-1992}}.",
        "Cognition: simpler explanations preferred and judged more probable; preference overcome by unambiguous probability information {{src:lombrozo-2007}}.",
        "Design: people overlook advantageous subtractive changes {{src:adams-et-al-2021}}; consumers choose more features than satisfy them in use {{src:thompson-hamilton-rust-2005}}.",
      ],
      debates: [
        "**Does simplicity track truth?** Defended as a methodological preference; contested as a claim about accuracy {{src:domingos-1999}} {{src:baker-sep-simplicity}}.",
        "**Which simplicity?** Parsimony and elegance can conflict {{src:baker-sep-simplicity}}.",
        "**Minimal or capable?** Fewer features can raise satisfaction in use but reduce initial appeal {{src:thompson-hamilton-rust-2005}}.",
      ],
      alternativeModels: [
        "**Generalisation-based model selection** that penalises complexity only as far as it harms prediction {{src:pitt-myung-2002}}.",
        "**Bayesian model comparison**, where the Occam penalty follows from the evidence {{src:mackay-1992}}.",
        "**Domain constraints** as an alternative way to avoid overfitting {{src:domingos-1999}}.",
      ],
    },
  },

  origin: {
    contributors: ["William of Ockham"],
    period: "14th century (attribution); simplicity principles from Aristotle onward",
    problem: "How to choose between explanations that account for the same facts.",
    narrative: [
      "Laws of UX attributes the razor to William of Ockham (c. 1287–1347) and calls it the law of parsimony {{src:laws-of-ux}}.",
      "Simplicity principles appear earlier and later: in Aristotle, Aquinas, Kant, Galileo and Newton, whose first rule of reasoning admits no more causes than are true and sufficient {{src:baker-sep-simplicity}}.",
      "Statistics and machine learning gave the razor formal versions in model selection {{src:mackay-1992}} {{src:pitt-myung-2002}} and also tested its limits {{src:domingos-1999}}. UX writing adopted it as advice to remove unnecessary complexity {{src:laws-of-ux}}.",
    ],
    attributionNote: "The common wording 'entities are not to be multiplied beyond necessity' is a modern formulation connected only tenuously to Ockham (Stanford Encyclopedia of Philosophy). Ockham's own texts were not read for this entry.",
  },

  application: {
    summary: [
      "Occam's razor helps decide what to remove and which explanation to test first. It is a tie-breaker for options that already work equally well, not a reason to strip needed function or to stop investigating once a simple story fits.",
    ],
    web: [
      "Forms and pages: remove fields, links and decoration that do no work for the user {{src:laws-of-ux}}.",
      "Analytics: test the simplest explanation of a metric change first, then check for others {{src:lombrozo-2007}}.",
    ],
    mobile: [
      "Small screens make every element costly; stage advanced options instead of showing everything.",
    ],
    enterprise: [
      "Feature requests: weigh how a feature will feel in daily use, not only how it looks on a list {{src:thompson-hamilton-rust-2005}}.",
    ],
    services: [
      "Service steps and policies: look for steps, approvals and rules to remove, not only ones to add {{src:adams-et-al-2021}}.",
    ],
    steps: [
      "List the elements, steps or assumptions involved.",
      "For each, state what would be lost without it.",
      "Remove what does no work; stage what is needed by few.",
      "When options perform equally, choose the simpler and record why.",
      "Test the result; simplicity does not guarantee better performance.",
    ],
  },

  whenToUse: [
    "When two designs or explanations perform equally well and you must pick one.",
    "In design critiques, to prompt removal of elements that do no work.",
    "When diagnosing problems, to decide which explanation to test first.",
  ],
  whenNotToUse: [
    "Do not use it to remove functionality that users need; some complexity belongs to the task.",
    "Do not treat 'simpler' as proof of 'more accurate' {{src:domingos-1999}}.",
    "Do not stop investigating because a simple explanation fits {{src:lombrozo-2007}}.",
  ],
  advantages: [
    "A clear tie-breaker between options that work equally well.",
    "Encourages removing parts that do no work, which people tend to overlook.",
    "Simpler designs and explanations are easier to understand and maintain.",
  ],
  limitations: [
    "Applies only when options are otherwise equal, which is rare {{src:baker-sep-simplicity}}.",
    "Simplicity has no single agreed measure {{src:domingos-1999}}.",
    "Simplicity does not guarantee accuracy or usability {{src:domingos-1999}}.",
    "No cited study shows that fewer interface elements always improve usability; most sources were read at abstract level.",
  ],
  misconceptions: [
    {
      myth: "The simplest explanation is usually the right one.",
      reality: "The razor only chooses among explanations that fit equally well {{src:baker-sep-simplicity}}; simplicity is not a universal guide to accuracy {{src:domingos-1999}}.",
    },
    {
      myth: "Ockham wrote 'entities must not be multiplied beyond necessity'.",
      reality: "That wording is a modern formulation connected only tenuously to Ockham {{src:baker-sep-simplicity}}.",
    },
    {
      myth: "Simpler always means fewer features.",
      reality: "Simplicity can mean fewer parts or fewer rules, and the two can conflict {{src:baker-sep-simplicity}}.",
    },
    {
      myth: "People naturally simplify designs.",
      reality: "People tend to add and overlook useful subtractions unless prompted {{src:adams-et-al-2021}}.",
    },
  ],

  relations: [
    { target: "teslers-law", type: "contrasts-with", note: "Occam's razor removes what does no work; Tesler's law warns that essential complexity cannot be removed, only moved." },
    { target: "progressive-disclosure", type: "applied-in", note: "Staging rarely needed options keeps the visible interface simple without removing function." },
    { target: "choice-overload", type: "related-to", note: "Removing options that do no work can reduce the number of choices people face." },
    { target: "nielsen-usability-heuristics", type: "related-to", note: "The heuristic of aesthetic and minimalist design asks for the same removal of irrelevant content." },
  ],

  exercises: [
    {
      id: "occams-razor-ex-audit",
      kind: "assignment",
      level: "beginner",
      title: "Subtraction audit",
      prompt: [
        "Pick one screen of a product you use. List every element: fields, buttons, links, labels, images and messages.",
        "For each, write what the user would lose without it. Mark it keep, stage (hide until needed) or remove.",
      ],
      deliverable: "An element list with keep, stage or remove and a one-line reason for each.",
      criteria: ["Lists every element", "Gives a reason based on what the user would lose", "Uses 'stage' for rarely needed but essential elements", "Removes only elements that do no work"],
    },
    {
      id: "occams-razor-ex-diagnosis",
      kind: "scenario",
      level: "intermediate",
      title: "Simple explanation, tested",
      prompt: [
        "Sign-ups fell 15% after a redesign. A colleague says it must be the new button colour.",
        "Write down the simplest explanation and two alternatives, and describe how you would test each before deciding.",
      ],
      deliverable: "Three explanations and a test plan.",
      criteria: ["States the simplest explanation fairly", "Proposes realistic alternatives", "Plans tests that could tell them apart", "Does not accept the simple story without evidence"],
    },
    {
      id: "occams-razor-ex-critique",
      kind: "critique",
      level: "advanced",
      title: "Critique a simplicity claim",
      prompt: [
        "A design lead argues: 'By Occam's razor, the version with fewer screens is better, so we do not need to test it.'",
        "Critique the argument using the 'other things being equal' condition, the two readings of the razor and the evidence on feature choice.",
      ],
      deliverable: "A critique of half a page.",
      criteria: ["Notes that the razor applies only when options perform equally", "Distinguishes comprehensibility from accuracy", "Notes that fewer screens can mean more complex screens", "Recommends testing"],
    },
  ],

  quiz: [
    {
      id: "occams-razor-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does Occam's razor advise?",
      options: [
        { text: "Among explanations that fit equally well, prefer the one with fewer assumptions.", correct: true, explanation: "It is a tie-breaker." },
        { text: "Always choose the simplest explanation.", correct: false, explanation: "Only when the options fit equally well." },
        { text: "Remove every feature that most users do not use.", correct: false, explanation: "Rarely used features can be essential." },
        { text: "Add features until users stop asking.", correct: false, explanation: "That is the opposite." },
      ],
      explanation: "The 'equally well' condition matters.",
    },
    {
      id: "occams-razor-q-two-razors",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "Which reading of Occam's razor does Domingos (1999) defend?",
      options: [
        { text: "Prefer simpler models because they are easier to understand.", correct: true, explanation: "Simplicity as comprehensibility is defended." },
        { text: "Simpler models are always more accurate.", correct: false, explanation: "This is rejected as a universal principle." },
        { text: "Complex models should never be used.", correct: false, explanation: "Not claimed." },
        { text: "Simplicity cannot be defined, so it should be ignored.", correct: false, explanation: "Definitions are imperfect, but simplicity still matters for comprehension." },
      ],
      explanation: "Comprehensibility, not guaranteed accuracy.",
    },
    {
      id: "occams-razor-q-subtraction",
      kind: "true-false",
      level: "intermediate",
      prompt: "True or false: when asked to improve something, people tend to consider removing parts as readily as adding them.",
      options: [
        { text: "True", correct: false, explanation: "Experiments found that people default to adding and overlook useful subtractions." },
        { text: "False", correct: true, explanation: "Subtraction is overlooked unless cued." },
      ],
      explanation: "Ask about removal explicitly.",
    },
    {
      id: "occams-razor-q-critique",
      kind: "critique",
      level: "advanced",
      prompt: "A team cites Occam's razor to choose a design with fewer screens without testing. What is the strongest objection?",
      options: [
        { text: "The razor only breaks ties between options shown to perform equally; fewer screens may also mean more complex screens.", correct: true, explanation: "Equal performance must be shown, and simplicity has more than one measure." },
        { text: "Occam's razor is a myth.", correct: false, explanation: "The attribution is loose, but the principle is widely used." },
        { text: "Simpler designs are always worse.", correct: false, explanation: "Not supported." },
        { text: "Only philosophers may use the razor.", correct: false, explanation: "It is used in many fields." },
      ],
      explanation: "Test first; then use the razor to break ties.",
    },
  ],

  flashcards: [
    { id: "occams-razor-fc-1", front: "Occam's razor", back: "Among hypotheses that predict equally well, prefer the one with the fewest assumptions; a tie-breaker, not proof." },
    { id: "occams-razor-fc-2", front: "Parsimony versus elegance", back: "Parsimony counts entities; elegance counts rules. They can pull in different directions." },
    { id: "occams-razor-fc-3", front: "Domingos's two razors (1999)", back: "Simplicity for comprehensibility: defended. Simplicity as a route to accuracy: not a universal principle." },
    { id: "occams-razor-fc-4", front: "Overlooking subtraction (Adams et al. 2021)", back: "People default to adding when improving things and miss useful subtractions unless cued." },
    { id: "occams-razor-fc-5", front: "Feature fatigue (Thompson, Hamilton & Rust 2005)", back: "Before use people weight capability over usability, so they choose more features than satisfy them in use." },
  ],

  references: [
    { source: "baker-sep-simplicity", role: "primary", note: "History, formulations and justification of simplicity principles; read 2026-12-14." },
    { source: "domingos-1999", role: "primary", note: "Two readings of the razor in machine learning; author's preprint read 2026-12-14 (abstract and section 1)." },
    { source: "pitt-myung-2002", role: "explanatory", note: "Overfitting and generalisability in model selection; abstract read 2026-12-14." },
    { source: "mackay-1992", role: "explanatory", note: "Bayesian model comparison embodies Occam's razor; abstract read 2026-12-14." },
    { source: "lombrozo-2007", role: "primary", note: "Simplicity and probability in explanation; abstract read 2026-12-14." },
    { source: "adams-et-al-2021", role: "primary", note: "Overlooking subtractive changes; abstract read 2026-12-14." },
    { source: "thompson-hamilton-rust-2005", role: "primary", note: "Feature fatigue; abstract read 2026-12-14." },
    { source: "laws-of-ux", role: "further", note: "Popular UX statement, origin and takeaways; page read 2026-12-14." },
  ],
  evidence: "practitioner-recommendation",
  evidenceNote:
    "Established: the razor is a long-standing methodological principle, and principled versions exist in model selection. Qualified: simplicity does not guarantee accuracy, and people both over-favour simple explanations and overlook subtraction. Practitioner: the UX advice to remove elements that do not affect function is a recommendation; no cited study shows that fewer interface elements always improve usability. The encyclopedia article and part of Domingos 1999 were read; other sources at abstract level.",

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
