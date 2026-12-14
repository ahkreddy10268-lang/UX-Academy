import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "parkinsons-law",
  slug: "parkinsons-law",
  title: "Parkinson's Law",
  alternateNames: ["Work expands to fill the time available", "Excess-time effect"],
  summary:
    "Work tends to stretch to fill the time allowed for it. Begun as satire, the maxim has partial support: extra time can carry over into slower later work, but time pressure helps only up to a point. In UX it argues for tasks that take no longer than users expect.",
  definition:
    "**Parkinson's law** is the maxim that work expands to fill the time available for its completion. The popular UX collection Laws of UX states it as 'any task will inflate until all of the available time is spent' and traces it to a humorous essay by C. Northcote Parkinson in The Economist in 1955 {{src:laws-of-ux}}. The maxim was satire about administrative organisations, not a research finding. Later studies tested parts of it: people given excess time for a task took longer on a similar task afterwards {{src:aronson-gerard-1966}}, the time allowed has been interpreted as a goal that sets the pace {{src:bryan-locke-1967}}, and field data show that workers speed up as load rises but that sustained overload slows them and lowers quality {{src:kc-terwiesch-2009}}.",
  primaryType: "rule-of-thumb",
  secondaryTypes: [],
  domain: "laws-effects",
  subcategory: "popular-ux-laws",
  tags: ["time", "deadlines", "task duration", "goal setting", "workload", "planning", "timeboxing", "forms"],
  difficulty: "beginner",
  disciplines: ["Organisational psychology", "Social psychology", "Operations management", "Project management"],
  learningObjectives: [
    "State Parkinson's law, where it came from and why it is a maxim rather than a law.",
    "Describe what experiments and field studies show about excess time, goals and workload.",
    "Apply the idea to the time a task takes users and to how design work is scheduled.",
    "Recognise the limits: tight deadlines can be missed or can harm quality.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "Give someone a week for a job that needs a day and the job often takes the week. **Parkinson's law** names this pattern: work tends to stretch until the time allowed is used up {{src:laws-of-ux}}.",
        "It started as a joke. C. Northcote Parkinson wrote it as the opening of a humorous essay about government offices {{src:laws-of-ux}}. Researchers later asked whether there was something real behind it, and found that the time people are given can change how long they take, even on the next task {{src:aronson-gerard-1966}}.",
        "In design, the idea is used in two ways. For **users**, a task should not take longer than they expect, and the interface can shorten it, for example by filling in what it already knows {{src:laws-of-ux}}. For **teams**, a clear and realistic time limit can keep work from drifting. Both uses have limits: squeezing time too hard causes mistakes.",
      ],
      analogy:
        "A gas spreads to fill its container. Parkinson's joke was that work behaves the same way with time: a bigger box of time gets filled, whatever the size of the job.",
      everydayExamples: [
        "An essay due in a month is often written in the last few days.",
        "A meeting booked for an hour usually lasts an hour, even when the agenda is short.",
        "A form that remembers your address takes seconds; one that makes you retype it takes minutes.",
      ],
      vocabulary: [
        { term: "Parkinson's law", meaning: "The maxim that work expands to fill the time available for its completion." },
        { term: "Excess-time effect", meaning: "The finding that people given more time than a task needs then take longer on a similar task." },
        { term: "Time allowed", meaning: "The duration set for a task, by a deadline, a schedule or the person's own expectation." },
        { term: "Workload", meaning: "How much work a person handles at once." },
        { term: "Planning fallacy", meaning: "The tendency to underestimate how long one's own tasks will take." },
      ],
    },
    intermediate: {
      explanation: [
        "**The original claim.** Parkinson's maxim was the first sentence of a humorous essay in The Economist (1955), reprinted in his book *Parkinson's Law: The Pursuit of Progress* (1958) and drawn from his experience of the British Civil Service {{src:laws-of-ux}}. It was satire about bureaucracies growing regardless of the work to be done, not a measured relationship.",
        "**The excess-time effect.** In a laboratory experiment, some participants were allowed too much time for a task and others the minimum; the abstract says the difference arose by accident. On a later, similar task done at their own pace, those who had had excess time took longer. The authors concluded that work not only expands to fill the time available but, once expanded, continues to require more time, and discussed the result in terms of learning and cognitive dissonance {{src:aronson-gerard-1966}}. A replication and extension followed {{src:aronson-landy-1967}}.",
        "**Time as a goal.** Bryan and Locke framed Parkinson's law as a goal-setting phenomenon {{src:bryan-locke-1967}}: the time allowed can work like a target that people pace themselves to. This reading moves the explanation away from laziness and toward the standard people are given.",
        "**Load and speed in the field.** Hospital data showed that workers speed up as load increases, but that long periods of overwork slow them down and are associated with lower quality of care {{src:kc-terwiesch-2009}}. Restaurant data showed that servers at low workload put more effort into selling as workload rose, at the cost of slower service, and worked faster only above a threshold {{src:tan-netessine-2014}}. Slack time is not simply wasted, and pressure is not simply good.",
        "**Planning and deadlines.** People underestimate how long their own tasks will take, because they focus on plans rather than past experience {{src:buehler-griffin-ross-1994}}. Project models that include Parkinson-type behaviour have been used to study how deadlines are set and what schedule information is released to subcontractors {{src:gutierrez-kouvelis-1991}}. A tight deadline can counter Parkinson's law, and the planning fallacy can make it unrealistic.",
      ],
      howItWorks: [
        "**The time allowed sets a pace.** When a duration is given, it can act as a goal or standard for how fast to work {{src:bryan-locke-1967}}.",
        "**Extra time can become a habit.** Having had excess time once, people may keep taking longer on similar work {{src:aronson-gerard-1966}}.",
        "**Load changes speed, up to a point.** Rising load speeds work up; sustained overload slows it and lowers quality {{src:kc-terwiesch-2009}}.",
        "**Estimates are optimistic.** Deadlines set from one's own estimate are often too short {{src:buehler-griffin-ross-1994}}.",
      ],
      implementation: [
        "**Know what users expect.** Measure how long a task takes now and how long users think it should take. Aim to bring the actual time down to, or below, that expectation {{src:laws-of-ux}}.",
        "**Remove work, not just time.** Prefill what the system already knows, use autofill-friendly fields and drop questions that are not needed {{src:laws-of-ux}}. Check that prefilled values are correct and easy to change.",
        "**Do not rush users with timers.** Countdown limits can cause errors and exclude people who need more time. Where a limit is needed for security, warn before it ends and let people extend it.",
        "**Timebox design work realistically.** Set limits on research, critique and exploration so they do not drift, but base them on how long similar work actually took, not on hopes {{src:buehler-griffin-ross-1994}}.",
        "**Watch for overload.** Shorter deadlines speed work up only to a point; beyond it, speed and quality both fall {{src:kc-terwiesch-2009}}.",
      ],
      scenarios: [
        "A checkout asks returning customers to retype their delivery address. The team prefills the saved address with an 'Edit' link, and the step shrinks from a form to a confirmation.",
        "A design critique booked for an hour regularly runs the full hour on minor points. The team splits it into two 25-minute blocks with set questions and finishes with time to spare.",
        "A manager halves every design estimate to 'beat Parkinson's law'. Work is rushed, defects increase and the saved time is spent on fixes. The team instead compares estimates with past projects.",
      ],
    },
    advanced: {
      explanation: [
        "**A maxim, several mechanisms.** The satirical original makes no testable prediction. The research that cites it isolates narrower effects: carry-over of excess time to later tasks {{src:aronson-gerard-1966}} {{src:aronson-landy-1967}}, pacing to an assigned time goal {{src:bryan-locke-1967}}, and speed that depends on workload {{src:kc-terwiesch-2009}} {{src:tan-netessine-2014}}. These are different claims and should not be merged into one law.",
        "**Effort is reallocated, not only stretched.** In the restaurant study, slack time went into sales effort rather than idleness, and the chain could have reduced staffing while increasing sales and lowering labour cost by the authors' estimates {{src:tan-netessine-2014}}. What looks like work expanding can be effort moving to other goals.",
        "**Two biases pulling in opposite directions.** Parkinson's law predicts that generous time is used up; the planning fallacy predicts that people allow too little time for their own tasks {{src:buehler-griffin-ross-1994}}. Project-scheduling models that include Parkinson-type behaviour treat deadline setting and information release as design choices {{src:gutierrez-kouvelis-1991}}.",
        "**What the UX literature claims.** Laws of UX recommends limiting the time a task takes to what users expect and using features such as autofill to keep tasks from inflating {{src:laws-of-ux}}. No cited study measures task inflation in interface use; the UX application is an analogy from organisational work, useful as a prompt to remove unnecessary steps.",
      ],
      evidence: [
        "Laboratory: participants given excess time on one task took more time on a similar self-paced task {{src:aronson-gerard-1966}}; a replication and extension was published the following year {{src:aronson-landy-1967}}.",
        "Interpretation: Parkinson's law framed as a goal-setting phenomenon {{src:bryan-locke-1967}}.",
        "Field, hospitals: workers sped up as load increased, but sustained overwork reduced the service rate and was associated with lower quality of care {{src:kc-terwiesch-2009}}.",
        "Field, restaurants: at low workload, rising load brought more sales effort and slower service; above a threshold, servers worked faster {{src:tan-netessine-2014}}.",
        "Planning: people underestimated their own completion times, focusing on plans rather than past experience {{src:buehler-griffin-ross-1994}}.",
      ],
      debates: [
        "**Laziness or goal-setting?** The time allowed may simply set the pace people aim for {{src:bryan-locke-1967}}, rather than revealing idleness.",
        "**Are tight deadlines a cure?** Load speeds work up, but overwork slows it and harms quality {{src:kc-terwiesch-2009}}; estimates are often too short already {{src:buehler-griffin-ross-1994}}.",
        "**Does it apply to users at all?** The evidence concerns people given a task and a time; transferring it to interface use is a practitioner analogy {{src:laws-of-ux}}.",
      ],
      alternativeModels: [
        "**Goal-setting:** the assigned time works as a target {{src:bryan-locke-1967}}.",
        "**Load-dependent service rates:** speed is a function of workload, with limits under sustained overload {{src:kc-terwiesch-2009}}.",
        "**Multitask effort allocation:** slack time is spent on other goals, such as selling {{src:tan-netessine-2014}}.",
      ],
    },
  },

  origin: {
    contributors: ["C. Northcote Parkinson"],
    period: "1955 (essay in The Economist); 1958 (book)",
    problem: "Parkinson satirised how administrative organisations grow and how work fills the time and staff available.",
    narrative: [
      "Parkinson opened a humorous essay in The Economist in 1955 with the claim that work expands to fill the time available; it was reprinted in *Parkinson's Law: The Pursuit of Progress* (1958) and drew on his experience of the British Civil Service {{src:laws-of-ux}}.",
      "Social psychologists tested a version of it in the laboratory and reported an excess-time effect that carried over to later tasks {{src:aronson-gerard-1966}} {{src:aronson-landy-1967}}; organisational psychologists framed it as goal-setting {{src:bryan-locke-1967}}.",
      "Operations research built it into project-scheduling models {{src:gutierrez-kouvelis-1991}}, and UX writing adopted it as advice about task duration {{src:laws-of-ux}}.",
    ],
    attributionNote: "The 1955 essay and the 1958 book were not read for this entry; the origin is described as Laws of UX reports it. Bryan and Locke 1967 and Aronson and Landy 1967 were not readable here and are cited only for their titles' claims.",
  },

  application: {
    summary: [
      "Parkinson's law is a prompt to keep tasks no longer than they need to be: for users, by removing steps and keeping duration within what they expect; for teams, by setting realistic time limits. It is not a licence for tight deadlines or countdown timers.",
    ],
    web: [
      "Forms and checkout: prefill known data and support browser autofill so tasks take less time than users expect {{src:laws-of-ux}}.",
      "Session time limits: warn before expiry and let people extend; time pressure is not a usability goal.",
    ],
    mobile: [
      "Use device capabilities such as saved addresses and one-time-code autofill to shorten tasks.",
    ],
    enterprise: [
      "Repetitive workflows: remember earlier entries and offer templates so routine tasks do not expand.",
    ],
    services: [
      "Service design and operations: workload affects both speed and quality; plan capacity for peaks rather than relying on pressure {{src:kc-terwiesch-2009}}.",
    ],
    steps: [
      "Measure how long the task takes now.",
      "Ask users how long they expect it to take.",
      "Remove or prefill steps until actual time is at or below expectation.",
      "For team work, set time limits from past durations, not hopes.",
      "Check quality and errors after shortening, not just speed.",
    ],
  },

  whenToUse: [
    "When reviewing flows that take longer than users expect.",
    "When deciding what to prefill, default or remove in a form.",
    "When planning timeboxes for research, critique or design sprints.",
  ],
  whenNotToUse: [
    "Do not use it to justify countdown timers or artificial urgency in interfaces.",
    "Do not use it to cut estimates arbitrarily; estimates are already often too short {{src:buehler-griffin-ross-1994}}.",
    "Do not cite it as a scientific law; it began as satire.",
  ],
  advantages: [
    "A memorable reminder that time allowed shapes time taken.",
    "Points to concrete fixes: prefill, autofill, fewer steps.",
    "Encourages explicit time limits in team processes.",
  ],
  limitations: [
    "The original is satire, not a finding {{src:laws-of-ux}}.",
    "Laboratory support comes from small, old experiments, read here at abstract or title level {{src:aronson-gerard-1966}} {{src:aronson-landy-1967}}.",
    "Time pressure helps only up to a point; overload lowers speed and quality {{src:kc-terwiesch-2009}}.",
    "No cited study measures task inflation among interface users.",
  ],
  misconceptions: [
    {
      myth: "Parkinson's law is a proven scientific law.",
      reality: "It began as the opening line of a humorous essay {{src:laws-of-ux}}; research supports narrower effects such as the excess-time effect {{src:aronson-gerard-1966}}.",
    },
    {
      myth: "The tighter the deadline, the better.",
      reality: "Workers speed up under load, but sustained overwork slows them and is associated with lower quality {{src:kc-terwiesch-2009}}.",
    },
    {
      myth: "Work expands because people are lazy.",
      reality: "The time allowed can act as a goal people pace themselves to {{src:bryan-locke-1967}}, and slack time can go into other useful effort {{src:tan-netessine-2014}}.",
    },
    {
      myth: "In UX it means giving users less time.",
      reality: "The UX advice is to make tasks take less time by removing work, for example with autofill {{src:laws-of-ux}}, not to impose time limits.",
    },
  ],

  relations: [
    { target: "goal-setting-theory", type: "related-to", note: "Parkinson's law has been framed as a goal-setting phenomenon: the time allowed works as a target." },
    { target: "doherty-threshold", type: "contrasts-with", note: "The Doherty threshold concerns how fast the system responds; Parkinson's law concerns how long people take on a task given the time allowed." },
    { target: "default-effect", type: "related-to", note: "Prefilling fields shortens tasks, but prefilled values tend to be kept, so they must be correct and easy to change." },
    { target: "flexibility-and-efficiency-of-use", type: "applied-in", note: "Accelerators, remembered entries and autofill shorten routine tasks, which is the UX remedy Parkinson's law points to." },
  ],

  exercises: [
    {
      id: "parkinsons-law-ex-form",
      kind: "assignment",
      level: "beginner",
      title: "Shorten a form",
      prompt: [
        "Pick a form you use, such as an account sign-up or checkout. Time yourself completing it, and note how long you expected it to take.",
        "List each field and mark it: needed, could be prefilled, could be autofilled by the browser, or could be removed. Estimate the time saved.",
      ],
      deliverable: "A field list with markings and a before-and-after time estimate.",
      criteria: ["Records expected and actual time", "Identifies prefill and autofill opportunities", "Removes only fields that are not needed", "Considers whether prefilled values are easy to change"],
    },
    {
      id: "parkinsons-law-ex-timebox",
      kind: "scenario",
      level: "intermediate",
      title: "Set a realistic timebox",
      prompt: [
        "Your team's discovery phases are planned for two weeks but always take four. A stakeholder suggests planning one week so that, by Parkinson's law, work will shrink to fit.",
        "Write a response that uses both Parkinson's law and the planning fallacy, and propose how to set the next timebox.",
      ],
      deliverable: "A short response and a proposed method for setting the timebox.",
      criteria: ["Explains why a shorter deadline may not shrink the work", "Uses past durations as a reference", "Defines what must be finished by the end", "Mentions the risk of overload"],
    },
    {
      id: "parkinsons-law-ex-critique",
      kind: "critique",
      level: "advanced",
      title: "Critique a countdown",
      prompt: [
        "A booking flow adds a 5-minute countdown 'to stop users dawdling, per Parkinson's law'.",
        "Critique this use of the law: what the evidence supports, what it does not, and what you would do instead.",
      ],
      deliverable: "A critique of half a page.",
      criteria: ["Notes that the law began as satire", "Distinguishes the UX advice (remove work) from time pressure", "Considers errors and users who need more time", "Proposes concrete alternatives"],
    },
  ],

  quiz: [
    {
      id: "parkinsons-law-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What does Parkinson's law state?",
      options: [
        { text: "Work expands to fill the time available for its completion.", correct: true, explanation: "That is the maxim." },
        { text: "Tasks always finish early when deadlines are tight.", correct: false, explanation: "Tight deadlines can be missed or harm quality." },
        { text: "System responses under 400 ms raise productivity.", correct: false, explanation: "That is the Doherty threshold." },
        { text: "A few causes produce most effects.", correct: false, explanation: "That is the Pareto principle." },
      ],
      explanation: "It is a maxim, not a measured law.",
    },
    {
      id: "parkinsons-law-q-excess",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "In Aronson and Gerard's experiment, what happened to participants who had been given excess time?",
      options: [
        { text: "They took longer on a later, similar self-paced task.", correct: true, explanation: "The excess time carried over." },
        { text: "They finished the next task faster.", correct: false, explanation: "The opposite was reported." },
        { text: "They refused the next task.", correct: false, explanation: "Not reported." },
        { text: "Their quality improved.", correct: false, explanation: "The abstract reports time taken, not quality." },
      ],
      explanation: "Once work has expanded, it can continue to require more time.",
    },
    {
      id: "parkinsons-law-q-overload",
      kind: "true-false",
      level: "intermediate",
      prompt: "True or false: field data show that the more load workers carry, the faster and better they work, without limit.",
      options: [
        { text: "True", correct: false, explanation: "Workers sped up as load rose, but sustained overwork slowed them and was associated with lower quality." },
        { text: "False", correct: true, explanation: "Acceleration under load was not sustainable." },
      ],
      explanation: "Pressure has limits.",
    },
    {
      id: "parkinsons-law-q-ux",
      kind: "critique",
      level: "advanced",
      prompt: "Which design response best reflects the UX reading of Parkinson's law?",
      options: [
        { text: "Prefill known details so the task takes less time than users expect.", correct: true, explanation: "The advice is to remove work, for example with autofill." },
        { text: "Add a countdown so users finish faster.", correct: false, explanation: "Time pressure causes errors and excludes people." },
        { text: "Give users more time so they feel relaxed.", correct: false, explanation: "The aim is shorter tasks, not longer limits." },
        { text: "Hide the progress indicator.", correct: false, explanation: "Unrelated." },
      ],
      explanation: "Shorten the task, not the user's allowance.",
    },
  ],

  flashcards: [
    { id: "parkinsons-law-fc-1", front: "Parkinson's law", back: "Work expands to fill the time available for its completion; first written as satire (The Economist, 1955)." },
    { id: "parkinsons-law-fc-2", front: "Excess-time effect (Aronson & Gerard 1966)", back: "People given excess time on one task took longer on a later, similar self-paced task." },
    { id: "parkinsons-law-fc-3", front: "Bryan & Locke 1967", back: "Framed Parkinson's law as a goal-setting phenomenon: the time allowed acts as a target." },
    { id: "parkinsons-law-fc-4", front: "Workload limits (KC & Terwiesch 2009)", back: "Workers speed up as load rises, but sustained overwork slows them and is associated with lower quality." },
    { id: "parkinsons-law-fc-5", front: "UX takeaway", back: "Keep task time at or below what users expect by removing work, such as with autofill; do not add time pressure." },
  ],

  references: [
    { source: "aronson-gerard-1966", role: "primary", note: "Excess-time effect; abstract read 2026-12-14." },
    { source: "aronson-landy-1967", role: "primary", note: "Replication and extension; not read, cited for its title's claim." },
    { source: "bryan-locke-1967", role: "primary", note: "Goal-setting interpretation; not read, cited for its title's thesis." },
    { source: "kc-terwiesch-2009", role: "primary", note: "Workload, speed and quality in hospitals; abstract read 2026-12-14." },
    { source: "tan-netessine-2014", role: "primary", note: "Workload and effort in restaurants; abstract read 2026-12-14." },
    { source: "buehler-griffin-ross-1994", role: "explanatory", note: "Planning fallacy; abstract read 2026-12-14." },
    { source: "gutierrez-kouvelis-1991", role: "explanatory", note: "Parkinson's law in project scheduling models; abstract read 2026-12-14." },
    { source: "laws-of-ux", role: "further", note: "Popular UX statement, origin and takeaways; page read 2026-12-14." },
  ],
  evidence: "practitioner-recommendation",
  evidenceNote:
    "Practitioner: the UX advice to keep task time within what users expect, for example with autofill, is a recommendation; no cited study measures task inflation among interface users. Qualified: a laboratory excess-time effect, a goal-setting interpretation, and field evidence that workload changes speed and quality within limits. The original is satire. Sources were read at abstract level, two only at title level.",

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
