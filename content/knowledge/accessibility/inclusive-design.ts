import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "inclusive-design",
  slug: "inclusive-design",
  title: "Inclusive Design",
  alternateNames: ["Inclusive design methodology", "Design for diversity", "User sensitive inclusive design"],
  summary:
    "Designing from the full range of human diversity: finding who a design decision excludes, learning from the people at its edges, and reducing what the design demands of them, so that mainstream products and services work for as many people as reasonably possible.",
  definition:
    "**Inclusive design** is an approach to designing mainstream products, services and environments that starts from the diversity of the people who will use them and from the ways a design can exclude them. The British Standards Institution's definition, quoted by Cambridge's Inclusive Design Toolkit, is the design of mainstream products and/or services that are accessible to, and usable by, as many people as reasonably possible without the need for special adaptation or specialised design {{src:cambridge-inclusive-design-toolkit}}. Microsoft's toolkit calls it a methodology that enables and draws on the full range of human diversity, and separates it from [[accessibility-concept|accessibility]]: accessibility is an attribute of the result, inclusive design is a method for getting there {{src:microsoft-inclusive-toolkit-2016}}. It is not a single design for everyone, and it is not a checklist.",
  primaryType: "concept",
  secondaryTypes: ["method"],
  domain: "accessibility",
  subcategory: "foundations",
  tags: ["inclusive design", "exclusion", "human diversity", "disability", "persona spectrum", "situational impairment", "co-design", "universal design", "ability-based design"],
  difficulty: "beginner",
  disciplines: ["Design", "Human-computer interaction", "Engineering design", "Disability studies", "Ergonomics"],
  learningObjectives: [
    "Define inclusive design and distinguish it from accessibility, universal design, design for all and accommodation.",
    "Explain exclusion as the result of a mismatch between what a design demands and what people can do in their context.",
    "Apply the three principles of recognising exclusion, learning from diversity and solving for one, extending to many, without treating them as a checklist.",
    "Explain why involving disabled and otherwise excluded people beats simulating their experience, using the evidence on disability simulation.",
    "Describe permanent, temporary and situational exclusion and the limits of that framing.",
    "Evaluate an inclusive-design claim by asking who is still missing and how the claim was tested.",
  ],
  prerequisites: ["accessibility-concept", "user-centred-design"],

  levels: {
    beginner: {
      explanation: [
        "Every design decision includes some people and leaves others out {{src:cambridge-inclusive-design-toolkit}}. A video with no captions leaves out people who cannot hear it. A button that needs a precise tap leaves out people with a tremor, and people holding a bus rail. A form written in dense legal language leaves out people who read slowly or in a second language. Inclusive design is the habit of noticing those decisions while they can still be changed, and changing them.",
        "Microsoft's Inclusive Design Toolkit names three principles {{src:microsoft-inclusive-toolkit-2016}}. **Recognise exclusion**: exclusion happens when teams solve problems using their own biases, assuming other people are like them. **Learn from diversity**: the people who are excluded are the experts in how they adapt, so design starts from what they do. **Solve for one, extend to many**: a design that works for one excluded group often works for many others, as captions made for deaf viewers also help people in a loud station.",
        "The word *mismatch* is central. Microsoft's toolkit describes disability as mismatched interactions between a person and the world, rather than as a personal health condition, and points to WHO's change between its 1980 and 2001 definitions {{src:microsoft-inclusive-toolkit-2016}}. WHO's 2001 classification describes functioning and disability as arising from the interaction of a health condition with environmental and personal factors {{src:who-icf-2001}}. For designers, the mismatch is the part they made, and it is the part they can change.",
        "Inclusive design does not mean making one product that suits everyone. Cambridge's toolkit says plainly that this is rarely possible: inclusive design may produce a family of products, picks clear target users, and works to reduce the ability a product demands {{src:cambridge-inclusive-design-toolkit}}. The Inclusive Design Research Centre in Toronto goes further and favours flexible, configurable designs that let each person get a fit for them, which it calls one-size-fits-one {{src:idrc-inclusive-design-philosophy}}.",
      ],
      analogy:
        "A kitchen knife block shows the difference between one size for all and inclusive design. A single knife that tries to do every job does each badly. A block of knives with handles anyone can grip, stored where anyone can reach them, lets each cook pick the tool that fits. Inclusive design asks what every handle demands of a hand, and whether a cook who cannot meet that demand has another knife to pick up.",
      everydayExamples: [
        "Captions on a video help deaf viewers first, and also people watching in a quiet library or a noisy café, and people learning the language.",
        "Predictive text was first developed for people with dexterity impairments {{src:waller-et-al-2015}}; it is now a mainstream phone feature.",
        "A payment step that lets people extend a time limit helps someone who reads with a screen reader, someone distracted by a child and someone on a slow connection.",
        "A form that accepts names with spaces, hyphens, accents and a single word does not exclude people whose names do not fit one culture's pattern.",
        "Step-free station entrances serve wheelchair users, and also people with buggies, suitcases and bikes.",
      ],
      vocabulary: [
        { term: "Inclusive design", meaning: "An approach to mainstream design that starts from human diversity and from the ways a design excludes people, and works to include as many as reasonably possible." },
        { term: "Exclusion", meaning: "What happens when a design demands more than a person can do in their context: they cannot use it, or only at high cost." },
        { term: "Mismatch", meaning: "The gap between what a design asks of people and what they can do, the part of disability that design creates." },
        { term: "Persona Spectrum", meaning: "Microsoft's prompt for thinking of the same exclusion as permanent, temporary or situational, such as one arm, an arm injury or holding a baby." },
        { term: "Situational impairment", meaning: "A limit on ability caused by the setting, such as cold hands, glare, noise, walking or divided attention." },
        { term: "Edge or extreme users", meaning: "People whose needs differ most from the assumed user; designing with them often reveals problems everyone has to a smaller degree." },
      ],
    },
    intermediate: {
      explanation: [
        "Inclusive design sits beside three neighbouring ideas, and the differences matter. [[accessibility-concept|Accessibility]] is an outcome: whether people can reach, use and take part. [[universal-design|Universal design]], in the CRPD's definition, is the design of products, environments, programmes and services usable by all people to the greatest extent possible without adaptation or specialised design, and it does not exclude assistive devices where needed {{src:un-crpd-2006}}. Cambridge's toolkit says universal design and design for all grew up in the built environment and in public provision, where the aim is the whole population, while inclusive design grew up in product design, where a company picks a target market and works within commercial constraints; for a website aimed at everyone, it says, the three come to the same thing {{src:cambridge-inclusive-design-toolkit}}. Accommodation is different again: an adjustment for one person.",
        "**Exclusion can be estimated.** The Cambridge team's case for inclusive design treats exclusion as a measurable product property: for each task, ask what it demands of vision, hearing, thinking, reach and dexterity, and mobility, then estimate how many people in the target population cannot meet that demand {{src:waller-et-al-2015}}. The point is not the exact figure, which depends on survey data, but the comparison: if a smaller button or a two-handed gesture raises the demand, the estimate shows who it costs. Decisions made at the concept stage matter most, because changes later become expensive {{src:waller-et-al-2015}}.",
        "**Permanent, temporary and situational.** Microsoft's Persona Spectrum asks a team to see one exclusion three ways: a person with one arm, a person with an arm in a cast, and a parent holding a baby all need one-handed use {{src:microsoft-inclusive-toolkit-2016}}. Research on situationally induced impairments supports the situational part: walking, divided attention, cold, glare, noise and rain all degrade how people use mobile devices, and devices can be designed to sense and adapt to them {{src:wobbrock-2019-siids}}. The framing is a prompt for widening a design's reach. It does not make a sunny screen equivalent to blindness, and a design that only fixes situational limits can still exclude disabled people.",
        "**Learning from diversity means involving people, not imagining them.** The Inclusive Design Research Centre asks for teams that include, and are guided by, people who have been excluded, and for a process that keeps asking 'who is still missing?' {{src:idrc-inclusive-design-philosophy}}. The Cambridge team recruits users at the boundary of the target population and some with severe capability loss, because their difficulties reveal problems that mainstream users have in milder form {{src:waller-et-al-2015}}. This is the practice that [[inclusive-research|inclusive research]] and [[co-design|co-design]] make concrete.",
        "**Simulation is a supplement, not a substitute.** Impairment simulators, such as glasses that blur vision or gloves that reduce dexterity, are cheap and fast, but the Cambridge authors say they should not be relied on alone, because no simulation can reproduce living with reduced capability every day {{src:waller-et-al-2015}}. Simulations can also mislead: in two experiments, people who briefly simulated blindness then judged blind people less capable of work and independent living, because the exercise showed the shock of a sudden loss rather than how people adapt {{src:silverman-gwinn-van-boven-2014}}. A simulator can help a team notice a demand; it cannot tell them what life with an impairment is like.",
      ],
      howItWorks: [
        "**Name the demands.** For each step of a task, list what it asks of people: seeing, hearing, reading, remembering, reaching, gripping, moving, time, money, connectivity, language.",
        "**Find who is excluded.** Ask which people cannot meet each demand, permanently, temporarily or in their setting; estimate the size of the group where data allow.",
        "**Learn from the people at the edges.** Involve excluded people in research and design, and study how they already work around the problem.",
        "**Reduce the demand or offer another route.** Change the design so it asks less, or provide a choice of ways (captions and a transcript; voice and keyboard; online and in person).",
        "**Check it extends.** Test whether the change helps other groups too, and that it does not create a new exclusion.",
        "**Ask who is still missing.** Repeat with the next most excluded group; inclusion is never finished.",
      ],
      implementation: [
        "Write exclusion into the brief: 'who can't use this and why' sits beside the target user and the business goal.",
        "Recruit disabled people and other excluded groups into research from discovery onwards, pay them, and adapt methods to their needs ([[inclusive-research|inclusive research]]).",
        "Use the permanent, temporary and situational prompt to widen [[personas|personas]] and scenarios, while keeping disabled people's experience central.",
        "Prefer designs that lower demands for everyone (larger targets, plain language, captions, generous time) and add settings for needs that conflict.",
        "Use impairment simulation only to help a team notice demands, never as evidence of what disabled people experience.",
        "Pair the inclusive process with an accessibility baseline such as [[wcag|WCAG]], and test the built product with assistive technology.",
      ],
      scenarios: [
        "Illustrative scenario. A bank designs a new mobile cheque deposit. The first prototype needs the phone held steady over the cheque in good light. The team lists the demands (steady hands, good vision, light), recruits people with tremor, people with low vision and people who often bank on the move, and watches them try. The fix is an automatic capture with audio and haptic cues as the cheque is framed, plus a fallback to post. People with tremor finish; so do people on a moving bus. A blind customer is still missing from the success list, so the team adds the option to pay in at a branch counter with staff help and keeps working on a non-visual capture.",
        "Illustrative scenario. A council writes a parking appeal form in legal language. Testing with people with learning disabilities shows they cannot tell what they are being asked. The team rewrites the questions in plain language and adds an example for each. Completion rises across all residents. The council still offers help by phone, because some residents do not use the web at all.",
      ],
    },
    advanced: {
      explanation: [
        "Inclusive design in HCI has roots in the late 1990s and 2000s. Newell and Gregor proposed 'user sensitive inclusive design' as a paradigm that brings disabled people inside [[user-centred-design|user-centred design]] rather than serving them through separate specialist products {{src:newell-gregor-2000}}. In the UK, the Cambridge Engineering Design Centre built its toolkit and exclusion estimates over about ten years of work with companies, and argued that inclusive products reach wider markets as populations age {{src:waller-et-al-2015}}. Microsoft's 2016 toolkit popularised the method among product teams {{src:microsoft-inclusive-toolkit-2016}}, and OCAD University's Inclusive Design Research Centre developed a version centred on digital flexibility and on design within complex systems {{src:idrc-inclusive-design-philosophy}}.",
        "Several schools share the goal and differ on emphasis. The **Cambridge** school is engineering-led: it quantifies capability demands and exclusion, and accepts that a commercial product targets a market {{src:cambridge-inclusive-design-toolkit}} {{src:waller-et-al-2015}}. The **Microsoft** school is a team practice built around exclusion, diversity and extension {{src:microsoft-inclusive-toolkit-2016}}. The **IDRC** school treats inclusion as one-size-fits-one: digital systems can reconfigure for each person, so the goal is flexible, adaptable design and self-determination rather than a single best compromise {{src:idrc-inclusive-design-philosophy}}. **Ability-based design** in HCI makes a related shift, from asking what a person cannot do to designing systems around what they can do, including systems that adapt to the user {{src:wobbrock-et-al-2011}}.",
        "Inclusive design also answers a social problem, not only a functional one. In interviews with 20 people who used assistive technology, Shinohara and Wobbrock found that devices could mark users as disabled in others' eyes, that people used them anyway because access came first, and that two misperceptions surrounded them: that a device removes a disability and that disabled people would be helpless without it {{src:shinohara-wobbrock-2011}}. Their conclusion was that accessibility should be built into mainstream technology where possible, and that assistive devices should be designed for social acceptability. This is part of the case for designing inclusively into mainstream products instead of leaving needs to special devices.",
        "The method carries risks of its own. Its appeal to empathy has been criticised: Bennett and Rosner analysed popular empathy activities in design and argued that building empathy can distance disabled people from the processes meant to include them, positioning them as 'other' to be understood instead of as participants and experts; they proposed empathy guided by disabled people's lived experience {{src:bennett-rosner-2019}}. Mankoff, Hayes and Kasnitz argue that disability studies and assistive-technology research often differ in what they treat as the problem, and that a disability-studies lens changes which problems researchers choose and how their work affects disabled people {{src:mankoff-hayes-kasnitz-2010}}. And the 'extend to many' argument can be misused: if a feature is justified only by how many non-disabled people benefit, the needs of the smallest groups lose out.",
        "The evidence base is uneven. The principles and definitions come from standards bodies, industry toolkits and research centres; their authority is professional, not experimental. The strongest empirical findings concern specific parts of the method: situational impairments degrade mobile interaction {{src:wobbrock-2019-siids}}, disability simulation can worsen attitudes {{src:silverman-gwinn-van-boven-2014}}, and assistive devices carry social meanings that affect their use {{src:shinohara-wobbrock-2011}}. Commercial claims that inclusive design increases sales come mostly from case studies; they are plausible, but not established by controlled comparison.",
      ],
      evidence: [
        "Definitions and principles: the BSI definition quoted by Cambridge's toolkit {{src:cambridge-inclusive-design-toolkit}}, Microsoft's three principles {{src:microsoft-inclusive-toolkit-2016}} and the IDRC's three dimensions {{src:idrc-inclusive-design-philosophy}} are professional frameworks; their authority rests on adoption and expert consensus, not on experiments.",
        "Disability simulation: two experiments found that briefly simulating blindness lowered participants' judgements of blind people's capability for work and independent living (abstract read) {{src:silverman-gwinn-van-boven-2014}}.",
        "Situational impairments: a decade of research summarised by Wobbrock catalogues setting factors, such as walking, cold, glare and noise, that degrade mobile use, and a sense-model-adapt pattern for designing around them (abstract read) {{src:wobbrock-2019-siids}}.",
        "Social acceptability: an interview study with 20 assistive-technology users found that devices marked people as disabled and that misperceptions surrounded their use (abstract read) {{src:shinohara-wobbrock-2011}}.",
        "Industry practice: the Cambridge team's case rests on ten years of applied work with companies and on population capability data (full text read) {{src:waller-et-al-2015}}; it is a reasoned argument with examples, not a controlled trial.",
      ],
      debates: [
        "**One-size-fits-all or one-size-fits-one?** Universal design seeks one design that serves most people; the IDRC argues that digital systems can and should adapt to each person; Cambridge accepts families of products and target markets. Each has costs: adaptation is harder to discover and maintain; a single compromise may suit nobody fully.",
        "**Empathy or participation?** Empathy exercises are common in design training; critics argue they position disabled people as objects of understanding rather than as participants with expertise.",
        "**Disability-first or everyone-first?** Framing inclusive design around 'everyone benefits' wins support, but can dilute attention to disabled people, for whom exclusion is lasting and serious.",
        "**Commercial or rights-based?** Cambridge frames inclusive design partly as a business case; rights-based approaches hold that access is owed whether or not it pays.",
      ],
      alternativeModels: [
        "[[universal-design|Universal design]]: one design usable by as many people as possible without adaptation, from architecture and public provision.",
        "Ability-based design: systems designed around and adapting to what each user can do {{src:wobbrock-et-al-2011}}.",
        "Assistive technology and accommodation: separate devices or adjustments for particular needs, complementary rather than competing.",
        "[[participatory-design|Participatory design]] and [[co-design|co-design]]: methods that give excluded people a share in design decisions, which inclusive design draws on.",
      ],
    },
  },

  origin: {
    contributors: ["Alan Newell and Peter Gregor", "University of Cambridge Engineering Design Centre (P. John Clarkson and colleagues)", "British Standards Institution", "Microsoft Inclusive Design team", "Inclusive Design Research Centre, OCAD University"],
    period: "HCI proposals from 2000; British Standard BS 7000-6 in 2005; Cambridge toolkit and exclusion estimates through the 2000s; Microsoft's toolkit in 2016",
    problem:
      "Mainstream products were designed for an assumed average user, leaving disabled and older people to specialist products or none, and treating their needs as a niche outside ordinary design.",
    narrative: [
      "**From special products to mainstream design.** Newell and Gregor argued in 2000 for bringing disabled people inside user-centred design, a new paradigm they called user sensitive inclusive design {{src:newell-gregor-2000}}.",
      "**A British standard and an engineering toolkit.** BS 7000-6:2005 defined inclusive design for mainstream products and services; the Cambridge Engineering Design Centre built tools to estimate exclusion and made the business case to companies {{src:cambridge-inclusive-design-toolkit}} {{src:waller-et-al-2015}}.",
      "**A team methodology.** Microsoft's 2016 toolkit set out three principles and the Persona Spectrum for product teams {{src:microsoft-inclusive-toolkit-2016}}.",
      "**One-size-fits-one.** The IDRC developed an approach for digital systems built on flexibility, diverse teams and 'who is still missing?' {{src:idrc-inclusive-design-philosophy}}.",
    ],
    attributionNote:
      "Inclusive design has no single founder. The academy names groups whose published work it read; earlier work in the UK and elsewhere (including histories of the field not read for this entry) is not covered. Dates for BS 7000-6 come from Cambridge's toolkit page, not from the standard itself, which was not read.",
  },

  application: {
    summary: [
      "Inclusive design applies wherever a mainstream product or service is made: it decides who the design asks too much of, and whether they have another way through.",
    ],
    web: [
      "Captions and transcripts, plain language, generous time limits and forms that accept the real variety of names, addresses and genders.",
      "Settings for text size, contrast, motion and density, so conflicting needs can be met without one compromise.",
    ],
    mobile: [
      "One-handed use, large targets and alternatives to precise gestures, for tremor, injury and a busy hand alike.",
      "Designs that keep working in glare, cold, noise and while walking, and that sense context where it helps {{src:wobbrock-2019-siids}}.",
    ],
    enterprise: [
      "Workplace tools that staff must use: exclusion here blocks people from their own jobs, so involve disabled employees in selection and design.",
    ],
    services: [
      "Several channels for the same service (online, phone, in person), so no single demand, such as internet access, excludes people.",
      "Physical products and spaces: grips, reach, labels and instructions designed against the range of capability, not an average.",
    ],
    steps: [
      "List the demands each task step makes. Output: a demand list. Mistake: listing features instead of what they ask of people.",
      "Identify who is excluded by each demand, including permanent, temporary and situational cases. Output: an exclusion list, with estimates where data exist.",
      "Recruit excluded people into research and design. Output: observed adaptations and problems. Mistake: relying on simulation or on staff assumptions.",
      "Redesign to reduce demands or add routes. Output: changed design and options. Mistake: adding a separate 'accessible version' that drifts out of date.",
      "Test the change with the original group and others. Output: evidence that it includes, and that it creates no new exclusion.",
      "Ask who is still missing and repeat. Output: the next group and the next change.",
    ],
  },

  whenToUse: [
    "At the start of any mainstream product, service or feature, when decisions about demands are still cheap to change.",
    "When a product serves a broad public, such as government, health, banking, transport or education.",
    "When reviewing an existing design for who it leaves out, before an accessibility audit.",
  ],
  whenNotToUse: [
    "As a substitute for meeting accessibility standards and legal duties: inclusive design should exceed them, not replace them.",
    "As a reason to withhold an individual accommodation that a person needs now, while waiting for a more inclusive design.",
    "As a label for empathy workshops or simulations without involving the people who are excluded.",
  ],
  advantages: [
    "Finds problems at the concept stage, when changes are cheapest.",
    "Changes made for excluded groups often help many others too.",
    "Treats disabled people as participants and experts rather than as an afterthought.",
    "Reduces the need for separate specialist products that can mark users as different {{src:shinohara-wobbrock-2011}}.",
  ],
  limitations: [
    "No design includes everyone; teams must choose, and those choices can quietly drop the smallest groups.",
    "Its principles come from professional frameworks; there is little controlled evidence comparing inclusive processes with others.",
    "Estimating exclusion depends on population data that may be dated or not cover every capability.",
    "Empathy and simulation activities can mislead and distance disabled people if used in place of participation {{src:bennett-rosner-2019}} {{src:silverman-gwinn-van-boven-2014}}.",
    "Flexible, configurable designs are harder to discover, build and maintain than a single default.",
  ],
  misconceptions: [
    { myth: "Inclusive design means one design for everyone.", reality: "Cambridge's toolkit says this is rarely possible; inclusive design may produce families of products, and the IDRC favours designs that adapt to each person." },
    { myth: "Inclusive design and accessibility are the same thing.", reality: "Accessibility is an outcome; inclusive design is a method. Microsoft says the method should make products more accessible but is not a process for meeting accessibility standards." },
    { myth: "Inclusive design is only about disability.", reality: "It starts from disability and also considers age, language, culture, gender, income and other forms of difference." },
    { myth: "Wearing a blindfold or thick gloves shows what disability is like.", reality: "Simulation shows the shock of a sudden loss, not how disabled people live and adapt, and has been found to lower judgements of their capability." },
    { myth: "Situational limits are the same as disability.", reality: "A noisy train and deafness share a design response, captions, but not the experience. The framing widens a design's reach; it does not equate them." },
    { myth: "If most people benefit, the design is inclusive.", reality: "A design can help the majority and still exclude a small group completely; inclusive design keeps asking who is still missing." },
  ],

  relations: [
    { target: "accessibility-concept", type: "complementary-to", note: "Accessibility is the outcome of access without barriers; inclusive design is a method that, practised well, produces more accessible results." },
    { target: "universal-design", type: "contrasts-with", note: "Universal design seeks one design usable by everyone without adaptation, from the built environment; inclusive design accepts target users, families of products or adaptation." },
    { target: "models-of-disability", type: "derived-from", note: "Inclusive design's idea of exclusion as a mismatch between people and design draws on the social and interactional models of disability." },
    { target: "inclusive-design-principles", type: "related-to", note: "Published principles turn the approach into practical guidance for teams." },
    { target: "inclusive-research", type: "applied-in", note: "Learning from diversity depends on research with excluded people, adapted to their needs." },
    { target: "co-design", type: "applied-in", note: "Co-design gives excluded people a share in design decisions, which the IDRC treats as central." },
    { target: "participatory-design", type: "related-to", note: "Participatory design's tradition of involving the people affected informs inclusive practice." },
    { target: "user-centred-design", type: "developed-from", note: "Newell and Gregor framed inclusive design as extending user-centred design to disabled people." },
    { target: "personas", type: "applied-in", note: "The Persona Spectrum widens personas to permanent, temporary and situational exclusion." },
    { target: "cognitive-accessibility", type: "related-to", note: "Cognitive and learning needs are among those inclusive design most often has to address beyond standards." },
    { target: "wcag", type: "related-to", note: "WCAG gives a testable baseline for web content; inclusive design asks who is excluded beyond it." },
  ],

  exercises: [
    {
      id: "inclusive-design-ex-demands",
      kind: "assignment",
      level: "beginner",
      title: "List the demands of a task",
      prompt: [
        "Choose one everyday digital task, such as buying a train ticket on a phone or booking a GP appointment online. List each step, and for each step write what it demands of people: seeing, hearing, reading, remembering, reaching, precise movement, time, money, connectivity or language.",
        "For three of those demands, name who is excluded permanently, temporarily and by their situation. Then propose one change that lowers the demand, and say who might still be missing after the change.",
      ],
      deliverable: "A table of steps and demands, three exclusion rows, one proposed change and one sentence on who is still missing.",
      criteria: ["Demands are stated as what the design asks, not as deficits in people", "Distinguishes permanent, temporary and situational exclusion without equating them", "The change lowers a demand or adds a route", "Names a group still excluded"],
    },
    {
      id: "inclusive-design-ex-simulation",
      kind: "critique",
      level: "intermediate",
      title: "Critique a simulation workshop",
      prompt: [
        "Illustrative brief. A product team plans an 'empathy day': staff will use the company app wearing blurring glasses and thick gloves, then share how it felt. The plan has no disabled participants.",
        "Write a short critique. Say what the exercise could usefully show, what it cannot show, and what risk it carries, using the evidence on disability simulation. Then redesign the day so it still uses simulators where they help, but puts disabled people in the role of experts and pays them.",
      ],
      deliverable: "A one-page critique and a revised plan.",
      criteria: ["Credits simulation for noticing demands and nothing more", "Cites the risk that simulation lowers judgements of disabled people's capability", "Revised plan involves disabled people as paid experts, not subjects of empathy", "States what the revised plan still cannot show"],
      exampleSolution: [
        "Illustrative answer. Blurring glasses can show a team that the app's grey text and small icons demand sharp vision; that is useful and cheap. They cannot show how a person with low vision actually uses a phone: with magnification, screen readers, high-contrast settings and years of practice. The exercise risks the effect Silverman and colleagues found, where a brief simulation left participants judging blind people as less capable, because it shows the shock of loss rather than adaptation.",
        "Revised plan: keep 30 minutes of simulators as a warm-up on demands only. Then pay four people with low vision or limited dexterity to use the app with their own settings and devices while the team observes; ask them to explain their workarounds. End by listing demands to reduce and asking who was not in the room. The plan still cannot speak for people with other impairments, or for the four participants' whole communities.",
      ],
    },
    {
      id: "inclusive-design-ex-schools",
      kind: "reflection",
      level: "advanced",
      title: "One size for all, or one size for one?",
      prompt: [
        "Pick a product you know with a large and varied user base, such as a national tax portal, a video platform or a bank app. Argue how it should balance a single inclusive default against configurable settings, drawing on the Cambridge, Microsoft and IDRC positions. Identify one group that each approach would serve best and one it might miss.",
      ],
      deliverable: "An essay of about 600 words.",
      criteria: ["Represents each school accurately", "Weighs discoverability and maintenance costs of configuration", "Names concrete groups served and missed", "Keeps disabled people's needs central rather than averaged away"],
    },
  ],

  quiz: [
    {
      id: "inclusive-design-q-definition",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Which statement best describes inclusive design?",
      options: [
        { text: "Designing mainstream products from the range of human diversity, so they work for as many people as reasonably possible.", correct: true, explanation: "This matches the BSI definition quoted by Cambridge and Microsoft's description of the method." },
        { text: "Building a separate accessible version of a product.", correct: false, explanation: "Inclusive design works on the mainstream product, without special adaptation where possible." },
        { text: "Passing a WCAG audit.", correct: false, explanation: "WCAG conformance is an accessibility baseline; inclusive design is a design method." },
        { text: "Making one product that suits every person equally.", correct: false, explanation: "Its proponents say this is rarely possible; they use target users, families of products or adaptation." },
      ],
      explanation: "Inclusive design is a method for mainstream design that starts from diversity and exclusion.",
    },
    {
      id: "inclusive-design-q-extend",
      kind: "scenario",
      level: "beginner",
      prompt: "A team adds captions to its videos for deaf viewers. Which other group most clearly benefits?",
      options: [
        { text: "People watching on a loud train.", correct: true, explanation: "They cannot hear the audio in that setting; captions remove the need." },
        { text: "People with no internet connection.", correct: false, explanation: "Captions do not help if the video cannot load." },
        { text: "People who cannot see the screen.", correct: false, explanation: "They need audio description or a transcript read by a screen reader." },
        { text: "Nobody else; captions are only for deaf viewers.", correct: false, explanation: "Solve for one, extend to many: captions help in many situations." },
      ],
      explanation: "A change made for one excluded group often extends to others who meet the same demand.",
    },
    {
      id: "inclusive-design-q-situational",
      kind: "true-false",
      level: "beginner",
      prompt: "True or false: designing for a parent holding a baby is equivalent to designing for a person with one arm.",
      options: [
        { text: "True", correct: false, explanation: "They share a design response, one-handed use, but not the experience, duration or consequences of exclusion." },
        { text: "False", correct: true, explanation: "The Persona Spectrum links them to widen a design's reach; it does not make them equivalent." },
      ],
      explanation: "Use the permanent, temporary and situational prompt to widen reach without equating experiences.",
    },
    {
      id: "inclusive-design-q-simulation",
      kind: "scenario",
      level: "intermediate",
      prompt: "After a blindfold exercise, a designer says, 'Now I know what it's like to be blind.' What does the evidence suggest?",
      options: [
        { text: "Simulation shows the shock of sudden loss, not adapted life, and has been found to lower judgements of blind people's capability.", correct: true, explanation: "Silverman, Gwinn and Van Boven found this in two experiments." },
        { text: "The designer now understands blind users well enough to design for them.", correct: false, explanation: "A short simulation cannot reproduce skills, tools and years of adaptation." },
        { text: "Simulation is the best substitute when disabled participants are hard to recruit.", correct: false, explanation: "Cambridge's authors say simulation should not be relied on alone; involvement is needed." },
        { text: "Simulation has no use in design.", correct: false, explanation: "It can help a team notice demands, cheaply; it cannot stand in for people's experience." },
      ],
      explanation: "Use simulation to notice demands; use participation to learn about lives.",
      revise: "inclusive-research",
    },
    {
      id: "inclusive-design-q-ud",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "According to Cambridge's Inclusive Design Toolkit, how does inclusive design differ from universal design?",
      options: [
        { text: "Universal design grew from the built environment and aims at the whole population; inclusive design grew from product design and accepts target markets and commercial constraints.", correct: true, explanation: "The page also says that for a website aimed at everyone, the approaches are equivalent." },
        { text: "Universal design is about software and inclusive design is about buildings.", correct: false, explanation: "It is the other way round in their origins." },
        { text: "Inclusive design ignores disability.", correct: false, explanation: "Disability is central to inclusive design." },
        { text: "They are unrelated fields.", correct: false, explanation: "They share the goal of designing for diversity and overlap heavily." },
      ],
      explanation: "The approaches share a goal and differ in origin and in how they treat a target population.",
      revise: "universal-design",
    },
    {
      id: "inclusive-design-q-mismatch",
      kind: "critique",
      level: "intermediate",
      prompt: "A product manager says, 'Only 2% of our users have a tremor, so the swipe-to-confirm gesture is fine.' Which response best applies inclusive design?",
      options: [
        { text: "The gesture is a demand the team chose; it also excludes people with an injured hand, people on a moving bus and people with cold hands, and a button alternative lowers the demand for all of them.", correct: true, explanation: "It locates the exclusion in the design and shows how a change extends." },
        { text: "2% is small, so the gesture can stay.", correct: false, explanation: "That ignores both the excluded group and the wider situational exclusion." },
        { text: "People with a tremor should use an assistive device.", correct: false, explanation: "That moves the burden to the person instead of changing the demand." },
        { text: "Remove all gestures from the product.", correct: false, explanation: "Gestures can stay if an alternative route exists." },
      ],
      explanation: "Treat exclusion as a mismatch the team created, and reduce the demand or add a route.",
    },
    {
      id: "inclusive-design-q-empathy",
      kind: "critique",
      level: "advanced",
      prompt: "What is the central criticism Bennett and Rosner make of empathy activities in design?",
      options: [
        { text: "They can distance disabled people from design by positioning them as 'others' to be understood, rather than as participants with expertise.", correct: true, explanation: "They propose empathy guided by disabled people's lived experience instead." },
        { text: "Empathy has no place in design.", correct: false, explanation: "They reimagine empathy; they do not reject it." },
        { text: "Empathy activities are too expensive.", correct: false, explanation: "Their criticism is about relationships and knowledge, not cost." },
        { text: "Designers already understand disabled people well.", correct: false, explanation: "Their argument is that empathy exercises can produce false understanding." },
      ],
      explanation: "Empathy without participation can widen the gap it is meant to close.",
    },
    {
      id: "inclusive-design-q-one-size",
      kind: "multiple-choice",
      level: "advanced",
      prompt: "What does the Inclusive Design Research Centre mean by 'one-size-fits-one'?",
      options: [
        { text: "Digital systems can be configured to fit each person, within an integrated whole, respecting self-determination.", correct: true, explanation: "The IDRC contrasts this with a single design for everyone." },
        { text: "Design for one persona only.", correct: false, explanation: "It is about fitting each individual, not a single persona." },
        { text: "Build custom products for every customer.", correct: false, explanation: "The fit comes from flexibility in one integrated system, not separate products." },
        { text: "Design for the average person.", correct: false, explanation: "The IDRC argues averages serve the margins badly." },
      ],
      explanation: "One-size-fits-one relies on flexibility and personal choice.",
    },
  ],

  flashcards: [
    { id: "inclusive-design-fc-1", front: "Microsoft's three inclusive design principles", back: "Recognise exclusion; learn from diversity; solve for one, extend to many." },
    { id: "inclusive-design-fc-2", front: "Accessibility vs inclusive design (Microsoft)", back: "Accessibility is an attribute of the result; inclusive design is a method." },
    { id: "inclusive-design-fc-3", front: "Persona Spectrum", back: "One exclusion seen as permanent, temporary and situational, e.g. one arm, a broken arm, holding a baby." },
    { id: "inclusive-design-fc-4", front: "Why not rely on impairment simulation?", back: "It shows sudden loss, not adapted life, and has been found to lower judgements of disabled people's capability." },
    { id: "inclusive-design-fc-5", front: "IDRC's recurring question", back: "Who is still missing?" },
  ],

  references: [
    { source: "microsoft-inclusive-toolkit-2016", role: "primary", note: "Three principles, mismatch, Persona Spectrum, accessibility vs inclusive design; manual and site read." },
    { source: "cambridge-inclusive-design-toolkit", role: "primary", note: "BSI definition, continuum of ability, relation to universal design; page read." },
    { source: "idrc-inclusive-design-philosophy", role: "primary", note: "Three dimensions, one-size-fits-one, 'who is still missing?'; page read." },
    { source: "waller-et-al-2015", role: "primary", note: "The Cambridge case for inclusive design, exclusion estimates and the limits of simulation; full text read." },
    { source: "silverman-gwinn-van-boven-2014", role: "primary", note: "Disability simulation lowered judged capability; abstract read." },
    { source: "wobbrock-2019-siids", role: "primary", note: "Situationally induced impairments on mobile devices; abstract read." },
    { source: "shinohara-wobbrock-2011", role: "primary", note: "Social meanings of assistive technology use; abstract read." },
    { source: "newell-gregor-2000", role: "further", note: "User sensitive inclusive design as a paradigm; abstract read." },
    { source: "wobbrock-et-al-2011", role: "further", note: "Ability-based design; abstract read." },
    { source: "bennett-rosner-2019", role: "further", note: "Critique of empathy activities in design; abstract read." },
    { source: "mankoff-hayes-kasnitz-2010", role: "further", note: "Disability studies as critical inquiry for assistive technology; abstract read." },
    { source: "un-crpd-2006", role: "standard", note: "Definition of universal design." },
    { source: "who-icf-2001", role: "explanatory", note: "Functioning and disability as an interaction with contextual factors." },
  ],
  evidence: "professional-guideline",
  evidenceNote:
    "Inclusive design's definitions and principles come from a British Standard (quoted, not read), industry and university toolkits and a research centre; their authority is professional consensus, not experiment. Specific claims used here rest on peer-reviewed work: the Cambridge case for inclusive design (full text read), and abstracts of studies on disability simulation, situational impairments, the social meanings of assistive technology, ability-based design and critiques of empathy. No controlled study comparing inclusive design processes with others was found, and commercial benefit claims in toolkits were not repeated.",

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
