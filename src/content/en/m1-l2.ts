import type { Lesson } from "../types";

// English version of lesson 2 (src/content/m1.ts). Same structure, numbers and quiz answers.
export const lesson2: Lesson = {
  id: "m1-l2",
  num: 2,
  title: "Problem statement and analysis of analogues",
  hours: 2,
  goal: "State the problem without a solution and find a “white spot” among the analogues.",
  outcome:
    "A problem card, a Problem Statement, an HMW, a matrix of 5–10 analogues, a search log and 1–2 white spots.",
  theory: [
    {
      h: "From notes to a clear problem and a map of rivals",
      figure: {
        kind: "route",
        title: "Lesson route: 70 minutes",
        items: [
          { title: "Findings on one page", result: "Problem card", tag: "15 min" },
          { title: "One sentence and a question", result: "Problem Statement, HMW", tag: "10 min" },
          { title: "Searching for ways", result: "Search log", tag: "20 min" },
          { title: "Comparison", result: "Analogue matrix", tag: "15 min" },
          { title: "What is missing", result: "1–2 white spots", tag: "10 min" },
        ],
      },
      p: [
        "After the interviews you have quotes and numbers. Now you write the problem precisely and find out what you are competing with.",
        "The main rival is often not another product but how people cope today: by hand, in Excel or not at all. Juicero raised about 120 million dollars for a Wi-Fi juicer — and then journalists showed that its juice packs could be squeezed by hand.",
      ],
      rule: "Start from your notes of the 3 interviews.",
    },
    {
      h: "Step 1. Gather the findings into a problem card",
      figure: {
        kind: "equation",
        title: "The cost of the problem for one teacher",
        caption:
          "Frequency × time per case × number of people; in money — hours × cost of an hour.",
        ops: ["×", "=", "×", "="],
        items: [
          { value: "40 min", label: "per set" },
          { value: "12", label: "sets a week" },
          { value: "8 h", label: "a week" },
          { value: "5 000 ₸", label: "cost of an hour" },
          { value: "40 000 ₸", label: "lost a week" },
        ],
      },
      p: [
        "The problem card puts all the interview findings on one page. It shows what is already proven and what is still a guess.",
        "Every number needs a source: an interview, a measurement or a document.",
      ],
      table: {
        head: ["Field", "Running case"],
        rows: [
          ["Who suffers", "A maths teacher of grades 7–9"],
          ["Situation", "Finds by hand the step where a student’s reasoning broke"],
          [
            "Losses",
            "40 min × 12 sets = 8 hours a week (by their account); about 1 missed cause in 10",
          ],
          [
            "Root cause",
            "The map of typical mistakes isn’t written down; the auto-check sees only the answer",
          ],
          [
            "Evidence",
            "3 interviews: “The auto-check puts a cross, and I still read the solution myself”",
          ],
        ],
      },
      rule: "Loss = how often × time per case × number of people. In money: hours × cost of an hour.",
    },
    {
      h: "Step 2. Write the problem in one sentence",
      figure: {
        kind: "formula",
        title: "The Problem Statement in parts",
        parts: [
          { label: "Who", value: "A maths teacher" },
          { label: "When", value: "Marking written solutions" },
          {
            label: "What gets in the way",
            value: "Searches by hand for where the reasoning broke",
          },
          { label: "Consequence", value: "40 minutes per 10 works and 1 miss in 10" },
        ],
      },
      p: [
        "One sentence makes you choose what matters. This sentence is called the Problem Statement: who → when → what gets in the way → consequence. Check it:",
      ],
      list: [
        "No solution words: AI, agent, bot, app, platform.",
        "There is a number that can be checked.",
        "A respondent would say: “Yes, that’s about me.”",
      ],
      example:
        "When marking written solutions, a maths teacher searches by hand for where each student’s reasoning broke, spends about 40 minutes per 10 works and misses the cause of a mistake in about 1 case out of 10.",
    },
    {
      h: "Step 2. Turn it into a “How might we…” question",
      figure: {
        kind: "outcomes",
        title: "Which HMW question fits",
        items: [
          {
            title: "Too narrow",
            text: "“How do we add a check button to Word?” — the solution is already chosen",
            tone: "stop",
          },
          {
            title: "Too broad",
            text: "“How do we improve teachers’ work?” — the result can’t be checked",
            tone: "stop",
          },
          {
            title: "Fits",
            text: "“How might we cut marking time without missing more causes of mistakes?”",
            tone: "go",
          },
        ],
      },
      p: [
        "A problem says what is bad; a question opens ways to fix it. Write 3–5 “How might we…” questions (HMW) and choose the one that has a goal and a limit and allows several answers.",
      ],
    },
    {
      h: "Step 3. Know what counts as an analogue",
      figure: {
        kind: "cards",
        title: "4 types of analogues",
        items: [
          {
            title: "Direct",
            text: "A product made for exactly this task",
            note: "A foreign AI tutor",
          },
          { title: "Indirect", text: "A general tool adapted to it", note: "Auto-check, AI chat" },
          {
            title: "Manual",
            text: "Your own process or someone else’s work",
            note: "Excel, a methodologist colleague",
          },
          {
            title: "Doing nothing",
            text: "Change nothing and accept the losses",
            note: "Look at the answer only",
          },
        ],
      },
      p: [
        "An analogue is any way people solve the problem now — not only similar products. People compare you with what they do today, so include at least 3 of these 4 types.",
      ],
      rule: "Manual work and “doing nothing” are analogues too. Often they are the strongest.",
    },
    {
      h: "Step 3. Search in different places and keep a log",
      figure: {
        kind: "funnel",
        title: "The running case’s search log",
        caption:
          "4 sources in the log; 6 analogues made it into the matrix after checking their websites and documentation.",
        items: [
          { value: 36, label: "found by 4 queries" },
          { value: 9, label: "fit the task" },
          { value: 6, label: "made it into the matrix" },
        ],
      },
      p: [
        "One search engine shows first what is well advertised. Use at least 5 queries — by task, by role and by category, in Russian, Kazakh and English — and different sources.",
      ],
      table: {
        head: ["What", "Where"],
        rows: [
          ["Products", "Search engines, Product Hunt, G2"],
          ["Code and models", "GitHub, Hugging Face"],
          ["Patents and papers", "Google Patents, PATENTSCOPE, Google Scholar"],
          ["People", "Respondents: “What did you use, and why did you stop?”"],
        ],
      },
      rule: "Log every search: date, source, query, what you found. Without a log, “there are no analogues” is not accepted. Open the website of every analogue an AI suggests: it can make products up.",
    },
    {
      h: "Step 4. Compare the analogues in a matrix",
      figure: {
        kind: "matrix",
        title: "The running case’s analogue matrix",
        legend:
          "+ good · ± partly · − poor · ? could not check. There is no fast way that sees the cause of a mistake and keeps privacy.",
        head: ["Analogue", "Speed", "Cause of mistake", "Rus. & Kaz.", "Mistake map", "Privacy"],
        rows: [
          { name: "Excel and reading", cells: ["−", "+", "+", "±", "+"] },
          { name: "Methodologist colleague", cells: ["−", "+", "+", "+", "+"] },
          { name: "Answer-key auto-check", cells: ["+", "−", "+", "−", "+"] },
          { name: "Foreign AI tutor", cells: ["+", "+", "?", "±", "±"] },
          { name: "General AI chat", cells: ["±", "±", "+", "−", "−"] },
          { name: "Answer only", cells: ["+", "−", "+", "−", "+"] },
        ],
      },
      p: [
        "A list of names explains nothing. A table puts all the ways side by side and shows who is strong at what.",
      ],
      list: [
        "Rows: 5–10 analogues. Columns: 4–7 criteria that people named in the interviews.",
        "Scores: + good, ± partly, − poor, ? couldn’t check. Note the source of every score.",
        "Try the 2 strongest analogues on the same made-up example.",
      ],
    },
    {
      h: "Step 5. Find the “white spot”",
      figure: {
        kind: "venn",
        title: "The white spot is where three conditions meet",
        center: "White spot",
        items: [
          { title: "Weak for everyone", text: "No analogue covers it" },
          {
            title: "Matters to people",
            text: "At least 2 respondents said so themselves, with quotes",
          },
          { title: "Within your reach", text: "Can be built and tested during the course" },
        ],
      },
      p: [
        "A white spot is something important that no analogue does well. It is the seed of your novelty. It counts only when all three conditions above hold.",
      ],
      rule: "Ask: why is this spot still empty? Maybe it is harder than it looks or nobody needs it. Write the answer down as a risk.",
      example:
        "In the case, the fast ways don’t see the cause of a mistake or send children’s data outside, and the careful ways are slow. “You can’t paste work into a chat, it has the child’s name” (interview 2).",
    },
  ],
  terms: [
    ["Problem Statement", "Who → when → what gets in the way → consequence, with no solution"],
    [
      "Problem card",
      "Who suffers, the situation, how it’s done now, losses in numbers, cause, evidence, success",
    ],
    ["HMW", "How Might We — a “How might we…” question that allows several solutions"],
    ["Analogue", "Any way of solving the problem now, including manual work and doing nothing"],
    ["Analogue matrix", "5–10 analogues × 4–7 criteria from interviews; every score has a source"],
    [
      "“White spot”",
      "What analogues don’t do or do badly and what matters to people; the basis of novelty",
    ],
    ["Search log", "Where you searched, with what queries, when, and what you found"],
  ],
  templates: [
    {
      name: "Problem card",
      body: "Who suffers: [role]\nSituation: when [condition], they have to [task]\nHow it’s done now: [steps, tools]\nLosses: [numbers and the source of each]\nRoot cause: [from the 5 Whys]\nEvidence: [N interviews, quotes]\nSuccess: before [value] → after [value]",
    },
    {
      name: "Problem Statement",
      body: "[Who], when [situation], [how they do it now], loses [number: time, money, quality] and as a result [consequence].",
    },
    { name: "Search log", body: "Date | Source | Query | Found | Relevant | Conclusion" },
    {
      name: "Analogue matrix",
      body: "Analogue | Type | Criterion 1 | Criterion 2 | Criterion 3 | Criterion 4 | Criterion 5 | Source of scores\nScores: + good, ± partly, − poor, ? could not check",
    },
    {
      name: "Prompt: finding analogues",
      body: "Problem: [Problem Statement].\nSuggest 15 search queries in Russian, Kazakh and English: by the task, by the role and by the product category. Then suggest which direct, indirect and manual ways of solving it are worth checking. Don’t name a product unless you are sure it exists. I will check every option myself.",
    },
  ],
  practice: {
    title: "Card, matrix, log",
    minutes: 70,
    steps: [
      "Step 1. Fill in the problem card with numbers and quotes from the interviews. Put the source next to every number. (15 min)",
      "Step 2. Write a Problem Statement and check it against the 3 points. Write 3 HMW options and choose one. (10 min)",
      "Step 3. Write 5 queries, search at least 3 types of sources and keep the log as you go. (20 min)",
      "Step 4. Build the matrix: at least 5 analogues of 3 types and 5 criteria from the interviews. Give the source of the scores. (15 min)",
      "Step 5. Pick out 1–2 white spots, check the 3 conditions, back them with quotes and answer why this spot is empty. (10 min)",
    ],
    deliverable:
      "A problem card, a Problem Statement, an HMW, an analogue matrix and a search log.",
  },
  homework: [
    "Step 4. Run the 2 strongest analogues on one synthetic example and refine the scores in the matrix.",
    "Step 2. Show the Problem Statement to one of the respondents. If they don’t recognise their situation, fix the wording.",
  ],
  checklist: [
    "Every number on the card has a source; estimates are marked.",
    "The Problem Statement has no solution and has a number that can be checked.",
    "The HMW allows more than one solution.",
    "The matrix has at least 5 analogues of 3 types, including a manual way or doing nothing.",
    "The criteria come from the interviews; every score has a source.",
    "The log gives the date, source, query and conclusion; at least 3 types of sources were checked.",
    "The white spot meets the 3 conditions and is backed by at least 2 quotes.",
  ],
  mistakes: [
    "Writing “there are no analogues”. Usually it means you searched only services or used one query.",
    "Comparing only with AI services. Add manual work and doing nothing.",
    "Choosing criteria to fit your idea. Take them from the interviews.",
    "Stating losses without numbers and sources.",
    "Trusting a list of analogues from AI without checking: it can make up both a product and a feature.",
  ],
  quiz: [
    {
      q: "Which of these is a correct Problem Statement?",
      options: [
        "Recruiters need an AI agent that screens CVs by itself and saves hours of work",
        "A recruiter spends 2 hours a day on the first screening of CVs and misses strong candidates",
        "Recruiters have no convenient selection system, so the quality of hiring suffers",
      ],
      correct: 1,
      why: "It has who, the situation, the loss and the consequence, and no solution. “No system” is a solution in disguise.",
    },
    {
      q: "Which HMW wording fits best?",
      options: [
        "How might we build an AI agent into the recruiting system?",
        "How might we make recruiters’ work better and more efficient?",
        "How might we cut the time of the first screening without losing strong candidates?",
      ],
      correct: 2,
      why: "It has a goal and a constraint, and there can be several answers. The agent option has already chosen the solution, and “better and more efficient” can’t be checked.",
    },
    {
      q: "The respondents use no services and do everything by hand. What goes into the matrix?",
      options: [
        "Manual work and the other ways you found",
        "Nothing: no services means no analogues",
        "Only foreign services they don’t use",
      ],
      correct: 0,
      why: "Manual work is an analogue too, and it is what the user will compare you with first.",
    },
    {
      q: "You checked one Google query and found nothing. Can you write “there are no analogues”?",
      options: [
        "Yes, if you give the date of the search",
        "No: you need different queries, types of sources and a log",
        "Yes, if none of the respondents named an analogue",
      ],
      correct: 1,
      why: "One query proves nothing. The conclusion is accepted only if the search can be repeated from the log.",
    },
    {
      q: "All analogues are weak on one criterion, but no respondent mentioned it. Is it a white spot?",
      options: [
        "Not yet: its importance to people is not confirmed",
        "Yes: all the analogues are weak on this criterion",
        "Yes, if this criterion is easy to build",
      ],
      correct: 0,
      why: "A gap becomes an opportunity only if it matters to people. Go back to the respondents and ask about cases where it got in the way.",
    },
    {
      q: "An AI chat produced 10 analogues with descriptions of their features. What next?",
      options: [
        "Move the list into the matrix: it’s faster",
        "Keep only the ones that sound convincing",
        "Open each one’s website, check the features and record it in the log",
      ],
      correct: 2,
      why: "A model can make up both a product and a feature. Only what you have checked goes into the matrix.",
    },
  ],
};
