import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "endowment-effect",
  slug: "endowment-effect",
  title: "Endowment Effect",
  alternateNames: ["WTA–WTP gap", "Willingness-to-accept / willingness-to-pay disparity", "Exchange asymmetry"],
  summary:
    "People often ask more to give up something they have than they would pay to get it. The gap is well documented but contested: how large it is, and whether it appears at all, depends on the good, on how valuations are asked for and on whether people feel they own it.",
  definition:
    "The **endowment effect** is the finding that people tend to value a good more when they own or possess it than when they do not. It is measured in two ways: willingness to accept (WTA) a price for giving the good up exceeds willingness to pay (WTP) to acquire it, and fewer trades happen than standard theory predicts when goods are handed out at random {{src:kahneman-knetsch-thaler-1990}}. Thaler introduced the term {{src:thaler-1980}}. Loss aversion is the leading explanation, but the robustness of the effect and its explanation are disputed {{src:ericson-fuster-2014}} {{src:plott-zeiler-2005}}.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["endowment effect", "ownership", "WTA", "WTP", "loss aversion", "pricing research", "free trials", "psychological ownership"],
  difficulty: "intermediate",
  disciplines: ["Behavioural economics", "Experimental economics", "Consumer psychology", "Product design", "Pricing research"],
  learningObjectives: [
    "Define the endowment effect and its two measures: the WTA–WTP gap and exchange asymmetry.",
    "Explain the loss-aversion account and the psychological-ownership account, and how they differ.",
    "Evaluate the dispute over whether the gap reflects preferences or experimental procedure.",
    "Apply the idea responsibly in product work: pricing research, trials and personalisation, without trapping users.",
  ],
  prerequisites: ["loss-aversion"],

  levels: {
    beginner: {
      explanation: [
        "Imagine half a class is handed a coffee mug and the other half is not. Owners are asked the lowest price at which they would sell; the others, the highest price they would pay. If ownership did not matter, the two would be about the same, and about half the mugs would change hands. In the classic experiments, owners asked much more than buyers offered, and far fewer mugs were traded than expected {{src:kahneman-knetsch-thaler-1990}}.",
        "This is the **endowment effect**: something seems worth more once it is yours. The usual explanation is [[loss-aversion|loss aversion]]: giving the mug up feels like a loss, and losses weigh more than equivalent gains {{src:ericson-fuster-2014}}.",
        "It is not a fixed law. Careful experiments that trained people on the selling procedure found no gap for mugs, and researchers still disagree about what the gap means {{src:plott-zeiler-2005}} {{src:isoni-loomes-sugden-2011}}.",
      ],
      analogy:
        "A second-hand bike you have ridden for years seems worth more to you than the same bike in a shop window. Nothing about the bike changed; your relation to it did.",
      everydayExamples: [
        "Asking more for a used car than you would pay for the same model.",
        "Keeping a subscription you would not buy today because cancelling feels like losing something.",
        "Valuing a playlist or dashboard you arranged yourself more than a ready-made one.",
      ],
      vocabulary: [
        { term: "Endowment effect", meaning: "Valuing a good more when one owns or possesses it." },
        { term: "Willingness to accept (WTA)", meaning: "The lowest amount an owner would accept to give a good up." },
        { term: "Willingness to pay (WTP)", meaning: "The highest amount a non-owner would pay to acquire it." },
        { term: "Exchange asymmetry", meaning: "Fewer trades than predicted when goods are randomly allocated; people tend to keep what they were given." },
        { term: "Psychological ownership", meaning: "The feeling that something is 'mine', which can differ from legal ownership." },
        { term: "Reference point", meaning: "The baseline against which outcomes are coded as gains or losses; owning a good can shift it." },
      ],
    },
    intermediate: {
      explanation: [
        "**The classic evidence.** Kahneman, Knetsch and Thaler gave consumption goods such as coffee mugs to half the participants at random and ran markets. Standard theory predicts that about half the mugs should trade; observed volume was always significantly lower. When the same markets used tokens with values set by the experimenter, trading matched the prediction, so transaction costs could not explain the undertrading of real goods. Measures of WTA greatly exceeded WTP, and the gap persisted in markets with opportunities to learn {{src:kahneman-knetsch-thaler-1990}}.",
        "**The challenge.** Plott and Zeiler argued that gaps could come from participants misunderstanding the elicitation procedure. With anonymity, an incentive-compatible mechanism and extensive training, they observed no WTA–WTP gap {{src:plott-zeiler-2005}}. In a second study, exchange asymmetries disappeared when procedures were changed to remove other influences, and reappeared under traditional procedures {{src:plott-zeiler-2007}}.",
        "**The reply and counter-reply.** Isoni, Loomes and Sugden pointed out that data from the same 2005 study, not reported in the paper, showed a significant, persistent gap for lotteries under the same procedures; their new data confirmed both results: no gap for mugs, a gap for lotteries {{src:isoni-loomes-sugden-2011}}. Plott and Zeiler replied that all mug data reject endowment-effect theory and that the lottery gaps reflect unstable attitudes to uncertainty and beliefs that shift depending on whether WTP or WTA is asked {{src:plott-zeiler-2011}}.",
        "**Across many studies.** A meta-analysis of WTP/WTA studies found the disparity smaller for ordinary private goods than for public and non-market goods, and significantly smaller with incentive-compatible elicitation mechanisms {{src:tuncel-hammitt-2014}}. The size of the gap depends heavily on what is being valued and how.",
        "**Ownership as a feeling.** Reb and Connolly varied legal ownership and physical possession separately. Possession, not being told one owned the object, raised valuation, and the effect ran through feelings of ownership {{src:reb-connolly-2007}}. Peck and Shu found that merely touching an object, or imagining touching it, increased perceived ownership; valuation depended on both perceived ownership and whether the touch was pleasant {{src:peck-shu-2009}}.",
      ],
      howItWorks: [
        "**Ownership or possession shifts the reference point.** Once a good is coded as part of one's endowment, giving it up is a loss rather than a forgone gain {{src:ericson-fuster-2014}} {{src:reb-connolly-2007}}.",
        "**Losses weigh more than gains.** Under loss aversion, the price needed to accept the loss exceeds the price one would pay for the gain {{src:ericson-fuster-2014}}.",
        "**Feelings of ownership can arise without legal ownership,** through possession or touch {{src:reb-connolly-2007}} {{src:peck-shu-2009}}.",
        "**Procedure and good type moderate the gap.** Training, incentive-compatible mechanisms and ordinary private goods shrink or remove it {{src:plott-zeiler-2005}} {{src:tuncel-hammitt-2014}}.",
      ],
      implementation: [
        "**Ask about value in one consistent frame.** In pricing research, 'What would you pay?' and 'What would it take for you to give this up?' measure different things and can give very different numbers. Choose the question that matches the decision, and do not compare across frames {{src:tuncel-hammitt-2014}}.",
        "**Treat procedure as part of the result.** If a test or survey finds a large gap, check how valuations were asked, whether participants understood the mechanism and whether choices had real consequences {{src:plott-zeiler-2005}}.",
        "**Let people try before they decide, honestly.** Hands-on trial can increase perceived ownership {{src:peck-shu-2009}}. Use trials to let people judge fit, with clear end dates, reminders and no-penalty cancellation. Free-trial effects on conversion are an extension of this research, not something it tested.",
        "**Respect what users have made.** Settings, content and arrangements users created are likely to feel like theirs. Migrations and redesigns should preserve or export them rather than reset them.",
        "**Do not use ownership feelings to block exit.** Making cancellation feel like losing possessions, or hiding the way out, exploits the effect against the user's interest.",
      ],
      scenarios: [
        "A pricing survey asks existing customers how much they would accept to give up the product, and prospects how much they would pay. The team concludes the product is 'worth' far more to customers. The questions measured different things; rerun with the same WTP question for both groups.",
        "A design tool's onboarding lets new users build and save a real project before any paywall. Upgrade rates rise. The team also measures how many users feel the trial end was clearly communicated and how many export their work after cancelling, to check the gain does not come from trapping work.",
        "A product redesign resets every user's custom dashboard layout to a new default. Complaints spike even though the new layout tests better with new users. Offering to keep or migrate existing layouts resolves most complaints.",
      ],
    },
    advanced: {
      explanation: [
        "**State of the evidence.** Ericson and Fuster's review calls the endowment effect one of the best-known findings in behavioural economics but notes that its robustness in the laboratory and relevance in the field have been questioned. They argue that loss aversion remains the leading explanation, that expectation-based reference points may reconcile conflicting findings, and that a theory with multiple reference points may be needed given the psychology involved {{src:ericson-fuster-2014}}.",
        "**What the procedural dispute settles and what it does not.** The Plott–Zeiler experiments show that a WTA–WTP gap for mugs is not inevitable: it can be eliminated by procedure {{src:plott-zeiler-2005}}. The comment shows that the same procedure did not remove the gap for lotteries {{src:isoni-loomes-sugden-2011}}, and the reply attributes lottery gaps to beliefs and attitudes to uncertainty rather than preference shape {{src:plott-zeiler-2011}}. The defensible reading is that observed gaps mix preference, misunderstanding and uncertainty in proportions that differ by good and procedure.",
        "**Ownership versus loss aversion.** The psychological-ownership findings suggest that subjective ownership, not legal title, sets the reference point {{src:reb-connolly-2007}} {{src:peck-shu-2009}}. These accounts can sit alongside loss aversion (ownership defines what counts as a loss) or compete with it (ownership raises valuation directly). The abstracts cited here do not decide between them.",
        "**Product evidence is indirect.** No source cited here tests software trials, customisation or subscriptions directly. Peck and Shu discuss implications for online and traditional retail {{src:peck-shu-2009}}; product applications in this entry are reasoned extensions.",
      ],
      evidence: [
        "Market experiments: random allocation of mugs produced significantly fewer trades than predicted, while induced-value tokens traded as predicted; WTA greatly exceeded WTP {{src:kahneman-knetsch-thaler-1990}}.",
        "Procedural controls: with anonymity, incentive-compatible elicitation and training, no WTA–WTP gap was observed {{src:plott-zeiler-2005}}; exchange asymmetries disappeared when procedures were modified and reappeared under traditional procedures {{src:plott-zeiler-2007}}.",
        "Replication dispute: the gap was absent for mugs but significant and persistent for lotteries under the same procedures {{src:isoni-loomes-sugden-2011}}; the original authors attribute lottery gaps to beliefs and uncertainty attitudes {{src:plott-zeiler-2011}}.",
        "Meta-analysis: the disparity is smaller for ordinary private goods and with incentive-compatible elicitation {{src:tuncel-hammitt-2014}}.",
        "Ownership: physical possession, not factual ownership, raised valuation via feelings of ownership {{src:reb-connolly-2007}}; touch increased perceived ownership {{src:peck-shu-2009}}.",
      ],
      debates: [
        "**Preference or procedure?** Whether WTA–WTP gaps reveal loss-averse preferences or misunderstandings of elicitation procedures remains contested {{src:plott-zeiler-2005}} {{src:isoni-loomes-sugden-2011}} {{src:plott-zeiler-2011}}.",
        "**Which reference point?** Current ownership, expectations of ownership or several reference points at once {{src:ericson-fuster-2014}}.",
        "**How large in the field?** Laboratory gaps shrink for ordinary private goods and with careful elicitation {{src:tuncel-hammitt-2014}}; their size in real product decisions is unknown.",
      ],
      alternativeModels: [
        "**Loss aversion with a reference point at ownership or expectation:** giving up a good is coded as a loss {{src:ericson-fuster-2014}}.",
        "**Psychological ownership:** feelings of ownership, created by possession or touch, raise valuation {{src:reb-connolly-2007}} {{src:peck-shu-2009}}.",
        "**Subject misconceptions and procedure:** observed gaps reflect how valuations are elicited, not a stable preference {{src:plott-zeiler-2005}} {{src:plott-zeiler-2007}}.",
      ],
    },
  },

  origin: {
    contributors: ["Richard H. Thaler", "Daniel Kahneman", "Jack L. Knetsch", "Charles R. Plott", "Kathryn Zeiler"],
    period: "1980 onward; procedural dispute 2005–2011",
    problem: "Standard economic theory predicts that, with small transaction costs, the price someone would pay for a good and the price they would accept to give it up should be close. Repeated observations of a large gap needed an explanation.",
    narrative: [
      "Thaler introduced the term 'endowment effect' in 1980 {{src:thaler-1980}}.",
      "Kahneman, Knetsch and Thaler's market experiments showed undertrading of randomly allocated goods and a large WTA–WTP gap that persisted with learning {{src:kahneman-knetsch-thaler-1990}}.",
      "Plott and Zeiler challenged the interpretation with experiments that controlled for misconceptions; a published comment and reply followed {{src:plott-zeiler-2005}} {{src:isoni-loomes-sugden-2011}} {{src:plott-zeiler-2011}}.",
    ],
    attributionNote: "Thaler 1980 is cited only for introducing the term; it was not read for this entry.",
  },

  application: {
    summary: [
      "In product work the endowment effect is mainly a caution for research and an ethical boundary for design. It explains why existing users resist losing settings or content and why owners' and prospects' valuations differ, but the size of the effect depends on the good and the measurement procedure.",
    ],
    web: [
      "Pricing research: use the same valuation question for every group and make it incentive-compatible where possible; report the procedure with the result {{src:tuncel-hammitt-2014}}.",
      "Trials and previews: let people experience the product honestly; disclose trial terms, remind before charging and make cancellation easy.",
    ],
    mobile: [
      "Customisation and saved content: preserve them across updates and offer export; losing them is felt as a loss.",
    ],
    enterprise: [
      "Tool migrations: users value their existing configurations and workflows; plan migration of settings and data rather than asking teams to rebuild from scratch.",
      "Procurement and renewal: incumbents can be overvalued by those who own them; compare options with the same criteria for current and new tools.",
    ],
    services: [
      "Service changes: when withdrawing a feature or benefit, expect it to be felt as a loss larger than the gain it once was; explain, give notice and offer alternatives.",
    ],
    steps: [
      "Identify where users own, possess or have built something in the product.",
      "Decide which valuation you need: to acquire (WTP) or to give up (WTA), and do not mix them.",
      "Check the elicitation procedure: comprehension, incentives and consequences.",
      "Design trials and personalisation to inform choice, with clear terms and easy exit.",
      "Preserve user-created content and settings across changes, with export.",
      "Measure informed choice and regret, not only retention, when ownership is part of the design.",
    ],
  },

  whenToUse: [
    "When designing or interpreting pricing and valuation research.",
    "When planning migrations, redesigns or feature removals that affect what users have set up or own.",
    "When designing trials, previews and personalisation, to keep them honest.",
  ],
  whenNotToUse: [
    "Do not cite a fixed WTA/WTP ratio; the gap varies with the good and procedure and can disappear {{src:tuncel-hammitt-2014}} {{src:plott-zeiler-2005}}.",
    "Do not use ownership feelings to make cancellation or switching harder.",
    "Do not attribute every retention pattern to the endowment effect; switching costs and habit are alternatives (see status quo bias).",
  ],
  advantages: [
    "Explains resistance to losing settings, content and features in terms teams can design for.",
    "Warns researchers that 'pay' and 'give up' questions measure different things.",
    "Connects ownership, possession and touch to valuation, with design implications for previews and trials.",
  ],
  limitations: [
    "The robustness of the effect is contested; careful procedures removed the gap for mugs {{src:plott-zeiler-2005}}.",
    "The explanation is disputed between loss aversion, psychological ownership and procedural accounts {{src:ericson-fuster-2014}}.",
    "No cited source tests software products directly; product applications are reasoned extensions.",
    "Sources were read at abstract level; Thaler 1980 was not read.",
  ],
  misconceptions: [
    {
      myth: "Owners always value things about twice as much as buyers.",
      reality: "There is no fixed ratio. The disparity is smaller for ordinary private goods and with incentive-compatible elicitation {{src:tuncel-hammitt-2014}}, and it disappeared for mugs under careful procedures {{src:plott-zeiler-2005}}.",
    },
    {
      myth: "The endowment effect has been debunked.",
      reality: "The procedural challenge removed the gap for mugs, but the same procedures left a persistent gap for lotteries {{src:isoni-loomes-sugden-2011}}; a major review still treats loss aversion as the leading explanation {{src:ericson-fuster-2014}}.",
    },
    {
      myth: "You have to legally own something for the effect to occur.",
      reality: "Physical possession raised valuation through feelings of ownership even without factual ownership {{src:reb-connolly-2007}}, and touch increased perceived ownership {{src:peck-shu-2009}}.",
    },
  ],

  relations: [
    { target: "loss-aversion", type: "derived-from", note: "The leading explanation codes giving up an owned good as a loss, weighted more than an equivalent gain." },
    { target: "status-quo-bias", type: "related-to", note: "Both favour what one already has; status quo bias concerns the current state of affairs, the endowment effect the valuation of owned goods." },
    { target: "default-effect", type: "related-to", note: "A default can come to feel owned; endowment is one proposed mechanism for why defaults stick." },
    { target: "anchoring-effect", type: "related-to", note: "Valuation questions are sensitive to procedure; anchors and the WTP/WTA frame both shape stated values." },
    { target: "framing-effect", type: "related-to", note: "Asking what someone would pay versus accept frames the same good as a gain or a loss." },
    { target: "ikea-effect", type: "related-to", note: "Both raise the valuation of what feels like one's own; the IKEA effect adds having made it." },
  ],

  exercises: [
    {
      id: "endowment-effect-ex-pricing",
      kind: "critique",
      level: "beginner",
      title: "Spot the mixed valuation frames",
      prompt: [
        "A pricing study asks current customers 'What would we have to pay you to stop using this?' and prospects 'What would you pay for this?' and averages the answers.",
        "Explain why the average is not meaningful and rewrite the study so both groups answer comparable questions.",
      ],
      deliverable: "A short critique and two rewritten questions.",
      criteria: ["Identifies WTA versus WTP", "Explains why owners' and non-owners' answers differ", "Rewrites to a single consistent frame"],
    },
    {
      id: "endowment-effect-ex-migration",
      kind: "scenario",
      level: "intermediate",
      title: "Plan a migration that respects ownership",
      prompt: [
        "Your team is replacing a reporting tool. Users have built custom reports over years. Plan the migration so users do not experience it as losing their work.",
        "Include what you will migrate automatically, what you will let users export, how you will communicate the change and what you will measure.",
      ],
      deliverable: "A one-page migration plan.",
      criteria: ["Preserves or migrates user-created work", "Offers export", "Communicates in advance", "Measures complaints and recovery, not only adoption"],
    },
    {
      id: "endowment-effect-ex-trial",
      kind: "assignment",
      level: "advanced",
      title: "Design an honest free trial",
      prompt: [
        "Design a free trial for a subscription product that lets users build something real during the trial. Specify how the trial end, charges and cancellation are communicated, and what happens to the user's work if they leave.",
        "Explain which parts draw on ownership research, which are extensions, and how you would test that conversion gains do not come from trapping users.",
      ],
      deliverable: "Trial flow outline and test plan.",
      criteria: ["Clear terms and reminders", "Easy cancellation and data export", "Distinguishes evidence from extension", "Measures informed choice and regret"],
    },
  ],

  quiz: [
    {
      id: "endowment-effect-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which result is the classic sign of the endowment effect?",
      options: [
        { text: "Owners ask a higher price to sell a mug than non-owners will pay to buy one.", correct: true, explanation: "WTA exceeding WTP is the standard measure." },
        { text: "Buyers pay more for a mug in a red box.", correct: false, explanation: "That concerns presentation, not ownership." },
        { text: "People pick the preselected mug.", correct: false, explanation: "That is the default effect." },
        { text: "People estimate a mug's price near a number they saw first.", correct: false, explanation: "That is anchoring." },
      ],
      explanation: "The endowment effect is a valuation gap tied to ownership.",
    },
    {
      id: "endowment-effect-q-tokens",
      kind: "scenario",
      level: "intermediate",
      prompt: "In the mug markets, induced-value tokens traded at the predicted volume but mugs did not. What does this rule out?",
      options: [
        { text: "That transaction costs explain the undertrading of mugs.", correct: true, explanation: "Tokens faced the same market mechanics and traded as predicted." },
        { text: "That loss aversion exists.", correct: false, explanation: "The tokens result does not test loss aversion directly." },
        { text: "That people understand markets.", correct: false, explanation: "Token trading suggests they did understand the market." },
        { text: "That mugs have any value.", correct: false, explanation: "Mugs had value; the question is why they were undertraded." },
      ],
      explanation: "Tokens were a control for market frictions.",
    },
    {
      id: "endowment-effect-q-dispute",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "What is the most accurate summary of the Plott–Zeiler dispute?",
      options: [
        { text: "Careful procedures removed the gap for mugs, but a gap persisted for lotteries, and the parties disagree about why.", correct: true, explanation: "This reflects the 2005 study, the comment and the reply." },
        { text: "The endowment effect was shown to be fake.", correct: false, explanation: "The lottery gap persisted and reviews still debate the explanation." },
        { text: "The gap grows when participants are trained.", correct: false, explanation: "Training was part of the procedure that removed the mug gap." },
        { text: "Everyone now agrees loss aversion causes all gaps.", correct: false, explanation: "The explanation remains disputed." },
      ],
      explanation: "The gap's presence depends on the good and procedure.",
    },
    {
      id: "endowment-effect-q-ethics",
      kind: "critique",
      level: "advanced",
      prompt: "A team proposes deleting users' saved work immediately on cancellation 'so they feel the loss and stay'. What is the best response?",
      options: [
        { text: "Reject it: offer export and a grace period; retention should come from value, not from threatening losses.", correct: true, explanation: "Using ownership feelings to block exit works against users' interests." },
        { text: "Approve it; the endowment effect is natural.", correct: false, explanation: "A natural tendency does not justify exploiting it." },
        { text: "Hide the deletion warning so fewer users notice.", correct: false, explanation: "Concealment makes it worse." },
        { text: "Only do it for free users.", correct: false, explanation: "Still manipulative." },
      ],
      explanation: "Design for informed, reversible choices.",
    },
  ],

  flashcards: [
    { id: "endowment-effect-fc-1", front: "Endowment effect", back: "Valuing a good more when one owns or possesses it; WTA exceeds WTP, and randomly allocated goods are undertraded." },
    { id: "endowment-effect-fc-2", front: "Mug markets (Kahneman, Knetsch & Thaler 1990)", back: "Fewer mugs traded than the roughly half predicted; induced-value tokens traded as predicted." },
    { id: "endowment-effect-fc-3", front: "Plott & Zeiler 2005", back: "With anonymity, incentive-compatible elicitation and training, no WTA–WTP gap for mugs." },
    { id: "endowment-effect-fc-4", front: "Isoni, Loomes & Sugden 2011", back: "Same procedures: no gap for mugs, but a persistent gap for lotteries." },
    { id: "endowment-effect-fc-5", front: "Psychological ownership", back: "Possession and touch raise perceived ownership and valuation, even without legal ownership." },
  ],

  references: [
    { source: "kahneman-knetsch-thaler-1990", role: "primary", note: "Mug market experiments; abstract read 2026-12-14." },
    { source: "thaler-1980", role: "primary", note: "Introduced the term; not read, cited only for origin." },
    { source: "plott-zeiler-2005", role: "primary", note: "Procedural controls remove the mug gap; abstract read 2026-12-14." },
    { source: "plott-zeiler-2007", role: "primary", note: "Exchange asymmetries and procedure; abstract read 2026-12-14." },
    { source: "isoni-loomes-sugden-2011", role: "primary", note: "Comment: lottery gap persists; abstract read 2026-12-14." },
    { source: "plott-zeiler-2011", role: "primary", note: "Reply; abstract read 2026-12-14." },
    { source: "tuncel-hammitt-2014", role: "primary", note: "WTP/WTA meta-analysis; abstract read 2026-12-14 (RePEc), two statements cited." },
    { source: "ericson-fuster-2014", role: "explanatory", note: "Review of evidence and theory; abstract read 2026-12-14." },
    { source: "reb-connolly-2007", role: "primary", note: "Possession versus factual ownership; abstract read 2026-12-14." },
    { source: "peck-shu-2009", role: "primary", note: "Touch and perceived ownership; abstract read 2026-12-14." },
  ],
  evidence: "contested",
  evidenceNote:
    "Established: in classic market experiments randomly allocated goods were undertraded and WTA exceeded WTP; possession and touch raise perceived ownership and valuation. Contested: whether the gap reflects preferences or elicitation procedure — careful procedures removed it for mugs but not for lotteries, and the original authors and critics disagree about why. Qualified: the disparity is smaller for ordinary private goods and with incentive-compatible elicitation. Limited: no cited source tests software products; sources were read at abstract level and Thaler 1980 was not read.",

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
