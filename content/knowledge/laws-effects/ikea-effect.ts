import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "ikea-effect",
  slug: "ikea-effect",
  title: "IKEA Effect",
  alternateNames: ["'I made it myself' effect", "'I designed it myself' effect", "Labour leads to love"],
  summary:
    "Things we build or assemble ourselves seem worth more to us than identical things made by others. The effect needs the work to succeed, it extends to products people design themselves, and it can make builders, including designers, overrate their own work.",
  definition:
    "The **IKEA effect** is the increase in valuation of self-made products {{src:norton-mochon-ariely-2012}}: people are willing to pay more for something they created than for an identical product made by others {{src:mochon-norton-ariely-2012}}. Norton, Mochon and Ariely named it after studies in which people assembled IKEA boxes, folded origami and built Lego sets. A related finding in mass customization, the **'I designed it myself' effect**, shows higher willingness to pay for products people design with online toolkits {{src:franke-schreier-kaiser-2010}}.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["IKEA effect", "self-made products", "customization", "psychological ownership", "competence", "co-design", "onboarding", "designer bias"],
  difficulty: "beginner",
  disciplines: ["Consumer psychology", "Marketing", "Developmental psychology", "Product design", "Service design"],
  learningObjectives: [
    "Define the IKEA effect and the related 'I designed it myself' effect.",
    "Explain its boundary conditions: successful completion, perceived contribution and the outcome of the work.",
    "Compare the proposed mechanisms: competence, psychological ownership and self-concept.",
    "Apply it in product work: setup and customization that users can finish, and checks on teams overrating their own designs.",
  ],
  prerequisites: ["endowment-effect"],

  levels: {
    beginner: {
      explanation: [
        "If you spend an evening assembling a bookshelf, it often feels worth more than the same bookshelf delivered ready-made. In the original studies, people who built simple products valued them more than people who had not built them. They even saw their amateur origami as similar in value to experts' work and expected others to agree {{src:norton-mochon-ariely-2012}}.",
        "This is the **IKEA effect**. Effort alone is not enough: when people built something and then took it apart, or failed to finish it, the extra value disappeared {{src:norton-mochon-ariely-2012}}.",
        "The same pattern appears when people design their own products on websites that let them customise items. Knowing 'I designed this' raised the price they would pay, beyond how well the product fitted their taste {{src:franke-schreier-kaiser-2010}}.",
      ],
      analogy:
        "A meal you cooked yourself can taste better to you than the same dish from a restaurant, even if a guest would not notice a difference.",
      everydayExamples: [
        "Valuing flat-pack furniture you assembled more than you would value it in the shop.",
        "Liking a dish more because you cooked it from a kit.",
        "Preferring the dashboard, playlist or slide template you set up yourself.",
      ],
      vocabulary: [
        { term: "IKEA effect", meaning: "Valuing self-made products more than identical products made by others." },
        { term: "Self-production", meaning: "Taking an active part in creating an end product, such as assembling furniture or cooking a meal." },
        { term: "Mass customization toolkit", meaning: "An online tool that lets customers design an individual product which is then made to order." },
        { term: "Psychological ownership", meaning: "The feeling that something is 'mine', for material or immaterial things." },
        { term: "Willingness to pay (WTP)", meaning: "The highest price a person would pay for something; the usual measure of the effect." },
      ],
    },
    intermediate: {
      explanation: [
        "**The original studies.** In four studies, participants who assembled IKEA boxes, folded origami or built Lego sets valued their own creations more than others did. Builders saw their amateurish creations as close in value to experts' and expected others to share their opinion. The effect held for experienced do-it-yourselfers and novices alike, and it vanished when creations were built and destroyed, or not completed {{src:norton-mochon-ariely-2012}}.",
        "**Replication.** An independent conceptual replication of the original IKEA studies found results supporting the robustness of the effect {{src:sarstedt-neubert-barth-2017}}.",
        "**Self-design.** In five studies on mass customization, self-designed products generated significantly higher willingness to pay regardless of preference fit and design effort. The effect was mediated by feelings of accomplishment and depended on how the design turned out and how much the person felt they had contributed {{src:franke-schreier-kaiser-2010}}.",
        "**Self-production colours perception.** People who prepared a meal from a branded kit rated both the dish and the kit more positively, and even perceived its saltiness and spiciness so as to match their positive evaluation {{src:troye-supphellen-2012}}.",
        "**Designing for others.** When people customised products as gifts, they valued their own time and effort more and reported higher willingness to pay than when designing for themselves; design support helped less, and a strong brand sharing credit weakened the effect {{src:moreau-bonney-herd-2011}}.",
      ],
      howItWorks: [
        "**Competence.** Making something signals competence to oneself and others; feelings of competence from assembly mediated the increase in value, and affirming people's sense of self reduced it {{src:mochon-norton-ariely-2012}}.",
        "**Psychological ownership.** The replication points to feelings of ownership as a mechanism {{src:sarstedt-neubert-barth-2017}}; theory locates such feelings in motives of efficacy, self-identity and having a place to dwell {{src:pierce-kostova-dirks-2003}}.",
        "**Accomplishment and contribution.** In self-design, valuation rises with felt accomplishment, a good outcome and perceived personal contribution {{src:franke-schreier-kaiser-2010}}.",
        "**Self-concept.** In children the effect emerged around age five and was not explained by ownership alone, suggesting a link between creations and the self {{src:marsh-kanngiesser-hood-2018}}.",
      ],
      implementation: [
        "**Make setup work completable.** If users build something during onboarding (a first project, a dashboard, a profile), give them a path they can finish with a good result. Unfinished or failed work did not produce the effect {{src:norton-mochon-ariely-2012}}.",
        "**Give real contribution with guidance.** Configurators and editors should let users shape the result in ways they recognise as theirs {{src:franke-schreier-kaiser-2010}}, with templates and constraints so they feel both autonomous and competent {{src:dahl-moreau-2007}}.",
        "**Discount your team's love for its own work.** Builders overrate their creations and expect others to agree {{src:norton-mochon-ariely-2012}}. Designers, researchers and stakeholders who made a concept are the wrong judges of its value; test with people who did not make it.",
        "**Interpret co-design feedback with care.** Participants who helped create a concept may rate it higher because they made it. Compare their ratings with those of people who only saw the result. This is an extension of the research, not something the cited studies tested.",
        "**Do not add work to create attachment.** Making users do tasks the product could do for them, to raise their attachment or switching costs, trades their time for retention. Use it only where the work itself serves them.",
      ],
      scenarios: [
        "A design team spends three weeks on a new onboarding concept and rates it highly. A quick test with five users who saw it for the first time shows confusion at two steps. The team treats its own ratings as the least reliable data point.",
        "A dashboard product asks new users to build their first report from scratch. Many give up half-way and churn. The team replaces it with a template that users adapt in a few steps, so most finish with a working report they arranged themselves.",
        "In a co-design workshop, participants sketch a feature and later rate it 'very useful'. The researcher compares these ratings with a separate group that sees the same feature without having made it, and reports both.",
      ],
    },
    advanced: {
      explanation: [
        "**Competing mechanisms.** Competence {{src:mochon-norton-ariely-2012}}, psychological ownership {{src:sarstedt-neubert-barth-2017}}, accomplishment {{src:franke-schreier-kaiser-2010}} and self-concept {{src:marsh-kanngiesser-hood-2018}} are not mutually exclusive. The developmental studies found that, in 5- to 6-year-olds, the effect did not depend on how much effort was invested and that ownership alone could not explain it; the authors describe their results as incompatible with existing theories of the bias {{src:marsh-kanngiesser-hood-2018}}.",
        "**Relation to the endowment effect.** Both raise the valuation of what is 'mine'. The IKEA effect adds creation: builders value their own work above an identical item made by someone else {{src:norton-mochon-ariely-2012}}. The extent of overlap with ownership-based valuation remains open {{src:sarstedt-neubert-barth-2017}} {{src:pierce-kostova-dirks-2003}}.",
        "**Scope of the evidence.** The core studies used inexpensive products, such as boxes, origami and Lego sets {{src:norton-mochon-ariely-2012}}, and customization studies used consumer goods {{src:franke-schreier-kaiser-2010}} {{src:moreau-bonney-herd-2011}}. No cited source tests software setup, configuration or co-design directly; product applications here are reasoned extensions.",
      ],
      evidence: [
        "Self-made products were valued more; the effect required successful completion and held for novices and experienced builders {{src:norton-mochon-ariely-2012}}.",
        "A conceptual replication supported the robustness of the effect {{src:sarstedt-neubert-barth-2017}}.",
        "Self-designed products generated higher willingness to pay, mediated by accomplishment and moderated by outcome and perceived contribution {{src:franke-schreier-kaiser-2010}}.",
        "Feelings of competence mediated increased value; self-affirmation reduced it and self-threat increased the propensity to make things oneself {{src:mochon-norton-ariely-2012}}.",
        "Self-production biased evaluations of the outcome and of the branded input product {{src:troye-supphellen-2012}}.",
        "The effect appeared in children from about age five, not moderated by effort in 5- to 6-year-olds {{src:marsh-kanngiesser-hood-2018}}.",
      ],
      debates: [
        "**What drives it?** Competence, ownership and self-concept accounts each have support, and developmental data challenge existing theories {{src:mochon-norton-ariely-2012}} {{src:sarstedt-neubert-barth-2017}} {{src:marsh-kanngiesser-hood-2018}}.",
        "**Does effort matter?** The original account stresses labour and completion {{src:norton-mochon-ariely-2012}}, but in young children the amount of effort did not change the effect {{src:marsh-kanngiesser-hood-2018}}.",
        "**How far does it generalise?** Evidence comes mainly from inexpensive products and consumer customization {{src:norton-mochon-ariely-2012}} {{src:franke-schreier-kaiser-2010}}; its size for software configuration or workplace tools is untested.",
      ],
      alternativeModels: [
        "**Competence signalling** {{src:mochon-norton-ariely-2012}}.",
        "**Psychological ownership** {{src:sarstedt-neubert-barth-2017}} {{src:pierce-kostova-dirks-2003}}.",
        "**Accomplishment from self-design** {{src:franke-schreier-kaiser-2010}}.",
        "**Self-concept link** between creator and creation {{src:marsh-kanngiesser-hood-2018}}.",
        "**Self-integration and self-generated validity** in coproduction {{src:troye-supphellen-2012}}.",
      ],
    },
  },

  origin: {
    contributors: ["Michael I. Norton", "Daniel Mochon", "Dan Ariely", "Nikolaus Franke", "Martin Schreier"],
    period: "2010–2012 onward",
    problem: "Firms increasingly ask customers to assemble, cook or design products themselves. Standard thinking treats this labour as a cost; it was unclear why people often seem to value such products more.",
    narrative: [
      "Franke, Schreier and Kaiser showed that the awareness of having designed a product adds value beyond fit and effort {{src:franke-schreier-kaiser-2010}}.",
      "Norton, Mochon and Ariely named the IKEA effect and showed that it depends on successful completion {{src:norton-mochon-ariely-2012}}; Mochon and colleagues linked it to competence {{src:mochon-norton-ariely-2012}}.",
      "Later work replicated the effect {{src:sarstedt-neubert-barth-2017}} and traced its development in children {{src:marsh-kanngiesser-hood-2018}}.",
    ],
  },

  application: {
    summary: [
      "In product work the IKEA effect cuts two ways. Users who successfully shape something may value it more, which supports guided setup and meaningful customization. Teams who made a design will tend to overrate it, which is a reason to test with people who did not make it.",
    ],
    web: [
      "Configurators and editors: let users shape visible parts of the result, with templates and sensible constraints {{src:franke-schreier-kaiser-2010}} {{src:dahl-moreau-2007}}.",
      "Onboarding: design first projects that users can finish successfully {{src:norton-mochon-ariely-2012}}.",
    ],
    mobile: [
      "Personalisation: short, completable choices (layout, theme, shortcuts) are more likely to feel like the user's own than long setup flows they abandon.",
    ],
    enterprise: [
      "Internal tools and workflows: teams that built a process or tool may overvalue it in reviews; include users who did not build it.",
      "Design reviews: weigh creators' ratings of their own concepts less than evidence from users {{src:norton-mochon-ariely-2012}}.",
    ],
    services: [
      "Co-production (kits, self-service, guided making): support people to a good outcome; self-production can colour their evaluation of both the result and the product they used {{src:troye-supphellen-2012}}.",
    ],
    steps: [
      "Identify where users or team members create something.",
      "Make sure that work can be finished with a good result.",
      "Give users visible, recognisable contribution, supported by templates and constraints.",
      "Separate creators' ratings from those of people who did not make it.",
      "Avoid adding work that only serves retention.",
      "Measure completion and satisfaction, not only attachment.",
    ],
  },

  whenToUse: [
    "When designing onboarding, setup or customization in which users build something.",
    "When interpreting ratings from designers, stakeholders or co-design participants who helped create a concept.",
    "When deciding how much guidance a creative or configuration tool should give.",
  ],
  whenNotToUse: [
    "Do not add effort for its own sake; unfinished or failed work does not create the effect {{src:norton-mochon-ariely-2012}}.",
    "Do not use creators' own ratings as evidence that a design is good.",
    "Do not assume the effect transfers unchanged to software configuration; no cited source tested it there.",
  ],
  advantages: [
    "Explains why guided, completable setup can increase how much users value what they made.",
    "Warns teams that creators systematically overrate their own work.",
    "Connects customization design to measurable willingness to pay.",
  ],
  limitations: [
    "Core studies used inexpensive products; effect sizes for software are unknown {{src:norton-mochon-ariely-2012}}.",
    "The mechanism is unresolved between competence, ownership and self-concept {{src:marsh-kanngiesser-hood-2018}}.",
    "Effects depend on outcome and perceived contribution, so badly supported customization may not produce them {{src:franke-schreier-kaiser-2010}}.",
    "Sources were read at abstract level; the original article's figures are not cited.",
  ],
  misconceptions: [
    {
      myth: "More effort always makes people value things more.",
      reality: "The effect disappeared when people failed to complete their creations or destroyed them {{src:norton-mochon-ariely-2012}}, and in young children the amount of effort did not change it {{src:marsh-kanngiesser-hood-2018}}.",
    },
    {
      myth: "Only experienced DIY enthusiasts show it.",
      reality: "Labour increased valuation for both do-it-yourselfers and novices {{src:norton-mochon-ariely-2012}}.",
    },
    {
      myth: "If customers love what they designed, the toolkit is good.",
      reality: "Part of their valuation comes from having designed it; it also depends on the outcome and their perceived contribution {{src:franke-schreier-kaiser-2010}}. Evaluate fit and usability separately.",
    },
  ],

  relations: [
    { target: "endowment-effect", type: "related-to", note: "Both raise the valuation of what feels like one's own; the IKEA effect adds having made it." },
    { target: "sunk-cost-effect", type: "contrasts-with", note: "Invested effort raises valuation in the IKEA effect when the work succeeds; in the sunk cost effect past investment pulls people to continue regardless of future value." },
    { target: "flexibility-and-efficiency-of-use", type: "applied-in", note: "Letting users tailor frequent actions can create ownership of their setup; that it raises valuation is an extension of the research." },
    { target: "aesthetic-usability-effect", type: "related-to", note: "Both describe evaluations coloured by something other than performance: looks in one case, authorship in the other." },
  ],

  exercises: [
    {
      id: "ikea-effect-ex-review",
      kind: "critique",
      level: "beginner",
      title: "Whose rating counts?",
      prompt: [
        "In a design review, the three designers who made a concept rate it 9/10; two users who tried it rate it 5/10.",
        "Explain why the ratings differ and how the team should weigh them.",
      ],
      deliverable: "A short explanation and a recommendation.",
      criteria: ["Identifies creators' overvaluation", "Notes that creators expect others to agree", "Recommends evidence from non-creators"],
    },
    {
      id: "ikea-effect-ex-onboarding",
      kind: "scenario",
      level: "intermediate",
      title: "Redesign a first-project flow",
      prompt: [
        "A data tool asks new users to build their first chart from a blank canvas. Half abandon it. Redesign the flow so users finish with something they recognise as theirs.",
        "Explain where you add guidance or constraints, where users make visible choices, and what you will measure.",
      ],
      deliverable: "A flow outline with rationale.",
      criteria: ["Completion is likely", "Users make recognisable choices", "Guidance balances autonomy and competence", "Measures completion and satisfaction"],
    },
    {
      id: "ikea-effect-ex-study",
      kind: "assignment",
      level: "advanced",
      title: "Separate authorship from quality",
      prompt: [
        "Plan a study to find out whether users rate a feature highly because it helps them or because they helped design it.",
        "Specify groups, measures and the comparison that isolates the authorship effect, and state what you cannot conclude.",
      ],
      deliverable: "A study plan of one page.",
      criteria: ["Includes creators and non-creators", "Uses behavioural as well as rating measures", "States limitations", "Distinguishes evidence from extension"],
    },
  ],

  quiz: [
    {
      id: "ikea-effect-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which is an example of the IKEA effect?",
      options: [
        { text: "Valuing a bookshelf you assembled more than the same bookshelf delivered assembled.", correct: true, explanation: "Self-made products are valued more." },
        { text: "Buying a bookshelf because it is the default option.", correct: false, explanation: "That is the default effect." },
        { text: "Keeping an old bookshelf because you paid a lot for it.", correct: false, explanation: "That is closer to the sunk cost effect." },
        { text: "Judging a bookshelf's price by the first price you saw.", correct: false, explanation: "That is anchoring." },
      ],
      explanation: "The IKEA effect is extra value from having made something yourself.",
    },
    {
      id: "ikea-effect-q-boundary",
      kind: "scenario",
      level: "intermediate",
      prompt: "Users who start building a report during onboarding but cannot finish it are likely to…",
      options: [
        { text: "Not show the extra valuation, because the effect needs successful completion.", correct: true, explanation: "Failing to complete creations removed the effect." },
        { text: "Value the product even more because they worked hard.", correct: false, explanation: "Labour leads to love only when it succeeds." },
        { text: "Show the effect only if they are experts.", correct: false, explanation: "Novices showed it too, when they completed the task." },
        { text: "Feel the same as users who built nothing, but only for physical products.", correct: false, explanation: "The completion condition is about the work, not the medium." },
      ],
      explanation: "Make the work completable.",
    },
    {
      id: "ikea-effect-q-mechanism",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "Which finding challenges the idea that effort is what drives the IKEA effect?",
      options: [
        { text: "In 5- to 6-year-olds, the amount of effort did not moderate the effect.", correct: true, explanation: "The developmental studies found no moderation by effort." },
        { text: "Builders expected others to share their opinion.", correct: false, explanation: "That concerns overvaluation, not effort." },
        { text: "Self-designed products raised willingness to pay.", correct: false, explanation: "That extends the effect rather than testing effort." },
        { text: "Self-affirmation reduced the value of creations.", correct: false, explanation: "That supports a competence account." },
      ],
      explanation: "The mechanism is debated; effort may matter less than the link to the self.",
    },
    {
      id: "ikea-effect-q-ethics",
      kind: "critique",
      level: "advanced",
      prompt: "A team proposes removing automatic setup so users must configure everything manually, 'because the IKEA effect will make them more loyal'. What is the best response?",
      options: [
        { text: "Reject it: extra work that users may not finish will not produce the effect and spends their time for retention.", correct: true, explanation: "Completion matters, and the work should serve users." },
        { text: "Approve it; more effort means more love.", correct: false, explanation: "Failed or unfinished work removes the effect." },
        { text: "Approve it only for novices.", correct: false, explanation: "Novices are the most likely to abandon unsupported setup." },
        { text: "Hide the automatic option instead of removing it.", correct: false, explanation: "Concealment does not make it fair." },
      ],
      explanation: "Offer meaningful, completable choices instead of manufactured effort.",
    },
  ],

  flashcards: [
    { id: "ikea-effect-fc-1", front: "IKEA effect", back: "Increased valuation of self-made products compared with identical products made by others." },
    { id: "ikea-effect-fc-2", front: "Boundary condition (Norton, Mochon & Ariely)", back: "The effect needs successful completion; it vanished when creations were destroyed or unfinished." },
    { id: "ikea-effect-fc-3", front: "'I designed it myself' effect", back: "Self-designed products raise willingness to pay, via feelings of accomplishment, depending on outcome and perceived contribution (Franke, Schreier & Kaiser)." },
    { id: "ikea-effect-fc-4", front: "Competence account", back: "Feelings of competence from making things mediate their higher value (Mochon, Norton & Ariely)." },
    { id: "ikea-effect-fc-5", front: "Designer bias", back: "Builders overrate their creations and expect others to agree; test designs with people who did not make them." },
  ],

  references: [
    { source: "norton-mochon-ariely-2012", role: "primary", note: "Original IKEA effect studies; abstract read 2026-12-14." },
    { source: "mochon-norton-ariely-2012", role: "primary", note: "Competence mechanism; abstract read 2026-12-14." },
    { source: "franke-schreier-kaiser-2010", role: "primary", note: "'I designed it myself' effect; abstract read 2026-12-14." },
    { source: "sarstedt-neubert-barth-2017", role: "primary", note: "Conceptual replication; abstract read 2026-12-14." },
    { source: "marsh-kanngiesser-hood-2018", role: "primary", note: "Development and mechanisms in children; abstract read 2026-12-14." },
    { source: "troye-supphellen-2012", role: "primary", note: "Self-production and evaluation bias; abstract read 2026-12-14." },
    { source: "moreau-bonney-herd-2011", role: "primary", note: "Customizing for others; abstract read 2026-12-14." },
    { source: "dahl-moreau-2007", role: "explanatory", note: "Constraints, competence and autonomy in creative tasks; abstract read 2026-12-14." },
    { source: "pierce-kostova-dirks-2003", role: "explanatory", note: "Psychological ownership theory; abstract read 2026-12-14." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: people value self-made and self-designed products more, provided the work is completed with an acceptable outcome; a conceptual replication supports the effect. Contested: the mechanism (competence, psychological ownership, accomplishment or self-concept). Limited: core studies used inexpensive consumer products; no cited source tests software configuration or co-design directly; sources were read at abstract level.",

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
