import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "sunk-cost-effect",
  slug: "sunk-cost-effect",
  title: "Sunk Cost Effect",
  alternateNames: ["Sunk cost fallacy", "Concorde fallacy", "Throwing good money after bad"],
  summary:
    "Money, time or effort already spent can keep people going with a choice, though none of it can be recovered. A meta-analysis finds a moderate average effect, but it varies widely, some studies find little or none, and attending to past costs is sometimes reasonable.",
  definition:
    "The **sunk cost effect** is 'a greater tendency to continue an endeavor once an investment in money, effort, or time has been made', in Arkes and Blumer's definition as reported by Roth, Robbert and Straus {{src:arkes-blumer-1985}} {{src:roth-robbert-straus-2015}}. A sunk cost is one that has already been paid and cannot be recovered; standard decision theory says only future costs and benefits should count. The effect appears in two kinds of decision: using something already paid for, and continuing to fund a project already under way. The second overlaps with **escalation of commitment**, persisting with a failing course of action {{src:brockner-1992}}.",
  primaryType: "cognitive-bias",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "decision-biases",
  tags: ["sunk cost", "escalation of commitment", "mental accounting", "project decisions", "kill criteria", "subscriptions", "pricing", "cancellation"],
  difficulty: "intermediate",
  disciplines: ["Behavioural economics", "Judgement and decision making", "Organisational behaviour", "Information systems", "Product management"],
  learningObjectives: [
    "Define a sunk cost and the sunk cost effect, and distinguish utilization decisions from progress decisions.",
    "Summarise what the meta-analytic and field evidence shows, including where the effect is small or absent.",
    "Explain the main accounts: 'don't waste', self-justification, loss aversion, project completion and rational reasons.",
    "Apply the idea in product work: project kill criteria, usage analytics after payment and honest cancellation flows.",
  ],
  prerequisites: ["loss-aversion"],

  levels: {
    beginner: {
      explanation: [
        "Suppose you bought a theatre ticket. A friend then invites you to a dinner you would enjoy more, on the same evening. The ticket money is gone whether you go to the play or not. Still, many people go to the play because they paid for it. Roth, Robbert and Straus open their review with this kind of example {{src:roth-robbert-straus-2015}}.",
        "This is the **sunk cost effect**: past spending that cannot be recovered pulls later choices towards the option it was spent on. Economic theory says to compare only what each option will cost and give from now on {{src:roth-robbert-straus-2015}}.",
        "It also happens with projects. A team that has spent most of a budget is more willing to spend the rest, even after learning the project is unlikely to pay off. That pattern is called **escalation of commitment** {{src:brockner-1992}}.",
      ],
      analogy:
        "Money already spent is like water already poured on the ground. Whether you pour more depends on whether the plant still needs it, not on how much is already in the soil.",
      everydayExamples: [
        "Finishing a meal you no longer want because it was expensive.",
        "Going to a paid event in bad weather you would have stayed home for if the ticket had been free.",
        "Continuing a course or a long project mainly because so much has already gone into it.",
      ],
      vocabulary: [
        { term: "Sunk cost", meaning: "A cost already paid that cannot be recovered, whatever you decide next." },
        { term: "Sunk cost effect", meaning: "A greater tendency to continue with something once money, effort or time has been invested in it." },
        { term: "Utilization decision", meaning: "Whether, or how much, to use something already paid for." },
        { term: "Progress decision", meaning: "Whether to invest more in a project already under way to finish it." },
        { term: "Escalation of commitment", meaning: "Persisting with a failing course of action, often by adding resources." },
        { term: "Payment depreciation", meaning: "The pull of a past payment fades as time passes since paying." },
      ],
    },
    intermediate: {
      explanation: [
        "**Two kinds of decision.** Roth, Robbert and Straus separate two research streams that earlier work mixed. In a *utilization decision* someone has paid for a good and must choose whether, or how much, to use it, sometimes against a similar alternative that costs less or nothing. In a *progress decision* someone has invested in a project and, given new information, must decide whether to fund its completion; abandoning it loses everything already spent {{src:roth-robbert-straus-2015}}.",
        "**Classic studies.** As Roth and colleagues report, Arkes and Blumer asked participants to choose between two already-paid ski trips on the same weekend; despite a stated preference for the cheaper trip, the more expensive one was more often chosen {{src:roth-robbert-straus-2015}} {{src:arkes-blumer-1985}}. On the project side, Staw's study showed decision makers allocating additional resources to a project they had chosen {{src:staw-1976}} {{src:roth-robbert-straus-2015}}.",
        "**How large is it?** Across about a hundred effect sizes, the meta-analysis found a moderate average effect (Cohen's d about 0.50): about 0.58 for utilization decisions and 0.44 for progress decisions, a difference that was not statistically significant. Effect sizes varied far more than sampling error would explain {{src:roth-robbert-straus-2015}}.",
        "**What changes it.** In utilization decisions the effect was weaker the longer the gap between paying and deciding, and weaker in older samples; familiarity with economics made no significant difference. In progress decisions it was *stronger* when the time between linked decisions was long, and stronger in surveys and field studies than in hypothetical scenarios {{src:roth-robbert-straus-2015}}. Gourville and Soman call the fading pull of a past payment *payment depreciation* {{src:gourville-soman-1998}}.",
        "**Where it is small or absent.** In a laboratory treasure-hunt game with eleven treatment variations, Friedman and colleagues found a surprisingly small sunk-cost effect that was largely insensitive to the proposed psychological drivers {{src:friedman-et-al-2007}}. In a field experiment in Zambia, households that paid more for a water purification product were different households, a screening effect, but paying more did not consistently make people use it more {{src:ashraf-berry-shapiro-2010}}. Against these, Singapore car data showed slightly more driving when the sunk cost of buying a car was higher {{src:ho-png-reza-2018}}.",
      ],
      howItWorks: [
        "**'Don't waste.'** Arkes and Ayton propose that adults overgeneralise a useful rule against wasting resources to situations where the resource is already gone {{src:arkes-ayton-1999}}.",
        "**Self-justification.** Escalation is partly driven by unwillingness to admit that earlier resources were spent in vain {{src:brockner-1992}}.",
        "**Closeness to completion.** In project decisions, how near the project is to finishing may matter more than how much has been spent; studies that varied both found completion could dominate {{src:conlon-garland-1993}}.",
        "**Money is tracked more readily than time.** The effect was not found for past time investments unless they were expressed in money or made easier to account for {{src:soman-2001}}.",
      ],
      implementation: [
        "**Set kill criteria before starting.** For design and product projects, agree at the outset what evidence would stop or redirect the work, and review against it at fixed points. Software projects are prone to escalation, and the completion effect best distinguished projects that escalated {{src:keil-mann-rai-2000}}.",
        "**Frame continuation reviews around what is left.** Ask 'Given what we know now, would we start this remaining work today?' rather than 'How much have we spent?' This applies the normative rule the research uses as its benchmark {{src:roth-robbert-straus-2015}}.",
        "**Read post-payment usage carefully.** Usage that is high right after an annual payment and then falls may reflect payment depreciation, not changing satisfaction {{src:gourville-soman-1998}}. When people who paid more use more, check selection first: different people choose to pay more {{src:ashraf-berry-shapiro-2010}}.",
        "**Do not use sunk costs to block exit.** Cancellation screens that stress what users have already paid or put in ask them to weigh unrecoverable costs. Show what they keep, what they lose from now on and how to export their data.",
        "**Separate the choice from its sponsor where you can.** If self-justification drives escalation {{src:brockner-1992}}, a reviewer who did not start the project may judge its future more evenly. This is an extension of the theory, not a tested intervention in the cited sources.",
      ],
      scenarios: [
        "A redesign has taken six months and user testing now shows the new navigation performs worse than the old one. The lead argues that too much work has gone in to stop. The team reviews against the success criteria set at kick-off and asks what the remaining two months would buy compared with alternatives.",
        "Analytics show that customers on annual plans log in most in the month after paying, then less each month. The team had read the drop as falling satisfaction. Before acting, they compare it with monthly-plan users and with satisfaction surveys, since a fading pull of the payment would produce the same curve.",
        "A cancellation flow says 'You've already invested 120 hours in this workspace'. Retention rises slightly. A review replaces it with a summary of what the user keeps, an export button and an honest description of what stops working.",
      ],
    },
    advanced: {
      explanation: [
        "**What the meta-analysis can and cannot say.** Roth, Robbert and Straus conclude that positive average effects leave little doubt the effect exists, while noting that this runs counter to well-cited null findings in both decision types {{src:roth-robbert-straus-2015}} {{src:friedman-et-al-2007}} {{src:ashraf-berry-shapiro-2010}}. Their limitations matter: most studies used hypothetical scenarios, time delays were coded by judgement, and in progress decisions they cannot separate sunk costs from other drivers of escalation {{src:roth-robbert-straus-2015}}.",
        "**Sunk cost versus completion.** Many escalation studies vary how much has been spent and how near the project is to finishing at the same time. When the two were separated, completion information could dominate {{src:conlon-garland-1993}}, and in a survey of software projects the completion construct classified escalated projects best {{src:keil-mann-rai-2000}}. Some of what is called the sunk cost effect in project settings may be a goal-proximity effect.",
        "**When attending to sunk costs is reasonable.** McAfee, Mialon and Mialon argue that, once information, reputation and financial or time constraints are taken into account, conditioning behaviour on sunk costs is often rational {{src:mcafee-mialon-mialon-2010}}. A large past investment can signal that a project was judged promising; abandoning it can damage credibility; a depleted budget changes what is affordable. Calling every continuation a fallacy ignores these reasons.",
        "**Field evidence is thin and mixed.** One large field experiment found screening but no consistent sunk-cost effect {{src:ashraf-berry-shapiro-2010}}; car-usage data found a small effect, estimated at 5.6% more driving over the policy period {{src:ho-png-reza-2018}}. No cited source tests digital products directly; product applications here are reasoned extensions.",
      ],
      evidence: [
        "Meta-analysis: d = 0.496 across k = 100 effect sizes; 0.581 for utilization (k = 38) and 0.443 for progress decisions (k = 62), difference not significant; strong heterogeneity {{src:roth-robbert-straus-2015}}.",
        "Moderators: in utilization decisions the effect weakened with time since payment and with participant age; in progress decisions it strengthened with long delays and in survey and field designs {{src:roth-robbert-straus-2015}}.",
        "Payment depreciation: the sunk-cost impact of a prepayment fades as time passes {{src:gourville-soman-1998}}.",
        "Small or null effects: a laboratory search game {{src:friedman-et-al-2007}} and a field pricing experiment {{src:ashraf-berry-shapiro-2010}}.",
        "Field effect: an elasticity of driving with respect to sunk costs of 0.048 in Singapore car data {{src:ho-png-reza-2018}}.",
        "Time versus money: no effect for past time investments unless they are expressed in money or made easier to account for {{src:soman-2001}}.",
        "Projects: 30–40% of information-system projects in a professional survey showed some escalation, and escalated projects performed worse {{src:keil-mann-rai-2000}}.",
      ],
      debates: [
        "**Bias or reasonable response?** Rational accounts based on information, reputation and constraints compete with the bias interpretation {{src:mcafee-mialon-mialon-2010}} {{src:arkes-ayton-1999}}.",
        "**Sunk cost or completion?** In project decisions the effect of past spending may be confounded with closeness to finishing {{src:conlon-garland-1993}} {{src:keil-mann-rai-2000}}.",
        "**How strong outside the laboratory?** Scenario studies dominate the evidence; field results range from none to small {{src:roth-robbert-straus-2015}} {{src:ashraf-berry-shapiro-2010}} {{src:ho-png-reza-2018}}.",
      ],
      alternativeModels: [
        "**Overgeneralised 'don't waste' rule** {{src:arkes-ayton-1999}}.",
        "**Self-justification** of earlier decisions {{src:brockner-1992}}.",
        "**Project completion or goal proximity** rather than past spending {{src:conlon-garland-1993}}.",
        "**Rational conditioning on sunk costs** because of information, reputation or constraints {{src:mcafee-mialon-mialon-2010}}.",
        "**Mental accounting of costs and benefits,** with payments depreciating over time {{src:gourville-soman-1998}}.",
      ],
    },
  },

  origin: {
    contributors: ["Barry M. Staw", "Richard H. Thaler", "Hal R. Arkes", "Catherine Blumer", "Joel Brockner"],
    period: "1976 onward",
    problem: "Standard theory says past, unrecoverable costs should not affect current choices, yet people and organisations visibly continue projects and use purchases because of what they already spent.",
    narrative: [
      "Staw's 1976 study is described as pioneering work on escalating commitment to a chosen course of action {{src:staw-1976}} {{src:roth-robbert-straus-2015}}.",
      "Thaler referred to the influence of money already spent as the sunk-cost effect and argued that 'paying for the right to use a good or service will increase the rate at which the good will be utilized, ceteris paribus', as quoted by Roth and colleagues {{src:thaler-1980}} {{src:roth-robbert-straus-2015}}.",
      "Arkes and Blumer gave the broader definition covering money, effort and time {{src:arkes-blumer-1985}}; Arkes and Ayton later contrasted human sunk-cost behaviour with children and other animals {{src:arkes-ayton-1999}}.",
    ],
    attributionNote: "Staw 1976, Thaler 1980 and Arkes and Blumer 1985 were not read for this entry; their claims are cited as reported in Roth, Robbert and Straus 2015, which was read in full.",
  },

  application: {
    summary: [
      "In product work the sunk cost effect matters in two places: inside teams, where design and engineering projects can escalate, and in users' decisions about things they have paid for. The research supports caution about both, but the size of the effect varies, and continuing is sometimes the right call for reasons the research also describes.",
    ],
    web: [
      "Cancellation and downgrade flows: present what the user keeps and what changes from now on; offer export; do not foreground money or time already spent.",
      "Pricing analytics: test for screening before attributing higher usage among higher payers to sunk costs {{src:ashraf-berry-shapiro-2010}}.",
    ],
    mobile: [
      "Streaks and progress counters: they can encourage continued use, but a streak shown at the moment of leaving asks users to weigh effort already spent. Decide whether that serves the user.",
    ],
    enterprise: [
      "Software and design projects: set stage gates with pre-agreed criteria; escalation is common in information-system projects {{src:keil-mann-rai-2000}}.",
      "Tool decisions: compare keeping an incumbent tool with switching on future costs and benefits, while counting real constraints such as migration effort and contracts {{src:mcafee-mialon-mialon-2010}}.",
    ],
    services: [
      "Prepaid services: expect use to fall as the payment recedes, and design reminders and onboarding around the user's goals rather than the payment {{src:gourville-soman-1998}}.",
    ],
    steps: [
      "Name the decision: using something already paid for, or continuing a project.",
      "List only future costs and benefits for each option, including real constraints.",
      "Check whether completion, reputation or new information explains the pull to continue.",
      "For projects, compare against criteria agreed before the work started.",
      "In user-facing flows, show what changes from now on, not what has been spent.",
      "Measure informed choice and regret, not only retention, when past investment is visible in the design.",
    ],
  },

  whenToUse: [
    "When reviewing whether to continue, pivot or stop a design or product project.",
    "When interpreting usage after purchase, prepayment or price changes.",
    "When designing cancellation, downgrade and renewal flows.",
  ],
  whenNotToUse: [
    "Do not label every decision to continue a fallacy; information, reputation and constraints can make attending to sunk costs reasonable {{src:mcafee-mialon-mialon-2010}}.",
    "Do not attribute higher usage among higher payers to sunk costs without ruling out selection {{src:ashraf-berry-shapiro-2010}}.",
    "Do not use reminders of money or time already spent to discourage users from leaving.",
  ],
  advantages: [
    "Gives teams a concrete question for project reviews: would we start the remaining work today?",
    "Explains why usage often peaks right after payment and then declines.",
    "Separates two decision types that call for different checks.",
  ],
  limitations: [
    "Effect sizes vary widely, and most evidence comes from hypothetical scenarios {{src:roth-robbert-straus-2015}}.",
    "Some laboratory and field studies find small or no effects {{src:friedman-et-al-2007}} {{src:ashraf-berry-shapiro-2010}}.",
    "In project decisions sunk costs are hard to separate from completion and other escalation drivers {{src:conlon-garland-1993}} {{src:roth-robbert-straus-2015}}.",
    "No cited source tests digital products directly; product applications are reasoned extensions.",
    "Staw 1976, Thaler 1980 and Arkes and Blumer 1985 were not read; other sources except Roth et al. were read at abstract level.",
  ],
  misconceptions: [
    {
      myth: "Paying attention to past costs is always irrational.",
      reality: "Past investments can carry information, affect reputation or limit what is affordable, and in such cases conditioning on them can be rational {{src:mcafee-mialon-mialon-2010}}.",
    },
    {
      myth: "Knowing economics protects you from the sunk cost effect.",
      reality: "In the meta-analysis, familiarity with economic decision making did not significantly reduce the effect in either decision type {{src:roth-robbert-straus-2015}}.",
    },
    {
      myth: "If people who paid more use a product more, that proves the sunk cost effect.",
      reality: "Higher prices can select different buyers. A field experiment found important screening effects but no consistent sunk-cost effect on use {{src:ashraf-berry-shapiro-2010}}.",
    },
    {
      myth: "Time already spent works just like money already spent.",
      reality: "Past time investments did not produce the effect unless they were expressed in money or made easier to account for {{src:soman-2001}}.",
    },
  ],

  relations: [
    { target: "loss-aversion", type: "related-to", note: "Abandoning an investment can be coded as accepting a certain loss; prospect-theory reasoning is one account of the effect." },
    { target: "endowment-effect", type: "related-to", note: "Both were early examples of departures from standard consumer theory discussed by Thaler; the endowment effect concerns valuing what one owns, the sunk cost effect continuing because of what one spent." },
    { target: "status-quo-bias", type: "related-to", note: "Both favour continuing the current course; the sunk cost effect specifically ties persistence to past, unrecoverable investment." },
    { target: "goal-gradient-effect", type: "related-to", note: "Closeness to finishing can drive continued investment; in project studies completion may dominate the effect of sunk costs." },
  ],

  exercises: [
    {
      id: "sunk-cost-effect-ex-cancel",
      kind: "critique",
      level: "beginner",
      title: "Rewrite a cancellation screen",
      prompt: [
        "A cancellation screen reads: 'You've already paid for 11 months and spent 120 hours here. Are you sure you want to throw that away?'",
        "Identify which parts appeal to sunk costs and rewrite the screen so it helps the user decide on what happens from now on.",
      ],
      deliverable: "A short critique and a rewritten screen.",
      criteria: ["Identifies the appeals to unrecoverable costs", "States what the user keeps and loses from now on", "Offers export or a clear alternative"],
    },
    {
      id: "sunk-cost-effect-ex-review",
      kind: "scenario",
      level: "intermediate",
      title: "Run a continuation review",
      prompt: [
        "A feature has used 70% of its planned effort. New research suggests few users need it. Prepare a continuation review for the team.",
        "Separate sunk costs from future costs and benefits, note any reasonable reasons to continue (information, commitments, constraints) and propose a decision rule.",
      ],
      deliverable: "A one-page review with a recommendation.",
      criteria: ["Excludes unrecoverable costs from the comparison", "Considers completion and reasonable reasons to continue", "Proposes a clear criterion", "States what evidence would change the decision"],
    },
    {
      id: "sunk-cost-effect-ex-analytics",
      kind: "assignment",
      level: "advanced",
      title: "Untangle usage after payment",
      prompt: [
        "Customers on a higher-priced plan use the product more, and usage across all plans falls each month after billing. A stakeholder concludes that higher prices make people use the product more.",
        "Design an analysis or experiment that separates screening, payment depreciation and any sunk-cost effect, and say what each result would mean for pricing and onboarding.",
      ],
      deliverable: "An analysis plan with predicted patterns for each explanation.",
      criteria: ["Addresses selection of who pays more", "Accounts for time since payment", "Proposes a design that varies price independently of who chooses it", "Distinguishes evidence from extension"],
    },
  ],

  quiz: [
    {
      id: "sunk-cost-effect-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which choice shows the sunk cost effect?",
      options: [
        { text: "Going to a paid concert in a storm you would have skipped if the ticket had been free.", correct: true, explanation: "The unrecoverable ticket price is driving the choice." },
        { text: "Buying a concert ticket because friends are going.", correct: false, explanation: "That is social influence, not past spending." },
        { text: "Choosing the preselected seat.", correct: false, explanation: "That is a default effect." },
        { text: "Paying more for a ticket after seeing a high price first.", correct: false, explanation: "That is anchoring." },
      ],
      explanation: "The sunk cost effect is continuing because of what has already been spent and cannot be recovered.",
    },
    {
      id: "sunk-cost-effect-q-time",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "In the meta-analysis, how did time since payment relate to the effect in utilization decisions?",
      options: [
        { text: "The effect was weaker the longer the delay between paying and deciding.", correct: true, explanation: "This matches payment depreciation." },
        { text: "The effect grew stronger over time.", correct: false, explanation: "That pattern appeared for progress decisions, not utilization decisions." },
        { text: "Time made no difference.", correct: false, explanation: "Medium and long delays significantly reduced the effect." },
        { text: "The effect only appeared after a long delay.", correct: false, explanation: "It was strongest shortly after payment." },
      ],
      explanation: "For things already paid for, the pull of the payment fades with time.",
    },
    {
      id: "sunk-cost-effect-q-screening",
      kind: "scenario",
      level: "advanced",
      prompt: "Customers who paid a higher price use a product more. What should you rule out before attributing this to the sunk cost effect?",
      options: [
        { text: "That the higher price attracted different customers who would have used it more anyway.", correct: true, explanation: "Screening explained the price–use link in a field experiment where sunk-cost effects were not consistently found." },
        { text: "That the customers understand economics.", correct: false, explanation: "Familiarity with economics did not significantly change the effect in the meta-analysis." },
        { text: "That the product has a default setting.", correct: false, explanation: "Defaults are a separate mechanism." },
        { text: "Nothing; the link proves the effect.", correct: false, explanation: "Correlation between price and use can come from selection." },
      ],
      explanation: "Separate who pays from the effect of paying.",
    },
    {
      id: "sunk-cost-effect-q-rational",
      kind: "critique",
      level: "advanced",
      prompt: "A manager continues a late-stage project partly because cancelling would break commitments to a key client. A colleague calls this the sunk cost fallacy. What is the best response?",
      options: [
        { text: "Reputation and commitments are future consequences; weighing them can be rational, so the decision should be judged on those, not on spending alone.", correct: true, explanation: "Rational accounts point to information, reputation and constraints." },
        { text: "The colleague is right; any continuation of an expensive project is a fallacy.", correct: false, explanation: "That ignores reasons that concern the future." },
        { text: "Sunk costs should always decide project continuation.", correct: false, explanation: "Unrecoverable spending alone should not." },
        { text: "Escalation only happens in government projects.", correct: false, explanation: "Escalation is common in information-system projects too." },
      ],
      explanation: "Ask what the continuation buys from now on, including commitments and reputation.",
    },
  ],

  flashcards: [
    { id: "sunk-cost-effect-fc-1", front: "Sunk cost effect", back: "A greater tendency to continue an endeavour once money, effort or time has been invested in it, although that investment cannot be recovered." },
    { id: "sunk-cost-effect-fc-2", front: "Utilization versus progress decisions", back: "Using something already paid for, versus investing more to finish a project already under way." },
    { id: "sunk-cost-effect-fc-3", front: "Roth, Robbert & Straus 2015", back: "Meta-analysis of about 100 effect sizes: moderate average effect (d ≈ 0.50), highly variable; weakens with time in utilization decisions." },
    { id: "sunk-cost-effect-fc-4", front: "Payment depreciation", back: "The pull of a prepayment on consumption fades as time passes since paying (Gourville & Soman 1998)." },
    { id: "sunk-cost-effect-fc-5", front: "Screening versus sunk cost", back: "Higher prices can attract different buyers; in a Zambian field experiment this explained the price–use link, not sunk costs." },
  ],

  references: [
    { source: "roth-robbert-straus-2015", role: "primary", note: "Meta-analysis; full text read 2026-12-14 (open-access copy)." },
    { source: "arkes-blumer-1985", role: "primary", note: "Definition and ski-trip study; not read, cited as reported by Roth et al. 2015." },
    { source: "staw-1976", role: "primary", note: "Escalation of commitment; not read, cited for origin as described by Roth et al. 2015." },
    { source: "thaler-1980", role: "primary", note: "Naming and utilisation quote; not read, cited as quoted by Roth et al. 2015." },
    { source: "arkes-ayton-1999", role: "explanatory", note: "'Don't waste' overgeneralisation; abstract read 2026-12-14." },
    { source: "brockner-1992", role: "explanatory", note: "Self-justification account of escalation; abstract read 2026-12-14." },
    { source: "conlon-garland-1993", role: "primary", note: "Completion versus sunk cost; abstract read 2026-12-14." },
    { source: "gourville-soman-1998", role: "primary", note: "Payment depreciation; abstract read 2026-12-14." },
    { source: "soman-2001", role: "primary", note: "Sunk time costs; abstract read 2026-12-14." },
    { source: "friedman-et-al-2007", role: "primary", note: "Small laboratory effect; abstract read 2026-12-14." },
    { source: "ashraf-berry-shapiro-2010", role: "primary", note: "Field experiment: screening, no consistent sunk-cost effect; abstract read 2026-12-14." },
    { source: "ho-png-reza-2018", role: "primary", note: "Field evidence from car usage; abstract read 2026-12-14." },
    { source: "mcafee-mialon-mialon-2010", role: "explanatory", note: "Critique: rational reasons to condition on sunk costs; abstract read 2026-12-14." },
    { source: "keil-mann-rai-2000", role: "primary", note: "Escalation in software projects; abstract read 2026-12-14." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "Established: a meta-analysis finds a moderate average sunk cost effect in both utilization and progress decisions, weakening with time since payment for things already paid for. Qualified: effects are highly heterogeneous, most evidence comes from hypothetical scenarios, and in projects sunk costs are confounded with completion. Contested: some laboratory and field studies find small or no effects, and rational accounts argue that attending to sunk costs is often reasonable. Limited: no cited source tests digital products; the founding studies were not read and are cited through the meta-analysis.",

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
