import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "availability-heuristic",
  slug: "availability-heuristic",
  title: "Availability Heuristic",
  alternateNames: ["Availability bias", "Ease-of-retrieval effect", "Availability of instances"],
  summary:
    "People judge how frequent or likely something is by how easily examples come to mind. The shortcut is usually economical and often right, but anything that makes examples easier to recall, such as exposure, vividness or recency, can distort the judgement.",
  definition:
    "The **availability heuristic** is the use of the ease with which instances or scenarios come to mind to judge the frequency of a class or the plausibility of an event {{src:tversky-kahneman-1974}}. Tversky and Kahneman introduced it as a heuristic for judging frequency and probability {{src:tversky-kahneman-1973}} and described it, with representativeness and anchoring, as economical and usually effective but liable to systematic, predictable errors {{src:tversky-kahneman-1974}}. Later work showed that the felt ease of recall, not only the number of examples recalled, can drive the judgement {{src:schwarz-et-al-1991}}.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["availability", "ease of retrieval", "risk perception", "frequency judgement", "vividness", "research synthesis", "surveys", "metacognition"],
  difficulty: "intermediate",
  disciplines: ["Cognitive psychology", "Social psychology", "Risk research", "Consumer research", "UX research"],
  learningObjectives: [
    "Define the availability heuristic and explain why it is usually economical and often accurate.",
    "Distinguish what is recalled (content) from how easy recall feels (experience), using the 6-versus-12 examples experiment.",
    "Identify sources of availability (exposure, memorability, imaginability) that can distort frequency and risk judgements.",
    "Apply the idea to UX work: research synthesis, incident and risk communication, and survey questions that ask people to list examples.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "How often does something happen? Usually we do not have the numbers, so we answer by checking how easily examples come to mind. If many come quickly, it feels common; if we struggle, it feels rare. This shortcut is the **availability heuristic** {{src:tversky-kahneman-1974}}.",
        "Most of the time it works, because common things usually are easier to remember. It goes wrong when something makes examples easy to recall for reasons that have nothing to do with how often they happen: news coverage, a vivid story, a recent experience. In a classic study, people's estimates of how often different causes of death occur were consistent but biased in exactly this way, and telling them to avoid the bias did not fix it {{src:lichtenstein-et-al-1978}}.",
        "The feeling of ease matters on its own. People asked to recall a few examples of their own behaviour of one kind rated themselves as more like that; people asked for many examples, which was hard, rated themselves as less like it, even though they had recalled more {{src:schwarz-et-al-1991}}.",
      ],
      analogy:
        "A library search that returns results from the shelves nearest the desk. The answer comes fast and is usually useful, but it tells you what is close at hand, not what the library holds.",
      everydayExamples: [
        "Feeling that flying is dangerous after a widely reported crash, while driving the same week without a second thought.",
        "A product manager who remembers last week's angry support call and concludes the problem is widespread.",
        "Judging a brand of appliance unreliable because a friend's broke in a memorable way.",
      ],
      vocabulary: [
        { term: "Availability heuristic", meaning: "Judging frequency or likelihood by how easily instances come to mind." },
        { term: "Ease of retrieval", meaning: "The felt ease or difficulty of recalling examples, which can itself be used as information." },
        { term: "Recall latency", meaning: "How long it takes to retrieve a memory; shorter latency goes with higher judged probability." },
        { term: "Vividness", meaning: "How concrete, emotional or distinctive an event is; vivid events are easier to recall." },
        { term: "Base rate", meaning: "How often something actually happens in the relevant population." },
        { term: "Misattribution", meaning: "Crediting a feeling to the wrong cause, for example blaming recall difficulty on background noise." },
      ],
    },
    intermediate: {
      explanation: [
        "**Two ways availability can work.** People may judge frequency from *what* they recall (more examples, more common) or from *how it felt* to recall them (easy, common). Schwarz and colleagues separated the two. Participants recalled either 6 or 12 examples of their own behaviour of a given kind and then rated themselves. Six was easy, and shifted ratings toward that kind of behaviour; twelve was difficult, and reversed the effect, although those participants had recalled more examples. When the difficulty could be blamed on an external influence, the effect disappeared {{src:schwarz-et-al-1991}}.",
        "**How robust is the ease effect?** A meta-analysis of 142 papers (263 studies, 582 effect sizes) found a medium-sized effect for the standard few-versus-many manipulation. Felt ease mediated about a third to half of it, so other mediators are also involved. Publication bias reduced the standard effect by up to a third, and manipulations that departed from the standard design produced smaller, often reversed effects {{src:weingarten-hutchinson-2018}}.",
        "**Accessibility and probability.** In an experimental test, people who recalled past events faster judged similar future events as more probable. Changing the relative accessibility of positive and negative memories through mood induction changed the probability judgements in the same direction {{src:macleod-campbell-1992}}.",
        "**Risk judgements.** When people estimated how often different causes of death occur, their judgements were highly consistent but systematically biased: small frequencies were overestimated and large ones underestimated, and some causes were exaggerated while others were underestimated at the same true frequency. The authors traced these biases to possible sources including disproportionate exposure, memorability and imaginability {{src:lichtenstein-et-al-1978}}.",
        "**Products.** Four consumer studies, in the laboratory and the field, found that distinctive product-failure incidents and easier recall of failures went with higher judged likelihood that a product would fail; easier recall of successes went with higher judged likelihood of success {{src:folkes-1988}}. A single memorable failure can colour how reliable a product seems.",
      ],
      howItWorks: [
        "**A question about frequency or likelihood is substituted with an easier one:** how readily do examples come to mind? {{src:tversky-kahneman-1974}}",
        "**Recall is shaped by more than frequency.** Exposure (including media coverage), memorability and imaginability make some events easier to retrieve than their frequency warrants {{src:lichtenstein-et-al-1978}}.",
        "**The experience of recall is read as evidence.** Easy recall suggests 'common'; hard recall suggests 'rare', even when more examples were retrieved {{src:schwarz-et-al-1991}}.",
        "**The inference can be switched off.** When people attribute the ease or difficulty to something irrelevant, they stop using it {{src:schwarz-et-al-1991}}.",
      ],
      implementation: [
        "**In research synthesis, count before you conclude.** Tally how many participants showed a behaviour before writing it up; the session that was vivid or recent is the one you will remember first. Instructions alone did not correct availability biases in frequency judgements {{src:lichtenstein-et-al-1978}}, so use a procedure, not a reminder.",
        "**Log support and feedback with base rates.** Report an issue as a share of sessions, tickets or users, not as 'we keep hearing'. A loud or recent complaint is easy to recall and can feel more common than it is.",
        "**Design surveys with ease of retrieval in mind.** Asking respondents to list many problems, benefits or uses can make listing feel hard and shift their overall judgement the opposite way. Ask for a small number, or ask about frequency directly. This is a reasoned application of the 6-versus-12 finding to survey design, not a tested survey result {{src:schwarz-et-al-1991}} {{src:weingarten-hutchinson-2018}}.",
        "**Give people numbers for risk decisions.** In security, privacy and health interfaces, users judge risk partly from memorable incidents. Show base rates and concrete frequencies alongside any example so the judgement has something besides recall to work with {{src:lichtenstein-et-al-1978}}.",
        "**Handle failures as memorable events.** A distinctive failure is easy to recall and can raise judged failure likelihood {{src:folkes-1988}}. Make failures less dramatic where possible, explain them, and make recovery visible.",
      ],
      scenarios: [
        "After a research sprint, the team's summary leads with 'users hate the new filters'. The quote came from one articulate participant in the final session. A tally shows 3 of 14 participants mentioned the filters, 2 of them positively. The theme drops from headline to footnote.",
        "A banking app's security page shows a dramatic story of account takeover. Users who read it rate their own risk higher and enable every alert, then turn them off within a week from fatigue. Pairing the story with the actual frequency of takeovers and the one setting that prevents most of them gives a calibrated picture.",
        "A satisfaction survey asks customers to 'list ten things you like about the service' before an overall rating. Struggling to reach ten may make the service feel less likeable. The team moves the rating before the list and asks for up to three examples.",
      ],
    },
    advanced: {
      explanation: [
        "**Content versus experience.** The original formulation left open whether people use the number of instances recalled or the ease of recalling them; in most situations the two move together. Schwarz and colleagues designed a case where they diverge, and the experience won {{src:schwarz-et-al-1991}}. The meta-analysis supports ease as a real but partial mediator: a third to half of the standard effect {{src:weingarten-hutchinson-2018}}.",
        "**Is availability the mechanism at all?** Hertwig, Pachur and Kurzenhäuser specified four candidate mechanisms for judging which of two risks claims more lives and tested them in three risk environments. Availability by recall and a 'regressed frequency' account, which assumes people know true frequencies but regress them toward the mean, fitted choices best and almost equally well, though they assume very different processes. Financial incentives did not improve accuracy {{src:hertwig-pachur-kurzenhauser-2005}}. The same pattern of errors can therefore come from biased recall or from noisy knowledge of frequencies.",
        "**Heuristic, not error.** Tversky and Kahneman described the heuristics as highly economical and usually effective {{src:tversky-kahneman-1974}}. Availability tracks frequency whenever memory is a fair sample of the world. The design question is when memory stops being a fair sample: media exposure, vivid incidents, recency, personal involvement and the team's own selective attention.",
        "**Effect sizes depend on the paradigm.** The ease-of-retrieval meta-analysis concerns a specific laboratory manipulation; the lethal-events and risk studies concern naturally learned frequencies. Their sizes cannot be carried across. The meta-analysis also found publication bias and smaller or reversed effects under non-standard manipulations {{src:weingarten-hutchinson-2018}}.",
      ],
      evidence: [
        "Ease of retrieval: recalling 6 versus 12 examples produced opposite self-judgements, and misattribution of the difficulty eliminated the effect, across three experiments {{src:schwarz-et-al-1991}}.",
        "Meta-analysis: 142 papers, 263 studies, 582 effect sizes; a medium standard effect, about a third to half mediated by ease, reduced by up to a third after accounting for publication bias {{src:weingarten-hutchinson-2018}}.",
        "Recall latency: faster recall of past events went with higher perceived probability of similar events, and manipulating accessibility shifted probability judgements {{src:macleod-campbell-1992}}.",
        "Risk: judged frequencies of causes of death were consistent but biased in ways traced to exposure, memorability and imaginability; instructions to avoid the biases did not correct them {{src:lichtenstein-et-al-1978}}.",
        "Consumers: in four studies, distinctiveness and ease of recalling product failures went with higher judged failure likelihood {{src:folkes-1988}}.",
      ],
      debates: [
        "**Number or feeling?** Whether people use the amount recalled or the ease of recall depends on the situation; ease explains only part of the standard effect {{src:schwarz-et-al-1991}} {{src:weingarten-hutchinson-2018}}.",
        "**Biased recall or noisy knowledge?** Availability by recall and regressed frequency fit risk judgements about equally well, so observed errors do not by themselves prove biased processing {{src:hertwig-pachur-kurzenhauser-2005}}.",
        "**Bias or adaptive shortcut?** Availability is usually effective {{src:tversky-kahneman-1974}}; calling every recall-based judgement a bias overstates the problem. The useful question is whether, in a given setting, what comes to mind is a fair sample.",
      ],
      alternativeModels: [
        "**Regressed frequency:** people know approximate frequencies but their estimates are regressed toward the mean, producing overestimation of rare and underestimation of common events without any recall bias {{src:hertwig-pachur-kurzenhauser-2005}}.",
        "**Feelings as information:** the subjective experience of recall is one input among others; it is discounted when attributed to an irrelevant cause {{src:schwarz-et-al-1991}}.",
      ],
    },
  },

  origin: {
    contributors: ["Amos Tversky", "Daniel Kahneman", "Sarah Lichtenstein", "Paul Slovic", "Norbert Schwarz"],
    period: "1973 onward; ease-of-retrieval refinement 1991",
    problem: "People have to judge frequency and probability without counting. Tversky and Kahneman proposed that they use availability, and asked when that shortcut produces systematic errors.",
    narrative: [
      "Tversky and Kahneman introduced availability as a heuristic for judging frequency and probability in 1973 {{src:tversky-kahneman-1973}}, and in 1974 presented it with representativeness and anchoring as one of three heuristics for judgement under uncertainty {{src:tversky-kahneman-1974}}.",
      "Risk researchers applied the idea to how people judge the frequency of causes of death {{src:lichtenstein-et-al-1978}}.",
      "Schwarz and colleagues separated the content of recall from the experience of recall {{src:schwarz-et-al-1991}}; a 2018 meta-analysis tested how much of the effect ease explains {{src:weingarten-hutchinson-2018}}.",
    ],
    attributionNote: "The 1973 paper is cited here only for the origin and subject of the term; its experiments were not read for this entry.",
  },

  application: {
    summary: [
      "In UX the heuristic affects two groups. Users judge risk, reliability and popularity partly by what they remember. Teams judge how common a problem is partly by which sessions, tickets and quotes they remember. In both cases the fix is to give the judgement a fairer sample: counts, base rates and systematic records.",
    ],
    web: [
      "Security, privacy and safety content: pair memorable examples with actual frequencies and the action that reduces the risk.",
      "Reviews and ratings: a single vivid negative review is easy to recall; show distributions and counts, not only featured reviews.",
    ],
    mobile: [
      "Crash and failure handling: a dramatic failure is memorable and can raise judged unreliability {{src:folkes-1988}}; fail gently, explain and show recovery.",
    ],
    enterprise: [
      "Research operations: code sessions against a fixed scheme and report frequencies, so synthesis does not lead with the most memorable session.",
      "Support and incident reviews: report issues as rates over a defined period rather than as recent anecdotes.",
    ],
    services: [
      "Service research: frontline staff recall unusual or difficult cases readily; combine their accounts with logged case data before sizing a problem.",
    ],
    steps: [
      "Identify judgements of frequency or likelihood in the decision: how common, how risky, how reliable.",
      "Ask where those judgements come from: memorable cases, recent events, media or a systematic record.",
      "Collect or show base rates and counts for the relevant period and population.",
      "In research, tally observations before writing themes; flag themes resting on one vivid case.",
      "In surveys, avoid asking respondents to generate many examples before a global judgement.",
      "In interfaces that ask users to judge risk, present frequencies alongside any illustrative example.",
    ],
  },

  whenToUse: [
    "When a team or a user is judging how common, likely or risky something is without data in front of them.",
    "When synthesising research, support tickets or feedback, where memorable cases can stand in for frequency.",
    "When writing surveys or risk communication that ask people to recall examples or judge likelihood.",
  ],
  whenNotToUse: [
    "Do not assume every recall-based judgement is wrong; availability is usually effective when memory is a fair sample {{src:tversky-kahneman-1974}}.",
    "Do not use vivid stories to inflate perceived risk or demand; that exploits the heuristic against users' interests.",
    "Do not apply the laboratory ease-of-retrieval effect size to a product decision; the paradigms differ {{src:weingarten-hutchinson-2018}}.",
  ],
  advantages: [
    "Explains why memorable anecdotes and recent incidents can mislead both users and teams.",
    "Points to concrete safeguards: counts, base rates, systematic coding and careful survey design.",
    "Separates the content of recall from the experience of recall, which matters for question design.",
  ],
  limitations: [
    "Errors that look like availability can also come from regressed knowledge of frequencies {{src:hertwig-pachur-kurzenhauser-2005}}.",
    "Ease explains only part of the standard ease-of-retrieval effect, and published effects are inflated by publication bias {{src:weingarten-hutchinson-2018}}.",
    "Evidence in UX and software settings is indirect; the applications here are reasoned extensions of laboratory, risk and consumer research.",
    "Sources were read at abstract level; the original 1973 paper was not read.",
  ],
  misconceptions: [
    {
      myth: "The availability heuristic means people always overestimate dramatic risks.",
      reality: "In the lethal-events study, people overestimated small frequencies and underestimated large ones, and some causes were exaggerated while others were underestimated {{src:lichtenstein-et-al-1978}}. The direction depends on what is easy to recall.",
    },
    {
      myth: "Recalling more examples always makes something seem more common.",
      reality: "When recalling many examples is hard, the difficulty can make the thing seem less common, reversing the effect {{src:schwarz-et-al-1991}}.",
    },
    {
      myth: "Knowing about the bias is enough to avoid it.",
      reality: "Participants told to avoid the sources of bias in frequency judgements did not correct them {{src:lichtenstein-et-al-1978}}. Use counts and base rates instead of relying on awareness.",
    },
  ],

  relations: [
    { target: "cognitive-ease", type: "related-to", note: "Ease of retrieval is one kind of processing fluency: the felt ease of a mental operation used as information." },
    { target: "anchoring-effect", type: "contrasts-with", note: "Both are judgement heuristics; availability uses ease of recall, anchoring a starting value." },
    { target: "confirmation-bias", type: "related-to", note: "Belief-consistent cases are easier to recall, so availability and confirmation bias can reinforce each other in synthesis." },
    { target: "usability-testing", type: "applied-in", note: "The most vivid session is the easiest to recall; tally observations across participants before reporting." },
    { target: "in-depth-interviews", type: "applied-in", note: "A memorable quote can stand in for a pattern; code interviews against a scheme and count." },
    { target: "peak-end-rule", type: "related-to", note: "Memorable moments dominate retrospective evaluation, which also shapes what later comes to mind." },
    { target: "social-proof", type: "related-to", note: "Featured testimonials and reviews make some experiences more available than their frequency warrants." },
  ],

  exercises: [
    {
      id: "availability-heuristic-ex-synthesis",
      kind: "critique",
      level: "beginner",
      title: "Count before you conclude",
      prompt: [
        "Take the headline findings from a recent research summary (yours or a published case study). For each, write down how many participants or sessions support it.",
        "Mark any finding that rests mainly on one memorable session or quote, and rewrite it with its count.",
      ],
      deliverable: "A table of findings with counts and the rewritten findings.",
      criteria: ["Gives a count for every finding", "Identifies at least one finding resting on a vivid case", "Rewrites the finding to show its frequency"],
    },
    {
      id: "availability-heuristic-ex-survey",
      kind: "scenario",
      level: "intermediate",
      title: "Fix a survey that asks for too many examples",
      prompt: [
        "A post-launch survey asks: 'List as many problems as you have had with the new editor', then 'Overall, how satisfied are you with the new editor?'",
        "Explain how the order and the request for many examples could bias the satisfaction rating, and redesign the two questions.",
      ],
      deliverable: "The redesigned questions with a short rationale.",
      criteria: ["Explains ease of retrieval and its possible reversal", "Changes the order or the number requested", "Notes that this applies a laboratory finding and should be piloted"],
    },
    {
      id: "availability-heuristic-ex-risk",
      kind: "assignment",
      level: "advanced",
      title: "Design a calibrated risk message",
      prompt: [
        "A password manager wants users to enable two-factor authentication. Draft a message that uses one concrete example and the actual frequency of the risk it describes.",
        "Explain how your design avoids inflating perceived risk, what you would measure in a test (uptake, understanding, calibrated risk estimates) and why uptake alone is not enough.",
      ],
      deliverable: "Message copy and a one-page test plan.",
      criteria: ["Pairs an example with a base rate", "Avoids exploiting vividness", "Measures understanding and calibration, not only uptake"],
    },
  ],

  quiz: [
    {
      id: "availability-heuristic-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which situation best illustrates the availability heuristic?",
      options: [
        { text: "After a news story about a data breach, a user rates breaches as far more common than they are.", correct: true, explanation: "A recent, widely reported example makes the event easy to recall and judged more frequent." },
        { text: "A user picks the preselected plan.", correct: false, explanation: "That is the default effect." },
        { text: "A user's price estimate is close to a number shown earlier.", correct: false, explanation: "That is anchoring." },
        { text: "A user remembers the first and last items in a list best.", correct: false, explanation: "That is the serial position effect." },
      ],
      explanation: "Availability uses ease of recall to judge frequency or likelihood.",
    },
    {
      id: "availability-heuristic-q-ease",
      kind: "scenario",
      level: "intermediate",
      prompt: "Participants recall either 6 or 12 examples of situations in which they behaved confidently, then rate how confident they are. What did Schwarz and colleagues find?",
      options: [
        { text: "The 12-example group rated themselves less confident, because recalling 12 felt difficult.", correct: true, explanation: "The experience of difficult recall reversed the effect of content." },
        { text: "The 12-example group rated themselves more confident, because they recalled more examples.", correct: false, explanation: "Content alone would predict this, but the experience of difficulty reversed it." },
        { text: "Both groups gave identical ratings.", correct: false, explanation: "The number requested changed the ratings." },
        { text: "Ratings depended only on mood.", correct: false, explanation: "The design varied recall difficulty, and misattributing it removed the effect." },
      ],
      explanation: "Felt ease of retrieval can be used as information, separately from what is recalled.",
    },
    {
      id: "availability-heuristic-q-mechanism",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "Why does a pattern of overestimating rare risks not prove that people use availability?",
      options: [
        { text: "A regressed-frequency account, with no recall bias, fits risk judgements about as well as availability by recall.", correct: true, explanation: "Different processes can produce the same judgement errors." },
        { text: "Because rare risks are never overestimated.", correct: false, explanation: "Overestimation of small frequencies is a classic finding." },
        { text: "Because financial incentives remove the errors.", correct: false, explanation: "Incentives did not improve accuracy in the cited study." },
        { text: "Because availability only applies to self-judgements.", correct: false, explanation: "It was introduced for frequency and probability judgements generally." },
      ],
      explanation: "Test competing mechanisms before attributing an error to availability.",
    },
    {
      id: "availability-heuristic-q-practice",
      kind: "critique",
      level: "advanced",
      prompt: "A team lead says, 'Everyone knows about the availability heuristic, so our synthesis is fine.' What is the best response?",
      options: [
        { text: "Awareness is not enough; tally observations and report frequencies before writing themes.", correct: true, explanation: "Instructions to avoid availability biases did not correct frequency judgements; procedures do more." },
        { text: "Agree; awareness removes the bias.", correct: false, explanation: "Evidence shows instructions alone did not correct the biases." },
        { text: "Only include the most memorable quotes to make the report vivid.", correct: false, explanation: "That amplifies availability." },
        { text: "Run more sessions until the remembered theme is confirmed.", correct: false, explanation: "More data does not help if it is recalled selectively." },
      ],
      explanation: "Replace recall with records.",
    },
  ],

  flashcards: [
    { id: "availability-heuristic-fc-1", front: "Availability heuristic", back: "Judging frequency or likelihood by how easily instances or scenarios come to mind (Tversky & Kahneman)." },
    { id: "availability-heuristic-fc-2", front: "6 versus 12 examples (Schwarz et al. 1991)", back: "Easy recall of 6 shifted self-ratings toward the behaviour; difficult recall of 12 reversed it." },
    { id: "availability-heuristic-fc-3", front: "Sources of availability bias in risk (Lichtenstein et al. 1978)", back: "Disproportionate exposure, memorability and imaginability; instructions to avoid them did not help." },
    { id: "availability-heuristic-fc-4", front: "Ease-of-retrieval meta-analysis (2018)", back: "Medium standard effect; ease mediates a third to half; publication bias reduces it by up to a third." },
  ],

  references: [
    { source: "tversky-kahneman-1974", role: "primary", note: "Definition and three-heuristic framing; abstract read 2026-12-14 (OpenAlex)." },
    { source: "tversky-kahneman-1973", role: "primary", note: "Original availability paper; no abstract available, cited only for origin and subject." },
    { source: "schwarz-et-al-1991", role: "primary", note: "Ease-of-retrieval experiments; abstract read 2026-12-14 (German-language PsycINFO abstract)." },
    { source: "weingarten-hutchinson-2018", role: "primary", note: "Ease-of-retrieval meta-analysis; abstract read 2026-12-14." },
    { source: "lichtenstein-et-al-1978", role: "primary", note: "Judged frequency of lethal events; abstract read 2026-12-14." },
    { source: "macleod-campbell-1992", role: "primary", note: "Recall latency and probability judgement; abstract read 2026-12-14." },
    { source: "folkes-1988", role: "primary", note: "Availability and perceived product-failure risk; abstract read 2026-12-14." },
    { source: "hertwig-pachur-kurzenhauser-2005", role: "primary", note: "Competing mechanisms for risk-frequency judgements; abstract read 2026-12-14." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: frequency and probability judgements track ease of recall, and recall is shaped by exposure, memorability and imaginability; the ease-of-retrieval effect is supported by a meta-analysis of 582 effect sizes, with publication bias reducing it by up to a third. Qualified: ease mediates only part of the standard effect, and non-standard manipulations give smaller or reversed effects. Debated: whether observed risk-judgement errors reflect biased recall or regressed knowledge of frequencies. Limited: UX applications are reasoned extensions; sources were read at abstract level and the 1973 paper was not read.",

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
