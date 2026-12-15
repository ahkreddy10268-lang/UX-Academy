import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "design-critique",
  slug: "design-critique",
  title: "Design Critique",
  alternateNames: ["Crit", "Design crit", "Critique session"],
  summary:
    "Reviewing design work against its goals, with feedback about the work rather than the person. Practitioners describe how to run it; research on feedback explains why goal-linked, specific comments help and why feedback can also make work worse.",
  definition:
    "A **design critique** is a conversation in which people analyse a piece of design work and say whether, and how, it meets its objectives, with the aim of improving it rather than approving or ranking it {{src:gibbons-2016-design-critiques}}. It comes from the studio tradition of art, architecture and design education, where the critique is the most common presentation genre and feedback is its centre {{src:dannels-martin-2008}}. In product teams it is a recurring practice with defined roles: a presenter, critics, a facilitator and someone who records what was said {{src:gibbons-2016-design-critiques}} {{src:levin-2019-figma-critiques}}.",
  primaryType: "technique",
  secondaryTypes: [],
  domain: "practice",
  subcategory: "practice-core",
  tags: ["critique", "crit", "feedback", "design review", "facilitation", "studio", "team practice", "psychological safety", "alternatives"],
  difficulty: "beginner",
  disciplines: ["Interaction design", "Visual design", "Design education", "Organisational behaviour", "Educational psychology"],
  learningObjectives: [
    "Distinguish a critique from a design review, an approval meeting and a usability test.",
    "Write a comment that names the goal, the observation, its effect and an open question.",
    "Prepare, run and follow up a critique as presenter or facilitator.",
    "Explain what research on feedback, alternatives and psychological safety says about when critique helps and when it harms.",
  ],
  prerequisites: ["user-centred-design", "heuristic-evaluation"],

  levels: {
    beginner: {
      explanation: [
        "A critique is a meeting, or a written thread, where colleagues look at work in progress and say how well it meets what it is meant to do. It does not mean judging whether a design is good in general: comments are tied to the design's objectives, which the group has to agree first {{src:gibbons-2016-design-critiques}}.",
        "Compare two comments on the same sign-up screen. 'Too busy. Move the button up.' is an opinion and an instruction. 'If the goal is a quick sign-up, three links right under the button make it harder to pick out. Could they move lower?' names the goal, says what the critic sees, explains the effect and leaves the solution to the designer. Nielsen Norman Group gives a similar pair as an example of what a facilitator should help critics do {{src:gibbons-2016-design-critiques}}.",
        "Critique works on the work, not the person. The studio model of design education stresses this {{src:dow-et-al-2010}}, and research on feedback gives a reason: feedback that pulls attention towards the self, rather than the task, tends to help less {{src:kluger-denisi-1996}}.",
      ],
      analogy:
        "A football team watching match footage together does not ask whether the players are talented. It pauses on one moment, asks what the plan was at that point, and looks at what happened instead. A design critique pauses on the work in the same way.",
      everydayExamples: [
        "A writing group reading a draft chapter and saying where they lost the thread.",
        "A teacher's margin note that says why a paragraph confused them, rather than just 'unclear'.",
        "A cook asking a friend to taste a sauce and say what it needs for the dish it is going with.",
      ],
      vocabulary: [
        { term: "Critique (crit)", meaning: "A conversation that analyses design work against its objectives in order to improve it." },
        { term: "Design review", meaning: "An evaluation, often against heuristics or for approval to move on; a different purpose from a critique." },
        { term: "Presenter", meaning: "The person whose work is being critiqued; they set the goals and the feedback they want." },
        { term: "Facilitator", meaning: "The person who keeps the critique to its scope and time, and redirects comments to the goals." },
        { term: "Directive feedback", meaning: "A comment that tells the designer what to do instead of explaining a problem." },
      ],
    },
    intermediate: {
      explanation: [
        "**Critique and review are different meetings.** Nielsen Norman Group separates standalone critiques, held only to improve a piece of work, from design reviews, which evaluate a design against heuristics or approve it to move on {{src:gibbons-2016-design-critiques}}. Figma's design team keeps product and roadmap decisions out of critique altogether, so that critique remains a place for exploration {{src:levin-2019-figma-critiques}}. Mixing approval into a critique changes what people say, because the presenter is defending a decision rather than asking for help.",
        "**Feedback can make work worse.** In a meta-analysis of 607 effect sizes, feedback interventions improved performance on average, but over a third of them decreased it {{src:kluger-denisi-1996}}. The authors' explanation is that feedback moves attention between the task, the motivation to do it and the self, and helps less as it moves towards the self {{src:kluger-denisi-1996}}. A review of feedback in education reaches a similar conclusion: feedback is powerful, but its type and the way it is given decide whether its effect is positive or negative {{src:hattie-timperley-2007}}.",
        "**What makes a comment useful.** In crowdsourced design feedback, student designers found comments most helpful when they were specific and emotionally positive; a rubric made novice reviewers write more of those comments, and their feedback was then rated nearly as valuable as experts' {{src:yuan-et-al-2016}}. A further study found that language features such as specificity predicted how helpful feedback was rated, and that a style guide built from them led providers to write feedback rated more helpful {{src:krause-et-al-2017}}. An informal evaluation suggested experts' added value may lie in clearer justifications {{src:yuan-et-al-2016}}. These studies measured perceived helpfulness, not whether the designs got better.",
        "**Alternatives change the conversation.** When users were shown one design, they rated it higher and criticised it less than when the same design was one of three {{src:tohidi-et-al-2006}}. Designers are affected too. In an experiment, people who made several ad prototypes before receiving critique produced better-performing and more varied ads than people who received critique after each one, and reported more confidence. Nearly half of the serial group described the critique as negative; none of the parallel group did {{src:dow-et-al-2010}}. The authors suggest that with one option, critique of the design feels like critique of the designer {{src:dow-et-al-2010}}.",
        "**Safety is a condition, not a nicety.** Team psychological safety, a shared belief that the team is safe for interpersonal risk taking, was associated with learning behaviour in a field study of 51 work teams {{src:edmondson-1999}}. That study was not about design, but showing unfinished work is an interpersonal risk, and practitioner accounts describe critiques failing when the room does not feel safe {{src:levin-2019-figma-critiques}} {{src:gibbons-2016-design-critiques}}.",
      ],
      howItWorks: [
        "**Agree the goal.** State the problem, the users and the objectives the work must meet; without them, feedback has nothing to be measured against {{src:gibbons-2016-design-critiques}}.",
        "**Set the scope.** The presenter says what feedback they want and what they do not want at this stage {{src:levin-2019-figma-critiques}}.",
        "**Clarify before critiquing.** Take clarifying questions first, so feedback is not built on a misunderstanding {{src:levin-2019-figma-critiques}}.",
        "**Comment on the work against the goal.** Each comment names what the critic sees and its effect on the objective, and leaves the solution open {{src:gibbons-2016-design-critiques}} {{src:kluger-denisi-1996}}.",
        "**Record and follow up.** Notes and action items are shared afterwards; the presenter decides what to change {{src:gibbons-2016-design-critiques}}.",
      ],
      implementation: [
        "Send the work and the goals before the session, so critics can think rather than react to a first glance {{src:gibbons-2016-design-critiques}}.",
        "Choose a turn-taking format on purpose. Going round the room gives everyone a turn; open 'popcorn' discussion is faster but can reward the loudest voice {{src:levin-2019-figma-critiques}} {{src:gibbons-2016-design-critiques}}.",
        "Use a silent, written critique in a shared file when you need many comments at once or the team is remote; it needs more preparation, because the file must carry all the context {{src:levin-2019-figma-critiques}}.",
        "Rotate the facilitator role, so one person does not always steer the outcome {{src:gibbons-2016-design-critiques}}.",
        "Bring two or three alternatives rather than one polished option where you can; people criticise more freely, and designers take critique less personally {{src:tohidi-et-al-2006}} {{src:dow-et-al-2010}}.",
        "Give critics a short rubric or prompt list (goal, observation, effect, question) when they are new to critique or outside design; rubrics raised the specificity of novice feedback {{src:yuan-et-al-2016}} and clear rubric wording reduced disagreement between peer reviewers {{src:kulkarni-et-al-2013}}.",
      ],
      scenarios: [
        "Illustrative scenario: a designer brings a checkout redesign to the weekly critique and says, 'I want feedback on the order of steps, not the visual style yet.' A developer notes that the address step comes after payment, which means a failed address lookup would come after the customer has paid; the designer moves it earlier.",
        "Illustrative scenario: a product manager uses a critique to say 'we're not building this'. The facilitator notes that this is a roadmap decision and moves it to the planning meeting, so the critique can continue on the problem the designer brought.",
        "Illustrative scenario: a distributed team runs a silent critique in a shared file for thirty minutes. The designer receives sixty comments, groups them by theme the next morning and replies to each theme in the thread.",
      ],
    },
    advanced: {
      explanation: [
        "**The studio genre and its assumptions.** A genre analysis of critiques from novice to expert studios found that feedback socialised students into egalitarian relationships and autonomous decision-making, which may reflect academic stages or idealised workplaces more than real professional settings {{src:dannels-martin-2008}}. Product critiques borrow the studio form but sit inside hierarchies, deadlines and approvals. The conventions that protect learning in a studio, such as the designer deciding what to change, need to be stated explicitly at work, or a senior person's comment becomes an instruction.",
        "**Why goal-linked, task-focused feedback.** Feedback intervention theory proposes that feedback works by directing attention, and that it helps less as attention moves away from the task and towards the self {{src:kluger-denisi-1996}}. Tying each comment to an agreed objective keeps attention on the task. Work on formative assessment adds that people already judge their own work and generate their own feedback, and that good feedback practice should strengthen that ability rather than replace it {{src:nicol-macfarlane-dick-2006}}. In critique, that argues for presenters stating their own concerns first and for open questions rather than prescriptions.",
        "**Critique at scale.** Several systems have tried to give designers critique outside a classroom or firm. Aggregated critique from non-expert crowd workers approached expert critique, and designers used it to change their work {{src:luther-et-al-2015}}. Crowds can also report perception-oriented feedback, such as first impressions and what is noticed first, which designers found especially useful when it interpreted their stated goals {{src:xu-huang-bailey-2014}}. Rubrics and style guides raise the quality of non-expert feedback {{src:yuan-et-al-2016}} {{src:krause-et-al-2017}}, and in a large online class peer grades correlated highly with staff grades, while clearer rubric wording reduced grading error {{src:kulkarni-et-al-2013}}. These systems show that structure can replace some expertise; they do not show that structure replaces shared context about the product.",
        "**Users are not critics.** Showing users several designs drew more criticism than showing one, but usability testing did not yield good suggestions for improvement even then: it identified problems rather than solutions {{src:tohidi-et-al-2006}}. Critique among designers and colleagues, and testing with users, answer different questions, and neither replaces the other.",
      ],
      evidence: [
        "Over a third of feedback interventions in a meta-analysis of 607 effect sizes decreased performance, though the average effect was positive {{src:kluger-denisi-1996}}. Abstract only.",
        "An experiment with 33 participants found that receiving critique after several parallel prototypes, rather than after each one, led to better-performing and more diverse designs and to greater self-efficacy; 8 of 17 serial participants described the critique as negative, against none of 16 parallel participants {{src:dow-et-al-2010}}. Full text read; one task (banner ads), standardised critique statements.",
        "Users shown one design rated it higher and criticised it less than when it was shown among three {{src:tohidi-et-al-2006}}. Abstract only.",
        "Specific, positive feedback was rated most helpful by student designers, and rubrics and style guides raised perceived helpfulness of non-expert feedback {{src:yuan-et-al-2016}} {{src:krause-et-al-2017}}. Abstracts only; helpfulness was rated, not measured as design improvement.",
        "Team psychological safety was associated with learning behaviour in 51 manufacturing teams {{src:edmondson-1999}}. Abstract only; not a study of design teams.",
        "The meeting formats, roles and preparation steps come from practitioner sources {{src:gibbons-2016-design-critiques}} {{src:levin-2019-figma-critiques}}, which are expert guidance and one team's account, not studies.",
      ],
      debates: [
        "**Positive or neutral?** Student designers rated emotionally positive feedback more helpful {{src:yuan-et-al-2016}}, while the critique statements in the parallel-prototyping experiment were deliberately written without positive or negative language {{src:dow-et-al-2010}}. Perceived helpfulness and effect on the work are different outcomes, and the research here does not settle which tone produces better designs.",
        "**Structure versus conversation.** Rubrics, quotas and round-the-room formats make critique more inclusive and specific {{src:yuan-et-al-2016}} {{src:levin-2019-figma-critiques}}, but Nielsen Norman Group describes its quota format only as a way to start conversation, after which discussion should follow where it leads within scope {{src:gibbons-2016-design-critiques}}. Too much structure can turn critique into box-filling.",
        "**Studio realism.** The studio critique may prepare people for an idealised workplace rather than the real one {{src:dannels-martin-2008}}. Teams that import it without adjusting for hierarchy and approval risk critiques that look egalitarian but are not.",
      ],
      alternativeModels: [
        "**Design review or heuristic evaluation:** evaluate a design against principles or for approval, rather than to help the designer improve it {{src:gibbons-2016-design-critiques}}.",
        "**Pair designing:** two or three people work on a problem together instead of reviewing finished work; Figma's team uses it for problems that need more context than a group critique can hold {{src:levin-2019-figma-critiques}}.",
        "**Crowd or structured written feedback:** rubric-guided feedback from many reviewers, useful when experts or colleagues are not available {{src:luther-et-al-2015}} {{src:yuan-et-al-2016}}.",
      ],
    },
  },

  application: {
    summary: [
      "Critique is a recurring team practice: agree goals, set scope, clarify, comment against the goal, record and follow up. It applies to screens, flows, services and documents alike.",
    ],
    web: [
      "Academy interpretation: critique flows rather than single pages where you can: a sign-up page judged alone can hide a problem that appears only in the confirmation email that follows.",
    ],
    mobile: [
      "Review mobile work on a device at real size; comments made from a projected desktop canvas can miss problems of thumb reach and text size. Academy interpretation; not from the cited studies.",
    ],
    enterprise: [
      "Invite people from engineering, research and support on a rotating basis; cross-disciplinary critique surfaces feasibility and consistency issues while designs can still change {{src:gibbons-2016-design-critiques}}.",
      "Keep approvals and roadmap decisions in their own meetings, so critique stays a place to explore {{src:levin-2019-figma-critiques}}.",
    ],
    services: [
      "Academy interpretation: in service design, critique a blueprint or journey with the staff who deliver the service; they can say where a frontstage step depends on backstage work that does not exist.",
    ],
    steps: [
      "Share the work, the goals and the feedback you want before the session.",
      "Open by restating the problem, the users and the objectives.",
      "Take clarifying questions before any critique.",
      "Gather comments that name the goal, the observation, its effect and an open question; redirect opinions and instructions to the goal.",
      "Record comments where everyone can see them, then follow up with what you will change and what you will not.",
    ],
  },

  whenToUse: [
    "Regularly during design, while work can still change cheaply.",
    "When a designer is stuck or wants to compare alternatives before choosing one.",
    "When several designers work on parts of one product and need to keep patterns consistent.",
  ],
  whenNotToUse: [
    "To approve work or decide the roadmap; hold a separate review for that {{src:gibbons-2016-design-critiques}} {{src:levin-2019-figma-critiques}}.",
    "As a substitute for testing with users: colleagues' critique and users' behaviour answer different questions {{src:tohidi-et-al-2006}}.",
    "When the goals have not been agreed; settle them first, or feedback has nothing to be judged against {{src:gibbons-2016-design-critiques}}.",
  ],
  advantages: [
    "Catches problems while they are cheap to fix and brings other disciplines' knowledge in early {{src:gibbons-2016-design-critiques}}.",
    "Builds shared understanding of goals and patterns across a team {{src:levin-2019-figma-critiques}}.",
    "Can be taught and structured, so non-experts can give useful feedback {{src:yuan-et-al-2016}} {{src:krause-et-al-2017}}.",
  ],
  limitations: [
    "Badly given feedback can lower performance and confidence; feedback is not automatically helpful {{src:kluger-denisi-1996}} {{src:dow-et-al-2010}}.",
    "Most evidence on critique quality measures perceived helpfulness, not better designs {{src:yuan-et-al-2016}} {{src:krause-et-al-2017}}.",
    "Meeting formats and roles rest on practitioner experience rather than comparative studies.",
    "Hierarchy can turn a senior person's comment into an instruction, whatever the format {{src:dannels-martin-2008}}.",
    "Several sources here were read at abstract level only, so their effect sizes and methods are not reported in detail.",
  ],
  misconceptions: [
    {
      myth: "A critique is a meeting to approve the design.",
      reality:
        "Critique aims to improve work; approval and evaluation are design reviews, a different meeting {{src:gibbons-2016-design-critiques}}.",
    },
    {
      myth: "Good critics tell the designer what to change.",
      reality:
        "Directive comments undermine open discussion; useful comments explain a problem against the goal and leave the solution to the designer {{src:gibbons-2016-design-critiques}}.",
    },
    {
      myth: "More feedback always helps.",
      reality:
        "Over a third of feedback interventions in a large meta-analysis decreased performance {{src:kluger-denisi-1996}}.",
    },
    {
      myth: "Only experienced designers can give useful critique.",
      reality:
        "With a rubric, novice feedback was rated nearly as valuable as experts' {{src:yuan-et-al-2016}}, and aggregated crowd critique approached expert critique {{src:luther-et-al-2015}}. Experts may still add clearer justifications {{src:yuan-et-al-2016}}.",
    },
  ],

  relations: [
    { target: "heuristic-evaluation", type: "complementary-to", note: "Heuristic evaluation judges a design against principles; critique helps the designer improve work against its own goals." },
    { target: "usability-testing", type: "complementary-to", note: "Testing shows what users do; critique brings colleagues' knowledge. Users shown one design criticise it less than when shown alternatives." },
    { target: "prototyping", type: "related-to", note: "Critique usually works on prototypes, and critiquing several in parallel changes how designers respond." },
    { target: "design-collaboration", type: "applied-in", note: "Critique is one of the main recurring rituals of design collaboration." },
    { target: "stakeholder-communication", type: "related-to", note: "Presenting work and its goals, and handling feedback, are shared skills." },
    { target: "design-thinking", type: "applied-in", note: "Iterative design processes rely on critique between rounds." },
  ],

  exercises: [
    {
      id: "design-critique-ex-rewrite",
      kind: "critique",
      level: "beginner",
      title: "From opinion to critique",
      prompt: [
        "Rewrite these three comments so each names the goal, what the critic sees, the effect and an open question. Invent a plausible goal for each and say that you invented it.",
        "1. 'I don't like the blue.' 2. 'Make the headline bigger.' 3. 'This page is confusing.'",
      ],
      deliverable: "Three rewritten comments.",
      criteria: [
        "Each comment states a goal",
        "Each names something specific a reader could find in the design",
        "None tells the designer what to do; each ends with a question or an open concern",
      ],
    },
    {
      id: "design-critique-ex-run",
      kind: "assignment",
      level: "intermediate",
      title: "Run a thirty-minute critique",
      prompt: [
        "Run a critique of real work in progress, yours or a colleague's, with three to five people.",
        "Send the work, goals and the feedback wanted in advance. Take clarifying questions first, go round the room once, then open discussion. Record comments in a shared document and send a follow-up listing what will change and what will not, and why.",
      ],
      deliverable: "The pre-read, the comment log and the follow-up note.",
      criteria: [
        "Goals and wanted feedback are stated before the session",
        "Comments are recorded where everyone can see them",
        "The follow-up explains decisions, including feedback not acted on",
      ],
    },
    {
      id: "design-critique-ex-diagnose",
      kind: "reflection",
      level: "advanced",
      title: "Diagnose a critique culture",
      prompt: [
        "Your team says critiques are 'a waste of time': the same two people talk, presenters arrive with one polished option, and product managers use the meeting to decide scope.",
        "Using the research on feedback, alternatives and psychological safety, write a one-page diagnosis and three changes you would try, with how you would tell whether each worked.",
      ],
      criteria: [
        "Links each problem to a mechanism in the sources",
        "Separates research findings from practitioner advice",
        "Proposes observable measures, not only satisfaction",
      ],
    },
  ],

  quiz: [
    {
      id: "design-critique-q-purpose",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What is the main purpose of a design critique?",
      options: [
        { text: "To help improve the work by analysing whether it meets its objectives", correct: true, explanation: "Critique is about improvement against agreed goals." },
        { text: "To approve the design so it can move to development", correct: false, explanation: "That is a design review or approval, a separate meeting." },
        { text: "To decide which designer did the best work", correct: false, explanation: "Critique is about the work, not ranking people." },
        { text: "To collect users' opinions on the design", correct: false, explanation: "That is user research; critique draws on colleagues' knowledge." },
      ],
      explanation: "A critique analyses work against its objectives in order to improve it.",
      revise: "design-critique",
    },
    {
      id: "design-critique-q-comment",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which comment is the most useful critique?",
      options: [
        { text: "'If the goal is quick sign-up, three links under the button make it harder to find. Could they move?'", correct: true, explanation: "It names the goal, the observation, the effect and leaves the solution open." },
        { text: "'Too busy. Move the button up.'", correct: false, explanation: "An opinion and an instruction, with no link to a goal." },
        { text: "'I love it.'", correct: false, explanation: "Positive, but it gives the designer nothing to act on." },
        { text: "'I would have done it differently.'", correct: false, explanation: "Directive and personal; it says nothing about the work's goal." },
      ],
      explanation: "Useful critique links what you see to the goal and explains the effect.",
      revise: "design-critique",
    },
    {
      id: "design-critique-q-feedback",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did Kluger and DeNisi's meta-analysis find about feedback?",
      options: [
        { text: "On average it helped, but over a third of interventions decreased performance", correct: true, explanation: "Feedback is not automatically helpful; its focus matters." },
        { text: "Feedback always improves performance", correct: false, explanation: "Over a third of interventions made performance worse." },
        { text: "Only negative feedback harms performance", correct: false, explanation: "The sign of the feedback did not explain the harmful effects." },
        { text: "Feedback has no measurable effect", correct: false, explanation: "The average effect was positive." },
      ],
      explanation: "Feedback helped less as it drew attention towards the self and away from the task.",
      revise: "design-critique",
    },
    {
      id: "design-critique-q-parallel",
      kind: "scenario",
      level: "intermediate",
      prompt: "A designer brings one highly polished option to critique and becomes defensive at every comment. Based on the research, what change is most likely to help?",
      options: [
        { text: "Bring two or three rougher alternatives and ask for critique across them", correct: true, explanation: "With several options, critique is less likely to feel like a verdict on the designer, and people criticise more freely." },
        { text: "Ask critics to only give positive comments", correct: false, explanation: "That removes the information the designer needs." },
        { text: "Polish the design further before showing it", correct: false, explanation: "More investment in one option increases the sense that critique attacks the designer." },
        { text: "Skip critique and go straight to user testing", correct: false, explanation: "Testing answers different questions and does not replace critique." },
      ],
      explanation: "Parallel alternatives separate the designer from any one design.",
      revise: "design-critique",
    },
    {
      id: "design-critique-q-evidence",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "What is the main limit of the studies on rubrics and critique style?",
      options: [
        { text: "They measured how helpful feedback was rated, not whether designs improved", correct: true, explanation: "Perceived helpfulness and better outcomes are different measures." },
        { text: "They only studied expert designers", correct: false, explanation: "They studied novices and crowd workers as well as experts." },
        { text: "They found rubrics made feedback worse", correct: false, explanation: "Rubrics raised the perceived value of novice feedback." },
        { text: "They were not peer reviewed", correct: false, explanation: "They were published at peer-reviewed conferences." },
      ],
      explanation: "Treat findings on helpfulness as evidence about how feedback is received, not proof of better work.",
      revise: "design-critique",
    },
  ],

  flashcards: [
    { id: "design-critique-fc-1", front: "Critique versus design review", back: "Critique improves work against its goals; a review evaluates or approves it." },
    { id: "design-critique-fc-2", front: "Four parts of a useful critique comment", back: "Goal, observation, effect, open question." },
    { id: "design-critique-fc-3", front: "Kluger and DeNisi (1996) in one line", back: "Feedback helped on average, but over a third of interventions decreased performance; feedback aimed at the self helped least." },
    { id: "design-critique-fc-4", front: "Why bring alternatives to critique?", back: "Users criticise more freely when shown several designs, and designers who critique parallel prototypes take it less personally." },
    { id: "design-critique-fc-5", front: "Round the room versus popcorn", back: "Round the room gives everyone a turn; popcorn is faster but can reward the loudest voice." },
  ],

  references: [
    { source: "kluger-denisi-1996", role: "primary", note: "Meta-analysis of feedback interventions and feedback intervention theory; abstract read." },
    { source: "dow-et-al-2010", role: "primary", note: "Parallel versus serial prototyping with critique; full text read." },
    { source: "tohidi-et-al-2006", role: "primary", note: "Single versus multiple designs in usability testing; abstract read." },
    { source: "dannels-martin-2008", role: "primary", note: "Genre analysis of studio critique feedback; abstract read." },
    { source: "yuan-et-al-2016", role: "primary", note: "Rubrics and expertise in crowdsourced critique; abstract read." },
    { source: "krause-et-al-2017", role: "primary", note: "Language features of helpful critique and a style guide; abstract read." },
    { source: "edmondson-1999", role: "primary", note: "Team psychological safety and learning behaviour; abstract read." },
    { source: "hattie-timperley-2007", role: "further", note: "Review of feedback in education; abstract read." },
    { source: "nicol-macfarlane-dick-2006", role: "further", note: "Feedback and self-regulated learning; abstract read." },
    { source: "luther-et-al-2015", role: "further", note: "CrowdCrit: structured crowd critique; abstract read." },
    { source: "xu-huang-bailey-2014", role: "further", note: "Voyant: perception-oriented crowd feedback; abstract read." },
    { source: "kulkarni-et-al-2013", role: "further", note: "Peer assessment and rubric wording at scale; abstract read." },
    { source: "gibbons-2016-design-critiques", role: "explanatory", note: "Practitioner guidance on running critiques; read." },
    { source: "levin-2019-figma-critiques", role: "explanatory", note: "One design team's critique formats; read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The reasons behind the practice are supported by research: a large meta-analysis showing that feedback can lower performance and that feedback aimed at the self helps least (abstract read); an experiment showing that critique on parallel prototypes led to better designs and less negative reactions than serial critique (full text read); a study showing users criticise less when shown one design (abstract read); and studies of crowdsourced critique in which specificity and rubrics raised the perceived helpfulness of feedback (abstracts read). The meeting formats, roles and steps come from practitioner sources, which are expert guidance and one team's account. Most critique studies measure perceived helpfulness rather than design outcomes, and the psychological safety evidence comes from manufacturing teams, not design teams.",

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
