import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "cognitive-ease",
  slug: "cognitive-ease",
  title: "Cognitive Ease",
  alternateNames: ["Processing fluency", "Fluency", "Cognitive strain (its opposite)", "Metacognitive ease"],
  summary:
    "The feeling that information is being processed smoothly. Researchers call it processing fluency. The feeling can influence judgements of familiarity, truth, liking and confidence, but it is a cue, not evidence. Design for real understanding, and test whether ease is earned.",
  definition:
    "**Cognitive ease** is the subjective experience that a mental task, such as reading, recognising or recalling something, is going smoothly; **cognitive strain** is the experience of difficulty. Research studies the same experience under the name **processing fluency**, the subjective experience of ease with which people process information {{src:alter-oppenheimer-2009}} {{src:oppenheimer-2008}}. People use the feeling as a metacognitive cue: fluent material tends to be judged more true {{src:alter-oppenheimer-2009}} and more pleasing {{src:reber-schwarz-winkielman-2004}}, and fluency influences a wide array of other judgements {{src:oppenheimer-2008}}. These are possible influences on judgement, not guaranteed outcomes, and knowledge, source information and context can override them {{src:brashier-marsh-2020}}. 'Cognitive ease' is the term used in Kahneman's 2011 book for general readers {{src:kahneman-2011}}.",
  primaryType: "concept",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "memory-attention-effects",
  tags: ["processing fluency", "cognitive ease", "metacognition", "illusory truth", "familiarity", "readability", "trust", "disfluency", "misinformation"],
  difficulty: "intermediate",
  disciplines: ["Cognitive psychology", "Social psychology", "Metacognition research", "Interaction design", "Content design"],
  learningObjectives: [
    "Define cognitive ease and processing fluency, and distinguish them from objective simplicity, low cognitive load, familiarity, the mere-exposure effect and the illusory-truth effect.",
    "Classify an example as perceptual, conceptual, linguistic, repetition-based or retrieval fluency, and name the judgement it can influence.",
    "Explain how attribution, knowledge and source information can qualify or override a fluency-based judgement, using the evidence on repetition and truth.",
    "Plan a UX evaluation that measures comprehension, accuracy, task success and calibrated trust alongside perceived ease, and identify uses of fluency that would be manipulative.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "Some things feel easy to take in. A sentence in clear type and plain words reads smoothly; a familiar logo is recognised at a glance; a fact you have heard several times comes to mind at once. That feeling of smoothness is **cognitive ease**. Its opposite, the feeling of effort, is **cognitive strain**.",
        "The feeling matters because people use it, mostly without noticing, as information. Researchers who study it call it **processing fluency** and have found that material which is easier to process tends to be judged as more likely to be true {{src:alter-oppenheimer-2009}} and more attractive {{src:reber-schwarz-winkielman-2004}}. A statement read twice, for example, is often rated as more likely to be true than a new one {{src:dechene-et-al-2010}}.",
        "The catch is that ease is not evidence. A claim can feel familiar because it was repeated, not because it is correct. The feeling *can* sway a judgement, but what people know, where the information came from and the situation can outweigh it {{src:brashier-marsh-2020}}.",
      ],
      analogy:
        "A well-worn path through a park: it is easy to follow, and that ease makes it feel like the right way. But a path is worn because many people walked it, not because it leads where you want to go. A map, which is the evidence, can still tell you otherwise.",
      everydayExamples: [
        "A rumour that feels true after hearing it from several people.",
        "Preferring a product page that is clean and easy to read, before comparing the actual offers.",
        "Feeling sure you know a word because it looks familiar, then being unable to define it.",
        "Trusting a form with familiar layout and labels more than an unusual one.",
      ],
      vocabulary: [
        { term: "Cognitive ease", meaning: "The felt experience that processing is going smoothly; cognitive strain is the felt experience of difficulty." },
        { term: "Processing fluency", meaning: "The research construct for that experience of ease or difficulty, studied across perception, language, meaning and memory." },
        { term: "Metacognitive cue", meaning: "Information about one's own thinking, here the feeling of ease, that people use when making a judgement." },
        { term: "Attribution", meaning: "What a person takes the feeling to be caused by, for example truth, familiarity or simply clear printing." },
        { term: "Illusory-truth effect", meaning: "Repeated statements tend to be rated as more true than new ones; one judgement fluency can influence." },
        { term: "Disfluency", meaning: "Making something harder to process, for example a hard-to-read font." },
      ],
    },
    intermediate: {
      explanation: [
        "**Sources of fluency.** Very different conditions can make processing feel easy, and they produce strikingly similar effects on judgement {{src:alter-oppenheimer-2009}}. It helps to keep them apart. **Perceptual fluency** comes from how clearly something can be seen or heard: legible type, good figure-ground contrast. **Conceptual (semantic) fluency** comes from meaning being primed or expected in context. **Linguistic fluency** comes from words that are simple to say and read. Alter and Oppenheimer report that statements which are semantically primed, visually clear or phonologically simple are all judged more true {{src:alter-oppenheimer-2009}}. **Repetition** makes material easier to process again, and is the basis of the truth effect {{src:dechene-et-al-2010}}. **Ease of retrieval** is how readily something comes to mind from memory.",
        "**How the feeling becomes a judgement.** Fluency acts as a metacognitive cue: a feeling about one's own processing that is read as a signal about the world {{src:alter-oppenheimer-2009}}. The same signal can feed different questions: is this familiar, is it true, do I like it, am I confident? Reber, Schwarz and Winkielman proposed that aesthetic pleasure partly reflects how fluently an object is processed, tracing the appeal of symmetry, contrast, repetition and prototypicality to fluency {{src:reber-schwarz-winkielman-2004}}. Brashier and Marsh describe truth judgements as drawing on three kinds of information: a default to accept claims (because most claims people meet are true), feelings such as ease, and whether the claim matches facts and sources in memory {{src:brashier-marsh-2020}}.",
        "**Attribution and its limits.** A feeling of ease has no label saying where it came from. People interpret feelings such as ease as evidence of truth {{src:brashier-marsh-2020}}, so ease caused by repetition or neat presentation can be misattributed to the claim itself. People *can* check a claim against what they know and where it came from, though they do not always do so {{src:brashier-marsh-2020}}. If people realise that the ease comes from repetition or presentation, it is reasonable to expect the feeling to count for less; the sources read for this entry do not test that directly. That is why fluency shifts judgements in tendency, not in every case.",
        "**Indirect effects.** Fluency also changes how people think, not only what they conclude. Oppenheimer's review notes that it can affect what is held in working memory, which aspects are attended to and which strategy people choose {{src:oppenheimer-2008}}.",
        "**What cognitive ease is not.** It is a *feeling*, not a property of the material. A text can be objectively simple yet feel hard to someone tired or unfamiliar with the topic, and a confident, polished claim can feel easy while being wrong. It is not the same as low [[cognitive-load-theory|cognitive load]]: Cognitive Load Theory concerns the limited working-memory resources that a task demands; fluency is the experience of processing, which may or may not track that demand. Familiarity (the sense of having met something before), the mere-exposure effect (liking that grows with repeated exposure) and the illusory-truth effect (repetition raising rated truth) are related phenomena in which fluency is one proposed mechanism, not names for cognitive ease itself.",
      ],
      howItWorks: [
        "Processing conditions such as clarity, priming, simple wording, repetition or easy recall make processing smoother {{src:alter-oppenheimer-2009}}.",
        "The person experiences that smoothness as a feeling of ease (or, when absent, strain) {{src:oppenheimer-2008}}.",
        "The feeling is interpreted as a signal about the stimulus, for example that it is true {{src:alter-oppenheimer-2009}} or pleasing {{src:reber-schwarz-winkielman-2004}}; this attribution can be mistaken.",
        "The interpretation can influence a judgement, alongside base rates, knowledge and source information, which can qualify or override it {{src:brashier-marsh-2020}}.",
      ],
      implementation: [
        "Remove needless strain: legible type, readable contrast, [[plain-language|plain language]] and meaningful labels, so people spend effort on the decision rather than on decoding.",
        "Use familiar patterns and [[consistency-principle|consistency]] for navigation and controls, so recognition replaces relearning; this is ease that reflects real familiarity with the interface.",
        "Build a [[visual-hierarchy|visual hierarchy]] that makes important information, including costs, risks and conditions, as easy to find and read as the call to action.",
        "Measure what ease is for: comprehension, accuracy, task success and calibrated trust, not only how easy people say something felt.",
        "When people must judge a claim (health, finance, safety), make the source and evidence easy to see, so the judgement can rest on more than how smoothly the claim reads.",
      ],
      scenarios: [
        "Illustrative scenario: a bank simplifies its loan summary page. Satisfaction rises and people report that it is 'easy to understand'. A comprehension check shows that fewer people can state the total repayment amount, because the redesign made the headline rate prominent and moved the total into a secondary panel. Ease went up while understanding went down; the team restores the total to the main summary.",
        "Illustrative scenario: a health app repeats the same tip on several screens. Users start to rate the tip as 'well known' and 'true'. The content team checks the tip against current guidance, adds a visible source and stops repeating it as a persuasion device.",
        "Illustrative scenario: a settings page uses familiar toggle styling for a data-sharing option that is on by default. People move quickly through it because it looks routine. The team treats speed here as a warning sign, separates the consent choice and tests whether people can say what they agreed to.",
      ],
    },
    advanced: {
      explanation: [
        "**One cue, many judgements.** Alter and Oppenheimer's review argues that because every cognition falls along a continuum from effortless to demanding, fluency is a ubiquitous metacognitive cue in reasoning and social judgement, and that diverse manipulations, conceptual, perceptual and linguistic, produce remarkably similar consequences {{src:alter-oppenheimer-2009}}. The breadth of the effect is part of what makes it hard to explain with a single mechanism.",
        "**Repetition and truth.** Dechêne and colleagues meta-analysed 51 studies of the repetition-induced truth effect. They distinguished a within-items comparison (the same statement rated at first and second encounter) from a between-items comparison (repeated statements versus new ones); the between-items effect was larger, and moderators affected the two differently, suggesting different comparison processes {{src:dechene-et-al-2010}}. They discuss the results within the processing-fluency account; the meta-analysis measures rated truth for mostly trivia statements, not behaviour in real decisions.",
        "**Knowledge and sources.** Brashier and Marsh place feelings as one of three inputs to truth judgements, with base rates and memory for facts and sources; their framework predicts illusions such as truthiness and illusory truth and points to ways of correcting stubborn misconceptions {{src:brashier-marsh-2020}}. The important point for design is the third input: people *can* use knowledge and source information, but do not always, so interfaces that make sources and evidence easy to reach give that input a chance.",
        "**Theories of the effect.** Yagi, Kasagi and Inoue reviewed eight theoretical models of the fluency effect against three questions: why its influence is usually positive, whether the underlying information is single or multiple, and how it can influence so many kinds of judgement {{src:yagi-kasagi-inoue-2023}}. They report that evidence favours models in which a positive signal automatically affects affective judgements (such as liking) while a more neutral signal influences cognitive judgements (such as truth) through interpretation {{src:yagi-kasagi-inoue-2023}}. Kahneman's book describes thinking with two labels, System 1 and System 2 {{src:kahneman-2011}}; the academy treats them as a descriptive framework for fast and effortful thinking, not as literal brain modules.",
        "**Disfluency and learning.** If ease encourages shallow processing, perhaps difficulty helps memory. The evidence is weak. Taylor and colleagues ran four experiments with 882 people on Sans Forgetica, a font marketed as improving memory: it was rated harder to read than Arial, but recall was lower for word pairs and statistically equivalent for prose facts and for conceptual questions (the last experiment preregistered) {{src:taylor-et-al-2020}}. They cite a meta-analysis of 39 experiments that put the effect of disfluent fonts on memory at trivial and plausibly zero {{src:taylor-et-al-2020}}. Muhmenthaler and Meier found no font effect in two experiments and a benefit of a hard-to-read font only in a low-demand version of a third, not in a high-demand version, and concluded that any benefit may be difficult to elicit reliably {{src:muhmenthaler-meier-2026}}. Hard-to-read fonts are not a recommended learning or memory intervention, and they harm accessibility.",
      ],
      evidence: [
        "Breadth of fluency effects on judgement, including truth, across perceptual, conceptual and linguistic manipulations {{src:alter-oppenheimer-2009}}. Abstract only.",
        "Indirect effects on working memory, attention and strategy selection {{src:oppenheimer-2008}}. Abstract only.",
        "Repetition increases rated truth: meta-analysis of 51 studies; between-items effect larger than within-items {{src:dechene-et-al-2010}}. Abstract only.",
        "Truth judgements combine base rates, feelings and knowledge or source memory {{src:brashier-marsh-2020}}. Abstract only.",
        "Aesthetic pleasure linked to processing fluency (a theoretical proposal integrating earlier findings) {{src:reber-schwarz-winkielman-2004}}. Abstract only.",
        "Theoretical models compared; affective versus cognitive judgements {{src:yagi-kasagi-inoue-2023}}. English abstract only.",
        "Disfluent fonts: no reliable memory benefit for Sans Forgetica across four experiments {{src:taylor-et-al-2020}} (read in full); a benefit only under low processing demands in one of three experiments {{src:muhmenthaler-meier-2026}} (abstract only).",
        "No source here shows that making an interface more fluent improves task performance, learning or trust in general; UX applications are the academy's interpretation.",
      ],
      debates: [
        "**One mechanism or several?** Models differ on whether fluency is one signal or several and on how it reaches such different judgements {{src:yagi-kasagi-inoue-2023}}.",
        "**Do disfluent materials help learning?** A widely publicised font did not improve memory {{src:taylor-et-al-2020}}; a 2026 study found a benefit only under low processing demands {{src:muhmenthaler-meier-2026}}. Neither supports a general disfluency benefit.",
        "**How much does knowledge protect?** People can draw on knowledge and sources but do not always do so {{src:brashier-marsh-2020}}; how far expertise or warnings reduce fluency-based truth judgements remains a research question.",
      ],
      alternativeModels: [
        "**Three-input account of truth judgements**: base rates, feelings and memory for facts and sources {{src:brashier-marsh-2020}}.",
        "**Affective versus interpretive routes**: positive fluency signals act directly on liking; neutral signals act on truth and other cognitive judgements through interpretation {{src:yagi-kasagi-inoue-2023}}.",
        "**Fluency as a guide to processing strategy**: ease or difficulty changes attention and strategy, not only conclusions {{src:oppenheimer-2008}}.",
      ],
    },
  },

  formulas: [],

  origin: {
    contributors: ["Norbert Schwarz", "Rolf Reber", "Piotr Winkielman", "Daniel Oppenheimer", "Adam Alter", "Daniel Kahneman", "Nadia Brashier", "Elizabeth Marsh"],
    period: "Integrative reviews 2004–2009; truth-effect meta-analysis 2010; truth-judgement framework 2020; disfluency replications 2020–2026",
    problem: "Why the ease of processing information, rather than its content, can influence judgements of familiarity, truth, liking and confidence.",
    narrative: [
      "Research on processing fluency brought together findings from perception, memory and social judgement. Reber, Schwarz and Winkielman proposed a fluency account of aesthetic pleasure {{src:reber-schwarz-winkielman-2004}}; Oppenheimer reviewed its subtler effects on thinking {{src:oppenheimer-2008}}; Alter and Oppenheimer gathered the 'tribes' of fluency research into one metacognitive account {{src:alter-oppenheimer-2009}}.",
      "Kahneman's 2011 book for general readers uses the term 'cognitive ease' {{src:kahneman-2011}}. Work on the truth effect quantified how repetition raises rated truth {{src:dechene-et-al-2010}} and placed feelings beside knowledge and sources {{src:brashier-marsh-2020}}; replication work tested, and largely failed to confirm, claims that disfluent fonts aid memory {{src:taylor-et-al-2020}} {{src:muhmenthaler-meier-2026}}.",
    ],
    attributionNote:
      "Kahneman (2011) is a bibliographic record; the chapter text was not read and nothing is quoted from it. Alter and Oppenheimer (2009), Oppenheimer (2008), Dechêne et al. (2010), Brashier and Marsh (2020), Reber et al. (2004) and Muhmenthaler and Meier (2026) were read as abstracts; Yagi et al. (2023) as its English abstract; Taylor et al. (2020) in full. Contributors listed are authors of the cited sources, not a complete history of the field.",
  },

  application: {
    summary: [
      "Use fluency honestly: remove needless strain so people can spend their attention on understanding and deciding, and do not use ease to make weak claims, risky choices or unclear terms feel safer than they are. Measure comprehension, accuracy, task success and calibrated trust alongside perceived ease (academy interpretation).",
    ],
    web: [
      "Content and forms: plain language, legible type and contrast that meets accessibility requirements, and labels that say what things do.",
      "Claims and evidence: put sources, dates and evidence next to important claims, and do not repeat a claim across pages to make it feel established.",
    ],
    mobile: [
      "Recognisable platform controls and consistent placement, so that ease comes from real familiarity rather than imitation of a trusted pattern.",
    ],
    enterprise: [
      "Repeated workflows become easier with familiarity; keep warnings and irreversible actions distinct so routine ease does not carry people past them.",
    ],
    services: [
      "Consent, finance and health communications: test that people can explain what they agreed to or chose, not only that the step felt easy.",
    ],
    steps: [
      "Identify where people form a judgement (trust, truth, choice, consent) in the flow.",
      "List what makes each step feel easy or hard, and classify each source: perceptual, conceptual, linguistic, repetition or retrieval.",
      "Remove strain that serves no purpose; keep or add effort only where people must stop and think.",
      "Test comprehension and accuracy as well as perceived ease and task success.",
      "Check calibration: does confidence or trust match how correct the person actually is?",
      "Review for manipulation: repetition of unsupported claims, polish hiding costs, familiar patterns hiding unusual choices.",
    ],
  },

  whenToUse: [
    "Explaining why clear, familiar and consistent interfaces tend to be received more positively, and why that reception is not proof of understanding.",
    "Reviewing content where people must judge truth or credibility, such as health, finance or news.",
    "Designing evaluations that separate perceived ease from comprehension and decision quality.",
  ],
  whenNotToUse: [
    "As a guarantee that a more fluent interface will perform better, teach better or be trusted; that must be tested.",
    "To justify repeating claims or polishing presentation so that weak information feels credible.",
    "To recommend hard-to-read fonts for memory or learning; the evidence does not support it {{src:taylor-et-al-2020}}.",
    "As a substitute for accessibility requirements, comprehension testing or informed consent.",
  ],
  advantages: [
    "Explains why clarity, priming and repetition can change judgements, not only reading speed {{src:alter-oppenheimer-2009}} {{src:dechene-et-al-2010}}.",
    "Connects design choices to trust and truth judgements, a link with direct ethical consequences {{src:brashier-marsh-2020}}.",
    "Encourages evaluations that measure understanding rather than only perceived ease.",
  ],
  limitations: [
    "Effects are tendencies in rated judgements, often with simple statements in laboratory settings {{src:dechene-et-al-2010}}.",
    "Knowledge, sources and context can override the cue, and the strength of that override varies {{src:brashier-marsh-2020}}.",
    "The mechanism is not settled; several theoretical models compete {{src:yagi-kasagi-inoue-2023}}.",
    "Most sources were read as abstracts only; Kahneman's chapter was not read.",
  ],
  misconceptions: [
    {
      myth: "Cognitive ease means the content is simple.",
      reality: "It is a feeling about processing, which can diverge from objective simplicity or from the working-memory demand Cognitive Load Theory describes.",
    },
    {
      myth: "If something feels easy and familiar, people will always believe it.",
      reality:
        "Ease can increase rated truth, but people also use base rates, knowledge and source information, which can override the feeling {{src:brashier-marsh-2020}} {{src:dechene-et-al-2010}}.",
    },
    {
      myth: "Cognitive ease, familiarity, mere exposure and illusory truth are the same thing.",
      reality: "They are related: fluency is one proposed mechanism for familiarity, liking from repeated exposure and the truth effect, but each is a distinct phenomenon.",
    },
    {
      myth: "Hard-to-read fonts improve learning.",
      reality:
        "Sans Forgetica produced no reliable memory benefit across four experiments {{src:taylor-et-al-2020}}; a benefit appeared only under low processing demands in one 2026 experiment {{src:muhmenthaler-meier-2026}}.",
    },
    {
      myth: "System 1 and System 2 are two parts of the brain.",
      reality: "They are labels used in Kahneman's book {{src:kahneman-2011}}; the academy treats them as a framework for describing fast and effortful thinking, not as anatomical modules.",
    },
  ],

  relations: [
    { target: "mere-exposure-effect", type: "related-to", note: "Repetition is one source of fluency; the mere exposure effect concerns liking that can rise with repeated exposure, and fluency is only one proposed explanation of it." },
    { target: "aesthetic-usability-effect", type: "related-to", note: "Attractive designs tend to be judged more usable; the academy suggests processing fluency may be one reason, since fluency raises aesthetic judgements." },
    { target: "cognitive-load-theory", type: "contrasts-with", note: "Cognitive Load Theory concerns limited working-memory resources a task demands; cognitive ease is the felt experience of processing, which may not track that demand." },
    { target: "recognition-over-recall", type: "related-to", note: "Recognising visible options is easier than recalling them; that real ease of retrieval is one source of fluency." },
    { target: "plain-language", type: "applied-in", note: "Plain language reduces needless linguistic strain; comprehension still has to be tested." },
    { target: "consistency-principle", type: "applied-in", note: "Consistency makes interfaces easier to process through familiarity; it can also hide unusual choices behind routine patterns." },
    { target: "jakobs-law", type: "related-to", note: "Familiar conventions feel easier to use; ease comes partly from prior exposure, not only from the design itself." },
    { target: "visual-hierarchy", type: "applied-in", note: "Hierarchy decides what is easy to see; important costs and risks should be as easy to process as calls to action." },
  ],

  exercises: [
    {
      id: "cognitive-ease-ex-identify",
      kind: "scenario",
      level: "beginner",
      title: "Identify the source of fluency",
      prompt: [
        "Classify each example as perceptual, conceptual (semantic), linguistic, repetition-based or retrieval fluency, and name one judgement it could influence:",
        "(a) A pricing table with high-contrast, well-spaced text. (b) A product name that is easy to pronounce. (c) A claim shown on the welcome screen, the dashboard and in an email. (d) A heading that appears right after a related image primes its meaning. (e) A password people can bring to mind instantly.",
      ],
      deliverable: "A five-row table: example, fluency source, possible judgement.",
      criteria: [
        "(a) perceptual, (b) linguistic, (c) repetition, (d) conceptual, (e) retrieval",
        "Names plausible judgements such as liking, truth, familiarity or confidence",
        "Uses 'can influence' rather than claiming a certain outcome",
      ],
    },
    {
      id: "cognitive-ease-ex-critique",
      kind: "critique",
      level: "intermediate",
      title: "Critique a fluency-based judgement",
      prompt: [
        "Illustrative scenario: after a redesign, a supplement brand's landing page repeats the line 'clinically proven to boost energy' four times in clean, large type. Survey ratings of 'trustworthy' and 'easy to understand' rise, and the team reports that the claim is now 'more credible'.",
        "Explain what the rating increase does and does not show, which sources of fluency are at work, what a misattribution would be here, and what evidence and tests would be needed before calling the claim credible.",
      ],
      deliverable: "A short written critique with a revised measurement plan.",
      criteria: [
        "Separates perceived credibility from the claim's evidential support",
        "Identifies repetition and perceptual fluency and the illusory-truth risk",
        "Calls for the underlying evidence and a visible source",
        "Proposes comprehension and calibration measures, not only ratings",
      ],
    },
    {
      id: "cognitive-ease-ex-evaluation",
      kind: "assignment",
      level: "advanced",
      title: "Plan an ethical evaluation of a simplified consent flow",
      prompt: [
        "Your team has simplified a data-sharing consent flow in a health app. Plan an evaluation that tests whether the new flow improves understanding, not only perceived ease.",
        "Specify tasks, participants (including people using screen readers and people with low literacy), measures (perceived ease, comprehension questions, accuracy of what people believe they agreed to, task success, confidence and its calibration), comparison conditions and the decision rule for shipping.",
        "List the manipulative uses of fluency the review must rule out.",
      ],
      deliverable: "A one-to-two-page evaluation plan.",
      criteria: [
        "Measures comprehension and calibrated confidence alongside perceived ease",
        "Includes accessibility and diverse participants",
        "Defines a decision rule that would reject an easier but less understood flow",
        "Names risks such as default bias hidden by familiar styling or repeated reassuring claims",
      ],
    },
  ],

  quiz: [
    {
      id: "cognitive-ease-q-define",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What is cognitive ease?",
      options: [
        { text: "The subjective feeling that information or a mental task is being processed smoothly", correct: true, explanation: "It is a felt experience, studied as processing fluency." },
        { text: "A measure of how few words a page contains", correct: false, explanation: "Word count is a property of content; cognitive ease is a feeling about processing it." },
        { text: "Low working-memory load, as defined by Cognitive Load Theory", correct: false, explanation: "Cognitive Load Theory concerns resource demands; ease is the experience, which may not match them." },
        { text: "Proof that a statement is true", correct: false, explanation: "Ease can influence truth judgements but is not evidence." },
      ],
      explanation: "Ease is a feeling used as a cue.",
    },
    {
      id: "cognitive-ease-q-source",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "A statement is rated more likely to be true after people have read it twice. Which source of fluency is mainly at work?",
      options: [
        { text: "Repetition", correct: true, explanation: "Repetition makes the statement easier to process again; this is the truth effect." },
        { text: "Linguistic simplicity", correct: false, explanation: "The wording did not change; only exposure did." },
        { text: "Perceptual clarity", correct: false, explanation: "The display was not made clearer." },
        { text: "Low cognitive load", correct: false, explanation: "Load is a resource concept, not a source of fluency in this example." },
      ],
      explanation: "Repeated exposure raises fluency and can raise rated truth (Dechêne et al., 2010).",
    },
    {
      id: "cognitive-ease-q-override",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "According to Brashier and Marsh (2020), what can counter the influence of ease on truth judgements?",
      options: [
        { text: "Checking the claim against facts and source information in memory", correct: true, explanation: "People can use knowledge and sources, though they do not always." },
        { text: "Nothing; ease always decides truth judgements", correct: false, explanation: "Feelings are only one of three inputs." },
        { text: "Repeating the claim more often", correct: false, explanation: "Repetition increases fluency; it does not correct it." },
        { text: "Making the font harder to read", correct: false, explanation: "Disfluent fonts are not a reliable correction and harm accessibility." },
      ],
      explanation: "Base rates, feelings and knowledge all feed truth judgements.",
    },
    {
      id: "cognitive-ease-q-disfluency",
      kind: "critique",
      level: "advanced",
      prompt: "What did Taylor et al. (2020) find about Sans Forgetica?",
      options: [
        { text: "It felt harder to read but did not reliably improve memory, and impaired recall of briefly shown word pairs", correct: true, explanation: "Across four experiments with 882 people, memory was lower or equivalent." },
        { text: "It improved memory for all kinds of material", correct: false, explanation: "No memory benefit was found." },
        { text: "It was rated easier to read than Arial", correct: false, explanation: "It was rated harder to read." },
        { text: "It improved memory only under low processing demands", correct: false, explanation: "That pattern was reported for one experiment in Muhmenthaler and Meier (2026), not by Taylor et al." },
      ],
      explanation: "Disfluency is not a dependable learning intervention.",
    },
    {
      id: "cognitive-ease-q-ethics",
      kind: "critique",
      level: "advanced",
      prompt: "A redesign raises perceived ease and trust ratings for a loan offer. What should the team check before calling it an improvement?",
      options: [
        { text: "Whether people understand the costs and terms, choose accurately and have confidence that matches their understanding", correct: true, explanation: "Ease and trust should be calibrated to real comprehension." },
        { text: "Nothing further; higher trust is the goal", correct: false, explanation: "Unearned trust can lead to worse decisions." },
        { text: "Only whether completion time fell", correct: false, explanation: "Speed says nothing about understanding." },
        { text: "Whether the offer is repeated on more pages", correct: false, explanation: "Repetition could raise perceived truth without evidence." },
      ],
      explanation: "Measure comprehension, accuracy, task success and calibrated trust.",
    },
  ],

  flashcards: [
    { id: "cognitive-ease-fc-1", front: "Cognitive ease vs processing fluency", back: "Cognitive ease: the felt experience of smooth processing. Processing fluency: the research construct for that experience of ease or difficulty." },
    { id: "cognitive-ease-fc-2", front: "Five sources of fluency", back: "Perceptual (clarity), conceptual (priming), linguistic (simple words), repetition (familiarity), retrieval (easy to recall)." },
    { id: "cognitive-ease-fc-3", front: "Ease is a cue, not evidence", back: "Ease can influence judgements such as truth and liking; people can, but do not always, check claims against knowledge and sources (Brashier & Marsh, 2020)." },
    { id: "cognitive-ease-fc-4", front: "Disfluent fonts and memory", back: "Not a reliable benefit: Sans Forgetica did not improve memory (Taylor et al., 2020); a benefit appeared only under low demands in one 2026 experiment." },
  ],

  references: [
    { source: "alter-oppenheimer-2009", role: "primary", note: "Review uniting fluency research; fluency as a metacognitive cue; abstract only." },
    { source: "oppenheimer-2008", role: "primary", note: "Indirect effects of fluency on attention, working memory and strategy; abstract only." },
    { source: "dechene-et-al-2010", role: "primary", note: "Meta-analysis of the repetition-induced truth effect; abstract only." },
    { source: "brashier-marsh-2020", role: "primary", note: "Truth judgements from base rates, feelings and knowledge; abstract only." },
    { source: "reber-schwarz-winkielman-2004", role: "primary", note: "Fluency account of aesthetic pleasure; abstract only." },
    { source: "yagi-kasagi-inoue-2023", role: "explanatory", note: "Review of eight theoretical models of the fluency effect; English abstract only." },
    { source: "taylor-et-al-2020", role: "primary", note: "Sans Forgetica replication; no memory benefit; read in full." },
    { source: "muhmenthaler-meier-2026", role: "primary", note: "Disfluency benefit only under low processing demands; abstract only." },
    { source: "kahneman-2011", role: "further", note: "Book for general readers that uses the term 'cognitive ease'; bibliographic record, chapter not read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: processing fluency influences rated judgements across many manipulations, and repetition reliably raises rated truth of statements (meta-analysis of 51 studies; abstract read). Theoretical and still debated: why fluency affects so many judgements, and how far knowledge and sources protect against it. Not supported: a general memory benefit of disfluent fonts (four experiments read in full found none; a 2026 study found a benefit only under low processing demands). Most sources were read as abstracts; Kahneman's chapter was not read. UX applications and the recommendation to measure comprehension and calibrated trust are the academy's interpretation, not findings of the cited studies.",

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
