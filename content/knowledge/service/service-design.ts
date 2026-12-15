import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "service-design",
  slug: "service-design",
  title: "Service Design",
  alternateNames: ["Designing for service", "Service design thinking"],
  summary:
    "Designing a whole service, not just one screen: the journey a person takes across channels and over time, and the staff, processes, technology and partners behind it. Its methods are well described; evidence of its outcomes comes mostly from case studies.",
  definition:
    "**Service design** is the practice of designing services as a whole: what a person does over time and across channels to get something done, and the people, processes, technologies and organisations that make each step possible. Early management writing argued that services could be designed deliberately and visualised in a blueprint {{src:shostack-1982}}. Designers who describe their work as service design treat services as social and material, relational and unfolding over time, with value created as people use them {{src:kimbell-2011-designing-for-service}}. UK government guidance turns this into practice: understand users and their needs, solve a whole problem for users and provide a joined-up experience across all channels {{src:govuk-service-standard}}.",
  primaryType: "discipline",
  secondaryTypes: [],
  domain: "service",
  subcategory: "service-design",
  tags: ["services", "journeys", "channels", "touchpoints", "frontstage", "backstage", "co-design", "public services", "value co-creation"],
  difficulty: "intermediate",
  disciplines: ["Service design", "Service marketing", "Operations management", "Interaction design", "Public policy"],
  learningObjectives: [
    "Explain what service design adds to screen-level UX: time, channels, staff, systems and organisations.",
    "Describe the three levels at which a service can be designed: concept, system and encounter.",
    "Trace the discipline's roots in service marketing and in design practice, and the debate about what a service is.",
    "Plan service design work that involves users, staff and managers, and judge the limits of its evidence.",
  ],
  prerequisites: ["user-centred-design"],

  levels: {
    beginner: {
      explanation: [
        "Think about renewing a passport. You read a web page, fill in a form, send photos, wait, perhaps phone a helpline, and receive the passport by post. Each step involves a different channel and often a different team. A beautiful form does not help if the photo rules are unclear or the helpline cannot see your application.",
        "**Service design** looks at that whole journey and everything behind it. It asks what the person is trying to do from start to finish, and what staff, processes and systems have to work together to make that possible {{src:govuk-service-standard}}.",
        "Service designers make the invisible parts visible, for example with a **service blueprint**, a diagram that shows the steps a person takes alongside what staff and systems do out of sight {{src:shostack-1982}} {{src:bitner-ostrom-morgan-2008}}. They also work with the people who deliver the service, not only with its users {{src:kimbell-2011-designing-for-service}}.",
      ],
      analogy:
        "A restaurant meal is more than the plate. It includes the booking, the welcome, the wait, the kitchen, the bill and the walk home. Improving the menu alone will not fix a booking system that loses reservations.",
      everydayExamples: [
        "Moving house: telling your bank, council, energy supplier and doctor, each with its own form.",
        "Returning an online purchase: label, drop-off point, refund email and the money arriving.",
        "Starting at a new job: contract, equipment, accounts, induction and a first payslip.",
      ],
      vocabulary: [
        { term: "Service", meaning: "Something a person uses over time, often across several channels, to get an outcome, delivered by people, processes and technology." },
        { term: "Touchpoint", meaning: "Any point where a person meets the service: a page, a letter, a call, a counter, an app notification." },
        { term: "Channel", meaning: "The medium a touchpoint uses, such as web, phone, post or in person." },
        { term: "Frontstage and backstage", meaning: "What the person sees, and the work that happens out of sight to support it." },
        { term: "Service blueprint", meaning: "A diagram that aligns the person's steps with the visible touchpoints and the backstage work behind them." },
      ],
    },
    intermediate: {
      explanation: [
        "**Two roots.** Service marketing and operations argued from the early 1980s that services could be designed deliberately rather than left to grow, and that the first step was a way to visualise them: Shostack's blueprint {{src:shostack-1982}}. Later, blueprinting was developed into a practical technique grounded in the customer's experience, because methods built for static physical products do not suit services produced in real time by customers, staff and technology {{src:bitner-ostrom-morgan-2008}}. Separately, design practitioners began to describe their work on services as service design {{src:kimbell-2011-designing-for-service}}.",
        "**What a service is.** Older accounts defined services by contrast with goods, through intangibility, heterogeneity, inseparability and perishability; these characteristics have been shown not to hold across all services {{src:kimbell-2011-designing-for-service}}. Service-dominant logic goes further, treating service, not goods, as the basis of economic exchange and value as co-created with the customer {{src:vargo-lusch-2004}}.",
        "**Three levels.** Multilevel Service Design separates the service concept (what value the service offers within the customer's wider set of providers), the service system (its architecture across channels and how people move between them) and each service encounter (an interaction step by step, mapped in a service experience blueprint) {{src:patricio-et-al-2011}}.",
        "**What service designers do.** In an ethnographic study of three consultancies, designers treated services as social and material, relational and temporal, and worked through an exploratory enquiry into the experiences of different stakeholders, involving managers as they went {{src:kimbell-2011-designing-for-service}}. Case studies suggest design contributes across new service development: understanding experiences in context, co-design, prototyping, aligning the people in the system to the user's experience, and building staff capability {{src:yu-sangiorgi-2018}}.",
        "**Many touchpoints, many owners.** Customers now meet organisations through many touchpoints in several channels, and delivering a good experience means integrating several business functions and outside partners {{src:lemon-verhoef-2016}}. Government guidance asks teams to scope services around how users think rather than how the organisation is divided, without building services so large that they become hard to use {{src:govuk-service-standard}}.",
      ],
      howItWorks: [
        "**Start from the whole problem.** Frame the service around what the person needs to achieve, end to end {{src:govuk-service-standard}}.",
        "**Make the service visible.** Map journeys and blueprints so frontstage and backstage can be discussed together {{src:shostack-1982}} {{src:bitner-ostrom-morgan-2008}}.",
        "**Design at several levels.** Decide the concept, the system across channels, and each encounter {{src:patricio-et-al-2011}}.",
        "**Involve the people in the service.** Users, staff and managers take part in understanding and redesigning it {{src:kimbell-2011-designing-for-service}} {{src:yu-sangiorgi-2018}}.",
        "**Prototype and iterate.** Test changes to resources and processes, not only to interfaces, before scaling them {{src:yu-sangiorgi-2018}}.",
      ],
      implementation: [
        "**Scope by the user's goal.** Name the outcome a person wants (\"get my passport\") and list every channel and team involved, including ones outside your organisation {{src:govuk-service-standard}}.",
        "**Research both sides.** Observe and interview people using the service and the staff delivering it; backstage pain often explains frontstage failure.",
        "**Blueprint the current service** before proposing a new one, marking where handoffs, waits and repeated questions occur {{src:bitner-ostrom-morgan-2008}}.",
        "**Consider alternatives to building.** Sometimes the answer is better content, a change in policy, a partner or an open API rather than a new digital service {{src:govuk-service-standard}}.",
        "**Prototype the service, not just the screens.** Try a new process with a small group of staff and users, for example a changed appointment flow, before rebuilding systems {{src:yu-sangiorgi-2018}}.",
        "**Agree ownership.** Decide who is responsible for each part of the journey and how changes will be coordinated across teams {{src:govuk-service-standard}}.",
      ],
      scenarios: [
        "A clinic's online booking tool tests well, yet patients still miss appointments. A blueprint shows that reminder texts come from a separate system that does not know about rebookings. Fixing the data link does more than redesigning the booking screen.",
        "A council plans a new app for reporting potholes. Mapping the whole service shows most reports already arrive by phone and the delay is in scheduling repairs. The team improves scheduling and adds status updates to existing channels instead.",
        "A bank redesigns account opening. Designers run workshops with branch staff, call-centre staff and compliance, prototype a shared checklist in two branches, and adjust it before rolling it out.",
      ],
    },
    advanced: {
      explanation: [
        "**A contested object.** It has proved hard to agree what services are; Kimbell's framework crosses two questions, whether service is a category distinct from goods or the basis of all exchange, and whether design is problem-solving or exploratory enquiry, giving different traditions including service engineering and what she calls designing for service {{src:kimbell-2011-designing-for-service}}. Which view a team holds shapes whether it specifies a service in advance or explores it with the people in it.",
        "**Value co-creation as a design target.** If value is co-created in use {{src:vargo-lusch-2004}}, service design's job is to help people apply their own resources and to align the organisation behind them; case studies of service design projects suggest it can connect managerial practice to that aim {{src:yu-sangiorgi-2018}}.",
        "**From services to transformation.** Service design has moved into organisational and social change, for example in public services, where co-production requires developing staff, the public and the organisation together. Sangiorgi argues it entered these fields with little grounding in their theories and urges designers to adopt organisational development and action research principles and to reflect on power and control {{src:sangiorgi-2011}}.",
        "**A research agenda, not a settled science.** Enhancing service design and stimulating service innovation are among the research priorities set for service science {{src:ostrom-et-al-2010}}. The evidence cited here comes from frameworks, an ethnography and case studies {{src:patricio-et-al-2011}} {{src:kimbell-2011-designing-for-service}} {{src:yu-sangiorgi-2018}}; none of the sources read reports a controlled comparison of service outcomes with and without service design.",
      ],
      evidence: [
        "Ethnography of three service design consultancies: services approached as socio-material, relational and temporal; design as exploratory enquiry involving managers {{src:kimbell-2011-designing-for-service}}.",
        "Multiple case studies: design contributions across new service development, from understanding experience to building staff capability {{src:yu-sangiorgi-2018}}.",
        "Method development with applications to a grocery service and a bank service {{src:patricio-et-al-2011}}; blueprinting with case examples {{src:bitner-ostrom-morgan-2008}}.",
        "Customer experience research: many touchpoints and channels require integration across functions and partners {{src:lemon-verhoef-2016}}.",
      ],
      debates: [
        "**Are services different from goods?** Distinguishing characteristics do not generalise; service-dominant logic treats all exchange as service {{src:kimbell-2011-designing-for-service}} {{src:vargo-lusch-2004}}.",
        "**Specify or explore?** Engineering traditions specify services in advance; designing for service treats them as explored with stakeholders {{src:kimbell-2011-designing-for-service}}.",
        "**How far should designers reach?** Transformation work enters organisational and social change and raises questions of power {{src:sangiorgi-2011}}.",
        "**Whole problem or manageable scope?** Joining up services must be balanced against building services too large to use {{src:govuk-service-standard}}.",
      ],
      alternativeModels: [
        "**Service engineering and new service development**, which specify services through systematic procedures {{src:kimbell-2011-designing-for-service}}.",
        "**Customer experience management**, rooted in marketing, focused on touchpoints and journeys {{src:lemon-verhoef-2016}}.",
        "**Multilevel Service Design**, an interdisciplinary method spanning concept, system and encounter {{src:patricio-et-al-2011}}.",
      ],
    },
  },

  origin: {
    contributors: ["G. Lynn Shostack", "Mary Jo Bitner", "Stephen Vargo and Robert Lusch", "Lucy Kimbell", "Daniela Sangiorgi"],
    period: "1980s (service marketing and blueprinting); established as a design practice from the 2000s",
    problem: "Services were managed but rarely designed: the person's experience across channels and the work behind it were not planned as a whole.",
    narrative: [
      "Shostack argued that services could be designed deliberately and proposed the blueprint as a way to visualise them {{src:shostack-1982}}; blueprinting was later developed into a practical technique for service innovation {{src:bitner-ostrom-morgan-2008}}.",
      "Service-dominant logic reframed service as the basis of exchange and value as co-created {{src:vargo-lusch-2004}}, a view that service designers drew on {{src:kimbell-2011-designing-for-service}}.",
      "Design consultancies began to describe their work as service design; research described what they did {{src:kimbell-2011-designing-for-service}}, and the field extended into public services and transformation {{src:sangiorgi-2011}}. Government digital services adopted standards built around whole problems and joined-up channels {{src:govuk-service-standard}}.",
    ],
    attributionNote: "The sources read do not date the first use of the term 'service design'. Shostack's 1984 Harvard Business Review article and practitioner books on service design were not read for this entry.",
  },

  application: {
    summary: [
      "Use service design when an outcome depends on several steps, channels or teams, or when a digital product sits inside a larger service. Its distinctive contribution is to treat staff, processes and systems as part of the design.",
    ],
    web: [
      "Make web journeys part of the whole service: what happens after a form is submitted, and how people can check progress {{src:govuk-service-standard}}.",
    ],
    mobile: [
      "Design app features around the service they belong to, such as notifications that reflect what staff and systems are actually doing.",
    ],
    enterprise: [
      "Internal services such as onboarding, IT support and procurement: map employee journeys and the teams behind them.",
      "Align functions and partners that each own part of the customer experience {{src:lemon-verhoef-2016}}.",
    ],
    services: [
      "Public services that cross departments: scope around the user's whole problem and reduce repeated questions {{src:govuk-service-standard}}.",
      "Health, banking and retail services that combine digital, phone and in-person channels {{src:patricio-et-al-2011}}.",
    ],
    steps: [
      "Define the outcome the person wants and the service's boundaries.",
      "Research users and the staff who deliver the service.",
      "Map the current journey and blueprint the backstage.",
      "Decide the concept, the system across channels and the key encounters.",
      "Prototype changes with users and staff, including process changes.",
      "Agree ownership across teams, then iterate in live use.",
    ],
  },

  whenToUse: [
    "When an outcome involves several channels, steps or teams.",
    "When a digital product works well in testing but the overall experience still fails.",
    "When staff workarounds, handoffs or repeated questions are part of the problem.",
  ],
  whenNotToUse: [
    "Do not expand every small interface fix into a whole-service programme; scope to the problem.",
    "Do not treat a journey map as the deliverable; the service has to change.",
    "Do not take on organisational or social change without the expertise and mandate it needs {{src:sangiorgi-2011}}.",
  ],
  advantages: [
    "Reveals causes of poor experience that sit outside the interface.",
    "Brings users, staff and managers into the same picture.",
    "Connects design work to processes, policy and organisation.",
  ],
  limitations: [
    "Definitions of service and of service design remain contested {{src:kimbell-2011-designing-for-service}}.",
    "Evidence of outcomes comes mostly from case studies and practice accounts, not controlled comparisons.",
    "Whole-service changes need authority across teams that design teams often lack.",
    "Transformation work raises questions of power and requires knowledge from other fields {{src:sangiorgi-2011}}.",
  ],
  misconceptions: [
    {
      myth: "Service design is UX design for non-digital things.",
      reality: "It covers digital and non-digital touchpoints together, and the staff, processes and systems behind them {{src:bitner-ostrom-morgan-2008}}.",
    },
    {
      myth: "Service design means making journey maps.",
      reality: "Maps make a service visible; the work is changing the concept, system and encounters {{src:patricio-et-al-2011}}.",
    },
    {
      myth: "The bigger the service, the better.",
      reality: "Guidance warns against services that try to do too much; scope around how users think {{src:govuk-service-standard}}.",
    },
  ],

  relations: [
    { target: "user-centred-design", type: "related-to", note: "Service design applies UCD's focus on people's needs to whole services, including the staff who deliver them." },
    { target: "experience-design", type: "related-to", note: "Experience design asks what experience to create; service design organises the people, processes and channels that deliver it over time." },
    { target: "service-blueprints", type: "complementary-to", note: "Blueprints are service design's main tool for showing frontstage steps with the backstage work behind them." },
    { target: "customer-journey-mapping", type: "complementary-to", note: "Journey maps show the person's path across touchpoints; service design changes what is behind it." },
    { target: "content-design", type: "related-to", note: "Both start from user needs across channels; content design decides what content meets each need within the service." },
  ],

  exercises: [
    {
      id: "service-design-ex-map",
      kind: "assignment",
      level: "beginner",
      title: "Map a service you used",
      prompt: [
        "Pick a service you used recently that took more than one step, such as returning a parcel or registering with a doctor.",
        "List every step you took, the channel of each, and what you think happened out of sight between them. Mark the step that frustrated you most and suggest which backstage part might cause it.",
      ],
      deliverable: "A step list with channels, a guess at the backstage, and one marked pain point.",
      criteria: ["Covers the journey end to end", "Names the channel of each step", "Distinguishes what was visible from what was not", "Links a pain point to a plausible backstage cause"],
    },
    {
      id: "service-design-ex-scope",
      kind: "scenario",
      level: "intermediate",
      title: "Scope a whole problem",
      prompt: [
        "A city wants 'a new app for parking permits'. Residents currently use a web form, a phone line and an office counter; permits are approved by one team and enforced by another.",
        "Write a short scope for service design work: the user's outcome, the channels and teams in scope, who you would research, and one alternative to building an app.",
      ],
      deliverable: "A one-page scope.",
      criteria: ["States the outcome in the resident's terms", "Includes staff and enforcement, not only the front end", "Plans research with users and staff", "Considers a non-app option"],
    },
    {
      id: "service-design-ex-critique",
      kind: "critique",
      level: "advanced",
      title: "Critique a transformation pitch",
      prompt: [
        "A design agency proposes to 'transform' a hospital's discharge process in eight weeks with co-design workshops and a new journey map.",
        "Critique the proposal using the levels of service design, the evidence base and the risks of transformation work.",
      ],
      deliverable: "A critique of about half a page.",
      criteria: ["Asks which level is being changed: concept, system or encounter", "Questions whether workshops alone will change processes", "Notes the evidence is mainly case studies", "Raises power, mandate and staff capability"],
    },
  ],

  quiz: [
    {
      id: "service-design-q-scope",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does service design cover that screen-level UX design often does not?",
      options: [
        { text: "The whole journey across channels and the staff, processes and systems behind it.", correct: true, explanation: "That is its distinctive scope." },
        { text: "Only physical spaces such as shops.", correct: false, explanation: "It covers digital and non-digital touchpoints." },
        { text: "Only the visual style of a service's brand.", correct: false, explanation: "Brand is one input, not the scope." },
        { text: "Only the marketing of a service.", correct: false, explanation: "Its roots include marketing, but it designs the service itself." },
      ],
      explanation: "Service design looks at the whole service.",
    },
    {
      id: "service-design-q-blueprint",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does a service blueprint show?",
      options: [
        { text: "The person's steps alongside the visible touchpoints and the backstage work that supports them.", correct: true, explanation: "It aligns frontstage and backstage." },
        { text: "A building's floor plan.", correct: false, explanation: "The name is borrowed from architecture, but the content is the service." },
        { text: "A list of features for the next release.", correct: false, explanation: "That is a roadmap." },
        { text: "Only what customers feel at each step.", correct: false, explanation: "Feelings may be added, but the backstage is essential." },
      ],
      explanation: "Blueprints make the invisible part of a service visible.",
    },
    {
      id: "service-design-q-levels",
      kind: "scenario",
      level: "intermediate",
      prompt: "A bank decides whether to offer mortgage advice by video as well as in branches. In Multilevel Service Design, which level is this mainly about?",
      options: [
        { text: "The service system: its channels and how people move between them.", correct: true, explanation: "Channel architecture is the system level." },
        { text: "The service encounter only.", correct: false, explanation: "One video call's steps are an encounter; adding the channel is a system decision." },
        { text: "Visual design.", correct: false, explanation: "Not a level in the model." },
        { text: "None; service design does not cover channels.", correct: false, explanation: "Channels are central to it." },
      ],
      explanation: "Concept, system and encounter are designed together.",
    },
    {
      id: "service-design-q-evidence",
      kind: "critique",
      level: "advanced",
      prompt: "A consultant claims service design is 'proven to raise satisfaction by 30%'. What is the best response?",
      options: [
        { text: "Ask for the study; the research read for this entry consists of frameworks, an ethnography and case studies, not controlled outcome comparisons.", correct: true, explanation: "Claims of a fixed effect need evidence." },
        { text: "Accept it; service design always works.", correct: false, explanation: "No such general finding was found." },
        { text: "Reject service design entirely.", correct: false, explanation: "Weak outcome evidence does not make the practice useless." },
        { text: "Assume the figure applies to your service.", correct: false, explanation: "Results from one context may not transfer." },
      ],
      explanation: "Be specific about what the evidence shows.",
    },
  ],

  flashcards: [
    { id: "service-design-fc-1", front: "Service design", back: "Designing a whole service: the journey across channels and time, and the people, processes and systems behind it." },
    { id: "service-design-fc-2", front: "Shostack 1982", back: "Argued services can be designed deliberately; proposed the blueprint to visualise them." },
    { id: "service-design-fc-3", front: "Three levels (Patrício et al. 2011)", back: "Service concept, service system (channels and navigation), service encounter (blueprinted step by step)." },
    { id: "service-design-fc-4", front: "Service-dominant logic", back: "Service, not goods, is the basis of exchange; value is co-created with the customer (Vargo & Lusch 2004)." },
    { id: "service-design-fc-5", front: "Designing for service (Kimbell 2011)", back: "Services treated as social and material, relational and temporal; design as exploratory enquiry with stakeholders." },
  ],

  references: [
    { source: "shostack-1982", role: "primary", note: "Designing and blueprinting services; abstract read 2026-12-15." },
    { source: "bitner-ostrom-morgan-2008", role: "primary", note: "Service blueprinting as a practical technique; abstract read 2026-12-15." },
    { source: "kimbell-2011-designing-for-service", role: "primary", note: "Framework and ethnography of service design practice; open-access article read 2026-12-15 (main sections)." },
    { source: "patricio-et-al-2011", role: "primary", note: "Multilevel Service Design; abstract read 2026-12-15." },
    { source: "yu-sangiorgi-2018", role: "primary", note: "Case studies of service design in new service development; abstract read 2026-12-15." },
    { source: "vargo-lusch-2004", role: "explanatory", note: "Service-dominant logic; abstract read 2026-12-15." },
    { source: "lemon-verhoef-2016", role: "explanatory", note: "Customer experience and journeys across touchpoints; abstract read 2026-12-15." },
    { source: "sangiorgi-2011", role: "explanatory", note: "Transformation design and its responsibilities; abstract read 2026-12-15." },
    { source: "ostrom-et-al-2010", role: "further", note: "Research priorities for service science; abstract read 2026-12-15." },
    { source: "govuk-service-standard", role: "standard", note: "Government service standard; index and point 2 ('Solve a whole problem for users') read 2026-12-15." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Peer-reviewed: the concepts and methods of service design are described in management and design journals, with an ethnography and case studies of practice. Qualified: no source read reports a controlled comparison of outcomes with and without service design, and definitions of service remain contested. Professional guidance (GOV.UK Service Standard) sets out how it is applied in government. Kimbell 2011 and the Service Standard were read; the other sources at abstract level.",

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
