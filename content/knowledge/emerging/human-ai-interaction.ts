import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "human-ai-interaction",
  slug: "human-ai-interaction",
  title: "Human-AI Interaction Guidelines",
  alternateNames: ["Guidelines for Human-AI Interaction", "HAX guidelines", "AI design guidelines", "Designing AI-infused systems"],
  summary:
    "Design guidelines for products whose behaviour depends on AI, best known as eighteen guidelines grouped by when they apply: at first use, during interaction, when the AI is wrong and over time. They answer what ordinary usability rules leave out: AI is uncertain, changes as it learns and makes mistakes.",
  definition:
    "**Human-AI interaction guidelines** are design recommendations for **AI-infused systems**: products with features that harness AI capabilities and expose them directly to the people using them {{src:amershi-et-al-2019}}. A central reference is the eighteen *Guidelines for Human-AI Interaction* published by Amershi and colleagues at Microsoft in 2019, distilled from 168 recommendations and grouped by the moment they apply: initially, during interaction, when the system is wrong, and over time {{src:amershi-et-al-2019}} {{src:hax-toolkit-guidelines}}. Vendor guidance from Google and Apple covers much of the same ground {{src:google-pair-guidebook}} {{src:apple-hig-generative-ai}}. The aim they share is **appropriate reliance**: people should rely on an AI when it helps and override it when it is wrong, which depends on how well their trust matches the system's actual reliability {{src:lee-see-2004}}.",
  primaryType: "guideline",
  secondaryTypes: [],
  domain: "emerging",
  subcategory: "ai",
  tags: ["AI", "human-AI interaction", "guidelines", "trust", "calibrated trust", "overreliance", "explainable AI", "automation", "mixed-initiative", "heuristic evaluation"],
  difficulty: "intermediate",
  disciplines: ["Human-computer interaction", "Human factors", "Machine learning", "Cognitive psychology", "Interaction design"],
  learningObjectives: [
    "Explain why AI features strain usability principles such as consistency and error prevention.",
    "Name the four moments by which the eighteen guidelines are grouped, and give an example of a guideline at each.",
    "Describe the goal of appropriate reliance and the two failures it avoids: overreliance (misuse) and underreliance (disuse).",
    "Evaluate the evidence for the guidelines and for AI explanations, separating tests of relevance from tests of outcomes.",
  ],
  prerequisites: ["human-computer-interaction", "heuristic-evaluation"],

  levels: {
    beginner: {
      explanation: [
        "Most usability advice assumes that a system behaves the same way every time and does what it is told. AI features break both assumptions. Their inferences are made under uncertainty, so they produce false positives and false negatives; they may respond differently to the same input after an update, or differently from one person to the next because of personalisation. Errors are common enough that preventing them all is unrealistic {{src:amershi-et-al-2019}}. **Human-AI interaction guidelines** describe how to design around that: how to set expectations, how to offer help, how to recover when the AI is wrong and how to handle a system that changes.",
        "The set by Amershi and colleagues has eighteen guidelines in four groups {{src:amershi-et-al-2019}}. **Initially:** make clear what the system can do, and how well it can do it. **During interaction:** time services and show information based on the person's current task and environment, match relevant social norms and mitigate social biases. **When wrong:** support efficient invocation, dismissal and correction, scope services when in doubt and make clear why the system did what it did. **Over time:** remember recent interactions, learn from behaviour, update and adapt cautiously, encourage granular feedback, convey the consequences of the person's actions, provide global controls and notify people about changes.",
        "Behind the list is one idea: people should trust an AI as much as it deserves and no more. Google's People + AI Guidebook puts it plainly: because AI is based on probability, users should not trust it completely but should know when to trust its predictions and when to apply their own judgment {{src:google-pair-guidebook}}. Too much trust lets errors through; too little throws away help that works.",
      ],
      analogy:
        "A good new colleague tells you what they can take on and where they are unsure, makes it easy for you to say 'no thanks', fixes mistakes without fuss and mentions it when they have learned something new or changed how they work. The guidelines ask an AI feature to do the same through its interface. The comparison has a limit: the AI has no intentions, so 'honesty' here means the interface describing the system accurately.",
      everydayExamples: [
        "An autocomplete that offers three or four suggestions instead of completing the word for you: scoping the service when it is not sure what you meant {{src:amershi-et-al-2019}}.",
        "A route planner that labels its suggestion 'fastest route', so you know the criterion behind the choice {{src:amershi-et-al-2019}}.",
        "A music recommender that says 'we think you'll like' rather than 'you'll love', signalling that it may be wrong {{src:amershi-et-al-2019}}.",
      ],
      vocabulary: [
        { term: "AI-infused system", meaning: "A product with features that harness AI capabilities and expose them directly to the people using them." },
        { term: "Appropriate reliance", meaning: "Using an automated system when it is right and overriding it when it is wrong." },
        { term: "Calibrated trust", meaning: "Trust that matches how reliable the system actually is: neither more nor less." },
        { term: "Overreliance (misuse)", meaning: "Relying on automation when it is wrong, for example accepting an incorrect AI suggestion." },
        { term: "Underreliance (disuse)", meaning: "Neglecting or under-using automation that would have helped." },
        { term: "Mixed-initiative interface", meaning: "An interface in which both the person and the automated system can take the initiative, combining automated services with direct manipulation." },
      ],
    },
    intermediate: {
      explanation: [
        "The eighteen guidelines were built in four phases {{src:amershi-et-al-2019}}. The team collected 168 recommendations from industry guidance, public articles and research, clustered them into 35 concepts and kept 20, dropping concepts that were too vague to design for (such as 'build trust'), too specific to one scenario or not specific to AI. An internal heuristic evaluation of 13 products cut the list to 18 and rewrote each as a short rule of action with no conjunctions, so an evaluator could tell whether it was applied or violated. Forty-nine HCI practitioners then used the guidelines to evaluate 20 popular products in 10 categories, and eleven experts reviewed the revised wording.",
        "The practitioner study is the main evidence, and it tests two things: whether each guideline is relevant across products and whether it is clear. Participants recorded 785 examples: 313 applications, 277 violations, 89 neutral and 106 'does not apply'. Every guideline was found applied or violated in every product category. Some were widely applied, such as making clear what the system can do; others were relevant but mostly violated, such as making clear how well the system works, explaining why it acted and providing global controls. Matching social norms and mitigating social biases were rated least clear, and evaluators disagreed about whether they applied, which the authors take as a sign that a diverse set of evaluators is needed to see these problems {{src:amershi-et-al-2019}}.",
        "The guidelines draw on two older traditions. One is **mixed-initiative interfaces**: Horvitz's 1999 principles for combining automated services with direct manipulation, such as letting people invoke services, scoping actions to inferred goals and confidence, and weighing the costs and benefits of acting under uncertainty. Eight of the eighteen guidelines map to those principles {{src:horvitz-1999}} {{src:amershi-et-al-2019}}. The other is **human factors research on automation**, which named the two ways reliance goes wrong: misuse, or over-reliance, which leads to monitoring failures and decision biases, and disuse, or neglect, commonly caused by false alarms {{src:parasuraman-riley-1997}}. Lee and See's review argued that trust guides reliance when a system is too complex to understand fully, and that design should aim at appropriate reliance {{src:lee-see-2004}}.",
        "Vendor guidance adds detail for particular products. Microsoft's HAX Toolkit presents the same eighteen guidelines with a design library and workbook {{src:hax-toolkit-guidelines}}. Google's guidebook treats trust as something calibrated throughout the product: explain what data the system uses, say when a lack of data means people should use their own judgment, and give reasons in high-stakes cases rather than only a result {{src:google-pair-guidebook}}. Apple's guidance for generative AI asks designers to keep people in control, communicate where AI is used, ask permission before irreversible tasks and let people refine or revert outputs {{src:apple-hig-generative-ai}}.",
      ],
      howItWorks: [
        "Setting expectations at first use (G1, G2) gives people a working model of what the feature can do and how often it errs, before they rely on it {{src:amershi-et-al-2019}}.",
        "Timing and relevance (G3, G4) decide whether help arrives when it is useful or as an interruption; they matter most for features that act without being asked {{src:amershi-et-al-2019}}.",
        "Cheap invocation, dismissal and correction (G7 to G9) lower the cost of an AI mistake, so an error costs a click rather than the task.",
        "Scoping when uncertain (G10) replaces a confident wrong action with a question or a choice, such as several suggestions instead of one automatic completion {{src:amershi-et-al-2019}}.",
        "Explanations (G11) let people check why the system acted, but they help only if people use them to verify; otherwise they can raise acceptance of wrong answers too {{src:bansal-et-al-2021}}.",
        "Over time (G12 to G18), memory, learning, cautious updates, feedback, visible consequences, global controls and change notices keep a changing system predictable enough to rely on {{src:amershi-et-al-2019}}.",
      ],
      implementation: [
        "Use the guidelines as an inspection checklist: the study used them in heuristic evaluations, assigning two or three evaluators to each product {{src:amershi-et-al-2019}}. Include evaluators from different backgrounds, because problems with social norms and bias were seen by some participants and not by others.",
        "State capability and error rate in the person's terms, at the moment it matters: 'Gets about 1 in 10 wrong' or 'May not recognise handwritten receipts', not a model accuracy figure. Say when missing data means people should use their own judgment {{src:google-pair-guidebook}}.",
        "Make dismissing or undoing an AI action as cheap as accepting it, and ask permission before anything irreversible {{src:apple-hig-generative-ai}}.",
        "In decision support where a wrong acceptance is costly, consider asking for the person's own judgment before showing the AI's, or showing the suggestion only on request. These designs reduced overreliance in one experiment, but people liked them least {{src:bucinca-malaya-gajos-2021}}.",
        "Judge an explanation by whether it makes checking the AI's answer easier. Explanations reduced overreliance in studies where they cut the cost of verification, and not where they did not {{src:vasconcelos-et-al-2023}}.",
        "Test with tasks where the AI is wrong, not only where it is right; a design can look excellent while the AI is correct and fail people the moment it errs {{src:bansal-et-al-2021}}.",
      ],
      scenarios: [
        "Illustrative scenario: an email product adds a feature that files receipts automatically. The team introduces it with a one-line statement of what it does and how often it errs (G1, G2), shows the first moves as suggestions with 'Move' and 'Dismiss' (G7, G8), puts 'Undo' and 'Why?' on every automatic move (G9, G11), and announces later extensions with a link to settings (G17, G18).",
        "Illustrative scenario: an insurer gives claims handlers an AI that recommends approve or refer. Reviews show handlers accept almost every recommendation, including wrong ones. The team trials a design in which the handler records a provisional decision before seeing the AI's, a cognitive forcing design of the kind that reduced overreliance in an experiment {{src:bucinca-malaya-gajos-2021}}, and measures accuracy on the cases the AI gets wrong, not only overall.",
        "Illustrative scenario: a writing assistant produces a confident paragraph with an invented fact. Guidelines for that moment point to correction and reversal: an easy way to revert or ask for an alternative, a note that outputs may contain errors, and feedback that does not require leaving the task {{src:apple-hig-generative-ai}} {{src:amershi-et-al-2019}}.",
      ],
    },
    advanced: {
      explanation: [
        "Why is AI hard to design for at all, when HCI routinely deals with complex technology? Yang and colleagues identify two sources of distinctive difficulty: uncertainty about what the AI is capable of, and the complexity of its outputs, which can range from simple to adaptive and complex. They describe four levels of AI system, each meeting a different subset of these challenges {{src:yang-et-al-2020}}. General guidelines help with what the levels share; they cannot settle what is specific to each. Amershi and colleagues say as much: their guidelines trade specialisation for generality, fit voice and sensor-based products less well, and may need domain-specific additions in high-risk areas such as semi-autonomous vehicles and medical systems {{src:amershi-et-al-2019}}.",
        "The strongest challenge to a simple reading of the guidelines concerns explanations. Guideline 11 asks systems to make clear why they acted, and participants found it widely violated {{src:amershi-et-al-2019}}. Yet in studies with 1,626 people working with an AI about as accurate as themselves, explanations did not improve team accuracy compared with simply showing the AI's confidence: they raised accuracy when the AI was right and lowered it when the AI was wrong, increasing acceptance regardless of correctness {{src:bansal-et-al-2021}}. Buçinca and colleagues argue, from dual-process theory, that people rarely engage analytically with each explanation and instead form general rules about when to follow the AI {{src:bucinca-malaya-gajos-2021}}. Vasconcelos and colleagues argue the choice is strategic: people weigh the cost of checking against the cost of relying, so an explanation reduces overreliance only when it makes checking cheap enough {{src:vasconcelos-et-al-2023}}.",
        "Trust can also fail the other way. Dietvorst and colleagues found that people who saw a forecasting algorithm make errors became less confident in it and less likely to choose it over an inferior human forecaster, even after seeing it outperform the human {{src:dietvorst-simmons-massey-2015}}. This is the disuse that human factors research described {{src:parasuraman-riley-1997}}. It is one reason to set expectations about errors before they happen, though those studies concerned forecasting choices, not interface design, and do not show that an up-front error statement prevents aversion.",
        "A last debate concerns control. Automation research describes levels from fully manual to fully automatic, applied separately to acquiring information, analysing it, choosing an action and carrying it out {{src:parasuraman-sheridan-wickens-2000}}. Shneiderman argues that a single scale wrongly implies that more automation must mean less human control, and proposes two separate dimensions, so that designs can aim for high automation and high control together while avoiding both excessive automation and excessive human control {{src:shneiderman-2020}}. The guidelines' emphasis on dismissal, correction and global controls fits that view, but neither framework tells a team where on the scales a given feature belongs.",
      ],
      evidence: [
        "The eighteen guidelines were validated for relevance and clarity, not for their effect on users: 49 practitioners applied them to 20 products and recorded 785 examples, and 11 experts reviewed the revised wording {{src:amershi-et-al-2019}}. Full text read.",
        "Explanations and team performance: studies with 1,626 participants on three tasks found complementary human-AI performance, but no improvement from explanations over displayed confidence {{src:bansal-et-al-2021}}. Abstract and introduction read.",
        "Cognitive forcing: an experiment with 199 participants found that forcing designs reduced overreliance compared with simple explanations, at a cost in subjective ratings, and helped people higher in Need for Cognition more {{src:bucinca-malaya-gajos-2021}}. Abstract, introduction and conditions read.",
        "Cost of verification: five studies with 731 participants found that task difficulty, explanation difficulty and reward affected overreliance {{src:vasconcelos-et-al-2023}}. Abstract and introduction read.",
        "Algorithm aversion: five studies found that seeing an algorithm err reduced its use even when it outperformed a human {{src:dietvorst-simmons-massey-2015}}. Abstract read.",
        "Reviews and frameworks from human factors define misuse and disuse {{src:parasuraman-riley-1997}}, appropriate reliance {{src:lee-see-2004}} and types and levels of automation {{src:parasuraman-sheridan-wickens-2000}}. Abstracts read.",
      ],
      debates: [
        "**Do explanations help?** In some studies they increase acceptance of wrong answers {{src:bansal-et-al-2021}}; in others, designed to cut the cost of checking, they reduce overreliance {{src:vasconcelos-et-al-2023}}. The answer appears to depend on the task and the explanation, not on whether one is present.",
        "**Friction or satisfaction?** The designs that most reduced overreliance were the least liked {{src:bucinca-malaya-gajos-2021}}. Products optimised for satisfaction may drift toward the designs that let errors through.",
        "**One scale or two?** Levels-of-automation models place automation and human control on one continuum {{src:parasuraman-sheridan-wickens-2000}}; Shneiderman argues for two independent dimensions {{src:shneiderman-2020}}.",
        "**General or domain-specific?** General guidelines cover many products but may miss what matters in voice, sensing or high-risk domains {{src:amershi-et-al-2019}} {{src:yang-et-al-2020}}.",
        "**Is ethics covered?** The authors state that the two guidelines on social norms and bias only begin to address fairness, and that a system can follow every guideline and still affect people's lives in consequential ways {{src:amershi-et-al-2019}}.",
      ],
      alternativeModels: [
        "**Mixed-initiative principles.** Horvitz's earlier principles for balancing automated action with direct manipulation, including deciding whether to act from the expected costs and benefits under uncertainty {{src:horvitz-1999}}.",
        "**Types and levels of automation.** A model for choosing how far to automate each of four functions, judged by consequences for human performance {{src:parasuraman-sheridan-wickens-2000}}.",
        "**Human-centred AI (two dimensions).** A framework that treats human control and computer automation as separate axes and aims for reliable, safe and trustworthy systems {{src:shneiderman-2020}}.",
        "**Vendor guidebooks.** Google's People + AI Guidebook and Apple's guidance for generative AI, organised around product moments and platform conventions {{src:google-pair-guidebook}} {{src:apple-hig-generative-ai}}.",
      ],
    },
  },

  origin: {
    contributors: ["Saleema Amershi", "Dan Weld", "Mihaela Vorvoreanu", "Adam Fourney", "Besmira Nushi", "Eric Horvitz", "Raja Parasuraman", "John D. Lee", "Katrina A. See", "Ben Shneiderman"],
    period: "1997 to the present",
    problem:
      "AI features make uncertain, changing and sometimes unpredictable inferences, which strain established usability principles such as consistency and error prevention. Recommendations for designing them were scattered across research communities and often appeared only in the discussion sections of papers {{src:amershi-et-al-2019}}.",
    narrative: [
      "Human factors researchers studying automation described how people misuse, disuse and abuse automated systems {{src:parasuraman-riley-1997}}, proposed types and levels of automation {{src:parasuraman-sheridan-wickens-2000}} and argued that design should aim at appropriate reliance {{src:lee-see-2004}}.",
      "In 1999 Eric Horvitz set out principles for mixed-initiative user interfaces, combining automated services with direct manipulation {{src:horvitz-1999}}.",
      "Twenty years later, Amershi and colleagues at Microsoft consolidated more than 150 recommendations into eighteen guidelines and tested them with practitioners, marking the anniversary of Horvitz's paper; eight of the eighteen map to his principles {{src:amershi-et-al-2019}}. Microsoft's HAX Toolkit presents the guidelines {{src:hax-toolkit-guidelines}}, and other companies publish their own guidebooks {{src:google-pair-guidebook}} {{src:apple-hig-generative-ai}}.",
      "From 2020, research on human-AI decision-making questioned whether explanations produce appropriate reliance {{src:bansal-et-al-2021}} {{src:bucinca-malaya-gajos-2021}} {{src:vasconcelos-et-al-2023}}, and Shneiderman proposed treating automation and human control as independent dimensions {{src:shneiderman-2020}}.",
    ],
    attributionNote:
      "Amershi et al. (2019) was read in full in the authors' copy. Bansal et al., Buçinca et al. and Vasconcelos et al. were read in their arXiv versions (abstract, introduction and, for Buçinca et al., the description of conditions), and Shneiderman in the arXiv draft. Horvitz (1999), Parasuraman and Riley, Parasuraman, Sheridan and Wickens, Lee and See, Dietvorst et al. and Yang et al. were read at abstract level only; Horvitz's principles are described as Amershi et al. summarise them. The Google guidebook was read in its explainability and trust chapter; the Apple and Microsoft pages were read on 2026-11-09.",
  },

  application: {
    summary: [
      "The guidelines are used in two ways: as a checklist for inspecting an existing AI feature, and as prompts when designing a new one, moment by moment. Research on reliance adds a test the checklist does not contain: what happens to people's decisions when the AI is wrong.",
    ],
    web: [
      "Recommendations, search and ranking: say what signals drive a recommendation where possible, and let people correct or hide items with visible effect on what comes next (G11, G15, G16) {{src:amershi-et-al-2019}}.",
      "Generative features: mark where AI is used, set expectations about errors, and let people refine, compare or revert outputs {{src:apple-hig-generative-ai}}.",
    ],
    mobile: [
      "Proactive suggestions and notifications: time them to the person's current task and environment (G3), and make them easy to ignore (G8) {{src:amershi-et-al-2019}}.",
    ],
    enterprise: [
      "Decision support for professionals: measure accuracy on the cases where the AI is wrong, and consider designs that ask for the professional's judgment first where errors are costly {{src:bucinca-malaya-gajos-2021}} {{src:bansal-et-al-2021}}.",
    ],
    services: [
      "Services that automate decisions about people: decide deliberately how far to automate each stage, from gathering information to acting on it, and keep a human route for correction {{src:parasuraman-sheridan-wickens-2000}} {{src:shneiderman-2020}}.",
    ],
    steps: [
      "List the moments of the AI feature: first encounter, each suggestion or action, each error, and each update.",
      "For each moment, check the guidelines that apply and record applications and violations, as in a heuristic evaluation.",
      "State capability and expected error in the person's terms, and make dismissal, correction and undo as cheap as acceptance.",
      "Test with cases where the AI is wrong and measure whether people catch the errors.",
      "Review the feature again whenever the model, its data or its capabilities change, and tell people what changed.",
    ],
  },

  whenToUse: [
    "Designing or reviewing any feature whose output comes from a model: recommendations, predictions, classification, generation or automated actions.",
    "Planning research on an AI feature, to decide which moments and failure cases to test.",
    "Inspecting a competitor's or your own AI product with a shared vocabulary for applications and violations.",
  ],
  whenNotToUse: [
    "As proof that an AI feature is safe, fair or trustworthy: the guidelines were validated for relevance and clarity, not for outcomes, and the authors state they only begin to touch fairness {{src:amershi-et-al-2019}}.",
    "As the only guidance for high-risk or regulated domains such as vehicles, surgery or finance, where the authors expect specialised guidelines to be needed {{src:amershi-et-al-2019}}.",
    "As a substitute for decisions made at the model level, such as when to act on an inference; the authors deliberately left out guidance that requires modelling decisions {{src:amershi-et-al-2019}}.",
  ],
  advantages: [
    "Gives teams a shared, checkable vocabulary: each guideline is a short rule of action that can be found applied or violated {{src:amershi-et-al-2019}}.",
    "Organised by moments in use, so it maps onto journeys and storyboards.",
    "Draws on two decades of HCI work and connects to human factors research on reliance {{src:horvitz-1999}} {{src:lee-see-2004}}.",
    "Points attention to the moments ordinary usability reviews tend to skip: errors and change over time.",
  ],
  limitations: [
    "Evidence for the set concerns relevance and clarity; no source read here shows that following the guidelines improves outcomes for users {{src:amershi-et-al-2019}}.",
    "Some guidelines are hard to observe in a single session, such as scoping services when in doubt and adapting cautiously {{src:amershi-et-al-2019}}.",
    "The guidelines on social norms and bias were rated least clear and depend on who evaluates {{src:amershi-et-al-2019}}.",
    "They can conflict: a system that learns continuously from behaviour may find it hard to convey the consequences of each action {{src:amershi-et-al-2019}}.",
    "Guideline 11 does not say what makes an explanation useful, and research shows explanations can increase acceptance of wrong answers {{src:bansal-et-al-2021}}.",
    "They were published in 2019, before today's generative AI products were common; vendor guidance for generative AI extends them but has not been evaluated in the same way.",
  ],
  misconceptions: [
    {
      myth: "Following the eighteen guidelines makes an AI feature trustworthy.",
      reality:
        "The study tested whether the guidelines were relevant and clear, not whether they produce trust or better decisions. The authors excluded 'build trust' as too vague and chose observable guidelines they expected to contribute to it {{src:amershi-et-al-2019}}.",
    },
    {
      myth: "The goal is to make people trust the AI as much as possible.",
      reality:
        "The goal is appropriate reliance: trust that matches the system's reliability {{src:lee-see-2004}}. Over-trust leads to misuse and under-trust to disuse {{src:parasuraman-riley-1997}}.",
    },
    {
      myth: "Adding explanations stops people from accepting wrong AI answers.",
      reality:
        "In several studies explanations increased acceptance whether the AI was right or wrong {{src:bansal-et-al-2021}} {{src:bucinca-malaya-gajos-2021}}. They reduced overreliance when they made verifying the answer cheaper {{src:vasconcelos-et-al-2023}}.",
    },
    {
      myth: "More automation always means less human control.",
      reality:
        "Shneiderman argues that automation and control are separate dimensions and that good designs can have high levels of both {{src:shneiderman-2020}}.",
    },
  ],

  relations: [
    { target: "human-computer-interaction", type: "derived-from", note: "The guidelines synthesise two decades of HCI research on intelligent and adaptive interfaces." },
    { target: "heuristic-evaluation", type: "applied-in", note: "The guidelines were tested in modified heuristic evaluations and work as an inspection checklist." },
    { target: "ai-trust", type: "related-to", note: "Calibrated trust, or appropriate reliance, is the goal the guidelines serve." },
    { target: "explainable-ai", type: "related-to", note: "Guideline 11 asks systems to make clear why they acted; research on explanations tests when that helps." },
    { target: "ai-ux", type: "related-to", note: "The guidelines are one of the main reference sets for designing AI features." },
    { target: "generative-ai-interfaces", type: "applied-in", note: "Generative products apply the same moments, with vendor guidance on outputs, refinement and reversal." },
    { target: "conversational-ux", type: "applied-in", note: "Conversational agents were among the products that motivated guidance on setting expectations." },
    { target: "user-control-and-freedom", type: "related-to", note: "Efficient dismissal, correction and global controls extend the usability heuristic to AI behaviour." },
    { target: "ethical-design", type: "complementary-to", note: "The guidelines on social norms and bias only begin to address the ethical questions an AI system raises." },
  ],

  exercises: [
    {
      id: "human-ai-interaction-ex-audit",
      kind: "critique",
      level: "beginner",
      title: "Audit one AI feature",
      prompt: [
        "Choose one AI feature you use: autocomplete, a recommendation row, photo grouping, a smart reply or a chat assistant.",
        "Use it for twenty minutes and look for one application and one violation of a guideline from each of the four groups: initially, during interaction, when wrong, over time.",
        "Note any guideline you could not assess in one session, and say why.",
      ],
      deliverable: "A four-row table with an application and a violation per group, each with a screenshot or a precise description.",
      criteria: [
        "Names the specific guideline for each example, not just the group",
        "Includes at least one example from an error the feature made",
        "Acknowledges guidelines that one session cannot reveal",
      ],
    },
    {
      id: "human-ai-interaction-ex-wrong",
      kind: "assignment",
      level: "intermediate",
      title: "Design for the wrong answer",
      prompt: [
        "Take an AI feature that makes a recommendation someone acts on, such as a suggested reply, a route or a classification. You may invent one, but say that it is invented.",
        "Sketch the screens for the moment the AI is wrong: how the person could notice, dismiss, correct or undo it, and find out why it happened.",
        "Write one test task in which the AI is wrong and describe how you would measure whether people catch the error.",
      ],
      deliverable: "Annotated sketches of the error moment and a one-paragraph test plan.",
      criteria: [
        "Correction or undo costs no more than acceptance",
        "Any explanation helps the person check the answer rather than only justifying it",
        "The test measures caught errors, not only satisfaction or overall accuracy",
      ],
    },
    {
      id: "human-ai-interaction-ex-reliance",
      kind: "reflection",
      level: "advanced",
      title: "Friction or reliance?",
      prompt: [
        "A team must choose between showing an AI's recommendation immediately and asking professionals for their own judgment first.",
        "Using the studies on explanations, cognitive forcing and the cost of verification, argue which design you would test first and what result would change your mind. Consider who benefits from each design and what the satisfaction findings imply for adoption.",
      ],
      criteria: [
        "Represents the studies accurately, including their limits",
        "Addresses both overreliance and the cost to user experience",
        "States a measurable result that would change the decision",
      ],
    },
  ],

  quiz: [
    {
      id: "human-ai-interaction-q-moments",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "In which group do Amershi and colleagues place 'Support efficient correction'?",
      options: [
        { text: "When wrong", correct: true, explanation: "Correction, dismissal, invocation, scoping when in doubt and explaining why the system acted are grouped under 'when wrong'." },
        { text: "Initially", correct: false, explanation: "The initial guidelines are about what the system can do and how well." },
        { text: "During interaction", correct: false, explanation: "That group covers timing, relevance, social norms and bias." },
        { text: "Over time", correct: false, explanation: "That group covers memory, learning, updates, feedback, controls and change notices." },
      ],
      explanation: "The four groups follow the moments of use: initially, during interaction, when wrong and over time.",
      revise: "human-ai-interaction",
    },
    {
      id: "human-ai-interaction-q-goal",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What is the aim of setting expectations about an AI's errors?",
      options: [
        { text: "To help people rely on the AI when it is right and override it when it is wrong", correct: true, explanation: "This is appropriate reliance, which depends on trust matching the system's reliability." },
        { text: "To make people trust the AI as much as possible", correct: false, explanation: "Too much trust leads to accepting errors; the aim is calibrated trust." },
        { text: "To discourage people from using the AI", correct: false, explanation: "Under-use throws away help that works; that failure is called disuse." },
        { text: "To meet a legal requirement", correct: false, explanation: "The guideline is a design recommendation, not a legal rule." },
      ],
      explanation: "Calibrated trust avoids both misuse and disuse.",
      revise: "human-ai-interaction",
    },
    {
      id: "human-ai-interaction-q-evidence",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What did the practitioner study of the eighteen guidelines test?",
      options: [
        { text: "Whether each guideline was relevant across products and clearly worded", correct: true, explanation: "Participants found applications and violations in 20 products and rated each guideline's clarity." },
        { text: "Whether products that follow the guidelines have more satisfied users", correct: false, explanation: "No user outcomes were measured." },
        { text: "Whether the guidelines reduce AI errors", correct: false, explanation: "The guidelines concern the interface, and the study did not measure error rates." },
        { text: "Whether users prefer AI to non-AI features", correct: false, explanation: "That was not a question in the study." },
      ],
      explanation: "The evidence supports relevance and clarity, not effectiveness.",
      revise: "human-ai-interaction",
    },
    {
      id: "human-ai-interaction-q-explanations",
      kind: "scenario",
      level: "intermediate",
      prompt: "A team adds explanations to an AI that is about as accurate as its users, expecting fewer wrong acceptances. What does Bansal and colleagues' research suggest?",
      options: [
        { text: "Explanations may raise acceptance whether the AI is right or wrong, giving little net gain over showing confidence", correct: true, explanation: "In their studies explanations raised accuracy when the AI was right and lowered it when the AI was wrong." },
        { text: "Explanations reliably eliminate wrong acceptances", correct: false, explanation: "The studies found the opposite pattern on wrong answers." },
        { text: "Explanations always reduce team accuracy", correct: false, explanation: "They helped on correct answers; the net effect was minimal." },
        { text: "Explanations only matter for voice interfaces", correct: false, explanation: "The tasks were text classification and logical reasoning." },
      ],
      explanation: "Test explanations on cases where the AI is wrong, and design them to make checking easier.",
      revise: "human-ai-interaction",
    },
    {
      id: "human-ai-interaction-q-control",
      kind: "critique",
      level: "advanced",
      prompt: "Which statement best represents Shneiderman's challenge to levels-of-automation models?",
      options: [
        { text: "Automation and human control are separate dimensions, so designs can aim for high levels of both", correct: true, explanation: "His framework separates the two axes and warns against excessive automation and excessive human control." },
        { text: "Full automation is always the safest design", correct: false, explanation: "He cites failures of excessive automation, such as the Boeing 737 MAX." },
        { text: "Human control should always be maximised", correct: false, explanation: "He also identifies dangers from excessive human control." },
        { text: "Automation should be avoided in AI products", correct: false, explanation: "The framework seeks high automation together with high control." },
      ],
      explanation: "A single scale implies a trade-off that the two-dimensional view rejects.",
      revise: "human-ai-interaction",
    },
  ],

  flashcards: [
    { id: "human-ai-interaction-fc-1", front: "The four groups of the eighteen guidelines", back: "Initially, during interaction, when wrong, over time (Amershi et al. 2019)." },
    { id: "human-ai-interaction-fc-2", front: "Misuse and disuse of automation", back: "Misuse is over-reliance, accepting automation when it is wrong; disuse is neglecting automation that would help (Parasuraman and Riley 1997)." },
    { id: "human-ai-interaction-fc-3", front: "Appropriate reliance", back: "Relying on automation when it is right and overriding it when it is wrong; the aim of calibrated trust (Lee and See 2004)." },
    { id: "human-ai-interaction-fc-4", front: "What the guidelines' evidence shows", back: "Relevance and clarity across 20 products, from 785 examples recorded by 49 practitioners; not effects on users." },
    { id: "human-ai-interaction-fc-5", front: "Cognitive forcing", back: "Designs that make people think before accepting AI advice, such as deciding before seeing it; they reduced overreliance but were least liked (Buçinca et al. 2021)." },
  ],

  references: [
    { source: "amershi-et-al-2019", role: "primary", note: "The eighteen guidelines, how they were derived and how they were evaluated; full text read." },
    { source: "hax-toolkit-guidelines", role: "standard", note: "Microsoft's published version of the guidelines; read 2026-11-09." },
    { source: "bansal-et-al-2021", role: "primary", note: "Explanations and complementary team performance; abstract and introduction read." },
    { source: "bucinca-malaya-gajos-2021", role: "primary", note: "Cognitive forcing and overreliance; abstract, introduction and conditions read." },
    { source: "vasconcelos-et-al-2023", role: "primary", note: "Cost of verification and overreliance; abstract and introduction read." },
    { source: "dietvorst-simmons-massey-2015", role: "primary", note: "Algorithm aversion; abstract read." },
    { source: "lee-see-2004", role: "explanatory", note: "Trust in automation and appropriate reliance; abstract read." },
    { source: "parasuraman-riley-1997", role: "explanatory", note: "Use, misuse, disuse and abuse of automation; abstract read." },
    { source: "parasuraman-sheridan-wickens-2000", role: "explanatory", note: "Types and levels of automation; abstract read." },
    { source: "yang-et-al-2020", role: "explanatory", note: "Why human-AI interaction is hard to design; abstract read." },
    { source: "shneiderman-2020", role: "explanatory", note: "Human-centred AI as two dimensions; arXiv draft read." },
    { source: "horvitz-1999", role: "further", note: "Principles of mixed-initiative interfaces; abstract read, principles as summarised by Amershi et al." },
    { source: "google-pair-guidebook", role: "further", note: "People + AI Guidebook; explainability and trust chapter read 2026-12-15." },
    { source: "apple-hig-generative-ai", role: "further", note: "Apple guidance for generative AI; read 2026-11-09." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The guideline set comes from a peer-reviewed paper that validated it for relevance and clarity through practitioner heuristic evaluations (49 practitioners, 20 products, 785 examples) and an expert review; it was not tested for effects on users' decisions or experience. The surrounding evidence on reliance is experimental (studies with 199, 731 and 1,626 participants on explanations and overreliance, and five studies on algorithm aversion) and rests on human factors reviews. Several of these were read at abstract or introduction level, as each reference notes. Vendor guidance is professional guidance and has not been evaluated in the same way.",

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
