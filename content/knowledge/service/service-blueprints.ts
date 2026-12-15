import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "service-blueprints",
  slug: "service-blueprints",
  title: "Service Blueprints",
  alternateNames: ["Service blueprinting", "Service blueprint"],
  summary:
    "A diagram that lines up what a person does in a service with what staff and systems do in view and out of sight, so handoffs, waits and weak links become visible. Its value is in the conversations it enables; evidence comes from cases.",
  definition:
    "A **service blueprint** is a diagram that aligns the steps a person takes in one service journey with the frontstage actions they see, the backstage actions that support them, the internal processes behind those, and the physical or digital evidence involved {{src:nng-service-blueprints}}. Shostack proposed blueprinting as the first step towards designing services rationally {{src:shostack-1982}}, separating what the customer sees from the work behind a line of visibility {{src:kimbell-2011-designing-for-service}}. Bitner, Ostrom and Morgan developed it into a practical technique for service innovation grounded in the customer's experience {{src:bitner-ostrom-morgan-2008}}.",
  primaryType: "technique",
  secondaryTypes: [],
  domain: "service",
  subcategory: "journeys",
  tags: ["frontstage", "backstage", "line of visibility", "touchpoints", "handoffs", "service design", "process mapping"],
  difficulty: "intermediate",
  disciplines: ["Service design", "Service marketing", "Operations management", "Business process management"],
  learningObjectives: [
    "Name the layers and lines of a service blueprint and what each shows.",
    "Build a blueprint for one scenario from research with users and staff.",
    "Use a blueprint to find handoffs, repeated questions, waits and dependencies.",
    "Choose between a blueprint, a journey map and a process model for a given question.",
  ],
  prerequisites: ["service-design"],

  levels: {
    beginner: {
      explanation: [
        "When you collect a parcel from a locker, you see a text message, a screen and a door that opens. You do not see the courier scanning the parcel, the system assigning a locker or the code being generated. A **service blueprint** draws both: the person's steps on top, and everything that makes each step possible underneath {{src:nng-service-blueprints}}.",
        "A horizontal **line of visibility** separates what the person can see from what they cannot {{src:kimbell-2011-designing-for-service}}. Problems the person feels above the line, such as long waits or being asked the same question twice, often start below it {{src:nng-service-blueprints}}.",
        "Each blueprint covers one scenario, such as ordering a takeaway or eating in, because the steps behind them differ {{src:nng-service-blueprints}}.",
      ],
      analogy:
        "A theatre programme lists the actors on stage. A blueprint is like the stage manager's sheet, which also lists the lighting cues, scene changes and props that must be ready behind the curtain for each scene.",
      everydayExamples: [
        "Click-and-collect shopping: order online, receive a notification, pick up in store.",
        "A hospital outpatient visit: letter, check-in kiosk, waiting room, consultation, follow-up.",
        "Hotel check-in: booking, arrival, key card, room ready.",
      ],
      vocabulary: [
        { term: "Customer actions", meaning: "The steps, choices and interactions the person performs to reach their goal." },
        { term: "Frontstage actions", meaning: "What staff or self-service technology do in view of the person." },
        { term: "Backstage actions", meaning: "Work done out of sight to support the frontstage." },
        { term: "Support processes", meaning: "Internal steps and systems that make all of the above possible." },
        { term: "Evidence", meaning: "The props and places involved, such as a receipt, a screen, a sign or an email." },
        { term: "Line of visibility", meaning: "The line separating what the person can see from what they cannot." },
      ],
    },
    intermediate: {
      explanation: [
        "**Anatomy.** A blueprint is organised in rows: customer actions, frontstage actions, backstage actions and support processes, with evidence shown for each step. Three lines separate them: the line of interaction (direct contact between person and organisation), the line of visibility (seen versus unseen) and the line of internal interaction (contact staff versus those who support them) {{src:nng-service-blueprints}}.",
        "**Why mandated rows matter.** Compared with a business process model (BPMN) of the same hotel stay, a blueprint fixes its lanes for customer actions, customer-facing staff and backstage functions and systems, so points of contact can be analysed; it also includes physical evidence as visible cues to quality, which BPMN lacks. The two can be used together {{src:milton-johnson-2012}}.",
        "**Origins and purpose.** Shostack argued that visualising a service was the first step towards designing it rationally, and that modelling and blueprinting allow the experimentation that service innovation needs {{src:shostack-1982}}; she later described structural process design as a way to engineer service positioning {{src:shostack-1987}}. Bitner and colleagues presented blueprinting as a practical innovation technique because services are produced in real time by customers, staff and technology {{src:bitner-ostrom-morgan-2008}}.",
        "**Across channels.** The Service Experience Blueprint extends the idea to services with several interfaces: study what customers need at each activity, decide which interface (branch, phone, web, app) suits it best, and design each interface to hand people to another when that improves the overall experience {{src:patricio-fisk-cunha-2008}}. In Multilevel Service Design it is the tool for individual service encounters {{src:patricio-et-al-2011}}.",
      ],
      howItWorks: [
        "**Align layers by step.** Every column is one moment in the journey; reading down it shows what that moment depends on {{src:nng-service-blueprints}}.",
        "**Draw the lines.** The lines of interaction, visibility and internal interaction show where the person meets the organisation and where work passes between teams {{src:nng-service-blueprints}}.",
        "**Mark dependencies.** Arrows between rows show which actions depend on which; double arrows mark mutual dependence {{src:nng-service-blueprints}}.",
        "**Add what matters.** Time, policy, staff emotion or cost can be added where they explain the problem {{src:nng-service-blueprints}}.",
      ],
      implementation: [
        "**Pick one scenario and goal.** Name the person, the goal and the start and end points; make another blueprint for another scenario {{src:nng-service-blueprints}}.",
        "**Start from research.** Take customer actions from research or an existing journey map; interview and shadow frontstage and backstage staff for the lower rows {{src:nng-service-blueprints}}.",
        "**Build it with the people in it.** Draft the blueprint in a workshop with staff from each team involved; their corrections are part of the findings {{src:bitner-ostrom-morgan-2008}}.",
        "**Look for failure points.** Mark handoffs, waits, repeated questions and steps with no owner. Information gathered early can often be reused later instead of asked again {{src:nng-service-blueprints}}.",
        "**Draw the future state.** Blueprint the proposed service too, and compare it with the current one to plan changes and responsibilities.",
        "**Keep it alive.** Store it where teams can update it; a blueprint that is never revisited stops matching the service.",
      ],
      scenarios: [
        "A bank's account-opening blueprint shows that customers enter their address online, then are asked for it again at the branch because the branch system cannot read the online form. Connecting the two removes a step for the customer and for staff.",
        "A clinic blueprints its booking journey and finds that cancellations made by phone are not passed to the reminder system, so patients receive reminders for cancelled appointments. The fix is a backstage process change.",
        "A team asked to 'improve the returns page' blueprints the returns service and finds the main complaint is refund delay, caused by warehouse checks done in weekly batches. The page was not the problem.",
      ],
    },
    advanced: {
      explanation: [
        "**A boundary object.** A blueprint's value lies partly in what it does socially: it gives customer-facing and back-office staff one picture of the same service and shows back-office staff their role in what customers experience {{src:milton-johnson-2012}}. This is also a limit: the diagram does not change the service; decisions made with it do.",
        "**Choosing the representation.** A journey map shows the person's path and experience; a blueprint adds the organisation behind it {{src:nng-service-blueprints}}; a process model specifies workflows in detail and supports systems work {{src:milton-johnson-2012}}. Using a blueprint where a process model is needed, or the reverse, loses either the customer's view or the precision engineers require.",
        "**Scaling to multichannel services.** One blueprint per scenario works for a single journey, but services with several interfaces also need decisions about which channel does what and how people move between them {{src:patricio-fisk-cunha-2008}} {{src:patricio-et-al-2011}}.",
        "**What the evidence is.** Support comes from method papers with case examples {{src:bitner-ostrom-morgan-2008}} {{src:patricio-fisk-cunha-2008}}, a single-example comparison with BPMN {{src:milton-johnson-2012}} and practitioner accounts {{src:nng-service-blueprints}}. None of the sources read reports a controlled comparison of services improved with and without blueprinting.",
      ],
      evidence: [
        "Blueprinting described as a practical technique with real case examples across applications {{src:bitner-ostrom-morgan-2008}}.",
        "Service Experience Blueprint applied in two redesigns at a multichannel bank {{src:patricio-fisk-cunha-2008}}.",
        "Comparison with BPMN using one hotel-stay example: mandated lanes and physical evidence distinguish blueprints {{src:milton-johnson-2012}}.",
        "Practitioner account of elements, lines and benefits {{src:nng-service-blueprints}}.",
      ],
      debates: [
        "**Customer view or organisation view?** Blueprints centre the customer; process models centre the organisation; each loses something the other keeps {{src:milton-johnson-2012}}.",
        "**Specification or conversation?** Shostack framed blueprints as a way to specify and engineer services {{src:shostack-1982}} {{src:shostack-1987}}; design practice uses them to explore with stakeholders {{src:kimbell-2011-designing-for-service}}.",
      ],
      alternativeModels: [
        "**Customer journey maps**, which show the person's experience without the organisation behind it {{src:nng-service-blueprints}}.",
        "**Business process models (BPMN)**, which specify organisational workflows in detail {{src:milton-johnson-2012}}.",
        "**Service Experience Blueprint**, for allocating activities across several interfaces {{src:patricio-fisk-cunha-2008}}.",
      ],
    },
  },

  method: {
    procedure: [
      "Choose one scenario, the person and their goal, with start and end points.",
      "Gather evidence: research with users, observation and interviews with frontstage and backstage staff, existing process documents.",
      "Lay out customer actions as columns, from research or a journey map.",
      "Add evidence, frontstage actions, backstage actions and support processes under each step; draw the lines of interaction, visibility and internal interaction.",
      "Mark dependencies, handoffs, waits, repeated questions and failure points; add time, policy or cost where relevant.",
      "Review the blueprint with each team involved; correct it; draft a future-state blueprint and agree owners for changes.",
    ],
    participants: "A cross-functional group: designers or researchers facilitating, plus staff from each frontstage and backstage team in the scenario; users take part through the research.",
    duration: "Illustrative: a first draft in one or two workshops after research; longer for services spanning many teams.",
    inputs: ["User research or a journey map", "Staff interviews and observation", "Process documents and system diagrams", "Policies and regulations"],
    outputs: ["Current-state blueprint", "List of failure points and opportunities", "Future-state blueprint", "Agreed owners for changes"],
    purpose: "both",
    data: "qualitative",
  },

  origin: {
    contributors: ["G. Lynn Shostack", "Mary Jo Bitner", "Amy L. Ostrom", "Felicia N. Morgan"],
    period: "1980s (introduced in service marketing); developed as a practical technique in the 2000s",
    problem: "Services had no shared way to be visualised and specified, so the customer's experience and the work behind it were managed separately.",
    narrative: [
      "Shostack proposed blueprinting as the first step to rational service design {{src:shostack-1982}} and later used structural process design for service positioning {{src:shostack-1987}}.",
      "Bitner, Ostrom and Morgan presented blueprinting as a practical, customer-grounded technique for service innovation {{src:bitner-ostrom-morgan-2008}}.",
      "The Service Experience Blueprint extended it to multi-interface services {{src:patricio-fisk-cunha-2008}}, and it became a standard tool in service design practice {{src:nng-service-blueprints}}.",
    ],
    attributionNote: "Shostack's 1984 Harvard Business Review article, often cited as the classic statement, was not read for this entry; the account here rests on her 1982 and 1987 abstracts and on later sources.",
  },

  application: {
    summary: [
      "Use a service blueprint when a person's experience depends on work by several teams or systems, and you need to find where it fails or how to change it.",
    ],
    web: [
      "After a form is submitted: blueprint what staff and systems do, and where the person can see progress.",
    ],
    mobile: [
      "App notifications and status screens: show which backstage event triggers each one, so they stay accurate.",
    ],
    enterprise: [
      "Internal services such as IT support or onboarding: blueprint requests across teams to find handoffs with no owner.",
    ],
    services: [
      "Multichannel services: blueprint each scenario and decide which channel handles which activity {{src:patricio-fisk-cunha-2008}}.",
      "Public services that cross departments: show who owns each step behind the visible journey.",
    ],
    steps: [
      "Choose a scenario and goal.",
      "Research users and staff.",
      "Lay out customer actions, then the frontstage, backstage, processes and evidence.",
      "Draw the three lines and the dependencies.",
      "Mark failure points and opportunities.",
      "Review with every team; draft the future state and assign owners.",
    ],
  },

  whenToUse: [
    "When a problem crosses teams, channels or systems.",
    "When a digital touchpoint works but the overall service still fails.",
    "When aligning frontstage and back-office staff on one picture of a service.",
  ],
  whenNotToUse: [
    "For a problem contained in one screen; usability testing is quicker.",
    "As a substitute for a detailed process model when systems need to be specified {{src:milton-johnson-2012}}.",
    "Without research: a blueprint drawn from assumptions repeats the organisation's view.",
  ],
  advantages: [
    "Makes backstage causes of frontstage problems visible.",
    "Gives different teams one shared picture of a service.",
    "Supports both diagnosing the current service and planning a future one.",
  ],
  limitations: [
    "One blueprint covers one scenario; complex services need several {{src:nng-service-blueprints}}.",
    "Less precise than process models for specifying systems {{src:milton-johnson-2012}}.",
    "Evidence of benefit comes from cases and practitioner accounts, not controlled comparisons.",
    "Blueprints go out of date unless someone owns and updates them.",
  ],
  misconceptions: [
    {
      myth: "A service blueprint is a journey map.",
      reality: "A journey map shows the person's path; a blueprint adds the frontstage, backstage and processes behind it {{src:nng-service-blueprints}}.",
    },
    {
      myth: "Making the blueprint improves the service.",
      reality: "The diagram supports decisions; the service changes only when processes, systems or roles do.",
    },
    {
      myth: "A blueprint is the same as a process flowchart.",
      reality: "Blueprints fix lanes around the customer and include evidence; process models centre the organisation's workflow {{src:milton-johnson-2012}}.",
    },
  ],

  relations: [
    { target: "service-design", type: "applied-in", note: "Blueprinting is service design's main tool for showing a service's frontstage with the backstage work behind it." },
    { target: "customer-journey-mapping", type: "complementary-to", note: "A journey map shows the person's path and experience; the blueprint adds the organisation behind each step." },
    { target: "frontstage-and-backstage", type: "related-to", note: "The line of visibility in a blueprint is where frontstage and backstage meet." },
    { target: "touchpoints", type: "related-to", note: "Each column of a blueprint is a touchpoint, with the evidence and work behind it." },
  ],

  exercises: [
    {
      id: "service-blueprints-ex-draft",
      kind: "assignment",
      level: "beginner",
      title: "Blueprint a coffee order",
      prompt: [
        "Draw a blueprint for ordering a coffee to take away at a café you know.",
        "Use five rows: customer actions, evidence, frontstage, backstage, support processes. Draw the line of visibility and mark one place where the experience could fail because of something backstage.",
      ],
      deliverable: "A hand-drawn or digital blueprint with one marked failure point.",
      criteria: ["Has all five rows aligned by step", "Places the line of visibility correctly", "Includes at least one support process such as payment", "Links a failure point to a backstage cause"],
    },
    {
      id: "service-blueprints-ex-diagnose",
      kind: "scenario",
      level: "intermediate",
      title: "Find the repeated question",
      prompt: [
        "Customers of an insurer report being asked for their policy number on the website, again by the phone agent and again in a follow-up letter.",
        "Sketch the blueprint for 'reporting a claim' and show where the information is lost. Propose a backstage change and say who must agree to it.",
      ],
      deliverable: "A sketch blueprint, the point of loss, a proposed change and its owners.",
      criteria: ["Shows each channel's step", "Identifies the backstage gap", "Proposes a change below the line of visibility", "Names the teams that own it"],
    },
    {
      id: "service-blueprints-ex-choose",
      kind: "critique",
      level: "advanced",
      title: "Blueprint, journey map or process model?",
      prompt: [
        "For each case, choose a representation and justify it: (a) understanding why new customers abandon a subscription in week two; (b) specifying a new claims workflow for developers; (c) getting branch and call-centre staff to agree how a complaint is handled.",
      ],
      deliverable: "Three choices with one paragraph each.",
      criteria: ["Matches the journey map to experience questions", "Matches process models to system specification", "Matches blueprints to cross-team alignment", "Notes where two could be combined"],
    },
  ],

  quiz: [
    {
      id: "service-blueprints-q-line",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does the line of visibility separate in a service blueprint?",
      options: [
        { text: "What the person can see from what happens out of their sight.", correct: true, explanation: "Frontstage above, backstage below." },
        { text: "Digital from physical touchpoints.", correct: false, explanation: "Both can be above or below the line." },
        { text: "Good steps from bad steps.", correct: false, explanation: "Failure points are marked separately." },
        { text: "Customers from prospects.", correct: false, explanation: "Not a blueprint concept." },
      ],
      explanation: "The line of visibility splits seen and unseen work.",
    },
    {
      id: "service-blueprints-q-rows",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which of these is NOT one of the usual rows of a service blueprint?",
      options: [
        { text: "Competitor prices.", correct: true, explanation: "Not a standard row." },
        { text: "Customer actions.", correct: false, explanation: "A core row." },
        { text: "Backstage actions.", correct: false, explanation: "A core row." },
        { text: "Support processes.", correct: false, explanation: "A core row." },
      ],
      explanation: "Customer, frontstage, backstage, processes and evidence.",
    },
    {
      id: "service-blueprints-q-bpmn",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "Compared with a BPMN process model, what does a service blueprint add?",
      options: [
        { text: "Fixed lanes around the customer's contact points and physical evidence as visible cues of quality.", correct: true, explanation: "Both are distinctive features of blueprints." },
        { text: "More precise workflow specification for software.", correct: false, explanation: "That is a strength of BPMN." },
        { text: "Nothing; they are the same.", correct: false, explanation: "They differ in focus and elements." },
        { text: "Financial forecasts.", correct: false, explanation: "Not part of either." },
      ],
      explanation: "The two are complementary.",
    },
    {
      id: "service-blueprints-q-critique",
      kind: "critique",
      level: "advanced",
      prompt: "A team produces a detailed blueprint in a week without talking to backstage staff. What is the main risk?",
      options: [
        { text: "The backstage rows reflect assumptions, so the causes of failure may be wrong.", correct: true, explanation: "Backstage knowledge comes from the people who do the work." },
        { text: "The blueprint will be too short.", correct: false, explanation: "Length is not the issue." },
        { text: "Blueprints should never include backstage work.", correct: false, explanation: "Backstage work is the point." },
        { text: "No risk; customers do not see backstage work.", correct: false, explanation: "They feel its effects." },
      ],
      explanation: "Research both sides of the line.",
    },
  ],

  flashcards: [
    { id: "service-blueprints-fc-1", front: "Service blueprint", back: "A diagram aligning customer actions with frontstage, backstage, support processes and evidence for one scenario." },
    { id: "service-blueprints-fc-2", front: "Three lines", back: "Interaction (contact), visibility (seen versus unseen), internal interaction (contact staff versus support)." },
    { id: "service-blueprints-fc-3", front: "Shostack 1982", back: "Introduced blueprinting as the first step towards designing services rationally." },
    { id: "service-blueprints-fc-4", front: "Blueprint versus BPMN", back: "Blueprints fix lanes around customer contact and include physical evidence; BPMN centres organisational workflow." },
    { id: "service-blueprints-fc-5", front: "Service Experience Blueprint", back: "Extends blueprinting to multi-interface services: allocate activities to the best channel and link channels." },
  ],

  references: [
    { source: "shostack-1982", role: "primary", note: "Introduced blueprinting; abstract read 2026-12-15." },
    { source: "bitner-ostrom-morgan-2008", role: "primary", note: "Blueprinting as a practical technique; abstract read 2026-12-15." },
    { source: "patricio-fisk-cunha-2008", role: "primary", note: "Service Experience Blueprint; abstract read 2026-12-15." },
    { source: "milton-johnson-2012", role: "primary", note: "Blueprint versus BPMN; structured abstract read 2026-12-15." },
    { source: "nng-service-blueprints", role: "explanatory", note: "Elements, lines and practice; read 2026-12-15." },
    { source: "kimbell-2011-designing-for-service", role: "explanatory", note: "Describes Shostack's blueprint and line of visibility; read 2026-12-15." },
    { source: "shostack-1987", role: "explanatory", note: "Structural process design for service positioning; abstract read 2026-12-15." },
    { source: "patricio-et-al-2011", role: "further", note: "Blueprints within Multilevel Service Design; abstract read 2026-12-15." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Peer-reviewed: blueprinting is described and applied in service management journals with case examples, and compared with BPMN. Qualified: no source read reports a controlled comparison of outcomes with and without blueprinting; the BPMN comparison uses one example. Practitioner guidance (Nielsen Norman Group) describes elements and benefits. The NN/g article and Kimbell 2011 were read; the journal articles at abstract level.",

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
