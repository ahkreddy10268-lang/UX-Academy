import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "confirmation-bias",
  slug: "confirmation-bias",
  title: "Confirmation Bias",
  alternateNames: ["Confirmatory bias", "Myside bias", "Congeniality bias (selective exposure)", "Biased assimilation (evaluation)"],
  summary:
    "People tend to seek, interpret and test evidence in ways that favour what they already believe. It is an umbrella for several distinct effects, and some of what looks like bias is a reasonable testing strategy that fails only in particular tasks.",
  definition:
    "**Confirmation bias** is the seeking or interpreting of evidence in ways that are partial to existing beliefs, expectations or a hypothesis in hand {{src:nickerson-1998}}. The term covers several effects at different stages: choosing which information to look at (selective exposure) {{src:hart-et-al-2009}}, judging evidence more favourably when it supports one's view (biased assimilation) {{src:lord-ross-lepper-1979}}, and testing a hypothesis mainly with cases expected to fit it {{src:snyder-swann-1978}}. That last pattern is often a sensible positive test strategy that leads to error only under particular conditions {{src:klayman-ha-1987}}.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["confirmation bias", "hypothesis testing", "selective exposure", "biased assimilation", "motivated reasoning", "research synthesis", "interviews", "debiasing"],
  difficulty: "intermediate",
  disciplines: ["Cognitive psychology", "Social psychology", "UX research", "Software engineering", "Decision science"],
  learningObjectives: [
    "Define confirmation bias and separate its three stages: searching for, evaluating and testing evidence.",
    "Explain why a positive test strategy is often reasonable, and identify the task conditions under which it hides an error.",
    "Recognise confirmation bias in UX work: interview questions, usability-test observation, research synthesis and experiment interpretation.",
    "Choose safeguards with evidence behind them, such as considering the opposite, and state what the evidence does not show.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "Once we believe something, we tend to look for evidence that agrees with it, read unclear evidence as support, and ask questions that are likely to say yes. Each step feels reasonable. Together they can make a belief look better supported than it is. Psychologists call this **confirmation bias** {{src:nickerson-1998}}.",
        "It shows up in three places. **Search:** when people choose what to read, they pick information that agrees with them more often than information that challenges them {{src:hart-et-al-2009}}. **Evaluation:** when people judge two equally strong studies, they rate the one that supports their view as more convincing {{src:lord-ross-lepper-1979}}. **Testing:** when people check a guess, they tend to try cases that should fit it {{src:snyder-swann-1978}}.",
        "The bias is not simply stubbornness, and not every 'yes-seeking' test is a mistake. Testing cases you expect to fit is often an efficient way to check an idea. It goes wrong when the cases you test cannot reveal that your idea is too narrow {{src:klayman-ha-1987}}.",
      ],
      analogy:
        "A detective who decides early who did it starts noticing clues that fit and explaining away clues that do not. Every single step is defensible; the case against the suspect still grows stronger than the evidence warrants.",
      everydayExamples: [
        "Reading reviews of a phone you have already decided to buy, and dismissing the negative ones as unlucky buyers.",
        "Asking a friend 'Don't you think this jacket suits me?' rather than 'What do you think of this jacket?'",
        "A product team that believes a feature is popular remembers the enthusiastic customer quote and forgets the five who never used it.",
      ],
      vocabulary: [
        { term: "Confirmation bias", meaning: "Seeking or interpreting evidence in ways that favour an existing belief, expectation or hypothesis." },
        { term: "Selective exposure", meaning: "Choosing information that supports one's existing view over information that challenges it." },
        { term: "Biased assimilation", meaning: "Judging belief-consistent evidence as more convincing than equally strong belief-inconsistent evidence." },
        { term: "Positive test strategy", meaning: "Testing cases that are expected to have the property in question; often useful, sometimes misleading." },
        { term: "Disconfirming evidence", meaning: "Evidence that could show a belief or hypothesis to be wrong." },
        { term: "Motivated reasoning", meaning: "Reasoning shaped by the wish to reach a particular conclusion rather than an accurate one." },
      ],
    },
    intermediate: {
      explanation: [
        "**Testing: the rule-discovery task.** Wason gave participants the number triple 2-4-6 and asked them to find the rule that generated it by proposing triples of their own and being told whether each fitted. The rule was any ascending sequence, broader than most first guesses. Only 6 of 29 participants announced the correct rule without an earlier wrong one; 13 announced one wrong rule, 9 announced two or more, and 1 reached no conclusion {{src:wason-1960}}. People who test only triples that fit their guess (8-10-12, 20-22-24) are told 'yes' every time, so they never find out the guess is too narrow.",
        "**Why that is not simply irrational.** Klayman and Ha showed that many results labelled confirmation bias are better described as a **positive test strategy**: testing cases expected to have the property of interest. Under realistic conditions this is often a good heuristic for finding out whether a hypothesis is true. It fails systematically when the hypothesis is narrower than the truth, as in the rule-discovery task, because positive tests cannot reveal that error {{src:klayman-ha-1987}}. Whether the strategy is good depends on the task, not only on the person.",
        "**Testing people: questions that create their own answers.** In four investigations, participants asked to find out whether someone was an extravert chose interview questions that searched for extraverted behaviour, and those asked about introversion did the reverse. The questions also shaped the conversation so that the people being interviewed actually behaved in ways that confirmed the hypothesis {{src:snyder-swann-1978}}. This is directly relevant to user interviews: a leading question can produce the evidence it was looking for.",
        "**Evaluation: the same evidence, opposite conclusions.** Supporters and opponents of capital punishment read two purported studies, one supporting and one undermining their view of its deterrent effect. Both sides rated the results and methods of the study that agreed with them as more convincing, and reported shifts in their beliefs as they read {{src:lord-ross-lepper-1979}}. A meta-analysis of 51 experiments with over 18,000 participants found the same pattern for political information: identical information was judged more favourably when it supported one's side (mean r = .245), about equally for liberals and conservatives {{src:ditto-et-al-2019}}.",
        "**Search: choosing what to read.** A meta-analysis of selective-exposure studies found a moderate preference for information that supports one's existing attitudes, beliefs or behaviour over information that challenges them (d = 0.36). The preference was weaker when people's views were less tied to their values or held with less conviction, when the available information was low in quality, and when they were confident in their view; and it reversed, favouring challenging information, when that information was relevant to a current goal {{src:hart-et-al-2009}}.",
      ],
      howItWorks: [
        "**A hypothesis directs attention.** Holding a belief or a working guess makes some cases, questions and sources seem like the natural ones to check {{src:nickerson-1998}} {{src:klayman-ha-1987}}.",
        "**Tests are chosen to fit.** People test cases expected to have the property in question. When the hypothesis is narrower than the truth, every test succeeds and the error stays hidden {{src:wason-1960}} {{src:klayman-ha-1987}}.",
        "**Evidence is weighed unevenly.** Agreeing evidence is accepted more readily; disagreeing evidence gets more critical scrutiny of its methods {{src:lord-ross-lepper-1979}}.",
        "**Motivation can strengthen it.** When people want a particular conclusion, they favour the strategies most likely to deliver it, constrained by their ability to build a justification that seems reasonable {{src:kunda-1990}}. A wish to be accurate pushes the other way {{src:hart-et-al-2009}}.",
        "**Interaction can make it self-fulfilling.** Questions chosen to confirm can change how the other person responds, producing real confirming behaviour {{src:snyder-swann-1978}}.",
      ],
      implementation: [
        "**Write the hypothesis down, with what would disprove it.** Before a study, record what you expect and which observations would show you are wrong. A hypothesis without a disconfirming outcome cannot be tested.",
        "**Test cases outside your hypothesis.** In the rule-discovery task, the informative triple is one your guess says should fail. In product work, recruit people you expect not to need the feature and examine tasks where you expect the design to struggle {{src:klayman-ha-1987}}.",
        "**Ask neutral, open interview questions.** 'Tell me about the last time you…' rather than 'Wouldn't it help if…?' Leading questions can create the confirming answers they look for {{src:snyder-swann-1978}}.",
        "**Consider the opposite during synthesis.** Before settling on a finding, ask what the data would look like if the opposite were true, and look for it. This instruction corrected biased judgement more than asking people to be fair and unbiased {{src:lord-lepper-preston-1984}}.",
        "**Separate collection from interpretation.** Agree what counts as success, and how sessions will be coded, before seeing results. Have someone who did not propose the design code or review a sample.",
        "**Keep the disconfirming record.** In a research repository, log observations that contradict the current direction alongside those that support it, with equal detail.",
      ],
      scenarios: [
        "A designer believes a new onboarding flow is clearer. In usability sessions they note every participant who finishes quickly and explain away the two who stall as 'not the target user'. A second researcher, coding the sessions blind to which flow was the designer's, finds the stalls cluster at the same step. That is the finding.",
        "A product manager asks interviewees 'Would a dashboard help you track this?' and hears yes from most. Asked instead to walk through how they track it today, several describe a spreadsheet they share with their manager: the real job is reporting upward, which a personal dashboard does not do.",
        "An A/B test shows no significant difference. The team that built the variant searches the segments until one shows a lift, and reports that. Pre-registering the primary metric and the segments of interest would have prevented the search for a confirming slice.",
      ],
    },
    advanced: {
      explanation: [
        "**An umbrella, not one mechanism.** Nickerson's review treats confirmation bias as one tendency appearing in many guises, with several possible explanations, and discusses whether it is useful as well as harmful {{src:nickerson-1998}}. In practice, research measures different things: information choice (selective exposure), evidence evaluation (biased assimilation, partisan bias) and hypothesis testing. Effect sizes from one cannot be carried over to another.",
        "**Positive testing versus motivated defence.** Klayman and Ha separate a cognitive strategy (testing expected cases) from the stronger claim that people seek to verify rather than falsify their beliefs. They show that the positive test strategy can be a very good heuristic for finding out whether a hypothesis is true under realistic conditions, while still producing systematic errors or inefficiencies in some tasks; its appropriateness depends on how the strategy interacts with the task {{src:klayman-ha-1987}}. Motivated reasoning is a separate influence: directional goals shape which strategies are used, within the limits of what can be justified {{src:kunda-1990}}. A UX team that tests only the happy path may be following a reasonable strategy badly suited to the task, not defending a belief, and the fix differs.",
        "**Defence and accuracy motives.** Hart and colleagues' meta-analysis frames selective exposure as a balance between defending existing views and being correct. The congeniality bias weakened when defence motivation was low, and an uncongeniality bias appeared when challenging information was useful for a current goal {{src:hart-et-al-2009}}. This suggests a lever for practice: make disconfirming evidence relevant to a goal the team holds, such as avoiding a failed launch.",
        "**Functional accounts.** Mercier and Sperber propose that reasoning evolved to produce and evaluate arguments meant to persuade. On this view, confirmation bias is what one would expect from reasoning used to defend a position, and people who perform poorly on standard reasoning problems turn out to be skilled arguers when the same problems are placed in an argumentative setting {{src:mercier-sperber-2011}}. It is a theoretical proposal with wide reach, published with peer commentaries, not a settled account.",
        "**Software and UX evidence is thin.** A systematic mapping of cognitive-bias research in software engineering found 65 articles (1990–2016) on 37 biases, with scarce research on mitigation and weak theoretical foundations {{src:mohanani-et-al-2020}}. Most claims about confirmation bias in design teams are therefore reasoned extensions of laboratory findings, not measured effects in design practice.",
      ],
      evidence: [
        "Rule discovery: in Wason's task, 23 of 29 participants announced at least one incorrect rule or none before (or instead of) the correct one {{src:wason-1960}}.",
        "Interview questions: across four investigations, participants chose hypothesis-confirming questions, and the interactions produced behavioural confirmation by the targets {{src:snyder-swann-1978}}.",
        "Evaluation: both sides of a policy dispute rated belief-confirming evidence as more convincing {{src:lord-ross-lepper-1979}}; a meta-analysis of 51 studies (over 18,000 participants) found robust partisan evaluation bias, r = .245, similar across political sides {{src:ditto-et-al-2019}}.",
        "Search: a meta-analysis of selective exposure found a moderate congeniality preference, d = 0.36, with moderators for defence and accuracy motivation {{src:hart-et-al-2009}}.",
        "Debiasing: an instruction to consider the opposite reduced biased assimilation and biased hypothesis testing more than an instruction to be fair and unbiased, in two experiments {{src:lord-lepper-preston-1984}}. A later review stresses that much remains unknown about whether debiasing works outside the laboratory {{src:lilienfeld-ammirati-landfield-2009}}.",
      ],
      debates: [
        "**Bias or good strategy?** Klayman and Ha argue that the positive test strategy is often an effective heuristic; calling every instance bias overstates human error. The disagreement is partly about definitions: confirmation as a strategy versus confirmation as a motive {{src:klayman-ha-1987}} {{src:nickerson-1998}}.",
        "**What is reasoning for?** The argumentative theory recasts the bias as a feature of reasoning designed for persuasion rather than for solitary truth-seeking. Critics and supporters debate this in the commentaries; it remains a hypothesis {{src:mercier-sperber-2011}}.",
        "**Does debiasing transfer?** Laboratory techniques such as considering the opposite show effects in specific tasks. Whether they change behaviour in real decisions, over time and across domains, is largely untested {{src:lord-lepper-preston-1984}} {{src:lilienfeld-ammirati-landfield-2009}}.",
      ],
      alternativeModels: [
        "**Positive test strategy:** a general heuristic of testing expected cases, which can produce confirmation-like errors in some task structures without any wish to confirm {{src:klayman-ha-1987}}.",
        "**Motivated reasoning:** directional goals bias the choice of strategies for accessing, constructing and evaluating beliefs, constrained by the need for a plausible justification {{src:kunda-1990}}.",
        "**Argumentative theory:** reasoning evolved to devise and evaluate arguments; myside search follows from that function {{src:mercier-sperber-2011}}.",
      ],
    },
  },

  origin: {
    contributors: ["Peter C. Wason", "Mark Snyder", "William B. Swann", "Charles G. Lord", "Lee Ross", "Mark R. Lepper", "Joshua Klayman", "Young-won Ha", "Raymond S. Nickerson"],
    period: "1960 onward; reviewed and named as an umbrella in 1998",
    problem: "Philosophers of science stressed that hypotheses should be tested by trying to refute them. Psychologists asked whether people do this, first in abstract rule-discovery tasks and then in social judgement and the evaluation of evidence.",
    narrative: [
      "Wason's 1960 rule-discovery task showed that most participants announced an incorrect rule before finding the right one, and linked the result to scientific thinking {{src:wason-1960}}.",
      "In the late 1970s, social psychologists extended the idea to interviews and to the evaluation of evidence on contested issues {{src:snyder-swann-1978}} {{src:lord-ross-lepper-1979}}.",
      "Klayman and Ha's 1987 analysis reframed much of this work as a positive test strategy and asked when it actually leads to error {{src:klayman-ha-1987}}.",
      "Nickerson's 1998 review gathered the findings under one term and discussed explanations and possible utility {{src:nickerson-1998}}; meta-analyses of selective exposure and partisan evaluation followed {{src:hart-et-al-2009}} {{src:ditto-et-al-2019}}.",
    ],
    attributionNote: "Wason's 1960 abstract describes participants seeking confirming evidence rather than eliminating hypotheses; it is the classic origin of the testing strand, not of the whole umbrella. This entry cites Nickerson's 1998 review for the definition.",
  },

  application: {
    summary: [
      "In UX, confirmation bias matters most in the team's own work: how research is planned, how questions are asked, how sessions are observed and how findings are synthesised and reported. It also affects users, for example in how they choose and judge information in search and content.",
    ],
    web: [
      "Analytics and experiments: fix the primary metric, segments and analysis plan before the test runs; report null results with the same prominence as wins.",
      "Content and search: people prefer information that agrees with them, except when the challenging information helps with a current goal. Present balanced, goal-relevant comparisons rather than assuming users will seek out counter-evidence {{src:hart-et-al-2009}}.",
    ],
    mobile: [
      "App-store reviews and in-app feedback: sample systematically rather than quoting the reviews that match the team's story; code negative and positive feedback with the same scheme.",
    ],
    enterprise: [
      "Stakeholder reviews and design critique: assign someone to argue the strongest case against the preferred option, and ask what evidence would change the decision before it is made {{src:lord-lepper-preston-1984}}.",
      "Research repositories: store disconfirming observations next to supporting ones, tagged to the same themes, so later teams do not inherit a one-sided record.",
    ],
    services: [
      "Service research and discovery: interview frontline staff and customers who are expected to disagree with the proposed change, and test the service blueprint against failure cases, not only the intended journey.",
    ],
    steps: [
      "State the hypothesis and the observation that would disprove it.",
      "Plan tests and recruit participants who could produce that disconfirming observation.",
      "Write open, non-leading questions and have someone check the guide for questions that assume the answer.",
      "Agree the coding scheme and success criteria before reviewing the data.",
      "During synthesis, consider the opposite: describe what the data would look like if the hypothesis were false, and search for it.",
      "Report disconfirming findings and null results with the same detail as supporting ones.",
    ],
  },

  whenToUse: [
    "When planning research, writing interview or test guides, or defining success criteria for an experiment.",
    "When synthesising qualitative data or interpreting experiment results, especially when the team already favours an outcome.",
    "When designing content or comparison features where users judge contested or high-stakes information.",
  ],
  whenNotToUse: [
    "Do not use 'confirmation bias' to dismiss a colleague's conclusion; check the evidence and the test instead.",
    "Do not assume every test of expected cases is biased; a positive test is often efficient and the problem is task-specific {{src:klayman-ha-1987}}.",
    "Do not cite laboratory effect sizes as the size of the bias in a particular team or product; they come from different tasks.",
  ],
  advantages: [
    "Gives research teams a concrete reason to plan disconfirming tests, neutral questions and pre-agreed analysis.",
    "Separates three stages (search, evaluation, testing) so a team can find where its own process is one-sided.",
    "Points to a safeguard with experimental support: considering the opposite.",
  ],
  limitations: [
    "The term covers different effects measured in different ways; there is no single size or mechanism.",
    "Much evidence comes from laboratory tasks and political or social issues, not from design work; evidence from software engineering is sparse and weak on mitigation {{src:mohanani-et-al-2020}}.",
    "Debiasing techniques have mostly been tested in single sessions; transfer to real practice is uncertain {{src:lilienfeld-ammirati-landfield-2009}}.",
    "Several sources here were read at abstract level only, so details of procedure and samples are not reported.",
  ],
  misconceptions: [
    {
      myth: "Confirmation bias means people ignore all evidence against their views.",
      reality: "The effects are tendencies of degree. In selective exposure the preference is moderate, it weakens in some conditions, and it reverses when challenging information is useful for a current goal {{src:hart-et-al-2009}}.",
    },
    {
      myth: "Testing cases that should work is always a mistake.",
      reality: "A positive test strategy is often a good heuristic. It hides errors mainly when the hypothesis is narrower than the truth {{src:klayman-ha-1987}}.",
    },
    {
      myth: "Telling people to be objective removes the bias.",
      reality: "In the classic debiasing experiments, a general instruction to be fair and unbiased did less than a specific instruction to consider the opposite {{src:lord-lepper-preston-1984}}.",
    },
    {
      myth: "Only one side of a debate is prone to it.",
      reality: "A meta-analysis of partisan evaluation found similar levels of bias in liberals and conservatives {{src:ditto-et-al-2019}}.",
    },
  ],

  relations: [
    { target: "in-depth-interviews", type: "applied-in", note: "Leading questions can create the confirming answers they look for; neutral, open questions reduce this." },
    { target: "usability-testing", type: "applied-in", note: "Observers who expect a design to work notice confirming behaviour; pre-agreed success criteria and blind coding counter it." },
    { target: "ab-testing", type: "applied-in", note: "Searching segments after a null result for a confirming slice is confirmation bias in analysis; pre-registration prevents it." },
    { target: "heuristic-evaluation", type: "related-to", note: "Evaluators who designed the interface may judge it more favourably; independent evaluators reduce this risk." },
    { target: "framing-effect", type: "related-to", note: "A frame can make frame-consistent information more accessible; confirmation bias concerns how existing beliefs steer search and evaluation." },
    { target: "anchoring-effect", type: "contrasts-with", note: "Anchoring is a pull toward a starting value in numeric judgement; confirmation bias concerns how beliefs steer search, evaluation and testing." },
    { target: "cognitive-walkthrough", type: "related-to", note: "Walking through a task step by step from a new user's view is a structured way to look for failure, not confirmation." },
  ],

  exercises: [
    {
      id: "confirmation-bias-ex-questions",
      kind: "critique",
      level: "beginner",
      title: "Rewrite leading interview questions",
      prompt: [
        "An interview guide for a budgeting app contains: 'Wouldn't it be easier to see all your spending in one place?', 'How much would a weekly summary help you?' and 'Do you find your current bank app frustrating?'",
        "Rewrite each as an open question that does not assume the answer, and explain what the original would tend to produce.",
      ],
      deliverable: "Three rewritten questions with one sentence each on the bias removed.",
      criteria: ["Removes the assumed answer from each question", "Asks about past behaviour rather than hypothetical preference", "Explains how the original could create confirming responses"],
    },
    {
      id: "confirmation-bias-ex-disconfirm",
      kind: "scenario",
      level: "intermediate",
      title: "Design a disconfirming test",
      prompt: [
        "Your team believes 'users abandon checkout because shipping costs appear late'. Write the hypothesis, the observation that would disprove it, and two tests or recruitment choices that could produce that observation.",
        "Explain why showing the shipping cost earlier and seeing abandonment fall would not, on its own, rule out other explanations.",
      ],
      deliverable: "A one-page test plan with the hypothesis, disconfirming outcome, tests and alternative explanations.",
      criteria: ["States a falsifiable hypothesis", "Names a concrete disconfirming observation", "Includes at least one test outside the hypothesis", "Identifies alternative explanations"],
    },
    {
      id: "confirmation-bias-ex-synthesis",
      kind: "assignment",
      level: "advanced",
      title: "Audit a research synthesis",
      prompt: [
        "Take a recent synthesis or research report from your team (or a published case study). For each headline finding, list the supporting evidence, the contradicting evidence that was recorded, and any data that was collected but not coded.",
        "Apply a consider-the-opposite pass to the strongest finding and propose one change to the team's research process.",
      ],
      deliverable: "An audit table and a short process recommendation.",
      criteria: ["Records contradicting evidence for each finding", "Applies consider-the-opposite explicitly", "Proposes a process change, not only a wording change", "Notes the limits of the audit"],
    },
  ],

  quiz: [
    {
      id: "confirmation-bias-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which example best fits confirmation bias?",
      options: [
        { text: "A researcher who believes a feature is popular quotes the three enthusiastic users and leaves out the eight who never used it.", correct: true, explanation: "Evidence is selected in a way partial to the existing belief." },
        { text: "A user picks the first option in a list because it is preselected.", correct: false, explanation: "That describes the default effect." },
        { text: "A user estimates a price close to a number shown earlier.", correct: false, explanation: "That describes anchoring." },
        { text: "A user forgets an item in the middle of a long list.", correct: false, explanation: "That describes the serial position effect." },
      ],
      explanation: "Confirmation bias concerns how existing beliefs steer search, evaluation and testing of evidence.",
    },
    {
      id: "confirmation-bias-q-246",
      kind: "scenario",
      level: "intermediate",
      prompt: "In the rule-discovery task, a participant guesses 'numbers rising by 2' and tests 8-10-12 and 20-22-24. Both get 'yes'. Which test would best reveal that the guess is too narrow?",
      options: [
        { text: "1-2-3", correct: true, explanation: "It breaks the guess but fits the real rule (any ascending triple), so a 'yes' shows the guess is too narrow." },
        { text: "30-32-34", correct: false, explanation: "It fits the guess, so a 'yes' adds no new information." },
        { text: "100-102-104", correct: false, explanation: "Another positive test; it cannot reveal the error." },
        { text: "2-4-6 again", correct: false, explanation: "Repeating the example adds nothing." },
      ],
      explanation: "When a hypothesis is narrower than the truth, only tests outside it can reveal the error.",
    },
    {
      id: "confirmation-bias-q-klayman",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "What did Klayman and Ha argue about the positive test strategy?",
      options: [
        { text: "It is often a good heuristic, but produces systematic errors in some task structures.", correct: true, explanation: "Its value depends on the relation between the hypothesis and the truth." },
        { text: "It is always irrational and should be replaced by falsification.", correct: false, explanation: "They argued the opposite: it is often effective." },
        { text: "It is the same as motivated reasoning.", correct: false, explanation: "They separated the strategy from a motive to confirm." },
        { text: "It only appears in political judgements.", correct: false, explanation: "Their analysis concerns hypothesis testing generally." },
      ],
      explanation: "Distinguish a testing strategy from a motive to defend a belief.",
    },
    {
      id: "confirmation-bias-q-debias",
      kind: "critique",
      level: "advanced",
      prompt: "A team wants to reduce confirmation bias in research synthesis. Which step has the most direct experimental support?",
      options: [
        { text: "Asking each analyst to describe what the data would look like if the favoured conclusion were false, and to look for it.", correct: true, explanation: "Considering the opposite reduced biased judgement more than general instructions in two experiments." },
        { text: "Reminding the team to be objective at the start of the session.", correct: false, explanation: "A general instruction to be unbiased had less effect than considering the opposite." },
        { text: "Collecting more sessions until the favoured conclusion is clear.", correct: false, explanation: "More data does not help if it is searched and weighed one-sidedly." },
        { text: "Letting the designer of the feature lead the coding.", correct: false, explanation: "This increases the risk of one-sided evaluation." },
      ],
      explanation: "Use specific procedures, not exhortation, and remember transfer beyond the laboratory is uncertain.",
    },
  ],

  flashcards: [
    { id: "confirmation-bias-fc-1", front: "Confirmation bias (Nickerson 1998)", back: "Seeking or interpreting evidence in ways partial to existing beliefs, expectations or a hypothesis in hand." },
    { id: "confirmation-bias-fc-2", front: "Three stages", back: "Search (selective exposure), evaluation (biased assimilation) and testing (positive tests)." },
    { id: "confirmation-bias-fc-3", front: "Positive test strategy (Klayman & Ha 1987)", back: "Testing expected cases; often a good heuristic, but it hides errors when the hypothesis is narrower than the truth." },
    { id: "confirmation-bias-fc-4", front: "Selective exposure meta-analysis (Hart et al. 2009)", back: "Moderate preference for congenial information, d = 0.36; reverses when challenging information serves a current goal." },
    { id: "confirmation-bias-fc-5", front: "Consider the opposite (Lord et al. 1984)", back: "Reduced biased judgement more than an instruction to be fair and unbiased." },
  ],

  references: [
    { source: "nickerson-1998", role: "explanatory", note: "Definition and review; abstract read 2026-12-14." },
    { source: "wason-1960", role: "primary", note: "Rule-discovery task; abstract read 2026-12-14, including the 6/13/9/1 of 29 outcome counts." },
    { source: "klayman-ha-1987", role: "primary", note: "Positive test strategy analysis; abstract read 2026-12-14." },
    { source: "snyder-swann-1978", role: "primary", note: "Hypothesis-confirming interview questions and behavioural confirmation; abstract read 2026-12-14." },
    { source: "lord-ross-lepper-1979", role: "primary", note: "Biased assimilation; abstract read 2026-12-14 (record truncated near its end, so the polarization result is not cited)." },
    { source: "hart-et-al-2009", role: "primary", note: "Selective exposure meta-analysis; abstract read 2026-12-14." },
    { source: "ditto-et-al-2019", role: "primary", note: "Partisan bias meta-analysis; abstract read 2026-12-14." },
    { source: "lord-lepper-preston-1984", role: "primary", note: "Consider-the-opposite debiasing; abstract read 2026-12-14." },
    { source: "kunda-1990", role: "explanatory", note: "Motivated reasoning; abstract read 2026-12-14." },
    { source: "mercier-sperber-2011", role: "explanatory", note: "Argumentative theory; abstract read 2026-12-14." },
    { source: "mohanani-et-al-2020", role: "explanatory", note: "Systematic mapping of cognitive biases in software engineering; abstract read 2026-12-14." },
    { source: "lilienfeld-ammirati-landfield-2009", role: "explanatory", note: "Review of debiasing against confirmation bias; abstract read 2026-12-14." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: one-sided hypothesis testing, biased evaluation of evidence and a moderate preference for congenial information, each shown in classic experiments and, for evaluation and search, in meta-analyses. Qualified: positive testing is often a reasonable strategy and causes error mainly in some task structures; selective exposure weakens or reverses under accuracy goals. Debated: whether the bias reflects cognitive strategy, motivation or the argumentative function of reasoning. Limited: evidence in design and software practice is sparse, and debiasing transfer is largely untested. All sources were read at abstract level; UX applications are reasoned extensions unless a source is cited.",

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
