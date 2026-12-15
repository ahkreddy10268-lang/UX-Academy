import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "ethical-design",
  slug: "ethical-design",
  title: "Ethical Design",
  alternateNames: ["Design Ethics", "Values in design", "Values-oriented design", "Responsible design"],
  summary:
    "Treating the moral consequences of design decisions as part of the design work: which values a product supports or erodes, who it affects beyond its users, and whether it influences people in the open or by exploiting their weak points.",
  definition:
    "**Ethical design** is the practice of identifying, weighing and taking responsibility for the moral consequences of design decisions, as part of designing rather than as a review afterwards. It asks three kinds of question: which human values a product supports or undermines, and whose values count {{src:shilton-2018}}; who is affected, including **indirect stakeholders** who never use the product {{src:friedman-hendry-2019}}; and how the product influences people, in particular whether it works through reasons they can evaluate or through hidden influence that exploits their vulnerabilities {{src:susser-roessler-nissenbaum-2019}}. The term has no single authoritative definition. In research it is usually discussed as *values and ethics in design*, a field with its own disagreements about terms and methods {{src:shilton-2018}}; in practice it depends heavily on the organisation a designer works in {{src:gray-chivukula-2019}}.",
  primaryType: "concept",
  secondaryTypes: [],
  domain: "ethics",
  subcategory: "ethics-core",
  tags: ["ethics", "values", "value sensitive design", "stakeholders", "manipulation", "persuasion", "autonomy", "dark patterns", "UX practice", "trade-offs"],
  difficulty: "beginner",
  disciplines: ["Human-computer interaction", "Philosophy and applied ethics", "Science and technology studies", "Design", "Public policy"],
  learningObjectives: [
    "Explain what ethical design asks of a design decision: values, affected stakeholders and the kind of influence used.",
    "Distinguish persuasion, coercion and manipulation, and apply the distinction to an interface.",
    "Describe how value sensitive design, principle-based frameworks and studies of UX practice each approach ethics, and what each leaves out.",
    "Assess claims made in the name of ethical design against the kind of evidence behind them, which is mostly conceptual and qualitative.",
  ],
  prerequisites: ["user-centred-design"],

  levels: {
    beginner: {
      explanation: [
        "Every design decision settles something beyond how a product looks or works. A default decides what happens when people do nothing. A button's size decides which choice is easiest. A data field decides what is collected about people. **Ethical design** means making those decisions deliberately, with their effects on people in view, instead of letting them fall out of deadlines, metrics or habit.",
        "It asks three kinds of question. **Values:** which human values does this support or erode, such as privacy, autonomy, fairness or dignity, and whose values are we assuming {{src:shilton-2018}}? **People affected:** who is touched by this, including people who never use it, such as the person whose photo a user uploads {{src:friedman-hendry-2019}}? **Influence:** when the product steers people, does it do so in the open, or does it work on them without their noticing {{src:susser-roessler-nissenbaum-2019}}?",
        "The third question has a useful vocabulary. **Persuasion** offers reasons a person can think about and evaluate. **Coercion** constrains their options until only one course makes sense. Both are forthright: people usually know when they are being persuaded or coerced. **Manipulation** is hidden influence that exploits a weak point in how people decide, and people may only realise afterwards that they were steered {{src:susser-roessler-nissenbaum-2019}}. Persuasion is almost always acceptable, coercion almost never; manipulation is the kind of influence ethical design most needs to catch, because neither the user nor, sometimes, the team notices it.",
      ],
      analogy:
        "A shop assistant can tell you why one coat is warmer than another, can refuse to sell you anything but the coat on offer, or can say that the last one in your size is about to go when it is not. Only the first leaves the decision with you on the basis of reasons you can check. Interfaces make the same moves with buttons, defaults and wording, and ethical design is the habit of asking which of the three a screen is making.",
      everydayExamples: [
        "A sign-up form that explains why it asks for your phone number and lets you skip it: persuasion, with the choice left open.",
        "An app that will not open at all until you allow notifications: coercion, open about what it demands but leaving no other option.",
        "A countdown timer on a 'limited offer' that resets every time the page reloads: hidden pressure that exploits fear of missing out.",
      ],
      vocabulary: [
        { term: "Values", meaning: "What people consider important in life, such as privacy, autonomy, fairness or dignity, which a design can support or undermine." },
        { term: "Direct stakeholder", meaning: "A person who uses the product or interacts with it directly." },
        { term: "Indirect stakeholder", meaning: "A person affected by the product who does not use it, such as someone who appears in another person's photos or data." },
        { term: "Persuasion", meaning: "Influencing someone by offering reasons they can think about and evaluate." },
        { term: "Coercion", meaning: "Influencing someone by constraining their options so that only the intended course makes sense." },
        { term: "Manipulation", meaning: "Hidden influence that targets and exploits weak points in how a person decides." },
      ],
    },
    intermediate: {
      explanation: [
        "Three bodies of work give ethical design most of its tools. The first starts from **values**. Value sensitive design, developed over more than two decades by Batya Friedman and colleagues, offers theory and methods for engaging human values at every stage of design. Its book-length account describes seventeen methods, among them stakeholder analysis, value scenarios and multilifespan timelines, and reports applications in ten domains {{src:friedman-hendry-2019}}. Shilton's review of thirty years of values research traces the field from critiques of design in neighbouring disciplines to frameworks meant for everyday design settings {{src:shilton-2018}}.",
        "The second starts from **influence and autonomy**. Persuasive technology, artefacts created primarily to change people's attitudes and behaviours, raised the question early: Berdichevsky and Neuenschwander argued that people expect dishonesty from other people but not from technology and have no instinct for detecting it in machines, so persuasive systems need principles that protect that trust {{src:berdichevsky-neuenschwander-1999}}. Susser, Roessler and Nissenbaum give the sharpest current account. They define online manipulation as the use of information technology to covertly influence someone's decision-making by targeting and exploiting their decision-making vulnerabilities, and argue that its deepest harm is to **autonomy**: it leads people to act toward ends they did not choose, for reasons they have not endorsed {{src:susser-roessler-nissenbaum-2019}}.",
        "The third starts from **practice**. Studies of UX practitioners find that ethical decisions are not made by a lone designer applying a theory. Gray and Chivukula's observations and interviews with three practitioners describe ethics as mediated by organisational practices, the practitioner's own principles and the characteristics of the project {{src:gray-chivukula-2019}}. An interview study with eleven practitioners found five dimensions of design complexity shaping ethical outcomes, spanning individual, collaborative and methodological framing of UX work {{src:chivukula-et-al-2020}}. Work on dark patterns shows the stakes: practitioners described designs in which user value is supplanted in favour of shareholder value, and shared a concern that designers could easily become complicit in manipulative or unreasonably persuasive practice {{src:gray-et-al-2018}}.",
        "Principles regularly conflict, and ethical design is often a matter of handling the conflict well. The UK government's Data and AI Ethics Framework gives an example: collecting more demographic data may help a team find and correct bias, which serves fairness, at the expense of privacy. It suggests engaging affected communities, checking legal and human rights frameworks, weighing proportionality and necessity, deliberating inclusively and monitoring outcomes {{src:dsit-2025-data-ai-ethics-framework}}.",
      ],
      howItWorks: [
        "Name the decision and the influence it uses: a default, a ranking, a prompt, a piece of wording, a data field.",
        "Identify who is affected: the users, the people around them who never use the product, and the organisation {{src:friedman-hendry-2019}}.",
        "Identify the values at stake for each group, and say whose view of those values the team is assuming {{src:shilton-2018}}.",
        "Classify the influence: does it offer reasons, constrain options or work covertly on a vulnerability {{src:susser-roessler-nissenbaum-2019}}?",
        "Where principles conflict, record the trade-off, the reasoning and who was consulted {{src:dsit-2025-data-ai-ethics-framework}}.",
        "Recognise the organisational forces, such as targets, incentives and review processes, that will push the decision one way or another {{src:gray-chivukula-2019}}.",
      ],
      implementation: [
        "Add an ethics question to existing rituals rather than a separate gate: in critique, ask 'who is affected who is not in this room?' and 'would this still work if users understood exactly how it works?'.",
        "Use a test drawn from the manipulation account: if an influence only works while it stays unnoticed, treat it as manipulation and redesign it {{src:susser-roessler-nissenbaum-2019}}.",
        "Map indirect stakeholders alongside personas, and include them in research where possible {{src:friedman-hendry-2019}}.",
        "Write trade-offs down, with the alternatives considered, so they can be revisited when the product or its context changes {{src:dsit-2025-data-ai-ethics-framework}}.",
        "Pair engagement or conversion metrics with measures that would show harm, such as complaints, refunds, unsubscribes or support contacts about unexpected charges.",
        "Expect pressure from goals and timelines, and agree in advance who can raise a concern and how {{src:gray-chivukula-2019}}.",
      ],
      scenarios: [
        "Illustrative scenario: a team proposes pre-ticking 'Share my activity with friends' during onboarding because it raises engagement. Ethical review asks who else is affected (the friends who receive the notifications), whether people would choose it if asked plainly, and whether the gain depends on people not noticing. Leaving it unticked with a one-line explanation keeps the choice open and in view.",
        "Illustrative scenario: a public-sector service wants to collect ethnicity data to check whether an automated eligibility tool treats groups unequally. Fairness argues for collecting it and privacy against. The team records the tension, consults the affected community, limits the data to what the check needs and sets a review date, following the trade-off approaches in the government framework {{src:dsit-2025-data-ai-ethics-framework}}.",
        "Illustrative scenario: a designer is asked to make cancelling a subscription 'less easy'. The request comes with a quarterly target. The designer's options depend on the organisation as much as on their own principles {{src:gray-chivukula-2019}}: they can propose a retention offer shown once, with cancellation still one step away, and bring evidence of the support costs that hard cancellation creates.",
      ],
    },
    advanced: {
      explanation: [
        "Ethical design is a field of argument rather than a settled method. Shilton's review names the main controversies: disagreements about terms, about how values and ethics show themselves in practice and can be detected, and about whose values should be considered {{src:shilton-2018}}. Each approach answers those questions differently, and each has been criticised.",
        "Value sensitive design has drawn the most sustained critique from within HCI. Le Dantec, Poole and Wyche argued that its mechanics create tensions with value sensitivity itself: classifying values in advance, giving little guidance on empirical tools and ordering the process can all crowd out the values people actually hold; they proposed methods for discovering values in local contexts {{src:le-dantec-poole-wyche-2009}}. Borning and Muller argued that VSD overclaims, and proposed tempering its position on universal values, treating its value lists as contextual heuristics, and making both participants' and researchers' voices clearer in reports {{src:borning-muller-2012}}. Friedman and Hendry themselves list the treatment of indirect stakeholders and further method development as open questions {{src:friedman-hendry-2019}}.",
        "The account of manipulation has its own limits. Susser, Roessler and Nissenbaum note that whether nudges are manipulative has been argued without consensus. Their own position is that some are and some are not, depending on whether the nudge is hidden and whether it exploits a vulnerability or tries to correct one: a nutrition label is not manipulative to them, while placing healthy food at eye level plausibly is. Calling something manipulative marks a harm, which a greater benefit may still justify. They also suggest manipulation may come in degrees rather than being simply present or absent {{src:susser-roessler-nissenbaum-2019}}. This makes the concept useful for critique but not a mechanical test.",
        "Practice research shifts the question from 'what is right?' to 'what lets practitioners act on it?'. If ethical decisions are mediated by organisational practice, personal principles and project constraints {{src:gray-chivukula-2019}}, then teaching designers ethical theory, or giving them a checklist, addresses only one of those factors. Chivukula and colleagues draw the implication that ethics methods have to fit the complexity of real UX work {{src:chivukula-et-al-2020}}, and the dark-patterns study points to the same gap between what practitioners recognise and what they are able to resist {{src:gray-et-al-2018}}.",
      ],
      evidence: [
        "A thirty-year review of values research in HCI documents the history, controversies and practice frameworks of the field {{src:shilton-2018}}. Abstract read.",
        "Qualitative studies of UX practice: in-situ observation and interviews with three practitioners identifying factors that mediate ethical decisions {{src:gray-chivukula-2019}}, and an interview study with eleven practitioners identifying five dimensions of design complexity that shape ethical outcomes {{src:chivukula-et-al-2020}}. Abstracts read.",
        "A content analysis of a corpus of practitioner-identified dark patterns found a wide range of ethical concerns, often conflated under one label, and a shared worry about designers' complicity {{src:gray-et-al-2018}}. Abstract read.",
        "A philosophical account defining online manipulation and its harm to autonomy {{src:susser-roessler-nissenbaum-2019}}. Read in the relevant sections. This is conceptual analysis, not an empirical finding.",
        "No source read for this entry measures whether ethical design practices change outcomes for users or organisations; the evidence is conceptual and qualitative.",
      ],
      debates: [
        "**Whose values?** Value lists help teams notice what is at stake, but critics argue that fixed or universal lists can override the values of the people actually affected {{src:borning-muller-2012}} {{src:le-dantec-poole-wyche-2009}}. The disagreement about whose values to consider runs through the whole field {{src:shilton-2018}}.",
        "**Are nudges manipulation?** No consensus has been reached. One position separates nudges that are open and correct a bias from those that work unnoticed by exploiting one {{src:susser-roessler-nissenbaum-2019}}. Design teams use nudges routinely, so where this line falls matters in practice.",
        "**Individual or organisational responsibility?** Much guidance addresses the individual designer, yet practice studies find ethical decisions mediated by organisational practices and project conditions {{src:gray-chivukula-2019}}. How much a designer can be held responsible for a design shaped by targets set elsewhere is unresolved.",
        "**Principles or practice?** Frameworks list principles such as transparency, accountability and fairness and admit they conflict {{src:dsit-2025-data-ai-ethics-framework}}; practice researchers argue that methods must fit the complexity of everyday UX work to be used at all {{src:chivukula-et-al-2020}}.",
      ],
      alternativeModels: [
        "**Value sensitive design.** A theory and method family for engaging human values throughout design, with explicit attention to direct and indirect stakeholders {{src:friedman-hendry-2019}}.",
        "**Value discovery in context.** Rather than starting from a classification of values, start from how values are expressed in a particular setting and let them shape the process {{src:le-dantec-poole-wyche-2009}}.",
        "**Principle-based frameworks.** Lists of principles, with prompts and self-assessment, meant to connect high-level ethics to project activities {{src:dsit-2025-data-ai-ethics-framework}}.",
        "**Ethical mediation.** An account of ethics as something negotiated in practice, shaped by organisation, person and project, drawn from activity theory {{src:gray-chivukula-2019}}.",
      ],
    },
  },

  origin: {
    contributors: ["Batya Friedman", "David G. Hendry", "Daniel Berdichevsky", "Erik Neuenschwander", "Colin M. Gray", "Shruthi Sai Chivukula", "Daniel Susser", "Beate Roessler", "Helen Nissenbaum", "Katie Shilton"],
    period: "1990s to the present",
    problem:
      "Technologies embed values and influence what people do, often as a side effect no one chose. Designers needed ways to address those consequences as part of design instead of discovering them after release {{src:shilton-2018}} {{src:friedman-hendry-2019}}.",
    narrative: [
      "Shilton traces values research in HCI to critiques of design from neighbouring disciplines and to HCI's responses to them {{src:shilton-2018}}. In 1996 Batya Friedman wrote about value-sensitive design for the practitioner magazine *Interactions* {{src:friedman-1996}}; the approach was developed for more than two decades before Friedman and Hendry's 2019 book brought its theory, methods and applications together {{src:friedman-hendry-2019}}.",
      "In 1999 Berdichevsky and Neuenschwander asked what ethics should govern technologies made primarily to change attitudes and behaviours {{src:berdichevsky-neuenschwander-1999}}. In the following decade value sensitive design drew critique and proposals for its next steps {{src:le-dantec-poole-wyche-2009}} {{src:borning-muller-2012}}.",
      "From 2018 a strand of research turned to practice: how working UX designers recognise and act on ethical concerns, including dark patterns {{src:gray-et-al-2018}} {{src:gray-chivukula-2019}} {{src:chivukula-et-al-2020}}. Philosophers gave online manipulation a precise definition {{src:susser-roessler-nissenbaum-2019}}, and public bodies published frameworks to connect principles with project work {{src:dsit-2025-data-ai-ethics-framework}}.",
    ],
    attributionNote:
      "The 1996 Interactions article could not be read and is cited only as a dated statement of the term. The 2019 book, the review and the practice studies were read at abstract level. Susser, Roessler and Nissenbaum's article was read in its sections on manipulation, nudging and autonomy, and the government framework in its principles and trade-offs sections. The ACM Code of Ethics was not readable by automated access and is not cited.",
  },

  application: {
    summary: [
      "In practice ethical design is a set of questions asked at the moments decisions are made: in briefs, critiques, research plans and launch reviews. It changes what a team looks at (who is affected, what kind of influence is used, which principles conflict) more than it adds a separate process.",
    ],
    web: [
      "Sign-up, consent and checkout flows: present choices with equal visibility and explain why data is requested; an influence that only works unnoticed is a warning sign {{src:susser-roessler-nissenbaum-2019}}.",
      "Personalised feeds and offers: personalisation can target individual vulnerabilities, so review what signals are used and whether people would accept them if they knew {{src:susser-roessler-nissenbaum-2019}}.",
    ],
    mobile: [
      "Notifications and permission prompts reach people at moments the product chooses; explain the benefit before the system prompt and make refusal as easy as acceptance.",
    ],
    enterprise: [
      "Workplace tools often affect people who did not choose them, such as employees whose activity is logged; treat them as stakeholders in research and design {{src:friedman-hendry-2019}}.",
    ],
    services: [
      "Public services and automated decisions: record trade-offs between principles, consult affected communities and set up monitoring, as the UK framework recommends {{src:dsit-2025-data-ai-ethics-framework}}.",
    ],
    steps: [
      "Name the decision and the influence it uses.",
      "List direct and indirect stakeholders, and the values at stake for each.",
      "Classify the influence as persuasion, coercion or manipulation, and redesign anything that works only while unnoticed.",
      "Where principles conflict, record the trade-off, the alternatives and who was consulted.",
      "Agree measures that would reveal harm, and review them after launch.",
    ],
  },

  whenToUse: [
    "Designing any flow that collects data, sets defaults, asks for consent or encourages a purchase or commitment.",
    "Reviewing features driven by engagement, growth or retention targets.",
    "Designing systems that affect people who do not use them, or that make or support decisions about people.",
  ],
  whenNotToUse: [
    "As a one-time sign-off at the end of a project: the questions need asking when decisions are made, and again when the product changes.",
    "As a substitute for legal, privacy or accessibility compliance, which have their own requirements; the government framework says it complements technical and regulatory guidance rather than replacing it {{src:dsit-2025-data-ai-ethics-framework}}.",
    "As a mechanical checklist that decides cases for you: the core concepts, such as manipulation, are matters of degree and judgment {{src:susser-roessler-nissenbaum-2019}}.",
  ],
  advantages: [
    "Gives teams a shared vocabulary for concerns that otherwise surface as vague discomfort.",
    "Brings indirect stakeholders and long-term effects into view {{src:friedman-hendry-2019}}.",
    "Separates acceptable influence (persuasion) from unacceptable kinds (coercion, manipulation) with reasons that can be argued {{src:susser-roessler-nissenbaum-2019}}.",
    "Makes trade-offs explicit and recorded, so they can be challenged and revisited {{src:dsit-2025-data-ai-ethics-framework}}.",
  ],
  limitations: [
    "There is no single agreed definition or method; terms and the question of whose values count remain disputed {{src:shilton-2018}}.",
    "Its effect on outcomes has not been measured in the sources read here; the evidence is conceptual and qualitative.",
    "Individual designers often lack the authority to change decisions driven by organisational goals {{src:gray-chivukula-2019}}.",
    "Value lists can import the designers' own assumptions about which values matter {{src:borning-muller-2012}}.",
    "This entry read most research sources at abstract level, so it reports their conclusions but not their detailed findings.",
  ],
  misconceptions: [
    {
      myth: "Ethical design means avoiding persuasion altogether.",
      reality:
        "Offering reasons people can evaluate is persuasion, and it is almost always acceptable. The concern is influence that constrains options or works covertly on vulnerabilities {{src:susser-roessler-nissenbaum-2019}}.",
    },
    {
      myth: "If users agreed to it, the design is ethical.",
      reality:
        "Agreement obtained by hidden influence does not reflect reasons the person endorses; that is exactly what makes manipulation harmful to autonomy {{src:susser-roessler-nissenbaum-2019}}. Agreement also says nothing about indirect stakeholders, who were never asked {{src:friedman-hendry-2019}}.",
    },
    {
      myth: "Ethics is a matter of individual designers having good intentions.",
      reality:
        "Practice studies find ethical decisions mediated by organisational practices and project conditions as well as personal principles {{src:gray-chivukula-2019}}; good intentions without the means to act on them are not enough.",
    },
    {
      myth: "A list of universal values settles what a design should do.",
      reality:
        "Critics within the field argue that universal value lists overclaim and should be treated as contextual prompts, with the values of affected people discovered rather than assumed {{src:borning-muller-2012}} {{src:le-dantec-poole-wyche-2009}}.",
    },
  ],

  relations: [
    { target: "value-sensitive-design", type: "related-to", note: "Value sensitive design is the most developed method family for engaging values throughout design, and one of the main approaches within ethical design." },
    { target: "deceptive-patterns", type: "contrasts-with", note: "Deceptive patterns are interface designs that work against users' interests, often covertly; recognising them is one of the main practical tasks of ethical design." },
    { target: "user-autonomy", type: "related-to", note: "The harm of manipulation is a harm to autonomy: people act for reasons they have not endorsed." },
    { target: "persuasive-technology", type: "related-to", note: "Technology built to change attitudes and behaviour raised early questions about the ethics of influence by design." },
    { target: "nudge-theory", type: "related-to", note: "Whether nudges are manipulative is a live debate; one position turns on whether a nudge is hidden and whether it exploits or corrects a bias." },
    { target: "default-effect", type: "related-to", note: "Defaults decide what happens when people do nothing, which makes them a frequent subject of ethical review." },
    { target: "user-centred-design", type: "complementary-to", note: "User-centred design focuses on the people who use a product; ethical design extends attention to indirect stakeholders and to the values a product serves." },
  ],

  exercises: [
    {
      id: "ethical-design-ex-classify",
      kind: "critique",
      level: "beginner",
      title: "Persuade, coerce or manipulate?",
      prompt: [
        "Collect five prompts from apps or sites you use: permission requests, upgrade offers, cancellation screens, cookie banners or newsletter pop-ups.",
        "For each, decide whether it mainly persuades (offers reasons you can evaluate), coerces (removes other options) or manipulates (works on you without your noticing), and say what in the design made you decide.",
        "For any you classed as manipulation, sketch a version that would persuade instead.",
      ],
      deliverable: "A table of five prompts with your classification and evidence, plus one redesign sketch.",
      criteria: [
        "Bases each classification on features of the design, not on dislike of the product",
        "Uses the distinction correctly: coercion is open, manipulation is hidden",
        "The redesign keeps the business goal while giving reasons and leaving the choice open",
      ],
    },
    {
      id: "ethical-design-ex-stakeholders",
      kind: "scenario",
      level: "intermediate",
      title: "Who is not in the room?",
      prompt: [
        "Choose a feature that involves other people's data or presence: contact syncing, photo tagging, location sharing or a workplace activity dashboard. You may invent a product, but say that it is invented.",
        "List the direct stakeholders and at least two groups of indirect stakeholders. For each group, name the values at stake and how the feature could support or harm them.",
        "Propose one design change that protects an indirect stakeholder group and say what it costs the direct users or the business.",
      ],
      deliverable: "A stakeholder and values map with one proposed change and its cost.",
      criteria: [
        "Identifies indirect stakeholders who never use the product",
        "Names specific values rather than 'ethics' in general",
        "States a real trade-off rather than claiming the change costs nothing",
      ],
    },
    {
      id: "ethical-design-ex-mediation",
      kind: "reflection",
      level: "advanced",
      title: "What would let you act?",
      prompt: [
        "Recall or imagine a time a design you worked on raised an ethical concern. Describe the organisational practices, your own principles and the project conditions that shaped what happened.",
        "Using the practice research and the critiques of value lists, write what would have needed to change, in the organisation, the method or your own position, for a better outcome to be possible.",
      ],
      criteria: [
        "Separates organisational, personal and project factors",
        "Draws on the sources accurately, without overstating their findings",
        "Proposes changes that are within reach of a practitioner or team",
      ],
    },
  ],

  quiz: [
    {
      id: "ethical-design-q-manipulation",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "According to Susser, Roessler and Nissenbaum, what distinguishes manipulation from persuasion and coercion?",
      options: [
        { text: "Manipulation is hidden: it works on people's decision-making without their awareness, while persuasion and coercion are forthright", correct: true, explanation: "Their account defines manipulation as hidden influence that targets and exploits decision-making vulnerabilities." },
        { text: "Manipulation always involves lying", correct: false, explanation: "They treat deception as one form of manipulation, not the only one." },
        { text: "Manipulation removes all other options", correct: false, explanation: "That describes coercion. When manipulated, people are not constrained but steered." },
        { text: "Manipulation is any influence a business benefits from", correct: false, explanation: "Persuasion can benefit a business and still be acceptable; what matters is how the influence works." },
      ],
      explanation: "Persuasion offers reasons, coercion constrains options, manipulation steers covertly.",
      revise: "ethical-design",
    },
    {
      id: "ethical-design-q-indirect",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "A photo app lets users tag friends in pictures. Who is an indirect stakeholder?",
      options: [
        { text: "A friend who appears in a tagged photo but does not use the app", correct: true, explanation: "They are affected by the product without using it, which is what makes them an indirect stakeholder." },
        { text: "The user who uploads the photo", correct: false, explanation: "The uploader uses the product directly." },
        { text: "The app's designers", correct: false, explanation: "The designers are part of the organisation making the product, not people it affects as stakeholders in this sense." },
        { text: "Nobody: only users count as stakeholders", correct: false, explanation: "Value sensitive design treats people affected by a technology as stakeholders whether or not they use it." },
      ],
      explanation: "Ethical design looks beyond the people in the user research sample.",
      revise: "ethical-design",
    },
    {
      id: "ethical-design-q-tradeoff",
      kind: "scenario",
      level: "intermediate",
      prompt: "A team wants more demographic data to test whether its eligibility tool treats groups unequally. What does the UK Data and AI Ethics Framework suggest?",
      options: [
        { text: "Recognise the tension between fairness and privacy, engage affected communities, weigh proportionality and necessity, and monitor outcomes", correct: true, explanation: "The framework uses this very example and lists these approaches to trade-offs." },
        { text: "Always collect the data, because fairness overrides privacy", correct: false, explanation: "The framework does not rank its principles; it asks teams to handle the trade-off with care." },
        { text: "Never collect demographic data", correct: false, explanation: "That would give up the ability to detect bias; the framework treats this as a trade-off, not a prohibition." },
        { text: "Leave the decision to the developers", correct: false, explanation: "The framework asks teams to work through it together and to include stakeholder perspectives." },
      ],
      explanation: "Principles conflict; ethical design records and reasons through the conflict.",
      revise: "ethical-design",
    },
    {
      id: "ethical-design-q-practice",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did Gray and Chivukula's study of UX practitioners find shapes their ethical decisions?",
      options: [
        { text: "Organisational practices, the practitioner's own ethical principles and the characteristics of the project", correct: true, explanation: "These are the mediating factors the study describes." },
        { text: "Mainly their knowledge of ethical theory", correct: false, explanation: "The study emphasises factors in practice, not training in theory." },
        { text: "Only legal requirements", correct: false, explanation: "Law was not named among the mediating factors in the study's abstract." },
        { text: "Nothing: practitioners reported no ethical concerns", correct: false, explanation: "The study describes practitioners engaging with ethical concerns in complex ways." },
      ],
      explanation: "Ethics in practice is mediated, which is why checklists aimed at individuals address only part of the problem.",
      revise: "ethical-design",
    },
    {
      id: "ethical-design-q-vsd-critique",
      kind: "critique",
      level: "advanced",
      prompt: "Which statement best represents the critiques of value sensitive design discussed in this entry?",
      options: [
        { text: "Fixed or universal value lists can override the values of the people affected; values should be discovered in context and participants' voices made clearer", correct: true, explanation: "This summarises the arguments of Le Dantec, Poole and Wyche and of Borning and Muller." },
        { text: "Value sensitive design has been shown experimentally to produce worse products", correct: false, explanation: "No source read here reports such an experiment; the critiques are methodological." },
        { text: "Values have no place in design at all", correct: false, explanation: "The critics work within values-oriented design and propose improvements to it." },
        { text: "Its only problem is that it has too few methods", correct: false, explanation: "The critiques concern classification, universality and voice, not the number of methods." },
      ],
      explanation: "The critiques aim to make the approach more responsive to the people affected, not to abandon it.",
      revise: "ethical-design",
    },
  ],

  flashcards: [
    { id: "ethical-design-fc-1", front: "Ethical design (definition)", back: "Identifying, weighing and taking responsibility for the moral consequences of design decisions, as part of designing." },
    { id: "ethical-design-fc-2", front: "Persuasion, coercion, manipulation", back: "Persuasion offers reasons; coercion constrains options; manipulation is hidden influence that exploits vulnerabilities (Susser, Roessler and Nissenbaum 2019)." },
    { id: "ethical-design-fc-3", front: "Indirect stakeholder", back: "Someone affected by a product who does not use it." },
    { id: "ethical-design-fc-4", front: "The harm manipulation does to autonomy", back: "It leads people to act toward ends they did not choose, for reasons they have not endorsed." },
    { id: "ethical-design-fc-5", front: "Factors mediating ethical decisions in UX practice", back: "Organisational practices, personal ethical principles and project characteristics (Gray and Chivukula 2019)." },
  ],

  references: [
    { source: "friedman-hendry-2019", role: "primary", note: "The book-length account of value sensitive design; abstract read." },
    { source: "susser-roessler-nissenbaum-2019", role: "primary", note: "Definition of online manipulation and its harm to autonomy; relevant sections read." },
    { source: "gray-chivukula-2019", role: "primary", note: "Ethical mediation in UX practice; abstract read." },
    { source: "chivukula-et-al-2020", role: "primary", note: "Dimensions of practice shaping ethical awareness; abstract read." },
    { source: "gray-et-al-2018", role: "primary", note: "Content analysis of practitioner-identified dark patterns; abstract read." },
    { source: "shilton-2018", role: "explanatory", note: "Thirty-year review of values and ethics in HCI; abstract read." },
    { source: "dsit-2025-data-ai-ethics-framework", role: "standard", note: "UK public-sector principles and trade-off approaches; principles and trade-offs sections read." },
    { source: "berdichevsky-neuenschwander-1999", role: "further", note: "Early ethics of persuasive technology; partial abstract read." },
    { source: "le-dantec-poole-wyche-2009", role: "further", note: "Critique of VSD and value discovery in context; abstract read." },
    { source: "borning-muller-2012", role: "further", note: "Critique of VSD's overclaims and four next steps; abstract read." },
    { source: "friedman-1996", role: "further", note: "Early statement of value-sensitive design; not read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The concept rests on peer-reviewed conceptual and qualitative work rather than on experiments. The values tradition is documented in a thirty-year review and a book-length account of value sensitive design, with peer-reviewed critiques of its method. The account of manipulation used here is philosophical analysis. Evidence about practice comes from qualitative studies with small samples (three and eleven practitioners) and a content analysis of practitioner-identified dark patterns. No source read for this entry measures whether ethical design practices change outcomes. The research sources were read at abstract level, except for Susser, Roessler and Nissenbaum, read in the relevant sections; the government framework was read in its principles and trade-offs sections.",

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
