import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "mere-exposure-effect",
  slug: "mere-exposure-effect",
  title: "Mere Exposure Effect",
  alternateNames: ["Exposure effect", "Familiarity principle (popular name)", "Mere repeated exposure effect"],
  summary:
    "Repeatedly seeing a stimulus, with nothing else happening, can make people like it more. The effect is well documented but bounded: it depends on stimulus type, duration and timing, can level off or reverse, and is not proof that a familiar product is better or more trustworthy.",
  definition:
    "The **mere exposure effect** is the finding that repeated exposure to a stimulus, where 'mere' exposure means only that the stimulus is made accessible to perception, can make attitudes toward it more positive {{src:zajonc-1968}}. Zajonc proposed it in 1968 from word-frequency data and experiments with nonsense words, Chinese-like characters and photographs of faces {{src:zajonc-1968}}. A 2017 meta-analysis of 268 curve estimates found a rise followed by a decline (an inverted-U) under particular conditions, and concluded that existing models do not adequately explain the findings {{src:montoya-et-al-2017}}. The effect concerns liking; it does not show that the stimulus is better, more usable or more credible.",
  primaryType: "concept",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "memory-attention-effects",
  tags: ["mere exposure", "repetition", "liking", "familiarity", "recognition", "preference", "subliminal", "brand consistency", "inverted-U"],
  difficulty: "intermediate",
  disciplines: ["Social psychology", "Experimental psychology", "Consumer research", "Product design", "Interaction design"],
  learningObjectives: [
    "Define the mere exposure effect, describe Zajonc's original experiments, and distinguish liking from recognition, familiarity, preference and trust.",
    "Interpret an exposure-liking curve, explaining why the 2017 meta-analysis found an inverted-U only under particular conditions and why no universal number of exposures follows from it.",
    "Compare competing explanations (uncertainty reduction, habituation, affective accounts and fluency) as theories, and identify where real-world familiarity is confounded with mere exposure.",
    "Design an ethical study of repeated exposure in a product that measures recognition, liking, preference, task success, comprehension, trust calibration and annoyance separately.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "Imagine being shown a set of unfamiliar symbols, some once and some many times, and then asked which you like. People in experiments of this kind tend to rate the more often seen symbols more favourably, even though seeing them again told them nothing new. This is the **mere exposure effect** {{src:zajonc-1968}}.",
        "'Mere' matters. In Zajonc's definition, exposure means only that the thing was made available to perception: no reward, no information, no conversation {{src:zajonc-1968}}. Everyday familiarity is rarely that pure. A song you like, a colleague you warm to, a product you use daily all come with experiences, rewards and information that can also change how you feel.",
        "The effect has limits. Liking does not rise for ever: across many studies, liking tended to rise and then fall with more exposures under some conditions, and the pattern differed by type of stimulus {{src:montoya-et-al-2017}}. And liking something more is not the same as recognising it, understanding it, trusting it or finding it easier to use.",
      ],
      analogy:
        "A new building on your street: at first it looks odd, and after passing it every day for a month you may find you have grown fond of it, though nothing about the building changed. Whether it is a good building is a separate question.",
      everydayExamples: [
        "Warming to a song you first disliked after hearing it in shops for weeks.",
        "Preferring a logo you have seen many times over a new one of similar quality.",
        "Feeling more comfortable with a redesigned app screen after a few days, before you have learned anything new about it.",
        "Getting tired of an advertisement after seeing it too often.",
      ],
      vocabulary: [
        { term: "Mere exposure", meaning: "Making a stimulus accessible to perception, with nothing else added such as reward or information." },
        { term: "Liking", meaning: "A positive evaluation of the stimulus, usually measured by rating; the outcome the effect concerns." },
        { term: "Recognition", meaning: "Correctly identifying that a stimulus was seen before; a memory judgement, not an evaluation." },
        { term: "Familiarity", meaning: "The feeling that something is known; it can come from exposure, use, information or social contact." },
        { term: "Preference", meaning: "Choosing one option over another; it can follow liking but also depends on price, need and quality." },
        { term: "Inverted-U", meaning: "A curve that rises and then falls; one pattern found for exposure and liking under some conditions." },
      ],
    },
    intermediate: {
      explanation: [
        "**Zajonc's evidence.** Zajonc gathered four kinds of evidence: words with positive meanings are used more often than their opposites; nonsense words and symbols shown more often were later guessed to have better meanings; word frequency related to attitudes toward what words stand for; and experimentally exposed photographs of faces were liked more {{src:zajonc-1968}}. In one experiment, 72 participants saw 'Turkish' nonsense words 0, 1, 2, 5, 10 or 25 times for about 2 seconds each and then rated whether each word meant something good or bad; ratings rose with frequency. The same design with Chinese-like characters, only looked at, gave the same pattern, and with faces the effect appeared for 9 of 12 photographs {{src:zajonc-1968}}. Ratings rose roughly with the logarithm of frequency, so the first few exposures made the biggest difference {{src:zajonc-1968}}.",
        "**Conditions that change the outcome.** Bornstein's 1989 meta-analysis examined variables such as stimulus type and complexity, the interval between presentations, exposure duration and participant characteristics {{src:bornstein-1989}}. The 2017 meta-analysis found the inverted-U associated with visual but not auditory stimuli, with exposures shorter than 10 seconds or longer than 1 minute, with both homogeneous and mixed presentation sequences, and with ratings taken after all stimuli had been shown {{src:montoya-et-al-2017}}. Zajonc himself expected little or no effect for stimuli that are already very familiar, and reported one study that found none for common English words {{src:zajonc-1968}}.",
        "**Exposure without new knowledge, and without awareness.** The effect does not depend on learning anything about the stimulus: the Turkish words were never translated {{src:zajonc-1968}}. Some studies show it even when exposures are too brief to be consciously seen. Bornstein and D'Agostino found larger effects for 5-millisecond (subliminal) than for 500-millisecond exposures with polygons, figures and photographs {{src:bornstein-dagostino-1992}}, following Bornstein's meta-analytic finding that stimuli perceived without awareness produced larger effects {{src:bornstein-1989}}. These results show that conscious recognition is not required in those conditions; they do not show that awareness never matters.",
        "**Related but different concepts.** The effect concerns liking. Recognition is a memory judgement; familiarity is a feeling that can come from many sources; preference is a choice that also depends on price, need and quality; trust is a judgement about reliability and intentions. [[cognitive-ease|Cognitive ease]] (processing fluency) is the feeling that processing is smooth; repetition is one source of fluency, and fluency is one proposed explanation of the exposure effect, but the two are not the same thing.",
        "**Real-world familiarity is confounded.** Zajonc noted that studies of social contact examine interaction, cooperation and reinforcement as well as exposure, so their effects cannot be attributed to exposure alone {{src:zajonc-1968}}. Advertising, repeated product use and social contact all add information, rewards or costs. Hekkert and colleagues made this point for products: people have already seen common objects many times, so they used fictitious products to control exposure {{src:hekkert-thurgood-whitfield-2013}}.",
      ],
      howItWorks: [
        "A stimulus is made accessible to perception repeatedly, without reward, punishment or new information {{src:zajonc-1968}}.",
        "Responses to the stimulus change with repetition; for example, arousal measured by skin conductance declined over repeated exposures in Zajonc's experiment {{src:zajonc-1968}}.",
        "Later evaluations of the stimulus tend to be more positive, especially over the first few exposures {{src:zajonc-1968}}.",
        "Stimulus type, duration, sequence and timing of the rating can flatten or reverse the rise {{src:montoya-et-al-2017}}.",
      ],
      implementation: [
        "Keep stable, recognisable brand and interface elements (logo, colours, iconography) so repeated encounters build familiarity; this is an informed design interpretation, not a result tested on software.",
        "Introduce new visual elements or controls gradually, alongside familiar ones, and evaluate them after people have seen them a few times as well as at first sight (design interpretation).",
        "Measure recognition, liking, preference, task success, comprehension, trust calibration and annoyance as separate outcomes.",
        "Never use repetition as a substitute for quality, clear information or consent: no notification spam, intrusive advertising or repeated claims meant to manufacture credibility.",
      ],
      scenarios: [
        "Illustrative scenario: a team tests a new icon set once and finds it rated lower than the old icons. They repeat the test after participants have used the new icons for a week, and also measure how quickly and accurately people find the right command. Liking rises with familiarity; task accuracy, the measure that matters for the product, is checked separately.",
        "Illustrative scenario: a marketing team proposes showing a promotional banner on every screen 'so people come to like the offer'. The design team points out that liking can fall with too many exposures, that repetition does not improve the offer, and that annoyance and opt-out rates must be measured; the banner is shown once with an easy dismiss.",
        "Illustrative scenario: users rate a redesigned dashboard as 'unfamiliar and worse' on day one. Instead of reverting immediately, the team schedules a follow-up after two weeks of use, while checking task success throughout, so first-exposure reactions are not mistaken for lasting usability problems.",
      ],
    },
    advanced: {
      explanation: [
        "**The shape of the curve.** Montoya and colleagues meta-analysed 268 curve estimates from 81 articles on the influence of repeated exposure on liking, familiarity, recognition and other evaluations. Overall, the effect had a positive slope and a negative quadratic component, consistent with an inverted-U; such curves were associated with visual but not auditory stimuli, exposures shorter than 10 seconds and longer than 1 minute, both homogeneous and heterogeneous presentation, and ratings taken after all stimuli were presented {{src:montoya-et-al-2017}}. This is an average pattern across laboratory studies with particular moderators, not a universal law, and it does not identify a number of exposures at which liking peaks for any given product or person.",
        "**Product evidence.** Hekkert, Thurgood and Whitfield found that the attractiveness of shapes representing common objects increased with how common they were rated, and, with fictitious products under full experimental control, that attractiveness increased linearly with exposure frequency; the increase was steeper when the context suggested little attention had been paid to design than when appearance was stressed as important, which they interpret as more deliberate processing when attention is drawn to appearance {{src:hekkert-thurgood-whitfield-2013}}. This is one study of product images, not of using products or software.",
        "**Diffuse affect.** Monahan, Murphy and Zajonc showed participants 5-millisecond exposures of either 25 stimuli once each or 5 stimuli five times each. The repeated-exposure group rated their mood more positively, and in a second study rated previously exposed stimuli most positively, novel stimuli from a different category least positively, and all stimuli more positively than the single-exposure group {{src:monahan-murphy-zajonc-2000}}. The authors conclude that affect from subliminal repeated exposure can spread to unrelated stimuli and mood; this is one experimental paradigm and does not show that exposure effects generally transfer to unrelated objects.",
        "**Competing explanations.** *Uncertainty reduction*: Zajonc proposed that novel stimuli evoke wariness that fades when exposure has no negative consequences {{src:zajonc-1968}}. *Habituation*: in his skin-conductance experiment, arousal to novel words fell with repeated exposure, reaching a plateau after about seven or eight exposures {{src:zajonc-1968}}. *Affective and conditioning accounts*: Zajonc later argued that the effect cannot be explained by recognition memory or perceptual fluency and can be seen as classical conditioning, with the absence of aversive events acting as the unconditioned stimulus {{src:zajonc-2001}}. *Fluency accounts* trace the aesthetic effect of repetition to easier processing {{src:reber-schwarz-winkielman-2004}}. These remain theories: the 2017 meta-analysis concluded that existing models do not adequately account for the findings {{src:montoya-et-al-2017}}.",
      ],
      evidence: [
        "Original experiments: frequency of exposure raised evaluations of nonsense words, Chinese-like characters and faces; arousal declined with repetition {{src:zajonc-1968}}. Read in full.",
        "Early meta-analysis of moderators, including awareness {{src:bornstein-1989}}. Not read: claims limited to a database summary and the report in Bornstein and D'Agostino.",
        "Subliminal exposures produced larger effects than 500-ms exposures in two experiments {{src:bornstein-dagostino-1992}}. Abstract only.",
        "Subliminal repeated exposure raised mood and ratings of unrelated stimuli {{src:monahan-murphy-zajonc-2000}}. Abstract only.",
        "Inverted-U across 268 curve estimates, with stimulus-type and procedural moderators {{src:montoya-et-al-2017}}. Abstract only.",
        "Fictitious products: linear rise in attractiveness with exposure, moderated by attention to design {{src:hekkert-thurgood-whitfield-2013}}. Abstract only.",
        "Zajonc's later theoretical position {{src:zajonc-2001}}. Abstract only; a view, not a consensus.",
        "No source here tests repeated exposure to software interfaces, icons or brands in use; every UX application in this entry is an informed design interpretation.",
      ],
      debates: [
        "**Linear, logarithmic or inverted-U?** Zajonc observed a rise with log frequency {{src:zajonc-1968}}; product images showed a linear rise over the tested range {{src:hekkert-thurgood-whitfield-2013}}; the 2017 meta-analysis found an inverted-U under particular conditions {{src:montoya-et-al-2017}}. The shape depends on stimuli, durations and procedures.",
        "**What explains it?** Uncertainty reduction and habituation {{src:zajonc-1968}}, affective conditioning {{src:zajonc-2001}} and fluency {{src:reber-schwarz-winkielman-2004}} are all proposed; none is settled {{src:montoya-et-al-2017}}.",
        "**Does awareness matter?** Some experiments found larger effects without awareness {{src:bornstein-dagostino-1992}}; this does not establish that awareness is irrelevant in all conditions.",
      ],
      alternativeModels: [
        "**Uncertainty reduction / safety signal**: wariness toward the new fades when nothing bad follows {{src:zajonc-1968}}.",
        "**Habituation of arousal**: responses to novel stimuli decline with repetition {{src:zajonc-1968}}.",
        "**Affective conditioning**: benign repetition itself generates positive affect {{src:zajonc-2001}}.",
        "**Processing fluency**: repetition makes stimuli easier to process, and fluency raises aesthetic judgements {{src:reber-schwarz-winkielman-2004}}.",
      ],
    },
  },

  formulas: [],

  origin: {
    contributors: ["R. B. Zajonc", "R. F. Bornstein", "P. R. D'Agostino", "J. L. Monahan", "S. T. Murphy", "R. M. Montoya", "P. Hekkert"],
    period: "Proposed 1968; meta-analyses 1989 and 2017; product study 2013",
    problem: "Whether repeated exposure alone, without reward or information, changes how much people like a stimulus, and under what conditions.",
    narrative: [
      "Zajonc noted that the idea was not new, citing earlier writers and the advertising industry's belief in exposure, but that direct evidence was scant and mostly from music appreciation; he tested it with controlled exposure experiments {{src:zajonc-1968}}.",
      "Bornstein's meta-analysis examined moderators of two decades of studies {{src:bornstein-1989}}; experiments with very brief exposures followed {{src:bornstein-dagostino-1992}} {{src:monahan-murphy-zajonc-2000}}; Zajonc later framed the effect as a route into non-conscious affect {{src:zajonc-2001}}; product research addressed prior familiarity {{src:hekkert-thurgood-whitfield-2013}}; and a large meta-analysis re-examined the curve and the models {{src:montoya-et-al-2017}}.",
    ],
    attributionNote:
      "Zajonc (1968) was read in full. Bornstein (1989) was not read: only a database summary and a report of its awareness finding in Bornstein and D'Agostino (1992) were used. All other sources were read as abstracts. Contributors are authors of the cited sources, not a complete history.",
  },

  application: {
    summary: [
      "Use the effect to understand why first reactions to new designs are often cooler than later ones, and why stable visual identities and familiar patterns are comfortable. Do not use it to replace quality, learnability or honest information, and do not repeat messages to manufacture liking or credibility. Every UX application here is an informed design interpretation; none was tested on software in the cited studies.",
    ],
    web: [
      "Brand and interface consistency: stable logos, colours and component styles let repeated encounters build familiarity (interpretation).",
      "Redesigns: evaluate after people have had some exposure, not only at first sight, and track task success throughout (interpretation).",
    ],
    mobile: [
      "Icons and gestures: familiarity with a control is not the same as knowing what it does; pair new icons with labels until meaning is learned (interpretation).",
    ],
    enterprise: [
      "Changes to tools people use daily: introduce new elements gradually and measure both preference and performance, because preference may lag behind real improvements, or follow familiar but worse designs (interpretation).",
    ],
    services: [
      "Messages and reminders: repetition can produce fatigue and annoyance; cap frequency, offer control and measure opt-outs (interpretation).",
    ],
    steps: [
      "State which outcome you care about: recognition, liking, preference, task success, comprehension, trust calibration or annoyance.",
      "Separate mere exposure from use, information and rewards in your design and analysis.",
      "Vary exposure in a controlled way, including a no-extra-exposure condition, and measure at more than one point in time.",
      "Watch for decline as well as rise; do not assume a fixed optimal number of exposures.",
      "Check that rising liking is not hiding worse comprehension or task success.",
      "Review the plan for autonomy, consent and annoyance before running it.",
    ],
  },

  whenToUse: [
    "Explaining why first-exposure reactions to new designs may change with time.",
    "Planning evaluations that separate liking from learnability and task success.",
    "Reviewing marketing or notification plans that rely on repetition, for fatigue and manipulation risks.",
  ],
  whenNotToUse: [
    "As evidence that a familiar product, interface or claim is better, more usable or more trustworthy.",
    "To set a number of exposures or impressions that maximises liking; no universal number follows from the research {{src:montoya-et-al-2017}}.",
    "To justify notification spam, intrusive advertising or repetition designed to manufacture credibility.",
    "As proof that people prefer objectively better products.",
  ],
  advantages: [
    "Explains why repetition alone can change evaluation, a factor easily mistaken for real improvement {{src:zajonc-1968}}.",
    "Long research history with experiments, meta-analyses and a product study {{src:montoya-et-al-2017}} {{src:hekkert-thurgood-whitfield-2013}}.",
    "Encourages separating liking from recognition, preference, trust and performance.",
  ],
  limitations: [
    "The exposure-liking relationship can flatten or reverse, and its shape depends on stimuli and procedures {{src:montoya-et-al-2017}}.",
    "Effects may be small or absent for already very familiar stimuli {{src:zajonc-1968}}.",
    "Most evidence uses simple laboratory stimuli; no cited study tests software interfaces in use.",
    "Real-world familiarity is confounded with information, use and reinforcement {{src:zajonc-1968}}.",
    "Most sources were read as abstracts; Bornstein (1989) was not read.",
  ],
  misconceptions: [
    {
      myth: "Every extra exposure increases liking.",
      reality: "Across 268 curve estimates, liking tended to rise and then fall under particular conditions {{src:montoya-et-al-2017}}, and effects may be absent for very familiar stimuli {{src:zajonc-1968}}.",
    },
    {
      myth: "There is an optimal number of exposures, such as seven.",
      reality: "No universal number follows from the research; the curve depends on stimulus type, duration, sequence and when ratings are taken {{src:montoya-et-al-2017}}.",
    },
    {
      myth: "Familiar means trusted, usable or better.",
      reality: "The effect concerns liking. Trust, usability and quality are separate judgements that need their own evidence.",
    },
    {
      myth: "The effect only works without awareness.",
      reality: "Some experiments found larger effects for subliminal exposures {{src:bornstein-dagostino-1992}}, but Zajonc's original effects used clearly visible stimuli {{src:zajonc-1968}}.",
    },
    {
      myth: "The mere exposure effect is the same as cognitive ease.",
      reality: "Fluency is one proposed explanation {{src:reber-schwarz-winkielman-2004}}, which Zajonc rejected {{src:zajonc-2001}}; liking from exposure and the feeling of easy processing are different constructs.",
    },
  ],

  relations: [
    { target: "cognitive-ease", type: "related-to", note: "Repetition is one source of processing fluency, and fluency is one proposed explanation of the exposure effect; the feeling of ease and liking from exposure are different constructs." },
    { target: "aesthetic-usability-effect", type: "contrasts-with", note: "Aesthetic-usability concerns attractive designs being judged more usable; mere exposure concerns liking rising with repetition. Neither shows that the design is actually more usable." },
    { target: "jakobs-law", type: "related-to", note: "Familiar conventions come from repeated use of other products, which adds learning and reinforcement to mere exposure; familiarity with a pattern is not proof that it is usable." },
    { target: "consistency-principle", type: "applied-in", note: "Consistent elements are encountered repeatedly; the exposure effect is one reason they may feel comfortable (design interpretation)." },
    { target: "recognition-over-recall", type: "contrasts-with", note: "Recognition is a memory judgement used to find options; the exposure effect concerns liking, which can occur without recognition." },
    { target: "power-law-of-practice", type: "contrasts-with", note: "Repeated use makes people faster through practice; mere exposure changes liking without practice or new knowledge." },
    { target: "status-quo-bias", type: "contrasts-with", note: "Status quo bias is a preference for the current option with several proposed causes; repeated exposure, and the liking it can bring, is only one of them." },
    { target: "icon-systems", type: "applied-in", note: "Familiar icons can feel comfortable through repeated exposure, but familiarity does not guarantee that their meaning is understood (design interpretation)." },
  ],

  exercises: [
    {
      id: "mere-exposure-effect-ex-distinguish",
      kind: "scenario",
      level: "beginner",
      title: "Distinguish exposure from familiarity",
      prompt: [
        "For each case, say whether the change in liking could be due to mere exposure alone, or whether other factors are confounded with exposure. Name the other factors.",
        "(a) Participants see unfamiliar abstract shapes 1, 5 or 10 times and then rate them. (b) Employees like a new expense tool more after a month of daily use. (c) A brand is seen in advertisements beside celebrities. (d) A colleague becomes more liked after a team project together.",
      ],
      deliverable: "A four-row table: case, mere exposure alone or confounded, other factors.",
      criteria: [
        "(a) closest to mere exposure",
        "(b) confounded with learning, task success and practice",
        "(c) confounded with association with attractive people (Zajonc notes advertising pairs products with attractive stimuli)",
        "(d) confounded with interaction, cooperation and reinforcement",
      ],
    },
    {
      id: "mere-exposure-effect-ex-curve",
      kind: "critique",
      level: "intermediate",
      title: "Interpret an exposure-liking curve",
      prompt: [
        "Illustrative data, not from a study: mean liking (1–7) for a new logo shown 0, 1, 3, 6, 10 and 20 times is 3.2, 3.6, 4.1, 4.4, 4.3 and 3.9.",
        "Describe the shape. A colleague concludes, 'Six exposures is the optimum for every brand asset.' Explain what the data can and cannot support, which moderators from the research could change the curve, and what else you would need to measure before acting.",
      ],
      deliverable: "A short written interpretation.",
      criteria: [
        "Describes a rise followed by a slight decline, consistent with an inverted-U over this range",
        "Rejects a universal optimum; notes stimulus type, duration, sequence and rating timing as moderators",
        "Notes that one logo and one sample cannot generalise",
        "Asks for recognition, preference, annoyance and real-world outcomes, not only liking",
      ],
    },
    {
      id: "mere-exposure-effect-ex-experiment",
      kind: "assignment",
      level: "advanced",
      title: "Design an ethical exposure experiment",
      prompt: [
        "Your team wants to know whether repeated exposure to a new visual style for an app's cards changes how users feel about it, before and after it ships.",
        "Design an experiment: conditions (including a no-additional-exposure control), exposure frequencies and spacing, how you separate mere exposure from use and information, outcome measures (recognition, liking, preference, task success, comprehension, trust calibration, annoyance), timing of measurement, participants, consent and stopping rules.",
        "State what result would justify shipping and what would not.",
      ],
      deliverable: "A one-to-two-page experiment plan.",
      criteria: [
        "Includes a control and more than one exposure level and measurement time",
        "Measures outcomes separately and does not treat liking as usability",
        "Allows for decline as well as increase",
        "Addresses consent, annoyance and the ability to opt out",
      ],
    },
  ],

  quiz: [
    {
      id: "mere-exposure-effect-q-define",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does 'mere' mean in 'mere exposure'?",
      options: [
        { text: "The stimulus is only made accessible to perception, with no reward or new information added", correct: true, explanation: "That is Zajonc's definition." },
        { text: "The stimulus is shown only once", correct: false, explanation: "The effect concerns repeated exposure." },
        { text: "The stimulus is shown alongside attractive images", correct: false, explanation: "That adds association, which mere exposure excludes." },
        { text: "The person must recognise the stimulus", correct: false, explanation: "Effects have been found even when stimuli were not consciously seen." },
      ],
      explanation: "Exposure alone, nothing else.",
    },
    {
      id: "mere-exposure-effect-q-curve",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did the 2017 meta-analysis by Montoya and colleagues find about the shape of the exposure-liking relationship?",
      options: [
        { text: "A positive slope and negative quadratic component, consistent with an inverted-U, associated with particular stimulus types and procedures", correct: true, explanation: "For example, with visual but not auditory stimuli." },
        { text: "Liking rises indefinitely with every exposure", correct: false, explanation: "The quadratic component indicates a decline at higher exposures under some conditions." },
        { text: "Liking peaks at exactly seven exposures for all stimuli", correct: false, explanation: "No universal peak was reported." },
        { text: "Exposure has no effect on liking", correct: false, explanation: "A positive slope was found." },
      ],
      explanation: "An average pattern under conditions, not a universal law.",
    },
    {
      id: "mere-exposure-effect-q-confound",
      kind: "scenario",
      level: "intermediate",
      prompt: "Staff like a new tool more after three months of daily use. Why is this weak evidence of the mere exposure effect?",
      options: [
        { text: "Daily use adds learning, success and other experiences that are confounded with exposure", correct: true, explanation: "Zajonc warned that contact studies confound exposure with interaction and reinforcement." },
        { text: "Because three months is too short for exposure effects", correct: false, explanation: "Duration is not the issue; confounding is." },
        { text: "Because the effect only occurs with subliminal stimuli", correct: false, explanation: "Zajonc's original effects used visible stimuli." },
        { text: "It is strong evidence; any increase in liking with time is mere exposure", correct: false, explanation: "Other factors must be ruled out." },
      ],
      explanation: "Real-world familiarity is rarely mere exposure.",
    },
    {
      id: "mere-exposure-effect-q-theory",
      kind: "critique",
      level: "advanced",
      prompt: "Which statement about explanations of the mere exposure effect is accurate?",
      options: [
        { text: "Several theories compete, including uncertainty reduction, habituation, affective conditioning and fluency, and a 2017 meta-analysis found existing models inadequate", correct: true, explanation: "No mechanism is settled." },
        { text: "Processing fluency is the agreed explanation", correct: false, explanation: "Zajonc (2001) argued fluency cannot explain it; the question is open." },
        { text: "The effect is fully explained by recognition memory", correct: false, explanation: "Effects occur without recognition in some studies." },
        { text: "It is explained by advertising", correct: false, explanation: "Advertising is an application, not a mechanism." },
      ],
      explanation: "Treat mechanisms as theories.",
    },
    {
      id: "mere-exposure-effect-q-ux",
      kind: "critique",
      level: "advanced",
      prompt: "A team plans to show a promotional message on every screen to increase liking of an offer. What is the best response?",
      options: [
        { text: "Repetition does not improve the offer, liking can decline with overexposure, and annoyance, opt-outs and informed choice must be measured", correct: true, explanation: "This addresses both evidence limits and ethics." },
        { text: "Approve it; more exposure always increases liking", correct: false, explanation: "The research does not support unlimited gains." },
        { text: "Show it exactly ten times, the proven optimum", correct: false, explanation: "There is no proven universal optimum." },
        { text: "Show it subliminally to avoid annoyance", correct: false, explanation: "Hidden persuasion undermines consent." },
      ],
      explanation: "Ethics and evidence both argue against manufactured repetition.",
    },
  ],

  flashcards: [
    { id: "mere-exposure-effect-fc-1", front: "Mere exposure effect", back: "Repeated exposure that only makes a stimulus perceivable can raise liking for it (Zajonc, 1968)." },
    { id: "mere-exposure-effect-fc-2", front: "Shape of the curve (Montoya et al., 2017)", back: "Rise then decline (inverted-U) under particular conditions, e.g. visual stimuli; no universal optimum number of exposures." },
    { id: "mere-exposure-effect-fc-3", front: "Liking ≠ recognition ≠ familiarity ≠ preference ≠ trust", back: "Exposure changes liking; recognition is memory; familiarity is a feeling; preference is choice; trust is a judgement of reliability." },
    { id: "mere-exposure-effect-fc-4", front: "Why real-world familiarity is not mere exposure", back: "Use, advertising and social contact add information, reward and association, confounding exposure (Zajonc, 1968)." },
  ],

  references: [
    { source: "zajonc-1968", role: "primary", note: "Original formulation and experiments; read in full." },
    { source: "bornstein-1989", role: "primary", note: "Meta-analysis 1968–1987; not read (database summary and secondary report only)." },
    { source: "bornstein-dagostino-1992", role: "primary", note: "Subliminal versus visible exposures; abstract only." },
    { source: "monahan-murphy-zajonc-2000", role: "primary", note: "Diffuse effects of subliminal exposure; abstract only." },
    { source: "montoya-et-al-2017", role: "primary", note: "Meta-analysis of 268 curve estimates; inverted-U and moderators; abstract only." },
    { source: "hekkert-thurgood-whitfield-2013", role: "primary", note: "Consumer products, prior familiarity and attention; abstract only." },
    { source: "zajonc-2001", role: "explanatory", note: "Zajonc's later theoretical position; abstract only." },
    { source: "reber-schwarz-winkielman-2004", role: "explanatory", note: "Fluency account of aesthetic pleasure, including repetition; abstract only." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: repeated exposure can raise liking for simple stimuli in controlled experiments (original experiments read in full; meta-analyses read as abstracts). Qualified: the relationship can rise then fall, with stimulus-type and procedural moderators (2017 meta-analysis, abstract); effects can occur without awareness in some paradigms (abstracts). Unsettled: the mechanism (uncertainty reduction, habituation, affective conditioning, fluency). Not established by these sources: any effect on usability, trust or quality, any universal optimum number of exposures, or any result for software interfaces in use. Bornstein (1989) was not read. UX applications are informed design interpretations.",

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
