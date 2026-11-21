import type { Lesson } from "../types";

// English version of lesson 1 (src/content/m1.ts). Same structure, numbers and quiz answers.
export const lesson1: Lesson = {
  id: "m1-l1",
  num: 1,
  title: "The professional problem and CustDev",
  hours: 2,
  goal: "Find a real, recurring problem of a specialist and confirm it with interviews.",
  outcome:
    "A screening table of 3 problems, an interview script and notes from 3 interviews, a chain of 5 Whys, a JTBD statement and a written decision: go ahead, reframe or drop it.",
  theory: [
    {
      h: "Before you build: check that the problem is real",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "3 problems with numbers", result: "3 entries", tag: "Class" },
          { title: "Scoring and choice", result: "Leading problem", tag: "Class" },
          { title: "Questions and invitations", result: "Script", tag: "Class" },
          {
            title: "3 interviews of 20 minutes",
            result: "3 sets of notes",
            tag: "Home",
            home: true,
          },
          { title: "Cause and decision", result: "5 Whys, JTBD", tag: "Home", home: true },
        ],
      },
      p: [
        "Many projects fail not because of bad code but because nobody needed them. In a CB Insights study of 101 failed start-ups, 42% named “no market need” as a reason.",
        "So in this lesson you build nothing. You check that real people have a real problem. This is called CustDev (customer development): testing the problem on people before you spend time on a solution.",
      ],
      rule: "Your job now is to learn the truth about the problem, not to defend your idea.",
    },
    {
      h: "Step 1. Write down 3 problems, not ideas",
      figure: {
        kind: "formula",
        title: "The problem formula, using the teacher as an example",
        parts: [
          { label: "Who", value: "A maths teacher" },
          { label: "Situation", value: "Marks solutions by hand" },
          { label: "What they lose", value: "Time" },
          { label: "How much", value: "40 minutes per 10 works" },
          { label: "How often", value: "12 sets a week" },
        ],
      },
      p: [
        "An idea can’t be tested; a problem with numbers can. Write each problem with the formula above: who → in what situation → what they lose → how much → how often.",
        "Write three, so that you have something to compare. Look at your own work, ask a specialist “What took the most time last week?”, and look for workarounds — a home-made Excel, a macro, an intern on the task. A workaround means the loss is real.",
      ],
      table: {
        head: ["Idea", "Problem"],
        rows: [
          [
            "An agent for teachers",
            "A maths teacher marks solutions by hand: 40 minutes per 10 works, 12 sets a week",
          ],
          [
            "AI for HR",
            "A recruiter reads 100 applications per vacancy by hand: 4 hours per vacancy",
          ],
        ],
      },
      rule: "No exact number yet? Write your estimate and mark it as an estimate.",
    },
    {
      h: "Step 2. Score the problems and choose one",
      figure: {
        kind: "scores",
        title: "Screening the teacher’s three problems",
        max: 12,
        mark: 9,
        markLabel: "Threshold: 9 of 12, no zeros for data and safety",
        items: [
          { name: "Marking written solutions", score: 10, verdict: "We take it", pass: true },
          { name: "Term report", score: 7, verdict: "Too low: 9 needed" },
          {
            name: "Final grade prediction",
            score: 3,
            verdict: "Rejected: zero for data and safety",
          },
        ],
      },
      p: [
        "Even a real problem may not suit a course project: it is too rare, there are no examples to test on, or a mistake is dangerous. Give each problem 0, 1 or 2 points on six questions and add them up.",
      ],
      table: {
        head: ["Criterion", "Question", "2 points if…"],
        rows: [
          ["Frequency", "How often does it happen?", "Every week or more often"],
          ["Cost", "What does it cost?", "2 hours a week or more, or costly mistakes"],
          [
            "Structure",
            "Are the input and the result clear?",
            "Clear input, a result you can check",
          ],
          ["Data", "Can you get examples?", "Anonymised real examples"],
          ["Testability", "Can you measure “better”?", "A direct metric you can take now"],
          ["Safety", "What if the agent is wrong?", "The mistake is visible and easy to fix"],
        ],
      },
      rule: "A problem passes with 9 of 12 or more and no zero for Data or Safety. A zero there rules it out whatever the total.",
      example:
        "Marking solutions scored 10: it is frequent, costly and clear. Data and Safety got 1 each: real works contain children’s names, so we use made-up (synthetic) ones, and the teacher keeps the final decision.",
    },
    {
      h: "Step 3. Prepare questions about the past",
      figure: {
        kind: "contrast",
        title: "A question about the idea versus a question about the past",
        bad: "Gets polite answers",
        good: "Gets facts",
        rows: [
          ["“Would you use an AI agent?”", "“How did you mark work the last time?”"],
          ["“Does it usually take long?”", "“How long did the last marking take?”"],
          ["“How much would you pay?”", "“What have you tried, and what did it cost?”"],
        ],
      },
      p: [
        "Tell people your idea and they will praise it out of politeness. But they remember well what they did last week. So ask about real past cases, never about your idea. This is the main rule of The Mom Test by Rob Fitzpatrick.",
      ],
      table: {
        head: ["Minutes", "What to ask"],
        rows: [
          ["0–2", "“I’m studying how [role]s do [task]. I’m not selling anything.”"],
          ["2–10", "“Tell me about the last time you did it. What were the steps?”"],
          ["10–15", "“How long did it take? How often? What happens after a mistake?”"],
          ["15–20", "“What have you tried? Who else should I talk to?”"],
        ],
      },
      rule: "Check every question: it is about the past, has no “would” and doesn’t mention your idea. Invite at least 5 people who do the work themselves — you need 3 meetings.",
    },
    {
      h: "Step 4. Hold 3 interviews and write down facts",
      figure: {
        kind: "contrast",
        title: "What goes into the interview notes",
        bad: "Guess",
        good: "Fact",
        rows: [
          [
            "“Teachers find it inconvenient”",
            "“I spend almost an hour per set” — by their account",
          ],
          ["A number with no label", "Time by stopwatch — measured"],
          ["A retelling in your own words", "A verbatim quote in quotation marks"],
          ["A student’s work with a name", "An anonymised example"],
        ],
      },
      p: [
        "Memory quickly swaps what you heard for what you hoped to hear. Fill in the notes template right after each 20-minute conversation.",
      ],
      list: [
        "Quotes word for word, in quotation marks. Your conclusions go on a separate line.",
        "Mark every number: “by their account” or “measured”. People often misjudge their own time.",
        "No names or personal data. Ask for anonymised examples.",
      ],
      rule: "If you hear “Great idea!”, say thank you and ask: “How did you solve it the last time?”",
    },
    {
      h: "Step 5. Find the cause: 5 Whys",
      figure: {
        kind: "chain",
        title: "From the complaint to the cause",
        start: "Symptom: marking takes 40 minutes",
        end: "Cause",
        items: [
          "Every solution is read step by step by hand",
          "The auto-check only sees a wrong answer",
          "The cause of the mistake matters, and the key can’t tell causes apart",
          "The map of typical mistakes is written down nowhere",
          "Nobody is responsible for it",
        ],
      },
      p: [
        "A complaint is only a symptom. Ask “why?” again and again until you reach a cause you can change — usually 3 to 5 times. Back each answer with a fact from the interviews.",
      ],
      rule: "A chain that ends with “the employee is careless” isn’t finished. Ask why the process allows the mistake.",
      example:
        "In the case, one root cause is that the map of typical mistakes is written down nowhere. It can be fixed without any AI — and that is a useful finding too.",
    },
    {
      h: "Step 5. Name the person’s goal and decide",
      figure: {
        kind: "outcomes",
        title: "Three possible decisions",
        items: [
          {
            title: "Go ahead",
            text: "2 of 3 described the problem themselves, with a recent case and numbers",
            tone: "go",
          },
          {
            title: "Reframe",
            text: "The loss is real, but a different step, role or cause hurts",
            tone: "change",
          },
          {
            title: "Drop it",
            text: "No case, no numbers: “inconvenient but bearable”",
            tone: "stop",
          },
        ],
      },
      p: [
        "Write the person’s goal in one sentence, with no solution in it. This is the JTBD (job to be done): “When [situation], I want to [action], so that [result].”",
        "Then choose one of the three decisions above. Dropping a problem is a good result: you won’t spend the course on something nobody needs.",
      ],
      rule: "3 interviews don’t prove demand. They check that the problem isn’t made up.",
      example:
        "“When I receive written solutions, I want to see at once where and why each student’s reasoning broke, so that I can give them the next step the same day.”",
    },
    {
      h: "If the picture is still unclear",
      p: ["Optional methods for when the interviews didn’t give a clear answer."],
      table: {
        head: ["Method", "When", "What you get"],
        rows: [
          [
            "Observation",
            "The work is hard to describe in words",
            "The real steps and the losses people stopped noticing",
          ],
          ["Process map", "After 2–3 interviews", "Where exactly time is lost"],
          ["Survey", "Only after interviews", "How many people have the problem — not why"],
        ],
      },
      rule: "An AI chat can check your questions, but its answers are not interviews.",
    },
  ],
  terms: [
    ["CustDev", "Testing the problem and the need on real people before development"],
    [
      "Professional problem",
      "A recurring loss of time, money or quality for a specific specialist",
    ],
    ["The Mom Test", "Ask about the person’s past behaviour, not about your idea"],
    [
      "Workaround",
      "A home-made Excel, a macro or an intern instead of a ready tool; a sign of a real loss",
    ],
    [
      "Stop criterion",
      "A zero for “Data” or “Safety” rules a candidate out whatever the total score",
    ],
    ["As-is process map", "How the work is done now: steps, hand-offs, waiting, mistakes"],
    ["5 Whys", "Asking “why?” in a row until you reach a cause you can influence"],
    ["JTBD", "The “job” for which a person “hires” a solution"],
    ["No market need", "Lack of need — a common reason start-ups close"],
  ],
  templates: [
    { name: "JTBD", body: "When [situation], I want to [action], so that [result]" },
    {
      name: "Interview invitation",
      body: "Hello, [name]! I’m studying how [role]s do [task]. I’m not selling anything: I need your experience. Do you have 20 minutes this week? The questions are only about how you work now. I won’t record names or the company name.",
    },
    {
      name: "Interview notes",
      body: "Respondent: [role, experience, no name]\nDate: [date]\nLast case: [when, what happened]\nSteps: [how they did it]\nTime: [number, by their account]\nFrequency: [times a week]\nCost of a mistake: [what happens]\nWhat they tried: [tools, why they gave up]\nQuotes: [at least 2, word for word]\nMy conclusion: [separate from the facts]",
    },
    {
      name: "Prompt: checking interview questions",
      body: "You are a researcher who knows The Mom Test. Check my interview questions. For each one, say whether it asks about past experience and whether it contains a leading phrase, a hypothetical or a mention of the solution. Rewrite the bad questions.\nQuestions: [list]",
    },
  ],
  practice: {
    title: "Screening problems and preparing interviews",
    minutes: 60,
    steps: [
      "Step 1. Write down 3 problems by the formula: who → in what situation → what they lose → how much → how often. If there is no exact number, put your estimate and mark it. (10 min)",
      "Step 2. Score each problem on 6 criteria, add up the total, apply the stop criterion and choose a leader with 9 points or more. (15 min)",
      "Step 3. Write a script of 7 questions. Check each: it is about the past, has no “would” and doesn’t mention your idea. (15 min)",
      "Step 3. Hold an 8-minute trial interview with a partner: they note bad questions and the moments you talk about the idea. Fix the script. No partner — check the questions with the prompt from the templates. (15 min)",
      "Step 3. Send invitations to at least 5 people who do this work themselves: not everyone will reply, and you need 3 meetings. (5 min)",
    ],
    deliverable: "A screening table, an interview script and invitations sent.",
  },
  homework: [
    "Step 4. Before lesson 2, hold 3 interviews of 20 minutes: the problem card is built on them. Fill in the notes right after each conversation.",
    "Step 5. Build a chain of 5 Whys for the most frequent complaint and back each step with a fact.",
    "Step 5. Write down the user’s job in JTBD format.",
    "Step 5. Make a decision: go ahead, reframe or drop it. Back it with quotes.",
  ],
  checklist: [
    "Each of the 3 problems is written by the formula and contains a number.",
    "The leader has 9 points or more and no zero for “Data” and “Safety”.",
    "The script questions have no “would” and no words “agent” or “AI”.",
    "The interviews were held with people who do this work themselves.",
    "Every set of notes has the last case, the time, the cost of a mistake and at least 2 verbatim quotes.",
    "The chain of 5 Whys ends with a cause in the process, not in a person.",
    "The decision is written down and rests on facts from the interviews.",
  ],
  mistakes: [
    "Starting with technology: “I want to build a GPT agent”. First write the loss by the formula.",
    "Telling people about the idea at the start of the conversation. After that you hear politeness, not facts.",
    "Taking praise and “I’d buy it” as confirmation. Confirmation is a recent case, numbers and attempts to solve the problem.",
    "Asking only friends or only managers. Look for those who do the work themselves.",
    "Taking a problem with no way to get data. It can be tested neither in tests nor in the pilot.",
  ],
  quiz: [
    {
      q: "Which question follows the Mom Test?",
      options: [
        "Do you consider marking work by hand a big problem?",
        "Would you buy a service that marks work for you?",
        "How did you mark work the last time, and how long did it take?",
      ],
      correct: 2,
      why: "A question about a specific past case gives a fact. The other options collect opinions and promises.",
    },
    {
      q: "The interviewee says: “Great idea, I’d definitely use it.” What do you do?",
      options: [
        "Ask what they have already done to solve this task and whether they paid for it",
        "Record the answer as confirmation of demand",
        "Tell them more about the idea to strengthen their interest",
      ],
      correct: 0,
      why: "Praise and promises are not data. Go back to what the person has already done.",
    },
    {
      q: "A problem scored 10 of 12, but it has 0 for “Safety”. What do you do?",
      options: [
        "Take it: the total is above the threshold",
        "Drop it: this is a stop criterion",
        "Take it and change the score to 1",
      ],
      correct: 1,
      why: "A zero for safety means a mistake is irreversible. A high total doesn’t make up for it.",
    },
    {
      q: "After 3 interviews everyone agrees it is “inconvenient”, but no one recalled a recent case or tried to change anything. What is the decision?",
      options: [
        "Drop this problem or look for a different loss",
        "Go ahead: all three agreed",
        "Run a survey and confirm the result with a number",
      ],
      correct: 0,
      why: "No case, no numbers and no attempts to solve it means the loss isn’t that important. A survey won’t fix that.",
    },
    {
      q: "The chain of 5 Whys ended with “the employee is careless”. What next?",
      options: [
        "Record it as the root cause",
        "Stop: five questions have been asked",
        "Ask why the process allows such a mistake",
      ],
      correct: 2,
      why: "A cause in a person is rarely fixed. Look for what in the process lets the mistake happen and go unnoticed.",
    },
    {
      q: "When is a survey appropriate?",
      options: [
        "Before interviews, to understand what to ask",
        "After interviews, to estimate the scale",
        "Instead of interviews, because there will be more answers",
      ],
      correct: 1,
      why: "A survey shows how many people face the problem but doesn’t reveal causes. Its questions come from the interviews.",
    },
  ],
};
