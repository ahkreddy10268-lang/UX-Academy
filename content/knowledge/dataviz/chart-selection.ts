import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "chart-selection",
  slug: "chart-selection",
  title: "Chart Selection",
  alternateNames: ["Choosing a chart type", "Chart choosing", "Picking the right chart"],
  summary:
    "Choosing a chart by the question the reader must answer: name the task and the relationship in the data, then pick the form that makes that judgment easiest and most accurate. No chart type is best for every task.",
  definition:
    "**Chart selection** is the technique of choosing a chart form for a specific reader and question. It works from two things: the **task** the reader has to perform, such as finding the largest value, seeing a trend or judging whether two measures are related, and the **relationship in the data** to show, such as ranking, change over time, distribution or correlation {{src:ft-visual-vocabulary}} {{src:nng-choosing-chart-types}}. Experiments show that the effectiveness of a chart type varies with the task {{src:saket-endert-demiralp-2019}}, so the choice is a match between question and form rather than a ranking of charts.",
  primaryType: "technique",
  secondaryTypes: [],
  domain: "dataviz",
  subcategory: "dataviz-practice",
  tags: ["chart types", "bar charts", "line charts", "scatterplots", "histograms", "pie charts", "tables", "visualisation tasks", "chart chooser"],
  difficulty: "beginner",
  disciplines: ["Data visualisation", "UX research", "Product analytics", "Data journalism"],
  learningObjectives: [
    "State the reader's question and the data relationship before choosing a chart, and say why the goal comes first.",
    "Match common tasks (compare, rank, trend, relationship, distribution, exact lookup) to chart forms, citing the evidence for each match.",
    "Explain why no chart type is best for every task, using the task-based effectiveness results.",
    "Critique a chart chooser or a recommendation tool: what it encodes, what it leaves out, and when to override it.",
  ],
  prerequisites: ["graphical-perception"],

  levels: {
    beginner: {
      explanation: [
        "Before choosing a chart, decide what you want the reader to see and do. Nielsen Norman Group's advice for UX data starts from one question: what point are you making, and what should the audience understand or act on {{src:nng-choosing-chart-types}}?",
        "Then name the **relationship** in the data. The Financial Times' Visual Vocabulary sorts charts by nine of them: deviation from a reference, correlation, ranking, distribution, change over time, magnitude, part-to-whole, spatial pattern and flow {{src:ft-visual-vocabulary}}. Once you know which one you are showing, the choice narrows to a few forms.",
        "For most everyday questions a few basic forms do the work. Bars compare amounts and, when sorted, show rank. Lines show change over time. Scatterplots show whether two measures move together. Histograms show how values are spread {{src:ft-visual-vocabulary}} {{src:nng-choosing-chart-types}}. When the reader needs exact numbers rather than a pattern, a table may serve better than any chart {{src:cleveland-mcgill-1984}}.",
      ],
      analogy:
        "Choosing a chart is like choosing a map. A road map, a metro map and a terrain map can show the same city, and each is right for a different trip. Asking 'which map is best?' has no answer until you say where you are going.",
      everydayExamples: [
        "A weather app shows the week's temperatures as a line, so you see the trend at a glance.",
        "A league table lists teams in order of points: a ranking read top to bottom.",
        "A bank statement lists exact amounts in a table, because you need the numbers, not a pattern.",
      ],
      vocabulary: [
        { term: "Task", meaning: "What the reader has to do with the chart, such as find a value, compare two values or spot a trend." },
        { term: "Relationship", meaning: "The kind of pattern in the data the chart should show, such as ranking, change over time or correlation." },
        { term: "Explanatory chart", meaning: "A chart made to communicate a finding to others, as opposed to one made while exploring data." },
        { term: "Histogram", meaning: "A chart of how often values fall into ranges, showing the shape of a distribution." },
        { term: "Diverging bar chart", meaning: "A bar chart whose bars run either side of a reference value, such as zero or a target." },
      ],
    },
    intermediate: {
      explanation: [
        "Research supports matching chart to task rather than ranking charts in general. Saket, Endert and Demiralp asked 180 crowdsourced participants to perform Amar, Eagan and Stasko's ten low-level analysis tasks (retrieve value, filter, compute derived value, find extremum, order, determine range, characterise distribution, find anomalies, find clusters, correlate) with five chart types: table, line, bar, scatterplot and pie {{src:saket-endert-demiralp-2019}} {{src:amar-eagan-stasko-2005}}. Averaged over everything, bar charts were fastest and most accurate and line charts least; but line charts were significantly more accurate than the others for correlation and distribution tasks, and pie charts were as effective as the others for clusters, extremes, filtering, retrieving values and ranges while doing poorly on correlation and distribution {{src:saket-endert-demiralp-2019}}.",
        "Their guidelines from those results: use bar charts to find clusters, line charts or scatterplots to find correlations, scatterplots to find anomalies; avoid line charts when readers must read off one value precisely; avoid tables and pies for correlation tasks {{src:saket-endert-demiralp-2019}}. The authors stress that the results hold for the charts, tasks and small datasets tested, and that the charts were static.",
        "Bars and lines also carry meaning of their own. Zacks and Tversky found that people associate bars with discrete comparisons between points and lines with trends, both when reading graphs and when drawing them; they suggest bars suit point estimates because bars are separate objects, and lines suit trends because a line connects points and shows slope {{src:zacks-tversky-1999}}. A line drawn between categories that have no order can therefore suggest a trend that does not exist.",
        "Precision sits underneath these choices. Values on a common scale are judged more accurately than angles, areas or shades {{src:cleveland-mcgill-1984}}, which is why practitioner guides default to bars, lines and scatterplots and treat pies, bubbles, stacked areas and similar forms as harder to read, worth using only when they add something a basic chart cannot {{src:nng-choosing-chart-types}}.",
      ],
      howItWorks: [
        "Write the point the chart must make and the action you want from the reader {{src:nng-choosing-chart-types}}.",
        "Name the task the reader will perform, such as find the largest, see the trend, judge a relationship or look up a value {{src:amar-eagan-stasko-2005}}.",
        "Name the relationship in the data: ranking, change over time, correlation, distribution, deviation, magnitude, part-to-whole, spatial or flow {{src:ft-visual-vocabulary}}.",
        "Choose a form that puts the main comparison on a common scale and suits the task: bars for comparing and ranking, lines for trends, scatterplots for relationships and anomalies, histograms for distributions, a table for exact values {{src:saket-endert-demiralp-2019}} {{src:cleveland-mcgill-1984}}.",
        "Arrange it for the comparison: put the things to be compared next to each other, sort bars when order matters, start bar axes at zero {{src:nng-choosing-chart-types}} {{src:ft-visual-vocabulary}}.",
        "Check it with someone who has not seen the data: can they answer the question from the chart?",
      ],
      implementation: [
        "Group bars by the comparison that matters. In NN/g's example, a before-and-after redesign result for two user groups reads better grouped by user group, so each before bar sits beside its after bar; charting the difference directly can be simpler still {{src:nng-choosing-chart-types}}.",
        "Use horizontal bars when labels are long, such as task descriptions, so they need not be abbreviated or rotated {{src:nng-choosing-chart-types}}.",
        "Replace stacked bars with separate bar charts when readers must compare the middle segments; only the segment on the baseline is easy to compare {{src:nng-choosing-chart-types}} {{src:talbot-setlur-anand-2014}}.",
        "Use a line only where the horizontal axis has an order, usually time, and add markers where data was actually collected {{src:nng-choosing-chart-types}} {{src:ft-visual-vocabulary}}.",
        "For part-to-whole data where only the sizes of the parts matter, consider a plain bar chart instead of a pie or stacked bar {{src:ft-visual-vocabulary}}.",
        "Use a map only when location or geographic pattern matters more to the reader than anything else {{src:ft-visual-vocabulary}}.",
      ],
      scenarios: [
        "Illustrative scenario: a researcher reports task success for six usability tasks. The point is that one task is far below the others. A horizontal bar chart, sorted, with the full task names as labels and the weak task highlighted, makes the point at a glance; a pie of success rates would not, because the rates are not parts of one whole.",
        "Illustrative scenario: a product team wants to show weekly active users over a year. The reader's task is to see the trend and any drop. A line with markers for each week suits it; a bar for every week would also work but invites comparing individual weeks.",
        "Illustrative scenario: an analyst wants to know whether session length relates to conversion across 200 accounts. A scatterplot with one dot per account shows the relationship and any outliers; a table of 200 rows would hide both.",
      ],
    },
    advanced: {
      explanation: [
        "Chart selection depends on describing tasks well, and task description is an active research area. Amar, Eagan and Stasko's ten low-level tasks were derived from nearly 200 questions people asked of five datasets {{src:amar-eagan-stasko-2005}}. Brehmer and Munzner proposed a multi-level typology that separates why a task is performed from how and on what, so that a domain question can be translated into abstract tasks before a design is chosen {{src:brehmer-munzner-2013}}. The finer the task description, the more precisely a chart can be matched to it.",
        "Effectiveness depends on data as well as task. Kim and Heer found that the best encoding changed with the task and with the distribution and number of categories in the data; a coloured scatterplot that worked for comparing individual points did poorly for summary judgments as categories increased {{src:kim-heer-2018}}. A chart chosen for a small, tidy sample may stop working when the real data arrives.",
        "Tools have tried to automate the choice. Mackinlay's APT encoded expressiveness and effectiveness criteria to generate designs {{src:mackinlay-1986}}. Show Me brought automatic selection of mark types into Tableau, with an emphasis on supporting the flow of analysis {{src:mackinlay-hanrahan-stolte-2007}}. Voyager let analysts browse recommended charts chosen by statistical and perceptual measures, and in a comparison helped them explore more of the data {{src:wongsuphasawat-et-al-2016}}. Draco formalised design knowledge as constraints whose weights can be learned from perception experiments {{src:moritz-et-al-2019}}, and Saket and colleagues trained a decision tree on their own results to drive a prototype recommender {{src:saket-endert-demiralp-2019}}.",
        "Recommenders are only as good as the knowledge and tasks they encode. They can say which form is perceptually efficient for a data type; they cannot know the point the author wants to make, the audience's familiarity with a form, or the decision the chart supports. Saket and colleagues found that participants' preferences did not always match their accuracy, and some named familiarity as a reason for their choice {{src:saket-endert-demiralp-2019}}.",
      ],
      evidence: [
        "A crowdsourced experiment with 180 participants compared five chart types across ten tasks and found effectiveness varied significantly by task {{src:saket-endert-demiralp-2019}}. Preprint read.",
        "Three experiments, on comprehension and production, supported the association of bars with discrete comparisons and lines with trends {{src:zacks-tversky-1999}}. Abstract only.",
        "Encoding effectiveness also varied with data distribution and number of categories {{src:kim-heer-2018}}. Abstract only.",
        "The precision ordering behind 'prefer a common scale' comes from Cleveland and McGill's experiments and later replications {{src:cleveland-mcgill-1984}} {{src:heer-bostock-2010}}.",
        "The practitioner choosers cited here are expert guidance, not studies {{src:ft-visual-vocabulary}} {{src:nng-choosing-chart-types}}.",
      ],
      debates: [
        "**Pie charts.** Practitioner guides discourage them for comparing segments {{src:ft-visual-vocabulary}} {{src:nng-choosing-chart-types}}. Experiments give a more mixed picture: pies did as well as other charts on several tasks and poorly on correlation and distribution {{src:saket-endert-demiralp-2019}}, and an earlier series of studies found little to choose between pies and bars for proportions {{src:spence-lewandowsky-1991}}. The task decides.",
        "**Chart choosers versus task analysis.** A chooser organised by data relationship is quick to use, but the same data can serve different tasks. A task typology asks a prior question, what the reader is trying to do {{src:brehmer-munzner-2013}}, and the experimental results are organised by task {{src:saket-endert-demiralp-2019}}.",
        "**Automation.** Recommenders speed up exploration {{src:wongsuphasawat-et-al-2016}}, but an explanatory chart for stakeholders is chosen for a message, which no recommender in these sources takes as input.",
      ],
    },
  },

  application: {
    summary: [
      "Chart selection is a short, repeatable routine: point, task, relationship, form, arrangement, check. It applies to research reports, product analytics, dashboards and in-product charts alike.",
    ],
    web: [
      "Analytics and reporting pages: use sorted bars for rankings, lines for time series and scatterplots for relationships; reserve pies and stacked forms for cases where they add something a basic chart cannot {{src:nng-choosing-chart-types}}.",
      "Editorial and marketing pages: name the relationship the story is about before choosing a form {{src:ft-visual-vocabulary}}.",
    ],
    mobile: [
      "On narrow screens, horizontal bars keep long labels readable without rotating them {{src:nng-choosing-chart-types}}, and a single series per chart avoids crowded legends.",
    ],
    enterprise: [
      "Dashboards serve many questions at once. List the questions users bring, choose a form for each, and resist one chart type for every tile; effectiveness varies by task {{src:saket-endert-demiralp-2019}}.",
    ],
    services: [
      "Academy interpretation: a service report to customers, such as an energy statement, should match its chart to the one question customers ask most, for example 'am I using more than last year?', which is a comparison of two values on a common scale.",
    ],
    steps: [
      "Write the point the chart must make and the action you want from the reader.",
      "Name the reader's task: find a value, compare, rank, see a trend, judge a relationship, see a distribution.",
      "Name the relationship in the data, using a chooser such as the FT Visual Vocabulary as a checklist.",
      "Pick the simplest form that puts the key comparison on a common scale; use a table if exact values are the point.",
      "Arrange the chart for the comparison: adjacency, sorting, zero baselines, markers, direct labels.",
      "Test it: show it to someone unfamiliar with the data and ask the question it is meant to answer.",
    ],
  },

  whenToUse: [
    "Before making any chart for a report, presentation, dashboard or product screen.",
    "When reviewing a chart that readers misread or ignore, to check whether its form fits their task.",
    "When choosing defaults for a charting component or a reporting tool.",
  ],
  whenNotToUse: [
    "As a substitute for deciding what the chart should say: a chooser cannot pick the message.",
    "As a fixed lookup table that overrides evidence from your own readers; results hold for the tasks and data tested {{src:saket-endert-demiralp-2019}}.",
    "When readers need exact figures for a few values: a table or a plain statement of the numbers may be better than any chart {{src:cleveland-mcgill-1984}}.",
  ],
  advantages: [
    "Ties every chart to a question, which makes charts easier to critique and defend.",
    "Draws on experimental evidence about which forms suit which tasks {{src:saket-endert-demiralp-2019}} {{src:zacks-tversky-1999}}.",
    "Quick to apply with a chooser such as the FT Visual Vocabulary, and easy to teach {{src:ft-visual-vocabulary}}.",
  ],
  limitations: [
    "The experimental evidence covers small, static charts and a limited set of chart types and tasks {{src:saket-endert-demiralp-2019}}.",
    "Effectiveness also depends on the data's distribution and size, which a chooser organised by relationship does not capture {{src:kim-heer-2018}}.",
    "Choosers and recommenders do not account for the audience's familiarity with a form or for the decision the chart serves.",
    "Several sources here were read at abstract level only, so their effect sizes are not reported.",
  ],
  misconceptions: [
    {
      myth: "There is one best chart type.",
      reality:
        "Effectiveness varies significantly with the task: bar charts did best on average in one study, but line charts were more accurate for correlation and distribution tasks {{src:saket-endert-demiralp-2019}}.",
    },
    {
      myth: "A chart chooser tells you which chart to use.",
      reality:
        "A chooser narrows the options once you know the relationship to show {{src:ft-visual-vocabulary}}. You still have to decide the point, the reader's task and the arrangement {{src:nng-choosing-chart-types}}.",
    },
    {
      myth: "Lines and bars are interchangeable.",
      reality:
        "People read bars as discrete comparisons and lines as trends {{src:zacks-tversky-1999}}, so a line across unordered categories can suggest a trend that is not there.",
    },
    {
      myth: "Pie charts are never appropriate.",
      reality:
        "They performed poorly on correlation and distribution tasks but as well as other charts on several others {{src:saket-endert-demiralp-2019}}. Guides advise caution because segment sizes are hard to compare accurately {{src:ft-visual-vocabulary}}.",
    },
  ],

  relations: [
    { target: "graphical-perception", type: "derived-from", note: "Chart selection applies the accuracy ordering of graphical perception: put the main comparison on the most accurately judged encoding." },
    { target: "visual-encoding", type: "related-to", note: "Choosing a chart is largely choosing which visual properties encode which data fields." },
    { target: "data-tables", type: "complementary-to", note: "When readers need exact values rather than a pattern, a table can be the right choice." },
    { target: "small-multiples", type: "related-to", note: "Small multiples are often the better choice than one crowded chart, for example instead of stacked bars." },
    { target: "dashboard-design", type: "applied-in", note: "Dashboards combine many chart choices, each of which should match the question it answers." },
  ],

  exercises: [
    {
      id: "chart-selection-ex-question-first",
      kind: "assignment",
      level: "beginner",
      title: "Question first",
      prompt: [
        "Take any small dataset you have, such as task success rates from a study or monthly sign-ups, or invent one and say so.",
        "Write three different questions a reader could ask of it (for example: which is largest, how did it change, are these two measures related).",
        "For each question, choose a chart form and write one sentence on why it suits that question.",
      ],
      deliverable: "Three questions, three chart choices, three one-sentence reasons.",
      criteria: [
        "Each chart is chosen for the question, not for the data alone",
        "Uses a line only for ordered data such as time",
        "Names a table where exact values are the point",
      ],
    },
    {
      id: "chart-selection-ex-redesign",
      kind: "critique",
      level: "intermediate",
      title: "Fix the form",
      prompt: [
        "Find a chart in a report or product that uses a pie, a stacked bar or a line across unordered categories.",
        "State the question it seems meant to answer and the task readers must perform. Explain, using the sources, whether the form fits that task. If not, sketch a redesign and say what it gains and what it loses.",
      ],
      deliverable: "The original, a short analysis and a redesign sketch.",
      criteria: [
        "Identifies the reader's task explicitly",
        "Cites evidence or guidance accurately, distinguishing research from practitioner advice",
        "States a trade-off of the redesign",
      ],
    },
    {
      id: "chart-selection-ex-recommender",
      kind: "reflection",
      level: "advanced",
      title: "What should a chart recommender know?",
      prompt: [
        "Your team wants to add automatic chart suggestions to an internal analytics tool.",
        "Using the work on Show Me, Voyager, Draco and task-based effectiveness, write a one-page brief: what inputs the recommender should use (data types, task, data distribution, audience), what it cannot know, and how users should be able to override it.",
      ],
      criteria: [
        "Separates what can be inferred from data from what must come from the user",
        "Accounts for task and data-distribution effects",
        "Includes a way to test the suggestions with real users",
      ],
    },
  ],

  quiz: [
    {
      id: "chart-selection-q-first-step",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "What should you decide first when choosing a chart?",
      options: [
        { text: "The point the chart must make and what the reader needs to do with it", correct: true, explanation: "The goal decides the task, and the task decides which form works." },
        { text: "Which chart type looks most modern", correct: false, explanation: "Appearance does not decide whether readers can answer their question." },
        { text: "How many colours the brand palette has", correct: false, explanation: "Colour comes later; it does not decide the form." },
        { text: "Whichever chart the spreadsheet suggests", correct: false, explanation: "Default suggestions do not know the message or the reader's task." },
      ],
      explanation: "Start from the goal and the reader's task, then choose the form.",
      revise: "chart-selection",
    },
    {
      id: "chart-selection-q-trend",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "A reader needs to see how monthly sign-ups changed over two years. Which form fits best?",
      options: [
        { text: "A line chart with time on the horizontal axis", correct: true, explanation: "Lines suit trends over ordered data such as time, and people read them as trends." },
        { text: "A pie chart with one slice per month", correct: false, explanation: "A pie shows parts of a whole and hides the order of the months." },
        { text: "A table of 24 numbers", correct: false, explanation: "A table gives exact values but makes the trend hard to see." },
        { text: "A scatterplot of sign-ups against marketing spend", correct: false, explanation: "That answers a different question, about a relationship, not change over time." },
      ],
      explanation: "Change over time is the classic case for a line.",
      revise: "chart-selection",
    },
    {
      id: "chart-selection-q-task",
      kind: "scenario",
      level: "intermediate",
      prompt: "In Saket and colleagues' experiment, bar charts were the fastest and most accurate on average. What follows for a chart meant to show whether two measures are correlated?",
      options: [
        { text: "Not necessarily a bar chart: line charts and scatterplots were more accurate for correlation, and tables and pies should be avoided for it", correct: true, explanation: "Averages hide task differences; their guidelines recommend lines or scatterplots for correlation." },
        { text: "Use a bar chart, because it was best on average", correct: false, explanation: "Effectiveness varied by task, and bars were not the best choice for correlation." },
        { text: "Use a pie chart, because it did well on several tasks", correct: false, explanation: "Pies did poorly on correlation in that study." },
        { text: "Use a table, because exact values are always clearest", correct: false, explanation: "Tables were among the least effective forms for correlation tasks." },
      ],
      explanation: "Choose by task, not by average ranking.",
      revise: "chart-selection",
    },
    {
      id: "chart-selection-q-stacked",
      kind: "scenario",
      level: "intermediate",
      prompt: "A stacked bar chart shows, for each task, the share of participants who succeeded alone, succeeded with help or failed. Stakeholders cannot compare the 'with help' segments. What is the best fix?",
      options: [
        { text: "Show separate bar charts, so each outcome sits on its own common baseline", correct: true, explanation: "Only baseline-aligned segments are easy to compare; separate charts give every outcome a baseline." },
        { text: "Make the 'with help' segments a brighter colour", correct: false, explanation: "Colour draws attention but does not give the segments a shared baseline." },
        { text: "Convert each bar to a pie", correct: false, explanation: "That replaces length with angle and area, which are harder to compare." },
        { text: "Add a 3D effect to the bars", correct: false, explanation: "3D adds distortion and does nothing for the comparison." },
      ],
      explanation: "Give every comparison that matters a common scale.",
      revise: "chart-selection",
    },
    {
      id: "chart-selection-q-recommender",
      kind: "critique",
      level: "advanced",
      prompt: "A vendor says its tool 'always picks the right chart automatically'. Which response best reflects the research?",
      options: [
        { text: "Recommenders can encode perceptual and statistical knowledge about data types, but they do not know the author's message, and effectiveness also depends on task and data distribution", correct: true, explanation: "Systems such as Show Me, Voyager and Draco encode design knowledge; task and data effects, and the message, still need human judgment." },
        { text: "That is right: since Mackinlay's work, chart choice has been fully solved", correct: false, explanation: "Later work continued to refine rankings by task and data, which shows it is not solved." },
        { text: "Recommenders cannot work, because chart choice is a matter of taste", correct: false, explanation: "Experiments show measurable differences between forms for given tasks; recommendations can use them." },
        { text: "It does not matter which chart is used as long as the data is correct", correct: false, explanation: "The same correct data can be easy or hard to read depending on the form." },
      ],
      explanation: "Automation helps exploration; explanatory charts still need the author's goal.",
      revise: "chart-selection",
    },
  ],

  flashcards: [
    { id: "chart-selection-fc-1", front: "First question in chart selection", back: "What point must the chart make, and what should the reader do or understand?" },
    { id: "chart-selection-fc-2", front: "FT Visual Vocabulary's nine relationships", back: "Deviation, correlation, ranking, distribution, change over time, magnitude, part-to-whole, spatial, flow." },
    { id: "chart-selection-fc-3", front: "Bars versus lines (Zacks and Tversky)", back: "People read bars as discrete comparisons and lines as trends." },
    { id: "chart-selection-fc-4", front: "Saket et al.: is any chart best for every task?", back: "No. Effectiveness varied by task; e.g. lines were more accurate for correlation and distribution, bars best on average." },
    { id: "chart-selection-fc-5", front: "When might a table beat a chart?", back: "When readers need exact values rather than a pattern." },
  ],

  references: [
    { source: "saket-endert-demiralp-2019", role: "primary", note: "Task-based effectiveness of five chart types across ten tasks; preprint read." },
    { source: "zacks-tversky-1999", role: "primary", note: "Bars for discrete comparisons, lines for trends; abstract read." },
    { source: "amar-eagan-stasko-2005", role: "primary", note: "Ten low-level analysis tasks; abstract read." },
    { source: "cleveland-mcgill-1984", role: "primary", note: "Accuracy ordering of encodings and the place of tables." },
    { source: "kim-heer-2018", role: "primary", note: "Task and data-distribution effects on encoding effectiveness; abstract read." },
    { source: "talbot-setlur-anand-2014", role: "further", note: "Why stacked and separated bars are harder; abstract read." },
    { source: "spence-lewandowsky-1991", role: "further", note: "Pies and bars for proportions; abstract read." },
    { source: "heer-bostock-2010", role: "further", note: "Replication of the encoding ordering." },
    { source: "brehmer-munzner-2013", role: "further", note: "Multi-level task typology; abstract read." },
    { source: "mackinlay-1986", role: "further", note: "Expressiveness and effectiveness criteria; abstract read." },
    { source: "mackinlay-hanrahan-stolte-2007", role: "further", note: "Show Me automatic presentation in Tableau; abstract read." },
    { source: "wongsuphasawat-et-al-2016", role: "further", note: "Voyager chart recommendations for exploration; abstract read." },
    { source: "moritz-et-al-2019", role: "further", note: "Draco: design knowledge as constraints; abstract read." },
    { source: "ft-visual-vocabulary", role: "explanatory", note: "Practitioner chart chooser organised by relationship; read." },
    { source: "nng-choosing-chart-types", role: "explanatory", note: "Practitioner guidance for UX data charts; read in full." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The core claim, that chart effectiveness depends on the reader's task, rests on a crowdsourced experiment with 180 participants across ten tasks and five chart types (preprint read), on experiments linking bars to discrete comparisons and lines to trends, and on the replicated accuracy ordering of encodings. Effects of data distribution come from a further experiment read at abstract level. The step-by-step routine and the relationship categories come from practitioner sources (the FT Visual Vocabulary and Nielsen Norman Group), which are expert guidance rather than studies. The experiments used small, static charts and a limited set of forms, so their recommendations should be checked against real readers and data.",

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
