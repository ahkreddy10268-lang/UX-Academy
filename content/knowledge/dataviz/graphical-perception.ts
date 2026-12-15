import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "graphical-perception",
  slug: "graphical-perception",
  title: "Graphical Perception",
  alternateNames: ["Cleveland and McGill's ranking", "Elementary perceptual tasks", "Encoding effectiveness ranking"],
  summary:
    "The visual decoding of values encoded in a chart. Cleveland and McGill's theory names the perceptual tasks a reader performs and orders them by accuracy, with position on a common scale first and shading last.",
  definition:
    "**Graphical perception** is the visual decoding of information encoded on graphs {{src:cleveland-mcgill-1984}}. Cleveland and McGill's theory of it has two parts: a set of **elementary perceptual tasks** that people carry out when they extract quantitative values from a graph, such as judging position, length, angle or area, and an **ordering** of those tasks by how accurately people perform them. Its guideline for designers follows from the ordering: a graph should use elementary tasks as high in the ordering as possible {{src:cleveland-mcgill-1984}}.",
  primaryType: "theory",
  secondaryTypes: [],
  domain: "dataviz",
  subcategory: "dataviz-core",
  tags: ["visual encoding", "elementary perceptual tasks", "position", "length", "angle", "area", "pie charts", "bar charts", "dot charts", "psychophysics"],
  difficulty: "intermediate",
  disciplines: ["Data visualisation", "Statistics", "Perceptual psychology", "Human-computer interaction"],
  learningObjectives: [
    "Name the elementary perceptual tasks a reader uses to decode a chart and state Cleveland and McGill's ordering of them by accuracy.",
    "Explain the evidence behind the ordering: the 1984 experiments, the psychophysical laws it draws on, and later replications.",
    "Use the ordering to choose or redesign an encoding for a stated comparison, and say what it cannot decide.",
    "Assess claims made in the theory's name, such as 'never use pie charts', against the replication and task-dependence literature.",
  ],
  prerequisites: [],

  levels: {
    beginner: {
      explanation: [
        "A chart turns numbers into marks: dots, bars, slices, circles, shades. To get the numbers back, a reader has to judge something about each mark, such as how far along a scale it sits, how long it is, how wide its angle is or how much area it covers. **Graphical perception** is that act of decoding {{src:cleveland-mcgill-1984}}.",
        "Some of these judgments are easier to make accurately than others. William Cleveland and Robert McGill proposed an order, from most to least accurate: **position along a common scale**, then position along scales that are not aligned, then length, direction and angle, then area, then volume and curvature, and last shading and colour saturation {{src:cleveland-mcgill-1984}}.",
        "The practical consequence is simple. If readers need to compare values precisely, put the values on a shared axis and let them judge position. A dot chart or a bar chart on one baseline asks for that judgment. A pie chart asks for angles and areas, and a shaded map asks for shades, which are lower in the order {{src:cleveland-mcgill-1984}}.",
      ],
      analogy:
        "Compare the heights of two people standing against the same wall chart with comparing them from photos taken at different distances. Against one wall chart you read position on a shared scale and the answer is easy. From two photos you have to estimate each height separately, and the errors add up. Charts work the same way: a shared scale makes comparison a reading task rather than an estimate.",
      everydayExamples: [
        "Comparing the heights of two bars that stand on the same baseline: a position judgment, high in the order.",
        "Guessing whether one pie slice is a quarter or a third of the pie: an angle and area judgment, lower in the order.",
        "Reading a map where darker regions mean higher values and trying to say how much higher: a shading judgment, last in the order.",
      ],
      vocabulary: [
        { term: "Encoding", meaning: "The visual property used to show a value, such as position, length, angle, area or shade." },
        { term: "Decoding", meaning: "The reader's act of getting the value back from the mark." },
        { term: "Elementary perceptual task", meaning: "One basic judgment a reader makes to extract a value from a graph, such as judging length or angle." },
        { term: "Common scale", meaning: "A single axis shared by the marks being compared, so their positions can be read against the same reference." },
        { term: "Dot chart", meaning: "A chart that shows each value as a dot along a common scale; Cleveland and McGill offered it as a replacement for bar and pie charts in many uses." },
      ],
    },
    intermediate: {
      explanation: [
        "Cleveland and McGill set out to give graph design a scientific basis, which they argued it lacked {{src:cleveland-mcgill-1984}}. Their theory covers a deliberately small part of the whole process: the extraction of quantitative values. They identified ten elementary tasks: position on a common scale, position on non-aligned scales, length, direction, angle, area, volume, curvature, shading and colour saturation. Colour hue and texture were left out because they have no unambiguous order from small to large, which makes them more suited to showing categories than quantities.",
        "The ordering has six ranks, and three of them are ties: (1) position along a common scale; (2) positions along non-aligned scales; (3) length, direction, angle; (4) area; (5) volume, curvature; (6) shading, colour saturation. The authors say the ties exist because there was not yet enough information to separate them {{src:cleveland-mcgill-1984}}.",
        "The ordering draws on psychophysics. Stevens' power law relates perceived magnitude to actual magnitude by an exponent; across many experiments the exponent tends to be close to 1 for length, smaller for area and smaller again for volume, so length judgments tend to be unbiased while area and volume judgments are distorted. Weber's law explains why position on non-aligned scales ranks above bare length: a **framed rectangle** turns one long bar into a short unfilled gap as well, and a difference between two short gaps is easier to detect than the same difference between two long bars {{src:cleveland-mcgill-1984}}.",
        "They then tested parts of the ordering. In a position-length experiment, 55 people judged what percentage a smaller value was of a larger one on grouped and divided bar charts; in a position-angle experiment, 54 people made the same judgment on a bar chart and on a pie chart. Large errors were 5.3 times as frequent for length judgments as for position judgments, and 7.3 times as frequent for angle judgments as for position judgments. The authors are careful to say that strictly the results hold for the graphs tested, and that what matters is that the theory predicted them {{src:cleveland-mcgill-1984}}.",
        "Accuracy is not the only purpose of a graph, and the authors say so: if exact numbers were the only goal, a table would be better. A graph earns its place by letting the reader see patterns and structure that other forms do not reveal. Their premise is that a graph built from more accurate tasks gives a better chance of seeing those patterns correctly {{src:cleveland-mcgill-1984}}.",
      ],
      howItWorks: [
        "Values are encoded as visual properties of marks: positions, lengths, angles, areas, volumes or shades.",
        "To read the chart, the viewer performs one or more elementary perceptual tasks on those marks. Cleveland and McGill conjectured that a pie chart is read mainly by angle, with the areas and arc lengths of the slices probably also involved {{src:cleveland-mcgill-1984}}.",
        "Each task has a characteristic accuracy, set partly by how perceived magnitude relates to physical magnitude (Stevens' power law) and how small a difference can be detected (Weber's law).",
        "The chart's accuracy depends on which tasks it demands. Replacing a lower task with a higher one, for example angle with position on a common scale, makes values easier to judge correctly {{src:cleveland-mcgill-1984}}.",
        "Context also changes the result: chart size, aspect ratio, plotting density and how the variables interact all affect graphical perception {{src:heer-bostock-2010}}.",
      ],
      implementation: [
        "Decide which comparison matters most and put those values on a common scale: same axis, same baseline, side by side.",
        "Prefer dot charts or bar charts on one baseline over divided bars and pies when readers must compare individual values precisely {{src:cleveland-mcgill-1984}}.",
        "Place the bars or dots to be compared next to each other; comparisons between adjacent bars are more accurate than between widely separated ones {{src:talbot-setlur-anand-2014}}.",
        "Use area, volume and shading for secondary or approximate information, or add a positional or textual cue when exact comparison matters.",
        "Use colour hue to separate categories rather than to encode magnitude; it was left out of the ordering because it has no clear small-to-large order {{src:cleveland-mcgill-1984}}.",
        "Check the design with readers doing the real task, since the ranking was measured on simple proportional judgments.",
      ],
      scenarios: [
        "Illustrative scenario: a product dashboard shows the share of sign-ups from five channels as a pie. Product managers keep asking whether 'Partners' grew past 'Search' this month. That question needs a precise comparison of two values, so a bar chart sorted by value on one baseline, or a dot chart, would let them read it by position.",
        "Illustrative scenario: a sales report uses stacked bars to show revenue by region over four quarters. Only the bottom segment sits on the baseline, so every other region has to be judged by length on a floating base. If the report is mainly used to compare regions, small multiples with a shared axis would put each region on a common scale.",
        "Illustrative scenario: a public-health page shows infection rates by county as a shaded map. The map is good for seeing where high values cluster, but a reader asked to compare two counties is relying on shading, the lowest rank. A sorted dot chart beside the map answers that question.",
      ],
    },
    advanced: {
      explanation: [
        "The theory is best read as two claims of different strength. The *task model*, that chart reading decomposes into elementary judgments of position, length, angle and so on, is an analytic framework. The *ordering* is an empirical hypothesis, partly grounded in psychophysical laws and partly in experiments on simple proportional judgments. The 1984 paper tested parts of the ordering rather than all of it, and noted that its experiments suggested the set of tasks should be expanded {{src:cleveland-mcgill-1984}}.",
        "Replications broadly support the top of the ordering. Heer and Bostock repeated the proportional-judgment study with crowdsourced participants and found the ranking of the original judgment types preserved, with position significantly more accurate than length; in added conditions, circular area was less accurate than angle and both were much less accurate than position {{src:heer-bostock-2010}}. Talbot, Setlur and Anand's follow-up experiments generally confirmed the ranking of bar-chart configurations and examined why stacked bars and separated bars are harder {{src:talbot-setlur-anand-2014}}.",
        "The middle of the ordering is less settled. Theory predicts angle to be read less accurately than length, but Heer and Bostock's data did not support this {{src:heer-bostock-2010}}. Skau and Kosara separated the three cues a pie offers (arc length, centre angle and segment area) and found angle to be the least important of them for reading both pies and donuts, with a donut about as accurate as a pie {{src:skau-kosara-2016}}. Earlier, Spence and Lewandowsky found little to choose between pies and bars for judging proportions, with the pie slightly ahead on more complicated judgments {{src:spence-lewandowsky-1991}}.",
        "The ordering was measured for one kind of task: judging the ratio of two individual values. Kim and Heer found that the effectiveness of an encoding varies with the task and with the distribution of the data; coloured scatterplots, for example, did well for comparing individual points but poorly for summary judgments as categories increased {{src:kim-heer-2018}}. Szafir and colleagues argue that many visualisation tasks are ensemble judgments, such as summarising a set of values or segmenting a collection, which rely on the visual system's rapid extraction of statistics rather than on reading single values {{src:szafir-et-al-2016}}.",
        "The ordering has also shaped tools. Mackinlay's APT codified graphic design as expressiveness criteria (can a graphical language express the data?) and effectiveness criteria (does it exploit the human visual system?), and generated chart designs automatically {{src:mackinlay-1986}}; Heer and Bostock describe this work as drawing on perceptually motivated rankings of visual variables {{src:heer-bostock-2010}}.",
      ],
      evidence: [
        "Two experiments in the original paper, with 55 and 54 participants making proportional judgments on bar charts, divided bar charts and a pie chart. Large errors were 5.3 times as frequent for length as for position, and 7.3 times as frequent for angle as for position {{src:cleveland-mcgill-1984}}. Pages 531–539 and 542 were read; the later application sections were not.",
        "A crowdsourced replication reproduced the ranking of the original judgment types and added angle and circular-area judgments, with area least accurate {{src:heer-bostock-2010}}. Read in the relevant sections.",
        "Follow-up bar-chart experiments generally confirmed the original ranking of configurations {{src:talbot-setlur-anand-2014}}. Abstract only.",
        "Pie-chart studies point to angle as the least important of the cues readers use {{src:skau-kosara-2016}}, and to pies performing about as well as bars for proportions {{src:spence-lewandowsky-1991}}. Abstracts only.",
        "Encoding effectiveness depends on task and data distribution {{src:kim-heer-2018}}. Abstract only.",
      ],
      debates: [
        "**Pie charts.** The 1984 paper concludes that popular graphs, pies among them, need 'radical surgery' and proposes dot charts instead {{src:cleveland-mcgill-1984}}. Later studies found pies about as accurate as bars for proportions {{src:spence-lewandowsky-1991}} and found angle, the cue the ranking assigns to pies, to be the least important cue readers use {{src:skau-kosara-2016}}. The defensible position is narrower than 'never use pies': for precise comparison of individual values, position on a common scale is better supported.",
        "**Precision as the goal.** Bertini, Correll and Franconeri accept that position on a common axis is most effective for comparing individual values, but argue against the conclusion that every chart should therefore be a dot plot or scatterplot, and call for research and teaching that look beyond precision {{src:bertini-correll-franconeri-2020}}. Cleveland and McGill themselves say accuracy is not the only aspect of a graph {{src:cleveland-mcgill-1984}}.",
        "**Isolated variables.** The ranking treats each encoding on its own. Heer and Bostock note that visual variables interact, so that extrapolating from studies of single variables to a full design is unreliable {{src:heer-bostock-2010}}.",
      ],
      alternativeModels: [
        "**Task- and data-dependent effectiveness.** Rather than one ranking, effectiveness is measured for each combination of task and data distribution, and rankings are refined accordingly {{src:kim-heer-2018}}.",
        "**Ensemble coding.** Many chart tasks are summary judgments over sets of marks (identifying, summarising, segmenting, estimating structure), which draw on the visual system's ability to extract statistics rather than to read single values {{src:szafir-et-al-2016}}.",
        "**Expressiveness and effectiveness.** Mackinlay's framework first asks whether an encoding can express the data at all, and only then which expressive encoding is most effective {{src:mackinlay-1986}}.",
        "**Attention and memory.** Research on preattentive processing, visual attention and visual memory explains which properties stand out at a glance and what viewers retain, which a ranking of decoding accuracy does not address {{src:healey-enns-2012}}.",
      ],
    },
  },

  origin: {
    contributors: ["William S. Cleveland", "Robert McGill"],
    period: "Journal of the American Statistical Association, 1984; Science, 1985",
    problem:
      "Graph design rested on intuition, rules of thumb and practice passed from master to apprentice, with neither theory nor systematic experiment behind it. Cleveland and McGill wanted a scientific foundation for choosing graphical methods {{src:cleveland-mcgill-1984}}.",
    narrative: [
      "Cleveland and McGill were statisticians at AT&T Bell Laboratories. Their 1984 paper opens with the observation that graph design for analysis and presentation was largely unscientific, and proposes graphical perception as the basis for a science of graphs: a theory that can be tested by experiment {{src:cleveland-mcgill-1984}}.",
      "The paper names ten elementary perceptual tasks, orders them, tests the ordering in two experiments, and applies it to bar charts, divided bar charts, pie charts and shaded maps, proposing dot charts, grouped dot charts and framed-rectangle charts as replacements {{src:cleveland-mcgill-1984}}. A 1985 article in *Science* set out graphical perception for a general scientific readership, together with graphical methods such as box plots, dot charts and log base 2 scales {{src:cleveland-mcgill-1985}}.",
      "The ordering then fed into automated chart design {{src:mackinlay-1986}} and was replicated with crowdsourced participants a quarter of a century later {{src:heer-bostock-2010}}. Later work tested where it holds and where it does not, especially for pie charts and for tasks other than comparing two values {{src:skau-kosara-2016}} {{src:kim-heer-2018}}.",
    ],
    attributionNote:
      "Pages 531–539 and 542 of the 1984 paper were read from a scanned copy; the application sections that follow were not. The 1985 Science article was read at abstract level only. Bertin's earlier treatment of visual variables is mentioned only through Heer and Bostock's account and is not cited directly.",
  },

  application: {
    summary: [
      "In practice the theory is a way to check a chart against the question it must answer: name the comparison readers need to make, find which perceptual task the chart asks them to use for it, and move that comparison up the ordering if precision matters.",
    ],
    web: [
      "Analytics and reporting pages: show the comparisons people act on as bars on one baseline or dots on one axis, sorted, rather than as pies or stacked bars {{src:cleveland-mcgill-1984}}.",
      "Interactive charts: keep compared series on a shared axis when filtering or switching views, so the reader keeps judging position.",
    ],
    mobile: [
      "Small screens shrink every mark, and chart size affects graphical perception {{src:heer-bostock-2010}}; a horizontal dot or bar chart with labels keeps comparisons on a common scale within a narrow width.",
    ],
    enterprise: [
      "Dashboards often combine gauges, donuts and stacked areas. For the few numbers that drive decisions, a position-based chart with a shared scale reduces misreading; use other forms only where approximate reading is enough.",
    ],
    services: [
      "Academy interpretation: printed bills and letters that show usage over time are read by people without the chance to hover for exact values. A bar chart on one baseline with the current period marked lets them judge the change by position.",
    ],
    steps: [
      "Write down the one or two comparisons the reader most needs to make.",
      "For each, identify the elementary task the current chart demands: position, length, angle, area, volume or shade.",
      "If precision matters and the task is low in the ordering, redesign so the values share a common scale.",
      "Place the values to be compared next to each other, and sort them if order matters.",
      "Use lower-ranked encodings and colour hue only for secondary information or categories.",
      "Test with readers doing the real task, including summary tasks the ranking was not measured on.",
    ],
  },

  whenToUse: [
    "Choosing an encoding when readers need to compare individual values accurately.",
    "Reviewing a chart that people misread, to find which perceptual task is causing the errors.",
    "Explaining to stakeholders why a pie or stacked chart is being replaced, with evidence rather than taste.",
  ],
  whenNotToUse: [
    "As a rule that every chart must be a dot plot or scatterplot: precision is one goal among several {{src:bertini-correll-franconeri-2020}}.",
    "For tasks it was not measured on, such as judging an average, a trend or a cluster, where effectiveness can differ {{src:kim-heer-2018}} {{src:szafir-et-al-2016}}.",
    "To rank colour hue or texture for quantities: they were left out of the ordering because they have no clear small-to-large order {{src:cleveland-mcgill-1984}}.",
  ],
  advantages: [
    "Gives a shared, testable vocabulary for why some charts are easier to read than others.",
    "The top of the ordering, position over length over area, has been replicated with different participants and methods {{src:heer-bostock-2010}}.",
    "Turns chart critique into a specific question: which judgment does this design require?",
  ],
  limitations: [
    "The ordering was measured on judgments of the ratio between two values; other tasks such as summarising or finding trends can rank encodings differently {{src:kim-heer-2018}}.",
    "Three ranks are ties, and the place of angle relative to length is not supported by later data {{src:heer-bostock-2010}}.",
    "It treats encodings in isolation, while real charts combine variables that interact {{src:heer-bostock-2010}}.",
    "Accuracy of decoding is not the same as understanding, memorability or the decision a chart supports.",
    "This entry read the 1984 paper's theory and experiment sections, not its application sections, and several later studies at abstract level only.",
  ],
  misconceptions: [
    {
      myth: "Graphical perception research proves pie charts are always wrong.",
      reality:
        "The original paper criticised pies, but later studies found pies about as accurate as bars for proportions {{src:spence-lewandowsky-1991}} and found angle to be the least important cue for reading them {{src:skau-kosara-2016}}. The supported claim is narrower: for precise comparison of individual values, a common scale is better.",
    },
    {
      myth: "Since position is best, every chart should be a scatterplot or dot plot.",
      reality:
        "Position is most effective for comparing individual values, but charts serve other purposes too, and that conclusion has been explicitly argued against {{src:bertini-correll-franconeri-2020}}.",
    },
    {
      myth: "The ranking is fixed and holds for every task.",
      reality:
        "It was measured on proportional judgments of two values. Effectiveness changes with the task and the data distribution {{src:kim-heer-2018}}.",
    },
    {
      myth: "Colour ranks last, so colour should not be used in charts.",
      reality:
        "The last rank is shading and colour saturation used to show quantity. Colour hue was not ranked because it has no small-to-large order; it is useful for distinguishing categories {{src:cleveland-mcgill-1984}}.",
    },
  ],

  relations: [
    { target: "visual-encoding", type: "related-to", note: "Visual encoding is the mapping of data to visual properties; graphical perception is how accurately readers decode each mapping." },
    { target: "chart-selection", type: "applied-in", note: "Choosing a chart for a question applies the ordering: put the most important comparison on the most accurate task." },
    { target: "webers-law", type: "related-to", note: "Cleveland and McGill use Weber's law to explain why a framed rectangle, read as position on a non-aligned scale, is easier to judge than bare length." },
    { target: "data-tables", type: "contrasts-with", note: "The authors note that a table is better when exact numbers are the only goal; a graph is for seeing patterns." },
    { target: "preattentive-processing", type: "complementary-to", note: "Preattentive processing explains what stands out at a glance; graphical perception explains how accurately values are read once attended." },
  ],

  exercises: [
    {
      id: "graphical-perception-ex-name-the-task",
      kind: "critique",
      level: "beginner",
      title: "Name the task",
      prompt: [
        "Collect three charts from news sites, reports or products you use: try to include a bar chart, a pie or donut, and a map or bubble chart.",
        "For each, write the one comparison a reader is most likely to need, and name the elementary perceptual task the chart asks them to use for it: position on a common scale, position on non-aligned scales, length, angle, area, volume or shading.",
        "Rank the three charts by where that task sits in Cleveland and McGill's ordering.",
      ],
      deliverable: "A short table: chart, key comparison, perceptual task, rank.",
      criteria: [
        "Identifies the task the reader performs, not just the chart type",
        "Notes where a chart asks for more than one task (for example angle and area in a pie)",
        "Uses the ordering correctly, including the tied ranks",
      ],
    },
    {
      id: "graphical-perception-ex-redesign",
      kind: "scenario",
      level: "intermediate",
      title: "Move a comparison up the ordering",
      prompt: [
        "Take a stacked bar chart or a pie chart that you have access to, or sketch one with five categories and say that it is invented.",
        "State the comparison that matters most for its readers. Redesign the chart so that comparison is made by position on a common scale. Sketch the result.",
        "Say what your redesign makes harder to see, if anything, such as the whole or the part-to-whole relationship.",
      ],
      deliverable: "Before and after sketches with a paragraph explaining the change and its cost.",
      criteria: [
        "The redesign puts the key comparison on a common scale",
        "States a trade-off rather than claiming the new chart is better for everything",
        "Does not invent study results to support the change",
      ],
    },
    {
      id: "graphical-perception-ex-evidence",
      kind: "reflection",
      level: "advanced",
      title: "How far does the ranking reach?",
      prompt: [
        "A colleague proposes a team rule: 'No pie charts, and every comparison as a dot plot.'",
        "Using the 1984 paper, the replication by Heer and Bostock, the pie-chart studies and the work on task-dependent effectiveness, write a reply that says which part of the rule is supported, which part is not, and what you would test with your own users before adopting it.",
      ],
      criteria: [
        "Separates the supported claim (position on a common scale for precise comparison) from the overreach",
        "Cites the disagreement over angle and pies accurately",
        "Proposes a test tied to the team's actual reading tasks",
      ],
    },
  ],

  quiz: [
    {
      id: "graphical-perception-q-order",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "In Cleveland and McGill's ordering, which elementary perceptual task is the most accurate?",
      options: [
        { text: "Position along a common scale", correct: true, explanation: "It is rank 1 of the six. Values on a shared axis can be compared by reading where each sits." },
        { text: "Area", correct: false, explanation: "Area is rank 4, below position and length, partly because perceived area tends to be distorted relative to actual area." },
        { text: "Angle", correct: false, explanation: "Angle is tied at rank 3 with length and direction, below both kinds of position judgment." },
        { text: "Colour saturation", correct: false, explanation: "Shading and colour saturation share the last rank, 6." },
      ],
      explanation: "The order runs: position on a common scale; position on non-aligned scales; length, direction, angle; area; volume, curvature; shading, colour saturation.",
      revise: "graphical-perception",
    },
    {
      id: "graphical-perception-q-bars",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Why is a bar chart on one baseline easier to compare precisely than a pie chart showing the same numbers?",
      options: [
        { text: "The bars can be compared by position along a common scale, while the pie asks for judgments of angle and area", correct: true, explanation: "Position on a common scale is the highest-ranked task; angle and area are lower." },
        { text: "Bars use more colours than pies", correct: false, explanation: "Colour is not what makes bars easier; a single-colour bar chart is still read by position." },
        { text: "Pie charts cannot show more than four values", correct: false, explanation: "Pies can show many values; the issue is how accurately each slice is judged." },
        { text: "Bars are always more attractive", correct: false, explanation: "The theory is about decoding accuracy, not attractiveness." },
      ],
      explanation: "The chart type matters because it decides which perceptual task the reader has to perform.",
      revise: "graphical-perception",
    },
    {
      id: "graphical-perception-q-stacked",
      kind: "scenario",
      level: "intermediate",
      prompt: "A stacked bar chart shows four regions over four quarters. Readers compare the bottom region easily but struggle with the others. What explains this?",
      options: [
        { text: "Only the bottom segments share a baseline; the others must be judged by length on floating bases, which is lower in the ordering", correct: true, explanation: "The bottom region is read by position on a common scale; the upper segments need length judgments, which produced more large errors in the original experiments." },
        { text: "The upper segments use lighter colours", correct: false, explanation: "Colour may add difficulty, but the structural reason is the loss of a common baseline." },
        { text: "Readers always look at the bottom of a chart first", correct: false, explanation: "Where people look first does not explain the accuracy difference between segments." },
        { text: "Stacked bars encode values by area", correct: false, explanation: "Segment widths are equal, so the value is in the segment's length, not its area." },
      ],
      explanation: "Small multiples or grouped bars on a shared axis would put every region on a common scale.",
      revise: "graphical-perception",
    },
    {
      id: "graphical-perception-q-framed",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "Cleveland and McGill rank 'position on non-aligned scales' above 'length'. Which explanation do they give, using framed rectangles?",
      options: [
        { text: "A frame adds a short unfilled gap whose length also carries the value, and by Weber's law a difference between short gaps is easier to detect than between long bars", correct: true, explanation: "Weber's law says the detectable difference grows with the size of what is compared, so the short gaps make small differences visible." },
        { text: "Frames make the chart look more precise, so readers concentrate harder", correct: false, explanation: "The argument is perceptual, based on Weber's law, not about motivation." },
        { text: "Frames convert length into area judgments", correct: false, explanation: "Area is ranked below length; the frame adds a positional cue, not an area cue." },
        { text: "Stevens' power law has an exponent above 1 for framed shapes", correct: false, explanation: "The paper uses Stevens' law for length, area and volume, and Weber's law for the framed rectangle." },
      ],
      explanation: "Additional visual cues on non-aligned scales are why they rank above bare length.",
      revise: "graphical-perception",
    },
    {
      id: "graphical-perception-q-limits",
      kind: "critique",
      level: "advanced",
      prompt: "Which statement best reflects the evidence after 1984?",
      options: [
        { text: "Position over length over area has been replicated, but angle's place and the verdict on pies are disputed, and effectiveness varies with task and data", correct: true, explanation: "This matches the crowdsourced replication, the pie-chart studies and the task-dependence findings." },
        { text: "The whole ordering has been confirmed for every kind of chart task", correct: false, explanation: "Later work found that effectiveness changes with the task and the data distribution." },
        { text: "Later studies overturned the theory: area is now known to be more accurate than position", correct: false, explanation: "No source read here reports that; replications kept position at the top." },
        { text: "The theory was never tested experimentally", correct: false, explanation: "The 1984 paper included two experiments and the study was later replicated." },
      ],
      explanation: "The top of the ordering is well supported; the middle and its application to every task are not.",
      revise: "graphical-perception",
    },
  ],

  flashcards: [
    { id: "graphical-perception-fc-1", front: "Graphical perception (definition)", back: "The visual decoding of information encoded on graphs (Cleveland and McGill, 1984)." },
    { id: "graphical-perception-fc-2", front: "Cleveland and McGill's six ranks, most to least accurate", back: "Position on a common scale; position on non-aligned scales; length, direction, angle; area; volume, curvature; shading, colour saturation." },
    { id: "graphical-perception-fc-3", front: "Why is colour hue not in the ordering?", back: "It has no unambiguous order from small to large, so it suits categories rather than quantities." },
    { id: "graphical-perception-fc-4", front: "What the ordering was measured on", back: "Judgments of what percentage one value is of another; other tasks, such as summarising, can rank encodings differently." },
    { id: "graphical-perception-fc-5", front: "Pie charts after later research", back: "About as accurate as bars for proportions in one series of studies; angle was the least important cue for reading them in another." },
  ],

  references: [
    { source: "cleveland-mcgill-1984", role: "primary", note: "The theory, ordering and experiments; pages 531–539 and 542 read." },
    { source: "cleveland-mcgill-1985", role: "primary", note: "Shorter account for a general scientific audience; abstract read." },
    { source: "heer-bostock-2010", role: "primary", note: "Crowdsourced replication with added angle and area conditions; relevant sections read." },
    { source: "talbot-setlur-anand-2014", role: "primary", note: "Follow-up experiments on bar charts; abstract read." },
    { source: "skau-kosara-2016", role: "primary", note: "Which cues are used to read pies and donuts; abstract read." },
    { source: "spence-lewandowsky-1991", role: "primary", note: "Pies, bars and tables for proportions; abstract read." },
    { source: "kim-heer-2018", role: "primary", note: "Effects of task and data distribution on encoding effectiveness; abstract read." },
    { source: "mackinlay-1986", role: "further", note: "Expressiveness and effectiveness criteria in automated chart design; abstract read." },
    { source: "szafir-et-al-2016", role: "further", note: "Ensemble coding in visualisations; abstract read." },
    { source: "bertini-correll-franconeri-2020", role: "further", note: "Argument against precision as the only goal; abstract read." },
    { source: "healey-enns-2012", role: "further", note: "Survey of attention and visual memory for visualisation; abstract read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The theory and its ordering come from a peer-reviewed paper that tested parts of the ordering in two experiments with about 55 participants each, using proportional judgments on bar, divided-bar and pie charts. The top of the ordering (position, then length, then area) was reproduced in a crowdsourced replication and generally confirmed in later bar-chart experiments. The middle is less secure: angle did not perform worse than length in the replication, and pie-chart studies found pies about as accurate as bars for proportions and read mainly by arc and area. Effectiveness has been shown to depend on the task and the data distribution, so the ordering applies most directly to comparing individual values. The 1984 paper was read in its theory and experiment sections; most later studies were read at abstract level, so their effect sizes are not reported here.",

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
