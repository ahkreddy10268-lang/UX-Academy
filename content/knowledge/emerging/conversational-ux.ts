import { defineEntry } from "../../../lib/content/define";

export default defineEntry({
  id: "conversational-ux",
  slug: "conversational-ux",
  title: "Conversational UX",
  alternateNames: ["Conversation Design", "Dialogue Design", "Conversational interface design"],
  summary:
    "Designing interactions that work through turns of written or spoken language: what the system says, how it asks, how it recovers when it misunderstands and how it ends. Language replaces buttons and menus, so expectations, repair and closing become the designer's main materials.",
  definition:
    "**Conversational UX**, often called **conversation design**, is the design of interfaces that people use through turns of natural language, typed or spoken: chatbots, voice assistants and the conversational parts of other products. Google's guidance describes it as a synthesis of voice user interface design, interaction design, visual design, motion design, audio design and UX writing, with the flow of the conversation and its underlying logic at the centre {{src:google-conversation-design}}. Its distinctive problem is that the interface has few visible affordances: a chatbot reveals what it can do through conversation rather than through buttons, menus and links {{src:chaves-gerosa-2020}}. Practitioners draw on **conversation analysis**, the study of how people organise talk into turns, sequences and repairs {{src:moore-arar-2019}}, while research cautions that conversation with a machine is not the same activity as conversation between people {{src:clark-et-al-2019}} {{src:porcheron-et-al-2018}}.",
  primaryType: "discipline",
  secondaryTypes: [],
  domain: "emerging",
  subcategory: "modalities",
  tags: ["conversation design", "chatbots", "voice assistants", "conversation analysis", "repair", "turn-taking", "persona", "error handling", "expectations", "natural language"],
  difficulty: "intermediate",
  disciplines: ["Human-computer interaction", "Conversation analysis", "Linguistics", "UX writing", "Speech technology"],
  learningObjectives: [
    "Explain what makes conversational interfaces different from graphical ones, starting from the absence of visible affordances.",
    "Describe the conversational mechanics designers work with: openings, turns, cooperative answers, repair and closings.",
    "Apply repair and error-handling strategies to a breakdown in a chatbot or voice dialogue.",
    "Evaluate claims that conversational agents should be more human-like against the research on expectations and humanness.",
  ],
  prerequisites: ["ux-writing", "gulfs-of-execution-and-evaluation"],

  levels: {
    beginner: {
      explanation: [
        "In a graphical interface, what you can do is mostly on screen: buttons, menus, fields. In a **conversational interface** you type or speak, and the system answers in words. That changes the designer's materials. There are few visible clues to what the system can do; chatbots have to reveal their capabilities through conversation itself {{src:chaves-gerosa-2020}}. The design work moves into the dialogue: what the system says first, how it asks for information, what it does when it does not understand and how it ends.",
        "People bring strong expectations to anything that talks. In interviews with regular users of voice assistants, Luger and Sellen found expectations dramatically out of step with what the systems could actually do, particularly about their intelligence, capability and goals {{src:luger-sellen-2016}}. A review of experiments by Nass and Moon shows people applying social rules, such as politeness and reciprocity, to computers almost automatically {{src:nass-moon-2000}}. A conversational interface invites those expectations whether or not it can meet them.",
        "Much of conversation design is therefore about managing the gap. Tell people they are talking to a bot and what it can help with: in one usability study, participants were pleased when a business was open about using a bot, because they could adjust both their expectations and their language {{src:budiu-2018-chatbots}}. Plan for misunderstanding, because breakdowns are common {{src:ashktorab-et-al-2019}}. And end conversations clearly, because people signal they are done in indirect ways such as 'That's all, thanks' {{src:google-conversation-design}}.",
      ],
      analogy:
        "Calling a help desk you have never called before still follows a script everyone knows: a greeting that says who you have reached, a request, questions back and forth, a check when something is unclear, and a goodbye. Nobody hands you a manual, yet the exchange works because both sides know the pattern. Conversation design builds that pattern into a machine. The comparison has limits: people treat a bot differently from a person on the phone, and the best model may be a brief service encounter rather than a friendship {{src:clark-et-al-2019}}.",
      everydayExamples: [
        "A delivery chatbot that opens by saying it is automated and lists the three things it can do, then offers buttons for the common ones and a text box for anything else {{src:budiu-2018-chatbots}}.",
        "A voice assistant that, when it does not catch an answer, asks again briefly instead of repeating its whole question {{src:google-conversation-design}}.",
        "Someone asked 'Which shoes?' who answers 'the black ones, size 9', giving more than was asked; a well-designed system uses both details instead of asking for the size again {{src:google-conversation-design}}.",
      ],
      vocabulary: [
        { term: "Conversational interface", meaning: "An interface used through turns of natural language, typed or spoken, such as a chatbot or voice assistant." },
        { term: "Turn", meaning: "One contribution by one party to a conversation before the other party responds." },
        { term: "Breakdown", meaning: "A point where the conversation fails to progress, often because the system misunderstands the request." },
        { term: "Repair", meaning: "The work either party does to fix a problem of speaking, hearing or understanding so the conversation can continue." },
        { term: "System persona", meaning: "The defined character and style of the conversational partner, kept consistent across everything the system says." },
        { term: "Cooperative principle", meaning: "The assumption that participants in a conversation cooperate, giving relevant, clear information in the right amount." },
      ],
    },
    intermediate: {
      explanation: [
        "Conversation design borrows from **conversation analysis**, which studies how ordinary talk is organised. Its classic papers describe turn-taking as locally managed by the participants, turn by turn, and sensitive to who is being addressed {{src:sacks-schegloff-jefferson-1974}}, and they describe an organisation of **repair** for problems of speaking, hearing and understanding, with a preference for speakers to correct themselves {{src:schegloff-jefferson-sacks-1977}}. Moore and Arar's Natural Conversation Framework, developed at IBM Research, adapts this work to interface design through an interaction model of expandable sequences, a content format, a pattern language of 100 generic patterns and six basic user actions for navigating a conversation {{src:moore-arar-2019}}.",
        "Industry guidance adds practical rules. Google's conversation design guidance starts from the cooperative principle: users are cooperative, so they often offer more information than was asked, and the system should be cooperative too, giving as much information as is needed and no more, because saying too much is as unhelpful as saying too little. It asks designers to track context so that 'he' or 'what about a half dozen?' can be understood from earlier turns, and to handle implied meanings such as 'That's it' as a request to finish {{src:google-conversation-design}}. Its error guidance distinguishes not hearing anything from not understanding, and recommends short reprompts first, more support (options or examples) on a second attempt, and a graceful end, with other ways to complete the task, after two failures {{src:google-conversation-design}}.",
        "Research on use shows where designs fail. First-time chatbot users in one study preferred bots that either conversed in a human-like way or made good use of the turn-based messaging interface; the authors recommend clarifying the bot's capabilities, sustaining context, handling failures and ending conversations gracefully {{src:jain-et-al-2018}}. When breakdowns happen, 203 participants comparing eight repair strategies generally preferred bots that offered options or explained what they had understood, because those strategies show initiative and give the user something to act on {{src:ashktorab-et-al-2019}}. A review of 83 studies of text chatbots reports an analysis of 2,597 banking conversations in which conversations stalled mostly when the bot failed to recognise the user's intent or met input it did not expect, and users then either tried to leave (65%) or rephrased (35%) {{src:rapp-curti-boldi-2021}}.",
        "Voice raises further problems. Infrequent users of a phone assistant were frustrated when hands-free use was interrupted by requests to look at or tap the screen, and were embarrassed to use it in public; they also raised concerns about privacy and data ownership {{src:cowan-et-al-2017}}. Recordings of smart speakers in family homes show the device being fitted into other activities, such as dinner, and coordinated with the flow of talk around it {{src:porcheron-et-al-2018}}. Researchers have argued that voice still lacks a research-based set of design guidelines of its own {{src:murad-munteanu-2019}}.",
      ],
      howItWorks: [
        "An opening tells people who they are talking to and what it can do, which narrows the gap between expectation and capability {{src:luger-sellen-2016}} {{src:budiu-2018-chatbots}}.",
        "Each system turn asks or answers one thing in the user's language and keeps context from earlier turns, so people can refer back without repeating themselves {{src:google-conversation-design}}.",
        "Cooperative input is accepted in full: if a person gives two details at once, both are used {{src:google-conversation-design}}.",
        "Repair is planned: the system acknowledges what it did not understand and offers options or explains its interpretation, rather than repeating a generic error {{src:ashktorab-et-al-2019}}.",
        "Error handling escalates: a brief reprompt first, more support next, then a graceful exit with another route {{src:google-conversation-design}}.",
        "A closing recognises indirect signals that the person is finished and confirms what was done {{src:google-conversation-design}} {{src:jain-et-al-2018}}.",
      ],
      implementation: [
        "Write sample dialogues before building flows: the person's likely words, not only the happy path. Include over-informative answers, corrections and people changing their minds {{src:google-conversation-design}}.",
        "Define a system persona with a short list of attributes, so that different writers produce one consistent voice {{src:google-conversation-design}}.",
        "Disclose that the user is talking to a bot and state its scope in the first turn {{src:budiu-2018-chatbots}}.",
        "Offer buttons or chips for common answers and keep free text available: people in one study wanted both, and complained when they could not pick an option or could not type {{src:budiu-2018-chatbots}}.",
        "Design each repair prompt for its context, and test them with people who are not on the design team; options and explanations of what the bot understood were preferred in one study {{src:ashktorab-et-al-2019}}.",
        "For voice, keep the whole task in voice where hands-free use is the point, and consider where the device will be used, including in front of other people {{src:cowan-et-al-2017}}.",
        "Read real transcripts after launch: where conversations stall shows which intents and phrasings the design missed {{src:rapp-curti-boldi-2021}}.",
      ],
      scenarios: [
        "Illustrative scenario: a retailer's returns chatbot opens by saying it is a bot that handles orders and returns. A customer asks to return 'the blue trainers, size 9', then corrects themselves: 'no wait, the ones from March'. Instead of a generic 'I didn't understand', the bot asks which pair and offers the two recent orders and 'Something else' as options. The customer picks one, writes 'That's all, thanks', and the bot confirms the return and says goodbye.",
        "Illustrative scenario: a bank's voice line keeps failing on account numbers. Transcripts show people reading numbers in groups and adding 'that's it' at the end. The team adds both to what the system understands, shortens the first reprompt and, after a second failure, offers to transfer to a person.",
        "Illustrative scenario: a health service considers making its symptom checker 'chattier' and more personal. The team weighs the interview finding that people saw agents as tools and questioned the need for bonding with them {{src:clark-et-al-2019}}, and tests a plainer, task-focused version alongside the chattier one.",
      ],
    },
    advanced: {
      explanation: [
        "A central question for the field is how far conversation with machines should imitate conversation between people. The case for imitation rests on people's tendency to apply social rules to computers {{src:nass-moon-2000}}, and on a body of work on giving chatbots social characteristics: a survey of 56 papers proposes eleven, grouped as conversational intelligence (proactivity, conscientiousness, communicability), social intelligence (such as manners and damage control) and personification (identity and personality) {{src:chaves-gerosa-2020}}. The case against comes from studies of what people want. Interviewees described human conversation in social and transactional terms but conversation with agents in almost purely transactional terms, saw agents as tools rather than companions, and questioned the need for bonding; the authors propose treating human-agent conversation as a new genre, perhaps modelled on service encounters with strangers {{src:clark-et-al-2019}}.",
        "Conversation analysts make a related point from observation. Porcheron and colleagues found that use of a smart speaker at home is accomplished inside other social activities and coordinated with the sequence of talk around it, and they raise conceptual challenges to calling such interfaces 'conversational' at all {{src:porcheron-et-al-2018}}. On this view the useful borrowing from conversation analysis is not human-likeness but its account of how sequences, turns and repair are organised {{src:moore-arar-2019}}.",
        "Evidence on humanness is mixed. A systematic review of 83 papers reports studies in which a chatbot's expressions of sympathy were unsettling for some people and studies in which a human-like text chatbot produced no uncanny feelings, while an avatar that looked very human made a chatbot seem less competent {{src:rapp-curti-boldi-2021}}. The same review reports that knowing an interlocutor is a machine may reduce the effort people put into repairing misunderstandings {{src:rapp-curti-boldi-2021}}. These findings suggest that human-like cues change behaviour in ways that are not uniformly good, and that disclosure has consequences for how conversations go.",
        "The field's evidence has limits that matter for practice. Much of it is qualitative and small (14, 16, 17 and 20 participants in the studies read here), or based on scenarios and crowdworkers {{src:luger-sellen-2016}} {{src:jain-et-al-2018}} {{src:clark-et-al-2019}} {{src:cowan-et-al-2017}} {{src:ashktorab-et-al-2019}}, and almost all of it studies rule-based or intent-based assistants from before large language models became the common engine. Better language understanding changes how often breakdowns happen, but not the need for openings, repair and closings, nor the gap between what a fluent system sounds able to do and what it can do.",
      ],
      evidence: [
        "Interview studies: 14 users of voice assistants on the gap between expectation and experience {{src:luger-sellen-2016}} (abstract read); 17 people on what makes a good conversation with people and agents {{src:clark-et-al-2019}} (full text read).",
        "Focus groups with 20 mostly infrequent users of a phone assistant, producing six themes {{src:cowan-et-al-2017}}. Introduction, method and discussion read.",
        "A field study of month-long smart speaker deployments analysed with conversation analysis {{src:porcheron-et-al-2018}}. Abstract read.",
        "A multi-session study of 16 first-time chatbot users with eight chatbots {{src:jain-et-al-2018}}, and a scenario study of repair strategies with 203 crowdworkers {{src:ashktorab-et-al-2019}}. Abstracts read; the second also through a review's summary.",
        "Two literature reviews: social characteristics from 56 papers {{src:chaves-gerosa-2020}} and themes from 83 papers on text chatbots {{src:rapp-curti-boldi-2021}}. Read in the relevant sections.",
        "Foundations in conversation analysis {{src:sacks-schegloff-jefferson-1974}} {{src:schegloff-jefferson-sacks-1977}} and social responses to computers {{src:nass-moon-2000}}. Abstracts read.",
      ],
      debates: [
        "**Human-like or tool-like?** Work on social characteristics argues for designing in manners, personality and identity {{src:chaves-gerosa-2020}}; interview research suggests people want efficient, transactional exchanges and see agents as tools {{src:clark-et-al-2019}}.",
        "**Is it conversation at all?** Conversation analysts observing smart speakers question whether 'conversational' describes what happens {{src:porcheron-et-al-2018}}, while practitioners adapt conversation analysis precisely to make interfaces work more like conversation {{src:moore-arar-2019}}.",
        "**Guidelines or patterns?** Some researchers argue voice lacks research-based guidelines {{src:murad-munteanu-2019}}; others offer pattern languages built from conversation analysis {{src:moore-arar-2019}}; platform guidance fills the gap in practice {{src:google-conversation-design}}.",
        "**Disclosure and effort.** Disclosing a bot helps people calibrate expectations {{src:budiu-2018-chatbots}}, but knowing the partner is a machine may reduce the effort people put into repair {{src:rapp-curti-boldi-2021}}.",
      ],
      alternativeModels: [
        "**Conversation analysis as design basis.** Design from how talk is organised: sequences, turns and repair, as in the Natural Conversation Framework {{src:moore-arar-2019}}.",
        "**A new genre.** Treat human-agent conversation as its own genre with its own norms, modelled on brief service encounters rather than on friendship {{src:clark-et-al-2019}}.",
        "**Social characteristics model.** Design the bot's conversational intelligence, social intelligence and personification deliberately {{src:chaves-gerosa-2020}}.",
        "**Flow and persona guidance.** Platform guidance built on the cooperative principle, a system persona and escalating error handling {{src:google-conversation-design}}.",
      ],
    },
  },

  origin: {
    contributors: ["Joseph Weizenbaum", "Harvey Sacks", "Emanuel A. Schegloff", "Gail Jefferson", "Clifford Nass", "Ewa Luger", "Abigail Sellen", "Robert J. Moore", "Raphael Arar", "Leigh Clark", "Benjamin R. Cowan", "Martin Porcheron"],
    period: "1960s to the present",
    problem:
      "Natural language interfaces recognise words but lack conversational competence, and platforms supported language analysis better than the modelling of interaction, leaving designers to work out how conversation is organised from common sense {{src:moore-arar-2019}}.",
    narrative: [
      "In 1966 Joseph Weizenbaum described ELIZA, a program that made 'certain kinds of natural language conversation' between a person and a computer possible by matching key words and reassembling responses {{src:weizenbaum-1966}}.",
      "In the 1970s, conversation analysts described how people take turns and repair problems in talk {{src:sacks-schegloff-jefferson-1974}} {{src:schegloff-jefferson-sacks-1977}}. Later experiments showed people applying social rules to computers {{src:nass-moon-2000}}.",
      "From the early 2010s, voice assistants from the major technology companies brought conversation into everyday use, and research found a gulf between what users expected and what the systems did {{src:luger-sellen-2016}}. Chatbots on messaging platforms followed {{src:jain-et-al-2018}}, and practitioner guidance appeared from platform makers {{src:google-conversation-design}} and from IBM Research's adaptation of conversation analysis {{src:moore-arar-2019}}.",
      "By 2019 conversational interfaces had their own research venue, the International Conference on Conversational User Interfaces {{src:murad-munteanu-2019}}, and reviews were consolidating the research on text chatbots {{src:chaves-gerosa-2020}} {{src:rapp-curti-boldi-2021}}.",
    ],
    attributionNote:
      "Clark et al. (2019) was read in full in its arXiv version, Cowan et al. (2017) in its introduction, method and discussion, and the two reviews in their relevant sections. Luger and Sellen, Porcheron et al., Jain et al., Ashktorab et al., Murad and Munteanu, Moore and Arar, Weizenbaum, Nass and Moon and the two conversation analysis papers were read at abstract level; ACM pages and two repository copies refused automated access. Google's guidance was read in three pages and carries a notice that Conversational Actions were deprecated in June 2023.",
  },

  application: {
    summary: [
      "Conversational UX applies wherever language is the interface: customer-service and task chatbots, voice assistants and voice lines, and conversational features inside other products. The same mechanics (opening, turns, repair, closing) apply across them; channel and context change how they are written.",
    ],
    web: [
      "Customer-service and task chatbots on websites: disclose the bot, state its scope, combine buttons for common inputs with free text, and hand over to a person when the bot cannot help {{src:budiu-2018-chatbots}}.",
    ],
    mobile: [
      "Phone assistants and in-app chat: keep hands-free tasks in voice, and remember that people may be reluctant to speak to a device in public {{src:cowan-et-al-2017}}.",
    ],
    enterprise: [
      "Internal help and IT chatbots: use transcripts to find stalled conversations and missing intents, and design repair that offers the likely options {{src:rapp-curti-boldi-2021}} {{src:ashktorab-et-al-2019}}.",
    ],
    services: [
      "Telephone and smart-speaker services: design for shared spaces and interruptions, since use is woven into other activities in the home {{src:porcheron-et-al-2018}}, and give people another route when the conversation fails {{src:google-conversation-design}}.",
    ],
    steps: [
      "Define what the conversation is for and what it cannot do, and write the opening that says so.",
      "Write sample dialogues with real users' wording, including over-informative answers, corrections and indirect endings.",
      "Map the flow and the context each turn needs from earlier turns.",
      "Design repair and error prompts for each point where understanding can fail, with an exit to another channel.",
      "Test with people outside the team, then review transcripts after launch and revise.",
    ],
  },

  whenToUse: [
    "Designing chatbots, voice assistants, voice lines or conversational features in other products.",
    "Writing prompts, replies and error messages for any interface that takes natural language input.",
    "Reviewing an existing assistant whose transcripts show stalls, repeats or abandonment.",
  ],
  whenNotToUse: [
    "As a default replacement for a clear graphical interface: chatbots in one study handled simple linear flows but struggled when people deviated, and many tasks are faster with a form or a list {{src:budiu-2018-chatbots}}.",
    "When the goal is to make a bot pass as human: disclosure helps people calibrate their expectations and language {{src:budiu-2018-chatbots}}.",
    "As a way to add voice to a screen design without redesigning the flow: Google's guidance warns that logic built for a graphical interface almost never works as-is in conversation {{src:google-conversation-design}}.",
  ],
  advantages: [
    "People can use language they already know instead of learning an interface {{src:google-conversation-design}}.",
    "Supports hands-free and eyes-free use when designed for it {{src:cowan-et-al-2017}}.",
    "Can collect several details in one turn when people volunteer them {{src:google-conversation-design}}.",
    "Draws on a mature science of how conversation is organised {{src:moore-arar-2019}}.",
  ],
  limitations: [
    "Few visible affordances: people cannot see what the system can do, so capability has to be communicated in words {{src:chaves-gerosa-2020}}.",
    "Expectations easily outrun capability, which leads to disappointment {{src:luger-sellen-2016}}.",
    "Breakdowns are common, and stalled conversations often end with people leaving {{src:rapp-curti-boldi-2021}}.",
    "Voice raises social and privacy concerns in public and shared spaces {{src:cowan-et-al-2017}}.",
    "Much of the evidence is qualitative, small-sample or scenario-based, and predates assistants built on large language models.",
  ],
  misconceptions: [
    {
      myth: "Conversational means human-like: the more personality, the better.",
      reality:
        "People in one interview study saw agents as tools and wanted efficient, transactional exchanges {{src:clark-et-al-2019}}, and the evidence on human-like cues is mixed {{src:rapp-curti-boldi-2021}}. Persona matters for consistency, not for pretending to be a person.",
    },
    {
      myth: "Conversation design is only for voice.",
      reality:
        "It covers text chatbots as well as voice, and Google's guidance calls conversation inherently multimodal {{src:google-conversation-design}}.",
    },
    {
      myth: "Better language understanding removes the need for repair design.",
      reality:
        "Human conversation itself has a whole organisation of repair for problems of speaking, hearing and understanding {{src:schegloff-jefferson-sacks-1977}}. Misunderstandings will happen; what matters is how the system recovers {{src:ashktorab-et-al-2019}}.",
    },
    {
      myth: "A good error message is 'Sorry, I didn't understand'.",
      reality:
        "Generic errors give the person nothing to act on. Options and explanations of what was understood were preferred in a comparison of repair strategies {{src:ashktorab-et-al-2019}}, and errors should escalate in support rather than repeat {{src:google-conversation-design}}.",
    },
  ],

  relations: [
    { target: "voice-user-interfaces", type: "complementary-to", note: "Voice interfaces are one channel of conversational UX, with their own problems of hands-free use and shared spaces." },
    { target: "chatbot-design", type: "applied-in", note: "Chatbot design applies conversational UX to text-based assistants." },
    { target: "human-ai-interaction", type: "related-to", note: "Many conversational agents are AI-infused systems; setting expectations and handling errors overlap with the human-AI guidelines." },
    { target: "ux-writing", type: "related-to", note: "Conversation design is described as a synthesis that includes UX writing; every system turn is microcopy." },
    { target: "gulfs-of-execution-and-evaluation", type: "related-to", note: "Luger and Sellen used Norman's gulfs to explain the gap between what users expected of assistants and what they got." },
    { target: "error-recovery", type: "related-to", note: "Repair is error recovery carried out through dialogue." },
    { target: "mental-models", type: "related-to", note: "People's models of what a talking system can do drive their expectations and their language." },
  ],

  exercises: [
    {
      id: "conversational-ux-ex-transcript",
      kind: "critique",
      level: "beginner",
      title: "Read a conversation closely",
      prompt: [
        "Hold a short task-based conversation with a chatbot or voice assistant: check an order, book something or ask a factual question. Try one over-informative answer and one correction of yourself.",
        "Write out the transcript and mark the opening, each repair attempt and the closing.",
        "For each, say what worked and what did not, using the mechanics in this entry.",
      ],
      deliverable: "An annotated transcript with at least one observation on the opening, repair and closing.",
      criteria: [
        "Quotes the exact wording rather than paraphrasing",
        "Identifies whether the system used all the information volunteered",
        "Judges repair by whether it gave the user something to act on",
      ],
    },
    {
      id: "conversational-ux-ex-repair",
      kind: "assignment",
      level: "intermediate",
      title: "Design the repair",
      prompt: [
        "Choose a task a chatbot might handle, such as changing a delivery address. You may invent the service, but say that it is invented.",
        "Write the happy-path dialogue, then three breakdowns: the bot hears nothing, the bot does not understand, and the user corrects themselves.",
        "Write the system's first and second response to each breakdown, and the exit if the second attempt fails.",
      ],
      deliverable: "Sample dialogues for the happy path and three breakdowns, with escalating repair prompts.",
      criteria: [
        "First reprompts are short; second ones add options or examples",
        "At least one repair offers options or states what the bot understood",
        "Every failure path ends with another way to complete the task",
      ],
    },
    {
      id: "conversational-ux-ex-humanness",
      kind: "reflection",
      level: "advanced",
      title: "How human should it be?",
      prompt: [
        "A team wants its support assistant to have a warm, chatty personality with small talk and humour.",
        "Using the research on social characteristics, people's views of agent conversation and the mixed evidence on humanness, write a recommendation. Say which characteristics you would keep, which you would drop, and how you would test the decision.",
      ],
      criteria: [
        "Separates a consistent persona from human-likeness",
        "Uses the sources accurately, including their small samples",
        "Proposes a test with a measurable outcome, not only preference ratings",
      ],
    },
  ],

  quiz: [
    {
      id: "conversational-ux-q-affordance",
      kind: "multiple-choice",
      level: "beginner",
      prompt: "Why must a chatbot state what it can do in words?",
      options: [
        { text: "It has few visible affordances, so its capabilities are revealed through conversation rather than buttons and menus", correct: true, explanation: "This is the communicability problem described for chatbots." },
        { text: "Because users dislike buttons", correct: false, explanation: "Users in one study wanted buttons for common inputs as well as free text." },
        { text: "Because the law requires a list of features", correct: false, explanation: "The reason given in the research is usability, not law." },
        { text: "It does not need to; users always know", correct: false, explanation: "Research found users' expectations out of step with what assistants could do." },
      ],
      explanation: "Without visible controls, the opening turn carries the job of setting expectations.",
      revise: "conversational-ux",
    },
    {
      id: "conversational-ux-q-cooperative",
      kind: "scenario",
      level: "beginner",
      prompt: "A bot asks 'Which shoes?' and the user replies 'the black ones, size 9'. What should the bot do?",
      options: [
        { text: "Use both details and move on, without asking for the size again", correct: true, explanation: "Cooperative users often give more than was asked; asking again frustrates them." },
        { text: "Ask for the size, because it was not the question", correct: false, explanation: "That ignores information the user has already given." },
        { text: "Report an error", correct: false, explanation: "The answer is valid and more helpful than required." },
        { text: "Repeat the original question word for word", correct: false, explanation: "Verbatim repetition sounds robotic and ignores the answer." },
      ],
      explanation: "Design for cooperative, over-informative answers.",
      revise: "conversational-ux",
    },
    {
      id: "conversational-ux-q-repair",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "In Ashktorab and colleagues' study of repair strategies, which kinds did participants generally favour?",
      options: [
        { text: "Providing options and explanations of what the bot understood", correct: true, explanation: "They show initiative from the chatbot and give the user an action for recovering." },
        { text: "Repeating 'I didn't understand' until the user rephrases", correct: false, explanation: "Generic repetition gives the user nothing to act on." },
        { text: "Ending the conversation immediately", correct: false, explanation: "That was not among the favoured strategies." },
        { text: "Pretending to understand and continuing", correct: false, explanation: "Hiding a breakdown makes it harder to recover." },
      ],
      explanation: "Good repair acknowledges the problem and offers a way forward.",
      revise: "conversational-ux",
    },
    {
      id: "conversational-ux-q-errors",
      kind: "multiple-choice",
      level: "intermediate",
      prompt: "What does Google's conversation design guidance recommend after a first failure to understand?",
      options: [
        { text: "A short reprompt first, more support such as options or examples next, and a graceful end with another route after two failures", correct: true, explanation: "Error handling escalates in support and does not repeat itself." },
        { text: "The same full prompt repeated until the user succeeds", correct: false, explanation: "Repeating the original prompt verbatim sounds robotic." },
        { text: "A detailed explanation of the error on the first attempt", correct: false, explanation: "The guidance warns against dwelling on or over-explaining the first error." },
        { text: "Transfer to a human after the first failure, always", correct: false, explanation: "The guidance escalates gradually; handover is one of the routes at the end." },
      ],
      explanation: "Each attempt is a different context and deserves a different prompt.",
      revise: "conversational-ux",
    },
    {
      id: "conversational-ux-q-genre",
      kind: "critique",
      level: "advanced",
      prompt: "Which statement best reflects Clark and colleagues' conclusion about conversational agents?",
      options: [
        { text: "Human-agent conversation may be a new genre with its own norms, closer to brief service encounters than to friendship", correct: true, explanation: "Participants saw agents as tools and described agent conversation in transactional terms." },
        { text: "Agents should imitate human conversation as closely as possible to build friendships", correct: false, explanation: "Participants questioned the need for bonding with agents." },
        { text: "Conversation with agents should be abandoned", correct: false, explanation: "The authors see contexts where it is useful, such as health and wellbeing." },
        { text: "Users want more humour from agents above all", correct: false, explanation: "Humour was seen as a novelty in agent conversation." },
      ],
      explanation: "Inspired by human conversation, but not a copy of it.",
      revise: "conversational-ux",
    },
  ],

  flashcards: [
    { id: "conversational-ux-fc-1", front: "Conversational UX (definition)", back: "Designing interfaces used through turns of typed or spoken language: openings, turns, repair and closings." },
    { id: "conversational-ux-fc-2", front: "Communicability (chatbots)", back: "A chatbot's capacity to convey its features to users, needed because it has no buttons or menus to show them (Chaves and Gerosa)." },
    { id: "conversational-ux-fc-3", front: "Repair", back: "The work done to fix problems of speaking, hearing or understanding; human conversation prefers self-repair (Schegloff, Jefferson and Sacks 1977)." },
    { id: "conversational-ux-fc-4", front: "Preferred chatbot repair strategies", back: "Offering options and explaining what was understood (Ashktorab et al. 2019)." },
    { id: "conversational-ux-fc-5", front: "The expectation gap", back: "Users' expectations of assistants are out of step with what they can do (Luger and Sellen 2016)." },
  ],

  references: [
    { source: "google-conversation-design", role: "standard", note: "Platform guidance on conversation design, the cooperative principle and errors; three pages read." },
    { source: "moore-arar-2019", role: "primary", note: "Natural Conversation Framework; abstract read." },
    { source: "clark-et-al-2019", role: "primary", note: "What people value in conversation with agents; full text read." },
    { source: "luger-sellen-2016", role: "primary", note: "The gap between expectation and experience; abstract read." },
    { source: "cowan-et-al-2017", role: "primary", note: "Infrequent users of phone assistants; introduction, method and discussion read." },
    { source: "porcheron-et-al-2018", role: "primary", note: "Smart speakers in family homes; abstract read." },
    { source: "jain-et-al-2018", role: "primary", note: "First-time chatbot users; abstract read." },
    { source: "ashktorab-et-al-2019", role: "primary", note: "Repair strategy preferences; abstract read, with a review's summary." },
    { source: "chaves-gerosa-2020", role: "explanatory", note: "Social characteristics of chatbots; relevant sections read." },
    { source: "rapp-curti-boldi-2021", role: "explanatory", note: "Systematic review of text chatbots; relevant sections read." },
    { source: "budiu-2018-chatbots", role: "explanatory", note: "Usability study of chatbots; read." },
    { source: "sacks-schegloff-jefferson-1974", role: "further", note: "Turn-taking in conversation; abstract read." },
    { source: "schegloff-jefferson-sacks-1977", role: "further", note: "Organisation of repair; abstract read." },
    { source: "nass-moon-2000", role: "further", note: "Social responses to computers; abstract read." },
    { source: "weizenbaum-1966", role: "further", note: "ELIZA; abstract read." },
    { source: "murad-munteanu-2019", role: "further", note: "The case for VUI guidelines; abstract read." },
  ],
  evidence: "peer-reviewed",
  evidenceNote:
    "The discipline rests on peer-reviewed qualitative and experimental studies of conversational agents (interviews with 14 and 17 people, focus groups with 20, a 16-user multi-session study, a 203-person scenario study and a field study of smart speakers in homes), two literature reviews covering 56 and 83 papers, and the foundational conversation analysis literature, together with platform guidance and a practitioner usability study. Samples are small or scenario-based, and the studies read concern rule-based and intent-based assistants that predate large language models. Several sources were read at abstract level, as each reference notes.",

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
