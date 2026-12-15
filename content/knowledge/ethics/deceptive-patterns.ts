import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "deceptive-patterns",
  slug: "deceptive-patterns",
  title: "Deceptive Patterns",
  alternateNames: ["Dark patterns", "Deceptive design patterns", "Manipulative design", "Dark UX"],
  summary:
    "Interface designs that benefit a service by steering, pressuring, deceiving or obstructing people into decisions they did not intend: fake countdowns, pre-ticked add-ons, hidden fees, shaming refusals, subscriptions that are easy to start and hard to stop.",
  definition:
    "**Deceptive patterns**, also called **dark patterns**, are user interface design choices that benefit an online service by coercing, steering or deceiving users into making unintended and potentially harmful decisions {{src:mathur-et-al-2019}}: buying more, sharing more data, or staying subscribed. Harry Brignull coined the term 'dark patterns' in 2010 {{src:mathur-et-al-2019}}; his site and the European Data Protection Board now prefer 'deceptive patterns' or 'deceptive design patterns' {{src:brignull-deceptive-design}} {{src:edpb-2023-deceptive-design-patterns}}. There is no single agreed definition: a review of nineteen definitions found that they differ on whether the pattern lies in the interface, in its effect on users, in the designer's intent or in the harm done {{src:mathur-kshirsagar-mayer-2021}}. What unites them is that the design changes either the choices people have or the information they decide with, to the service's advantage {{src:mathur-kshirsagar-mayer-2021}}.",
  primaryType: "anti-pattern",
  secondaryTypes: [],
  domain: "ethics",
  subcategory: "trust-privacy",
  tags: ["dark patterns", "deceptive design", "manipulation", "consent", "subscriptions", "checkout", "cognitive biases", "regulation", "GDPR", "consumer protection"],
  difficulty: "beginner",
  disciplines: ["Human-computer interaction", "Consumer protection law", "Data protection", "Behavioural economics", "Design"],
  learningObjectives: [
    "Recognise the main families of deceptive patterns, such as sneaking, obstruction, interface interference, forced action and social engineering, in real interfaces.",
    "Explain how they work, by changing the choices available or the information people decide with, and which biases they exploit.",
    "Summarise the evidence on how common and how effective they are, and the limits of that evidence.",
    "Audit a flow for deceptive patterns and redesign it so that refusing, cancelling and understanding are as easy as accepting.",
  ],
  prerequisites: ["ethical-design", "default-effect"],

  levels: {
    beginner: {
      explanation: [
        "Some interfaces are designed to make you do something you did not set out to do. A travel insurance box is ticked before you arrive. A countdown says the price ends in ten minutes, but the same countdown is there tomorrow. The button to decline says 'No thanks, I don't like saving money'. Joining takes one tap; leaving needs a phone call. These are **deceptive patterns**, also called dark patterns {{src:brignull-deceptive-design}}.",
        "They work because they exploit how people actually decide. People tend to keep what is already selected, act fast under time pressure, follow what others seem to do, and skip small print {{src:mathur-et-al-2019}}. A deceptive pattern turns those tendencies against the person, for the service's benefit.",
        "They are common. A crawl of about 11,000 shopping websites found them on about one in nine, and more often on popular sites {{src:mathur-et-al-2019}}. A study of 240 popular mobile apps found one or more in 95% of them, and most people shown such apps did not recognise the patterns {{src:di-geronimo-et-al-2020}}.",
      ],
      analogy:
        "A supermarket that slipped a full-price item into your trolley while you were not looking, labelled the exit 'staff only' and announced every five minutes that it was closing in five minutes would not be lying about its products, yet each trick would make it harder to do what you came to do. Deceptive patterns are the screen version of that shop.",
      everydayExamples: [
        "A checkout that adds an extra product or insurance to the basket unless you notice and untick it.",
        "A 'only 2 left!' or 'offer ends in 09:59' message that is not true.",
        "A cookie banner with a large 'Accept all' button and the option to refuse hidden a layer down.",
        "A subscription you can start online in seconds but can only cancel by phone.",
        "A decline link worded to make you feel foolish for saying no.",
      ],
      vocabulary: [
        { term: "Deceptive pattern", meaning: "An interface design that benefits a service by steering, pressuring, deceiving or obstructing people into decisions they did not intend." },
        { term: "Sneaking", meaning: "Hiding or delaying information people would object to, such as adding items to a basket or revealing fees late." },
        { term: "Obstruction", meaning: "Making an action, such as cancelling or refusing, harder than it needs to be." },
        { term: "Interface interference", meaning: "Arranging the interface so that one option is favoured, for example by size, colour, wording or pre-selection." },
        { term: "Forced action", meaning: "Requiring something extra, such as an account or marketing consent, to complete a task." },
        { term: "Confirmshaming", meaning: "Wording the option to decline so that choosing it feels shameful." },
      ],
    },
    intermediate: {
      explanation: [
        "**Families of patterns.** Several taxonomies exist and their names have gradually converged. Gray and colleagues' 2018 strategies (nagging, obstruction, sneaking, interface interference and forced action) were carried into most later taxonomies; Mathur and colleagues added urgency, scarcity and social proof; a 2024 ontology that harmonised ten academic and regulatory taxonomies settled on five high-level patterns: **obstruction, sneaking, interface interference, forced action and social engineering** {{src:gray-et-al-2024}}. Privacy work has its own list: the European Data Protection Board groups deceptive design in social media into Overloading, Skipping, Stirring, Obstructing, Fickle and Left in the dark {{src:edpb-2023-deceptive-design-patterns}}, building on earlier work on privacy dark strategies {{src:bosch-et-al-2016}}.",
        "**How they work.** Mathur and colleagues describe dark patterns by their attributes: **asymmetric** (unequal burdens on the choices), **covert** (the effect is hidden), **deceptive** (inducing false beliefs), **information hiding** (obscuring or delaying what people need to know) and **restrictive** (removing choices) {{src:mathur-et-al-2019}}; a later review added **disparate treatment**, showing different people different choices {{src:mathur-kshirsagar-mayer-2021}}. These group into two mechanisms: changing the **decision space** (what options exist and how hard each is) and changing the **information flow** (what people know when they decide) {{src:mathur-kshirsagar-mayer-2021}}. Many patterns exploit known biases, including the default, framing, anchoring and scarcity effects {{src:mathur-et-al-2019}}.",
        "**How common.** The shopping crawl found 1,818 instances of 15 types on 1,254 of about 11,000 sites, as a lower bound, since only text on a sample of pages was examined. Of these, 234 instances on 183 sites were outright deceptive, including 157 countdown timers that reset or outlived their deadline. Twenty-two third-party services sold dark patterns as ready-made plug-ins {{src:mathur-et-al-2019}}. Among consent pop-ups on 680 of the top 10,000 UK sites, only 11.8% met three minimal requirements drawn from European law; only 12.6% let people reject everything in as few clicks as accepting everything, and 56.2% pre-ticked optional vendors or purposes {{src:nouwens-et-al-2020}}.",
        "**How effective.** In two large experiments with representative US samples, people shown mild dark patterns were more than twice as likely to sign up for a dubious service as a control group, and almost four times as likely under aggressive patterns. Hidden information, trick questions and obstruction were especially effective; 'must act now' messages did not increase purchases; and when dark patterns were used, the price of the service made little difference {{src:luguri-strahilevitz-2021}}. In a consent field experiment, removing the reject button from the first page raised consent by 22 to 23 percentage points {{src:nouwens-et-al-2020}}.",
      ],
      howItWorks: [
        "The service has a goal that conflicts with what some users want: more sales, more data, fewer cancellations.",
        "The design changes the decision space, by making one option bigger, pre-selected or easier and the other smaller, hidden or slower, or by removing an option {{src:mathur-kshirsagar-mayer-2021}}.",
        "Or it changes the information flow, by withholding fees until the end, wording a question confusingly, or showing false urgency, scarcity or popularity {{src:mathur-et-al-2019}}.",
        "The change exploits a predictable tendency, such as keeping defaults or acting under time pressure, and often works without the person noticing {{src:mathur-et-al-2019}}.",
        "Testing confirms that the design raises the target metric, which is one explanation offered for why such patterns spread {{src:luguri-strahilevitz-2021}}.",
      ],
      implementation: [
        "**Symmetry:** make refusing as visible and as quick as accepting, on the same screen and with the same weight {{src:nouwens-et-al-2020}}.",
        "**No pre-ticked extras:** optional products, consents and data uses start unselected.",
        "**Honest signals:** show urgency, scarcity and popularity only when they are true and current; never use plug-ins that generate them {{src:mathur-et-al-2019}}.",
        "**Full price early:** show mandatory fees in the first price people see, not at the last step.",
        "**Exit like entry:** let people cancel through the same channel and in a similar number of steps as they joined.",
        "**Neutral wording:** label options by what they do; never shame the refusal.",
        "**Measure beyond conversion:** track refunds, complaints, cancellation attempts and comprehension alongside sign-ups.",
      ],
      scenarios: [
        "Illustrative scenario: a retailer's checkout adds 'protection cover' to every order unless unticked. Conversion on the cover is high, and so are refund requests. An audit labels it sneaking by pre-selection; the team makes the cover an unticked option with its price beside it, and tracks refunds as well as uptake.",
        "Illustrative scenario: a streaming service lets people subscribe in the app but requires a call to cancel. Support costs are rising and reviews mention being 'trapped'. Adding an in-app cancel flow of the same length as sign-up, with one optional retention offer, removes an obstruction pattern.",
        "Illustrative scenario: a news site's consent banner shows 'Accept all' and 'Settings'. The team adds a 'Reject all' button of equal size on the first layer and starts all optional purposes unticked, which meets the three minimal requirements used in the consent-banner study {{src:nouwens-et-al-2020}}.",
      ],
    },
    advanced: {
      explanation: [
        "**What makes a pattern dark?** The field is better at listing patterns than at saying why they are wrong. Mathur, Kshirsagar and Mayer found definitions inconsistent and proposed four normative lenses instead of one definition. **Individual welfare**: does the design cost people money, privacy or unnecessary effort? **Collective welfare**: does it harm competition, price transparency or trust in the market? **Regulatory objectives**: does it undermine what laws are meant to protect? **Individual autonomy**: does it undermine people's right to act on their own reasons, whatever the cost or benefit {{src:mathur-kshirsagar-mayer-2021}}? The autonomy lens connects to the philosophical account of manipulation as hidden influence that exploits vulnerabilities {{src:susser-roessler-nissenbaum-2019}}.",
        "**Harms beyond the individual.** Dark patterns may also hurt honest businesses. As people grow wise to fake scarcity, their skepticism can make them miss genuine offers, and Luguri and Strahilevitz found that egregious patterns left people with negative feelings toward the service {{src:mathur-kshirsagar-mayer-2021}}. Aggressive patterns produced a backlash in their experiments while mild ones did not, which suggests the subtle versions are the more durable problem {{src:luguri-strahilevitz-2021}}.",
        "**Who is vulnerable.** Less educated participants were significantly more susceptible to mild dark patterns {{src:luguri-strahilevitz-2021}}, and the consent experiment's young, university-educated sample was described by its authors as a best case {{src:nouwens-et-al-2020}}. Effects in the general population may therefore be larger than in convenience samples.",
        "**From practice to regulation.** Practitioners worry that UX designers can easily become complicit in manipulative or unreasonably persuasive practice {{src:gray-et-al-2018}}. Regulators have moved from awareness to rules: the EDPB guidelines address deceptive design that infringes the GDPR {{src:edpb-2023-deceptive-design-patterns}}, and Brignull's site now maps each pattern type to laws and enforcement actions {{src:brignull-deceptive-design}}. The lack of shared definitions is one reason researchers built a common ontology to support enforcement {{src:gray-et-al-2024}}.",
      ],
      evidence: [
        "Large-scale measurement on about 11,000 shopping websites: 1,818 instances of 15 types in 7 categories on about 11.1% of sites, 157 deceptive countdown timers and 22 third-party providers {{src:mathur-et-al-2019}}. Preprint read in the relevant sections.",
        "Scrape of consent pop-ups on 680 UK websites and a field experiment with 40 participants on eight designs {{src:nouwens-et-al-2020}}. Preprint read in the relevant sections.",
        "Two large-scale experiments with representative US samples measuring the effect of mild and aggressive patterns on sign-up for a dubious service {{src:luguri-strahilevitz-2021}}. Abstract read; sample sizes are not reported here.",
        "Analysis of 240 mobile apps and an online experiment with 589 users on recognition {{src:di-geronimo-et-al-2020}}. Abstract read.",
        "A scoping review of definitions and a set of normative lenses {{src:mathur-kshirsagar-mayer-2021}}, and an ontology harmonising ten taxonomies {{src:gray-et-al-2024}}. Preprints read in the relevant sections.",
      ],
      debates: [
        "**Intent or effect?** Some definitions require that a designer intends the outcome; others look only at the interface or its effect on users {{src:mathur-kshirsagar-mayer-2021}}. An effect-based view catches patterns copied from a plug-in or arrived at by A/B testing without anyone deciding to deceive.",
        "**Where does persuasion end?** Not every nudge is a deceptive pattern. The line most sources draw is whether the design hides its influence, removes options or misleads {{src:mathur-et-al-2019}} {{src:susser-roessler-nissenbaum-2019}}; where exactly it falls for things like highlighted recommended plans is argued case by case.",
        "**Which patterns matter most?** Prevalence and effectiveness differ: urgency messages were common in the crawl {{src:mathur-et-al-2019}}, yet 'must act now' messages did not move purchases in the experiments, while hidden information, trick questions and obstruction did {{src:luguri-strahilevitz-2021}}.",
        "**'Dark' or 'deceptive'?** The EDPB adopted 'deceptive design pattern' as more inclusive and descriptive {{src:edpb-2023-deceptive-design-patterns}}, and Brignull's site uses 'deceptive patterns' {{src:brignull-deceptive-design}}. 'Dark patterns' remains common in research {{src:gray-et-al-2024}}.",
      ],
      alternativeModels: [
        "**Normative lenses.** Judge a design by its effect on individual welfare, collective welfare, regulatory objectives or autonomy, rather than by membership of a list {{src:mathur-kshirsagar-mayer-2021}}.",
        "**Privacy dark strategies.** Treat deceptive design around personal data as the mirror image of privacy-by-design strategies and patterns {{src:bosch-et-al-2016}}.",
        "**Regulatory categories.** Group patterns by the legal requirement they infringe, as the EDPB does for the GDPR {{src:edpb-2023-deceptive-design-patterns}}.",
      ],
    },
  },

  origin: {
    contributors: ["Harry Brignull", "Colin M. Gray", "Arunesh Mathur", "Jonathan Mayer", "Arvind Narayanan", "Jamie Luguri", "Lior Jacob Strahilevitz"],
    period: "2010 to the present",
    problem:
      "Interfaces were being designed to make people buy, share or stay against their own intentions, and there was no shared name for the practice that designers, researchers and regulators could use {{src:mathur-et-al-2019}}.",
    narrative: [
      "Harry Brignull coined 'dark patterns' in 2010 and catalogued examples from shopping and travel websites to raise public awareness {{src:mathur-et-al-2019}}. His site, now called Deceptive Patterns, still maintains a catalogue of types {{src:brignull-deceptive-design}}.",
      "Researchers then systematised the idea. Bösch and colleagues described privacy dark strategies in 2016 {{src:bosch-et-al-2016}}; Gray and colleagues analysed practitioner-identified examples in 2018 {{src:gray-et-al-2018}}; Mathur and colleagues measured them across about 11,000 shopping sites in 2019 {{src:mathur-et-al-2019}}; and in 2020 studies measured their spread in consent pop-ups and mobile apps {{src:nouwens-et-al-2020}} {{src:di-geronimo-et-al-2020}}.",
      "Experiments showed how much they change behaviour {{src:luguri-strahilevitz-2021}}, reviews asked what makes a pattern wrong {{src:mathur-kshirsagar-mayer-2021}}, and regulators issued guidance and changed their vocabulary to 'deceptive design patterns' {{src:edpb-2023-deceptive-design-patterns}}. A 2024 ontology harmonised the academic and regulatory taxonomies {{src:gray-et-al-2024}}.",
    ],
    attributionNote:
      "Brignull's 2010 coinage is cited through Mathur et al. (2019), not from the original site. Mathur et al. 2019 and 2021, Nouwens et al. 2020 and Gray et al. 2024 were read as open preprints in their relevant sections; Luguri and Strahilevitz, Di Geronimo et al. and Bösch et al. at abstract level. The US Federal Trade Commission's 2022 report and the EU Digital Services Act were not retrievable by automated access and are not cited.",
  },

  application: {
    summary: [
      "In practice the work is an audit and a redesign: find the moments where the service's goal and the person's goal diverge, check each for asymmetry, hidden information, false signals and obstruction, and redesign so that the honest path is as easy as the profitable one.",
    ],
    web: [
      "Checkout: no pre-selected add-ons, full price including mandatory fees from the first price shown, honest stock and time messages {{src:mathur-et-al-2019}}.",
      "Consent banners: equal 'Accept all' and 'Reject all' on the first layer, nothing optional pre-ticked, explicit consent {{src:nouwens-et-al-2020}}.",
    ],
    mobile: [
      "Apps carry many pattern types at once {{src:di-geronimo-et-al-2020}}; review permission prompts, subscription paywalls, cancellation inside app stores and repeated nagging prompts.",
    ],
    enterprise: [
      "B2B products use renewal defaults, licence upsells and data-sharing settings too; apply the same symmetry and disclosure tests to admin consoles and contracts.",
    ],
    services: [
      "Cancellation and complaints across channels: if joining is online, leaving should be too, in a similar number of steps {{src:mathur-et-al-2019}}.",
    ],
    steps: [
      "List the flows where the business and the person may want different outcomes: sign-up, checkout, upgrades, consent, notifications, cancellation.",
      "For each choice, compare the options: are they equally visible, equally quick and neutrally worded?",
      "Check every signal of urgency, scarcity and popularity against the data behind it.",
      "Check that prices, recurring charges and data uses are disclosed before commitment, not after.",
      "Walk the exit path and count its steps and channels against the entry path.",
      "Redesign what fails, and measure refunds, complaints and comprehension as well as conversion.",
    ],
  },

  whenToUse: [
    "Auditing sign-up, checkout, consent, notification and cancellation flows.",
    "Reviewing designs proposed to raise conversion, retention or data collection.",
    "Explaining to stakeholders why a high-converting design carries legal, trust and support costs.",
  ],
  whenNotToUse: [
    "As a label for every persuasive element: honest, visible recommendations with equal alternatives are not deceptive patterns.",
    "As a legal opinion: whether a design breaks a particular law depends on the jurisdiction and the facts, and guidance such as the EDPB's applies to specific contexts {{src:edpb-2023-deceptive-design-patterns}}.",
    "As a fixed checklist: new domains produce new variants, and the taxonomies themselves are still changing {{src:gray-et-al-2024}}.",
  ],
  advantages: [
    "Gives teams a shared, increasingly standardised vocabulary for problematic designs {{src:gray-et-al-2024}}.",
    "Backed by measurement of prevalence and by experiments on effect, not only by examples {{src:mathur-et-al-2019}} {{src:luguri-strahilevitz-2021}}.",
    "Connects design review to the legal and regulatory risks a product carries {{src:edpb-2023-deceptive-design-patterns}}.",
    "Points to concrete fixes: symmetry, honest signals, early disclosure and easy exits.",
  ],
  limitations: [
    "There is no single definition, so the same design may be classed differently by different taxonomies {{src:mathur-kshirsagar-mayer-2021}}.",
    "Prevalence studies are lower bounds limited to what automated tools can detect, mostly text on web pages {{src:mathur-et-al-2019}}.",
    "Experimental samples vary; the consent experiment used 40 mostly university-educated participants {{src:nouwens-et-al-2020}}.",
    "Several key studies were read here at abstract level, so their detailed results are not reported.",
    "Lists of patterns describe what to avoid but not always why, which makes borderline cases hard to judge {{src:mathur-kshirsagar-mayer-2021}}.",
  ],
  misconceptions: [
    {
      myth: "Deceptive patterns only work on careless people.",
      reality:
        "Most people in a study of mobile apps did not recognise them {{src:di-geronimo-et-al-2020}}, and mild patterns more than doubled sign-ups in representative samples {{src:luguri-strahilevitz-2021}}. They are built to work on ordinary decision-making.",
    },
    {
      myth: "If it raises conversion, users must want it.",
      reality:
        "Conversion measures what people did, not what they intended. Where dark patterns were used, the price of the service hardly affected sign-up, which suggests the design, not the offer, drove the decision {{src:luguri-strahilevitz-2021}}.",
    },
    {
      myth: "It only counts as a deceptive pattern if it contains a lie.",
      reality:
        "Deception is one attribute among several; asymmetric, covert, restrictive and information-hiding designs can steer people without any false statement {{src:mathur-et-al-2019}} {{src:mathur-kshirsagar-mayer-2021}}.",
    },
    {
      myth: "Aggressive tricks are the main problem.",
      reality:
        "Aggressive patterns produced a backlash in experiments, while mild ones raised sign-ups without one {{src:luguri-strahilevitz-2021}}; subtle patterns may be the more lasting harm.",
    },
  ],

  relations: [
    { target: "ethical-design", type: "derived-from", note: "Recognising and avoiding deceptive patterns is one of the main practical tasks of ethical design; the persuasion, coercion and manipulation distinction explains why they are wrong." },
    { target: "default-effect", type: "derived-from", note: "Pre-selected add-ons and consents use the default effect against the person's interest." },
    { target: "social-proof", type: "related-to", note: "Fake activity messages and reviews turn social proof into a deceptive pattern; some were generated by third-party plug-ins." },
    { target: "user-control-and-freedom", type: "contrasts-with", note: "Hard-to-cancel flows remove the clearly marked exit the heuristic asks for." },
    { target: "consent-design", type: "contrasts-with", note: "Consent design aims at explicit, informed and symmetric choices; consent dark patterns are its failures." },
    { target: "privacy-by-design", type: "contrasts-with", note: "Privacy dark strategies were described as the malicious counterpart of privacy-by-design strategies." },
    { target: "user-autonomy", type: "related-to", note: "One normative lens judges deceptive patterns by whether they undermine people's right to act on their own reasons." },
  ],

  exercises: [
    {
      id: "deceptive-patterns-ex-spot",
      kind: "critique",
      level: "beginner",
      title: "Pattern spotting",
      prompt: [
        "Go through a real checkout, a subscription sign-up and its cancellation, and a cookie banner, on sites or apps you use. Take screenshots.",
        "Mark every design you think steers you, and name the family: sneaking, obstruction, interface interference, forced action or social engineering.",
        "For each, say whether it changes the options you have or the information you have.",
      ],
      deliverable: "Annotated screenshots with a family and a mechanism for each marked design.",
      criteria: [
        "Names patterns by what the design does, not by dislike of the company",
        "Distinguishes changes to options from changes to information",
        "Notes uncertainty where a signal such as 'only 2 left' cannot be checked",
      ],
    },
    {
      id: "deceptive-patterns-ex-redesign",
      kind: "assignment",
      level: "intermediate",
      title: "Make the honest path easy",
      prompt: [
        "Choose one flow from the previous exercise, or invent a subscription flow and say that it is invented.",
        "Redesign it so that refusing is as easy as accepting, prices and renewals are disclosed before commitment, signals are true, and cancelling takes no more steps than joining.",
        "Propose the measures you would track to show whether the redesign works for the business without harming users.",
      ],
      deliverable: "Before-and-after flow sketches with step counts and a measurement plan.",
      criteria: [
        "Every fix maps to a specific pattern found",
        "Step counts for entry and exit are compared",
        "Measures include harm signals such as refunds or complaints, not only conversion",
      ],
    },
    {
      id: "deceptive-patterns-ex-lenses",
      kind: "reflection",
      level: "advanced",
      title: "Is this one dark?",
      prompt: [
        "Pick a borderline design, such as a highlighted 'most popular' plan or a one-time retention offer during cancellation.",
        "Assess it through the four lenses: individual welfare, collective welfare, regulatory objectives and autonomy. Say where the lenses agree and where they differ, and what evidence would settle the question.",
      ],
      criteria: [
        "Applies each lens accurately",
        "Identifies what would make the design acceptable or not",
        "Proposes evidence that could be gathered, such as a comprehension test",
      ],
    },
  ],

  quiz: [
    {
      id: "deceptive-patterns-q-define",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which design is a deceptive pattern?",
      options: [
        { text: "A checkout that adds travel insurance to the basket unless the person unticks it", correct: true, explanation: "Pre-selecting an optional extra sneaks it into the order and uses the default effect against the person's intention." },
        { text: "A checkout that shows the delivery fee in the first price", correct: false, explanation: "Disclosing the fee early is the honest alternative to hidden costs." },
        { text: "A cookie banner with equal 'Accept all' and 'Reject all' buttons", correct: false, explanation: "Equal options on the first layer are what the consent-banner research uses as a minimal requirement." },
        { text: "A cancellation flow as short as the sign-up flow", correct: false, explanation: "Symmetric entry and exit is the opposite of obstruction." },
      ],
      explanation: "Deceptive patterns change people's options or information to the service's advantage.",
      revise: "deceptive-patterns",
    },
    {
      id: "deceptive-patterns-q-timer",
      kind: "true-false",
      level: "beginner",
      prompt: "In the crawl of about 11,000 shopping sites, some countdown timers reset or expired while the offer stayed valid.",
      options: [
        { text: "True", correct: true, explanation: "157 countdown timers on 140 sites were deceptive in exactly these ways." },
        { text: "False", correct: false, explanation: "The researchers recorded repeated visits and found deceptive timers on 140 sites." },
      ],
      explanation: "Urgency signals can be fabricated, which is why honest signals are one of the main fixes.",
      revise: "deceptive-patterns",
    },
    {
      id: "deceptive-patterns-q-mechanism",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "A review grouped dark-pattern attributes into two themes. Which pair is it?",
      options: [
        { text: "Changing the decision space and manipulating the information flow", correct: true, explanation: "Asymmetric, covert, restrictive and disparate-treatment designs change the options; deceptive and information-hiding designs change what people know." },
        { text: "Colour and typography", correct: false, explanation: "Visual styling can be a means, but the themes describe what the design does to the decision." },
        { text: "Web and mobile", correct: false, explanation: "The themes apply across platforms." },
        { text: "Intentional and accidental", correct: false, explanation: "Intent is one way definitions differ, not one of the two themes." },
      ],
      explanation: "Both themes are changes to choice architecture.",
      revise: "deceptive-patterns",
    },
    {
      id: "deceptive-patterns-q-consent",
      kind: "scenario",
      level: "intermediate",
      prompt: "A consent banner moves 'Reject all' from the first page to a second layer. What did the field experiment on consent pop-ups find for this kind of change?",
      options: [
        { text: "Consent rose by about 22 to 23 percentage points", correct: true, explanation: "Removing the opt-out from the first page raised consent by 22-23 points in the experiment." },
        { text: "No measurable change", correct: false, explanation: "That was the result for banner versus barrier style, not for moving the reject button." },
        { text: "Consent fell, because people distrust hidden buttons", correct: false, explanation: "The experiment found the opposite direction." },
        { text: "Only older participants were affected", correct: false, explanation: "The sample was mostly young and university-educated; the effect appeared in that sample." },
      ],
      explanation: "Making refusal harder is an obstruction pattern with a measurable effect.",
      revise: "deceptive-patterns",
    },
    {
      id: "deceptive-patterns-q-mild",
      kind: "critique",
      level: "advanced",
      prompt: "A stakeholder argues: 'Users hate dark patterns, so they will punish companies that use them; the market will fix this.' Which response best fits the evidence?",
      options: [
        { text: "Aggressive patterns did provoke a backlash, but mild ones raised sign-ups without one, and less educated participants were more susceptible, so the market alone is unlikely to fix it", correct: true, explanation: "This reflects Luguri and Strahilevitz's findings on mild and aggressive conditions." },
        { text: "The stakeholder is right: all dark patterns provoke a backlash", correct: false, explanation: "Mild patterns did not generate a backlash in the experiments." },
        { text: "Dark patterns have no measurable effect, so the question does not arise", correct: false, explanation: "Mild patterns more than doubled sign-ups compared with the control group." },
        { text: "Only regulation matters; user reactions are irrelevant", correct: false, explanation: "The evidence shows user reactions matter for aggressive patterns; it does not make them irrelevant." },
      ],
      explanation: "The subtle versions are the durable problem, and they also erode trust that honest firms depend on.",
      revise: "deceptive-patterns",
    },
  ],

  flashcards: [
    { id: "deceptive-patterns-fc-1", front: "Deceptive (dark) pattern", back: "A design choice that benefits a service by coercing, steering or deceiving users into unintended and potentially harmful decisions (Mathur et al. 2019)." },
    { id: "deceptive-patterns-fc-2", front: "Five high-level patterns in the 2024 ontology", back: "Obstruction, sneaking, interface interference, forced action, social engineering." },
    { id: "deceptive-patterns-fc-3", front: "Two mechanisms of dark patterns", back: "Changing the decision space; manipulating the information flow." },
    { id: "deceptive-patterns-fc-4", front: "Effect of mild and aggressive dark patterns on sign-up", back: "More than twice and almost four times the control rate; aggressive ones caused a backlash, mild ones did not (Luguri and Strahilevitz)." },
    { id: "deceptive-patterns-fc-5", front: "Three minimal requirements for consent banners used by Nouwens et al.", back: "No pre-ticked optional boxes, rejecting as easy as accepting, explicit consent; 11.8% of sites met all three." },
  ],

  references: [
    { source: "mathur-et-al-2019", role: "primary", note: "Crawl of about 11,000 shopping sites, taxonomy of attributes; preprint read in relevant sections." },
    { source: "luguri-strahilevitz-2021", role: "primary", note: "Two experiments on effectiveness; abstract read." },
    { source: "nouwens-et-al-2020", role: "primary", note: "Consent pop-up scrape and field experiment; preprint read in relevant sections." },
    { source: "di-geronimo-et-al-2020", role: "primary", note: "Prevalence in 240 mobile apps and user recognition; abstract read." },
    { source: "gray-et-al-2018", role: "primary", note: "Content analysis of practitioner-identified dark patterns; abstract read." },
    { source: "mathur-kshirsagar-mayer-2021", role: "explanatory", note: "Definitions, attributes, themes and normative lenses; preprint read in relevant sections." },
    { source: "gray-et-al-2024", role: "explanatory", note: "Ontology harmonising ten taxonomies; preprint read in relevant sections." },
    { source: "edpb-2023-deceptive-design-patterns", role: "standard", note: "EU data protection guidance on deceptive design in social media; executive summary read." },
    { source: "brignull-deceptive-design", role: "further", note: "Practitioner catalogue of pattern types mapped to laws; home and types pages read." },
    { source: "bosch-et-al-2016", role: "further", note: "Privacy dark strategies and patterns; abstract read." },
    { source: "susser-roessler-nissenbaum-2019", role: "further", note: "Manipulation as hidden influence and its harm to autonomy; relevant sections read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Prevalence is established by peer-reviewed measurement studies: an automated crawl of about 11,000 shopping websites, a scrape of consent pop-ups on 680 UK websites and an analysis of 240 mobile apps, all of which report lower bounds or samples of what tools could detect. Effectiveness rests on two large experiments with representative US samples, read here at abstract level, and a small field experiment on consent (40 participants, mostly university-educated). Definitions and normative grounds remain contested, as a peer-reviewed scoping review shows; a 2024 ontology has harmonised the taxonomies. Regulatory guidance treats many patterns as unlawful in specific contexts.",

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
