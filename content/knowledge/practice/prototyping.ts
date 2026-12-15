import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "prototyping",
  slug: "prototyping",
  title: "Prototyping",
  alternateNames: ["Prototypes", "Paper prototyping", "Low-fidelity and high-fidelity prototypes", "Mock-ups"],
  summary:
    "Making a representation of a design idea to answer a question about it before building the real thing. Fidelity should follow the question: studies found rough and polished prototypes reveal similar usability problems, while cheap, parallel prototypes reduce fixation.",
  definition:
    "A **prototype** is any representation of a design idea, regardless of medium, used to explore or demonstrate some aspect of a future product {{src:houde-hill-1997}}. Engineering reviews define it similarly, as a pre-production representation of some aspect of a concept or final design {{src:camburn-et-al-2017}}. **Prototyping** is the practice of making such representations to answer specific questions, whether about what a product is for, what it is like to use or how it will work, before committing to build it {{src:houde-hill-1997}} {{src:camburn-et-al-2017}} {{src:govuk-making-prototypes}}.",
  primaryType: "technique",
  secondaryTypes: [],
  domain: "practice",
  subcategory: "practice-core",
  tags: ["prototype", "fidelity", "paper prototyping", "wizard of oz", "clickable prototype", "code prototype", "iteration", "parallel prototyping", "fixation"],
  difficulty: "beginner",
  disciplines: ["Interaction design", "Industrial design", "Engineering design", "Service design", "Software engineering"],
  learningObjectives: [
    "Define a prototype by the question it answers rather than by its tool or finish.",
    "Choose fidelity in interactivity, visuals and content to suit the question and the audience.",
    "Explain what research shows about low- versus high-fidelity prototypes in usability testing.",
    "Plan prototyping to reduce fixation: cheap, parallel and disposable early; integrated later.",
  ],
  prerequisites: ["user-centred-design", "usability-testing"],

  levels: {
    beginner: {
      explanation: [
        "A prototype is something you make to learn about a design before building it. It can be a sketch on paper, a set of linked screens, a cardboard model or a few lines of code. What makes it a prototype is not the material but how it is used: to explore or demonstrate some aspect of the future product {{src:houde-hill-1997}}. Houde and Hill point out that even a brick is a prototype if it is used to show the weight and size of a future device {{src:houde-hill-1997}}.",
        "Start from the question. Is the idea useful at all? Can people understand the screen? Will the technology be fast enough? Each needs a different prototype. Reviews of prototyping practice say every prototype test should answer a specific question {{src:camburn-et-al-2017}}.",
        "Rough prototypes are cheap to throw away. 'Ripping up code is very expensive. Ripping up a prototype is not', as Nielsen Norman Group puts it {{src:pernice-2016-prototype-fidelity}}. UK government guidance requires service teams to make and test prototypes before committing to build anything, so that they can discard the ones that do not test well {{src:govuk-making-prototypes}}.",
      ],
      analogy:
        "An architect's foam model of a building answers questions about shape and how it sits on the street. Nobody expects to open its doors. A prototype is useful in the same way: it answers some questions well and deliberately ignores others.",
      everydayExamples: [
        "Laying out furniture with paper shapes on a floor plan before moving anything heavy.",
        "Cooking a small trial portion of a new recipe before making it for guests.",
        "Taping a printed sign to a door for a day to see whether people notice it.",
      ],
      vocabulary: [
        { term: "Prototype", meaning: "Any representation of a design idea used to explore or demonstrate part of a future product." },
        { term: "Fidelity", meaning: "How close a prototype is to the eventual design; it can differ for interactivity, visuals and content." },
        { term: "Paper prototype", meaning: "Hand-drawn or printed screens, with a person swapping pages in response to the user's actions." },
        { term: "Wizard of Oz", meaning: "A test where a hidden person produces the system's responses, so behaviour can be tested before it is built." },
        { term: "Integration prototype", meaning: "A prototype that combines purpose, look and feel and working behaviour to represent the whole experience." },
      ],
    },
    intermediate: {
      explanation: [
        "**What prototypes prototype.** Houde and Hill proposed that every design question falls into one of three classes: **role**, the function the product serves in someone's life; **look and feel**, what the person sees, hears and feels while using it; and **implementation**, how it will be made to work {{src:houde-hill-1997}}. A prototype can be placed by which of these it explores. An **integration prototype** combines all three to represent the complete experience; it is the most realistic and the hardest and slowest to build {{src:houde-hill-1997}}.",
        "**Why not just 'low' and 'high' fidelity.** Naming prototypes by tool or finish misleads, Houde and Hill argue, because finish does not show how settled a design is or what stage it has reached: a polished concept model can come early, a rough one late {{src:houde-hill-1997}}. Nielsen Norman Group separates fidelity into **interactivity** (whether links really work), **visuals** (whether layout and hierarchy look real) and **content** (whether the real text and images are present); a prototype can be high in one and low in another {{src:pernice-2016-prototype-fidelity}}.",
        "**What rough prototypes find.** In two experiments, paper prototypes revealed substantially the same usability problems as high-fidelity prototypes or the real product, and the share of participants who hit each problem correlated between conditions {{src:virzi-sokolov-karis-1996}}. In a later study of website prototypes that separated fidelity from medium, low- and high-fidelity prototypes were equally good at uncovering usability issues, on paper or on screen {{src:walker-takayama-landay-2002}}. Both studies counted usability problems; they do not show that rough prototypes are as good for judging visual appeal, timing or content.",
        "**Why fidelity still matters.** High fidelity helps participants behave as they would with a real system and frees the facilitator to observe; low fidelity is quicker to make and change, puts less pressure on participants, and signals to stakeholders that the work is unfinished {{src:pernice-2016-prototype-fidelity}}. A review of prototyping research notes the trade-off: higher-fidelity representations were interpreted more accurately by people reviewing a design, while faster, rougher prototyping is associated with less fixation {{src:camburn-et-al-2017}}. Polished screen prototypes carry a specific risk: inexperienced audiences tend to believe they work more fully than they do {{src:houde-hill-1997}}.",
        "**Several at once.** People who made several prototypes before getting feedback produced better and more varied designs than people who refined one at a time {{src:dow-et-al-2010}}, and users shown three designs criticised more freely than users shown one {{src:tohidi-et-al-2006}}. Investment matters too: in an engineering experiment, the fixation seen in earlier studies of physical models was explained by the sunk cost of building them, not by the models themselves {{src:viswanathan-linsey-2013}}.",
      ],
      howItWorks: [
        "**Name the question.** Decide whether you are testing role, look and feel or implementation, and what you need to learn {{src:houde-hill-1997}} {{src:camburn-et-al-2017}}.",
        "**Name the audience.** Your team, users and your organisation need different things from a prototype; the right resolution and fidelity depend on who will see it {{src:houde-hill-1997}}.",
        "**Set fidelity per dimension.** Choose interactivity, visuals and content separately, at the lowest level that answers the question {{src:pernice-2016-prototype-fidelity}}.",
        "**Make more than one.** Build alternatives in parallel early, and be ready to throw some away {{src:houde-hill-1997}} {{src:dow-et-al-2010}}.",
        "**Test, learn, iterate.** Watch people use it, then revise or discard; move towards integration prototypes as the questions narrow {{src:pernice-2016-prototype-fidelity}} {{src:houde-hill-1997}}.",
      ],
      implementation: [
        "For paper or static prototypes, have one person play 'the computer', swapping screens as the user acts, with a consistent signal for when it has finished; rehearse first, because a wrong or slow screen affects the rest of the session {{src:pernice-2016-prototype-fidelity}}.",
        "Use Wizard of Oz testing, with a hidden person producing responses, to test behaviour that is not built yet, such as an AI feature {{src:pernice-2016-prototype-fidelity}}.",
        "Use code prototypes when you need realistic interaction in user research, especially on mobile; they behave like the real thing and show the constraints of the medium {{src:govuk-making-prototypes}}.",
        "Do not copy prototype code into production. It does not need production standards for security or performance, which is part of why it is quick to write {{src:govuk-making-prototypes}}.",
        "Password-protect prototypes you publish, so nobody mistakes them for a live service {{src:govuk-making-prototypes}}.",
        "When showing polished prototypes to stakeholders, say what is real and what is not; a finished look invites 'let's ship it' {{src:pernice-2016-prototype-fidelity}} {{src:houde-hill-1997}}.",
      ],
      scenarios: [
        "Illustrative scenario: a team unsure whether families would plan meals for a whole week makes a paper storyboard and walks five parents through it. Three say they shop daily, so the team reconsiders the product's role before designing a single screen.",
        "Illustrative scenario: a designer has two layouts for a weekly plan. They make both as clickable grey-box screens with real recipe names, test each with users and keep the one people can edit without help.",
        "Illustrative scenario: an engineer writes a throwaway recipe search to check speed on a low-end phone. It is too slow, so the design adds category browsing before the team commits to search-first navigation.",
      ],
    },
    advanced: {
      explanation: [
        "**Prototypes generate as well as evaluate.** Lim, Stolterman and Tenenberg argue that classifications such as low versus high fidelity centre on evaluation and neglect the role of prototypes in design exploration. They propose an anatomy of prototypes with two dimensions: prototypes as **filters**, which bring out some qualities of a design and leave others aside, and prototypes as **manifestations** of design ideas, which help designers reflect on and explore a design space {{src:lim-stolterman-tenenberg-2008}}.",
        "**Objectives beyond testing.** A review of about 300 articles found four groups of prototyping objectives in the literature: refinement (most often cited), communication, exploration and active learning, meaning gaining knowledge of the design space {{src:camburn-et-al-2017}}. User testing is one form of communication. Exploration and learning are why designers prototype before they know what to test.",
        "**Prototyping cultures.** Organisations develop their own views of which prototypes count. In some, only proof that a product can be produced is respected; in others, only detailed look and feel {{src:houde-hill-1997}}. Some stakeholders expect high-fidelity prototypes and may reject a project shown at low fidelity {{src:camburn-et-al-2017}}. Choosing fidelity is therefore partly a communication decision, not only a research one.",
        "**Investment and fixation.** Evidence from design and engineering points the same way: committing early to one costly artefact narrows exploration. Parallel prototyping improved outcomes and confidence {{src:dow-et-al-2010}}, and fixation with physical models was explained by sunk cost {{src:viswanathan-linsey-2013}}. The practical rule follows: keep early prototypes cheap and plural, and spend on fidelity once the question needs it.",
      ],
      evidence: [
        "Paper prototypes found substantially the same usability problems as high-fidelity prototypes or real products in two experiments {{src:virzi-sokolov-karis-1996}}. Abstract only.",
        "Low- and high-fidelity website prototypes were equally good at uncovering usability issues, independent of medium {{src:walker-takayama-landay-2002}}. Abstract only.",
        "Parallel prototyping produced better-performing, more diverse designs and greater self-efficacy than serial prototyping, in a 33-person experiment on banner ads {{src:dow-et-al-2010}}. Full text read.",
        "Fixation associated with physical models was explained by the sunk cost of building them {{src:viswanathan-linsey-2013}}. Abstract only; engineering idea generation, not interface design.",
        "The role, look-and-feel and implementation model is a conceptual framework drawn from design projects at Apple, not an experimental finding {{src:houde-hill-1997}}. Full text read.",
        "Guidance on fidelity dimensions, Wizard of Oz and code prototypes comes from practitioner and government sources {{src:pernice-2016-prototype-fidelity}} {{src:govuk-making-prototypes}}.",
      ],
      debates: [
        "**Paper or code?** Usability studies found fidelity and medium made little difference to the problems found {{src:virzi-sokolov-karis-1996}} {{src:walker-takayama-landay-2002}}, yet UK government guidance prefers code prototypes for user research because they are more realistic and less distracting {{src:govuk-making-prototypes}}. Both can be true: problem counts are similar, but realism matters for other things, such as mobile behaviour and timing.",
        "**What counts as fidelity?** One view treats fidelity as a single scale from rough to finished; another splits it into interactivity, visuals and content {{src:pernice-2016-prototype-fidelity}}; Houde and Hill argue finish is the wrong axis altogether and propose classifying by the question explored {{src:houde-hill-1997}}.",
        "**Evaluation or exploration?** Much research treats prototypes as things to test. Design researchers argue that their generative role, helping designers think, is at least as important {{src:lim-stolterman-tenenberg-2008}} {{src:camburn-et-al-2017}}.",
      ],
      alternativeModels: [
        "**Low versus high fidelity:** a single scale of finish, common in practice and in early studies {{src:virzi-sokolov-karis-1996}}.",
        "**Fidelity by dimension:** interactivity, visuals and content set independently {{src:pernice-2016-prototype-fidelity}}.",
        "**Filters and manifestations:** prototypes as ways of isolating qualities and of giving form to ideas {{src:lim-stolterman-tenenberg-2008}}.",
      ],
    },
  },

  application: {
    summary: [
      "Prototyping applies from first concept to live service: rough and plural early to explore, focused to answer one question, integrated when the whole experience must be judged.",
    ],
    web: [
      "Code prototypes let you test realistic page behaviour, including on mobile browsers, before building production code {{src:govuk-making-prototypes}}.",
    ],
    mobile: [
      "Test gestures, reach and timing on a real device; paper prototypes find many usability problems {{src:virzi-sokolov-karis-1996}} but cannot show how a swipe or delay feels. Academy interpretation of the limits of paper.",
    ],
    enterprise: [
      "Content fidelity matters for data-heavy screens: realistic tables and values reveal problems placeholder text hides {{src:pernice-2016-prototype-fidelity}}.",
      "Expect stakeholders to read polish as progress; label prototypes clearly {{src:houde-hill-1997}} {{src:pernice-2016-prototype-fidelity}}.",
    ],
    services: [
      "Prototype services in alpha to explore and test different approaches to the whole service before committing to build {{src:govuk-making-prototypes}}; paper mock-ups can stand in for a service encounter {{src:camburn-et-al-2017}}.",
    ],
    steps: [
      "Write the question the prototype must answer and say whether it concerns role, look and feel or implementation.",
      "Decide who will see it: your team, users or decision-makers.",
      "Set interactivity, visuals and content at the lowest fidelity that answers the question.",
      "Make two or more alternatives when the direction is still open.",
      "Test with people, note what you learned, then revise, combine or discard.",
    ],
  },

  whenToUse: [
    "Before committing engineering effort to an idea whose usefulness, usability or feasibility is uncertain.",
    "When a team or stakeholders need a shared, concrete picture of a proposal.",
    "When comparing alternative directions early in a project.",
  ],
  whenNotToUse: [
    "When the question can be answered more cheaply another way, such as by checking analytics or existing research; a prototype should answer a specific question {{src:camburn-et-al-2017}}.",
    "As a shortcut to production: prototype code is not built to production standards {{src:govuk-making-prototypes}}.",
    "At high polish early in a project, when it would invite premature approval or fixation {{src:pernice-2016-prototype-fidelity}} {{src:viswanathan-linsey-2013}}.",
  ],
  advantages: [
    "Finds usability problems before code exists; rough prototypes find many of the same problems as finished ones {{src:virzi-sokolov-karis-1996}} {{src:walker-takayama-landay-2002}}.",
    "Makes ideas concrete for multidisciplinary teams and organisations {{src:houde-hill-1997}} {{src:govuk-making-prototypes}}.",
    "Supports exploration and learning, not only testing {{src:lim-stolterman-tenenberg-2008}} {{src:camburn-et-al-2017}}.",
  ],
  limitations: [
    "A prototype answers only the questions it was built for; integration questions need integration prototypes, which are slow to build {{src:houde-hill-1997}}.",
    "Polished prototypes can be mistaken for working products by users and stakeholders {{src:houde-hill-1997}} {{src:pernice-2016-prototype-fidelity}}.",
    "Studies of fidelity counted usability problems; they say little about visual appeal, timing or emotional response.",
    "Static prototypes depend on the person running them; slow or wrong responses distort a session {{src:pernice-2016-prototype-fidelity}}.",
    "Several sources here were read at abstract level only, so their sample sizes and effect sizes are not reported.",
  ],
  misconceptions: [
    {
      myth: "A prototype is an early version of the product.",
      reality:
        "A prototype is any representation of a design idea used to answer a question about it; it may share nothing with the final build {{src:houde-hill-1997}}.",
    },
    {
      myth: "High-fidelity prototypes find more usability problems.",
      reality:
        "Low- and high-fidelity prototypes found substantially the same problems in comparative studies {{src:virzi-sokolov-karis-1996}} {{src:walker-takayama-landay-2002}}.",
    },
    {
      myth: "Fidelity is one setting, low or high.",
      reality:
        "Interactivity, visuals and content can each be high or low {{src:pernice-2016-prototype-fidelity}}, and Houde and Hill argue finish is the wrong axis for describing prototypes at all {{src:houde-hill-1997}}.",
    },
    {
      myth: "Prototypes are only for user testing.",
      reality:
        "They also serve refinement, communication, exploration and learning {{src:camburn-et-al-2017}}, and help designers think {{src:lim-stolterman-tenenberg-2008}}.",
    },
  ],

  relations: [
    { target: "usability-testing", type: "complementary-to", note: "Prototypes are usually what is tested; testing is how many prototypes answer their question." },
    { target: "design-critique", type: "related-to", note: "Critique often works on prototypes, and parallel prototypes change how critique is received." },
    { target: "wizard-of-oz", type: "related-to", note: "Wizard of Oz is a way of prototyping behaviour by having a person produce the system's responses." },
    { target: "sunk-cost-effect", type: "related-to", note: "Costly prototypes invite fixation; the sunk cost of building explained fixation in one engineering experiment." },
    { target: "design-thinking", type: "applied-in", note: "Prototyping is a core activity in iterative design processes." },
    { target: "design-to-development-handoff", type: "related-to", note: "Prototypes communicate intent to engineers, but prototype code is not production code." },
  ],

  exercises: [
    {
      id: "prototyping-ex-question",
      kind: "assignment",
      level: "beginner",
      title: "One question, one prototype",
      prompt: [
        "Pick a product idea, real or invented (say which). Write three questions about it: one about its role, one about its look and feel, one about its implementation.",
        "For each, describe the cheapest prototype that would answer it and who you would show it to.",
      ],
      deliverable: "Three questions, three prototype descriptions, three audiences.",
      criteria: [
        "Each prototype answers its question and no more",
        "Fidelity is justified by the question, not by habit",
        "At least one prototype involves no code or design software",
      ],
    },
    {
      id: "prototyping-ex-paper-test",
      kind: "scenario",
      level: "intermediate",
      title: "Run a paper prototype test",
      prompt: [
        "Sketch three to six paper screens for one task, such as changing a delivery address. Recruit two people.",
        "One teammate plays 'the computer' and swaps screens; you facilitate. Note every point where the participant hesitates or goes wrong, and every time the 'computer' was slow or showed the wrong screen.",
      ],
      deliverable: "The screens, a list of usability problems and a list of prototype-running problems.",
      criteria: [
        "Separates problems with the design from problems with running the prototype",
        "Facilitation stays neutral and explains the medium, not the design",
        "Proposes changes and says which need a higher-fidelity test",
      ],
    },
    {
      id: "prototyping-ex-strategy",
      kind: "reflection",
      level: "advanced",
      title: "Plan a prototyping strategy",
      prompt: [
        "Your team must decide within six weeks whether to build a voice-controlled feature for a cooking app. Leadership expects a 'demo'.",
        "Write a one-page plan: which questions you will answer in which order, the prototypes for each (including any Wizard of Oz test), how you will avoid fixation, and how you will present a demo without implying the feature is built.",
      ],
      criteria: [
        "Orders questions from role to look and feel to implementation, or justifies another order",
        "Uses parallel or disposable prototypes early",
        "Addresses the risk of a polished demo being taken as a finished product",
      ],
    },
  ],

  quiz: [
    {
      id: "prototyping-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "According to Houde and Hill, what makes something a prototype?",
      options: [
        { text: "It is used to explore or demonstrate some aspect of a future design", correct: true, explanation: "Any representation of a design idea counts, whatever the medium." },
        { text: "It is built with a prototyping tool", correct: false, explanation: "Tools do not define a prototype; even a brick can be one." },
        { text: "It is an interactive version of the final product", correct: false, explanation: "Many prototypes are static or physical." },
        { text: "It has been tested with users", correct: false, explanation: "Prototypes are also used within teams and with organisations." },
      ],
      explanation: "A prototype is defined by its use, not its material.",
      revise: "prototyping",
    },
    {
      id: "prototyping-q-fidelity-evidence",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did comparative studies find about low- and high-fidelity prototypes in usability testing?",
      options: [
        { text: "They uncovered substantially the same usability problems", correct: true, explanation: "Both Virzi et al. and Walker et al. found similar results across fidelity." },
        { text: "High-fidelity prototypes found far more problems", correct: false, explanation: "The studies did not find this." },
        { text: "Paper prototypes cannot be used after the first stage", correct: false, explanation: "Virzi et al. concluded they can be useful throughout development." },
        { text: "Users refuse to test paper prototypes", correct: false, explanation: "Users tested paper prototypes successfully in both studies." },
      ],
      explanation: "For finding usability problems, fidelity mattered little; choose it for other reasons.",
      revise: "prototyping",
    },
    {
      id: "prototyping-q-question",
      kind: "scenario",
      level: "intermediate",
      prompt: "A team wants to know whether a new route-planning app would fit how delivery drivers organise their day. Which prototype suits this question best?",
      options: [
        { text: "A storyboard or role-play of a driver's day with the app", correct: true, explanation: "This is a role question: what the app is for in someone's life." },
        { text: "A pixel-perfect clickable prototype of the map screen", correct: false, explanation: "That explores look and feel, not whether the app fits the drivers' day." },
        { text: "A code test of the routing algorithm's speed", correct: false, explanation: "That answers an implementation question." },
        { text: "No prototype; build the app and see", correct: false, explanation: "Building first is the most expensive way to learn." },
      ],
      explanation: "Match the prototype to the class of question: role, look and feel or implementation.",
      revise: "prototyping",
    },
    {
      id: "prototyping-q-fixation",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "What explained design fixation with physical models in Viswanathan and Linsey's experiment?",
      options: [
        { text: "The sunk cost of time and effort spent building them", correct: true, explanation: "The results tied fixation to the cost of building; the models themselves did not inherently cause it." },
        { text: "Physical models always cause fixation", correct: false, explanation: "The authors concluded they do not inherently do so." },
        { text: "Sketching causes more fixation than building", correct: false, explanation: "That was not their finding." },
        { text: "Fixation only affects novices", correct: false, explanation: "The study did not report that." },
      ],
      explanation: "Keep early prototypes cheap so that investment does not narrow exploration.",
      revise: "prototyping",
    },
    {
      id: "prototyping-q-code",
      kind: "true-false",
      level: "beginner",
      prompt: "Code from a successful prototype should be copied straight into production to save time.",
      options: [
        { text: "True", correct: false, explanation: "Prototype code is written to learn quickly, not to run a live service." },
        { text: "False", correct: true, explanation: "Prototype code need not meet production standards for security or performance, and GOV.UK guidance says not to copy it into production." },
      ],
      explanation: "Prototype to learn; build production code to production standards.",
      revise: "prototyping",
    },
  ],

  flashcards: [
    { id: "prototyping-fc-1", front: "Houde and Hill's three classes of design question", back: "Role, look and feel, implementation; integration prototypes combine all three." },
    { id: "prototyping-fc-2", front: "Three dimensions of prototype fidelity (NN/g)", back: "Interactivity, visuals, content." },
    { id: "prototyping-fc-3", front: "Low vs high fidelity in usability testing", back: "Comparative studies found substantially the same usability problems." },
    { id: "prototyping-fc-4", front: "Wizard of Oz prototype", back: "A hidden person produces the system's responses, so behaviour can be tested before it is built." },
    { id: "prototyping-fc-5", front: "Four prototyping objectives (Camburn et al.)", back: "Refinement, communication, exploration, active learning." },
  ],

  references: [
    { source: "houde-hill-1997", role: "primary", note: "Role, look and feel, implementation and integration; full text read." },
    { source: "virzi-sokolov-karis-1996", role: "primary", note: "Low- vs high-fidelity usability problem detection; abstract read." },
    { source: "walker-takayama-landay-2002", role: "primary", note: "Fidelity and medium in web prototype tests; abstract read." },
    { source: "dow-et-al-2010", role: "primary", note: "Parallel versus serial prototyping; full text read." },
    { source: "viswanathan-linsey-2013", role: "primary", note: "Sunk cost and fixation with physical models; abstract read." },
    { source: "lim-stolterman-tenenberg-2008", role: "primary", note: "Prototypes as filters and manifestations; abstract read." },
    { source: "camburn-et-al-2017", role: "further", note: "Review of prototyping objectives and techniques; open-access sections read." },
    { source: "tohidi-et-al-2006", role: "further", note: "Single versus multiple designs in testing; abstract read." },
    { source: "pernice-2016-prototype-fidelity", role: "explanatory", note: "Practitioner guidance on fidelity and running prototype tests; read." },
    { source: "govuk-making-prototypes", role: "explanatory", note: "Government guidance on prototypes in service delivery; read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The claim that rough prototypes find many of the same usability problems as polished ones rests on two comparative studies (abstracts read). The case for cheap, parallel prototyping rests on a 33-person experiment (full text read) and an engineering experiment on sunk cost and fixation (abstract read). The role, look-and-feel and implementation model is a conceptual framework from design practice (full text read), and the objectives come from a literature review (sections read). Guidance on fidelity dimensions, Wizard of Oz and code prototypes is practitioner and government advice. The fidelity studies counted usability problems and do not cover aesthetic judgement, timing or emotional response.",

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
  lastVerifiedAt: "2026-12-15",
});
