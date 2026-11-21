import type { Lesson } from "../types";

// English version of lesson 3 (src/content/m1.ts). Same structure, numbers and quiz answers.
export const lesson3: Lesson = {
  id: "m1-l3",
  num: 3,
  title: "Novelty, rights and hypothesis",
  hours: 2,
  goal: "State a testable novelty and a hypothesis with a baseline and a failure criterion.",
  outcome:
    "A novelty statement, a hypothesis, a metrics table — a finished Problem Passport (10 points).",
  theory: [
    {
      h: "Show the difference — and prove it with numbers",
      figure: {
        kind: "route",
        title: "Lesson route",
        items: [
          { title: "How you differ", result: "Novelty statement", tag: "20 min" },
          { title: "Who owns the result", result: "3 lines on rights", tag: "5 min" },
          { title: "How the work goes now", result: "Baseline measurement", tag: "15 min" },
          {
            title: "Numbers and the failure condition",
            result: "Hypothesis and metrics",
            tag: "10 min",
          },
          { title: "Everything in one document", result: "Passport draft", tag: "10 min" },
        ],
      },
      p: [
        "You have a problem and a map of analogues. Now answer three questions: how you really differ, who owns the result, and how you will know that the solution worked.",
        "Write the numbers down before the test. Afterwards almost any result can be explained as a success.",
      ],
      rule: "At home you take the measurement and hand in the Problem Passport: 10 points, week 2.",
    },
    {
      h: "Step 1. Check your novelty",
      figure: {
        kind: "venn",
        title: "Novelty is where three checks are passed",
        center: "Novelty",
        items: [
          { title: "Difference", text: "The matrix shows which analogues don’t do it" },
          { title: "Significance", text: "At least 2 respondents called it important" },
          { title: "Testability", text: "It can be measured or shown in the M3 pilot" },
        ],
      },
      p: [
        "Novelty in this course is not a world discovery. It is a clear difference from the analogues you found, and it must pass the three checks above.",
      ],
      table: {
        head: ["Not novelty", "Why"],
        rows: [
          ["“We use a neural network”", "It is a tool, and almost everyone uses it"],
          ["“The first in the world”", "Can’t be proven: you only know what you found"],
          ["“More accurate than the others”", "Just words without numbers and a comparison"],
        ],
      },
    },
    {
      h: "Step 1. Write the novelty statement",
      figure: {
        kind: "formula",
        title: "The novelty statement formula",
        parts: [
          { label: "Who we differ from", value: "Manual marking and AI chats" },
          { label: "Our solution", value: "Finds the cause by the mistake map, with no names" },
          { label: "What it gives", value: "Marking takes less time" },
          { label: "What confirms it", value: "Matrix, log, measurement in M3" },
        ],
      },
      p: [
        "First name the type of difference that follows from your white spot. Usually one or two are enough:",
      ],
      list: [
        "New combination: a bundle the analogues don’t have.",
        "New segment: an unserved group, language or region.",
        "New quality: measurably better on one criterion.",
        "New constraint: works where analogues can’t, for example without personal data.",
      ],
      rule: "Write “among the analogues found”, not “in the world”.",
      example:
        "“Unlike manual marking and general AI chats, our solution finds the cause of a mistake using the map of typical mistakes and sends the model no names or classes. This can cut marking time without disclosing students’ data. Confirmed by a matrix of 6 analogues; to be tested in the pilot.”",
    },
    {
      h: "Step 2. Check who owns the result",
      figure: {
        kind: "contrast",
        title: "Rights: what is risky and what to do",
        bad: "Risk",
        good: "What to do now",
        rows: [
          ["Rules and prompts in a public repository", "Keep know-how in a private one"],
          ["A GPL library in a closed product", "A list of components with their licences"],
          ["Talked about an invention before filing", "First a consultation, then a presentation"],
          ["It’s unclear who did what", "Git history and a log of work with AI"],
        ],
      },
      p: [
        "Code, data and AI output may not fully belong to you. It is cheaper to check now than before the defence. Below is the law of Kazakhstan as of November 2026 — a guide, not legal advice.",
      ],
      table: {
        head: ["What", "Rule"],
        rows: [
          [
            "An idea or method",
            "Not protected by copyright. Protect the code, the data and the know-how",
          ],
          ["Your code", "Protected from the moment you write it. Keep the Git history"],
          [
            "Work done with AI",
            "Protected only with your creative contribution. Keep a log of what you decided and changed",
          ],
          [
            "Work for an employer",
            "The economic rights are the employer’s unless the contract says otherwise",
          ],
        ],
      },
      rule: "In the Passport, 3 lines are enough: who owns the rights, which third-party components you use and on what terms, and which data you may use.",
    },
    {
      h: "Step 3. Measure how things are now (baseline)",
      figure: {
        kind: "equation",
        title: "The baseline in the case",
        caption: "2 teachers × 3 sets; spread 35–51 minutes.",
        ops: ["÷", "≈"],
        items: [
          { value: "257 min", label: "sum of 6 measurements" },
          { value: "6", label: "measurements" },
          { value: "43 min", label: "per set on average" },
        ],
      },
      p: [
        "A baseline is the value of your metric before your solution. Numbers from interviews are only estimates, so measure:",
      ],
      list: [
        "Prepare 3 identical tasks on made-up data, with a key of planted mistakes.",
        "Ask at least 2 people to do them their usual way and time each task.",
        "Write down all the values, the average, the spread and the number of people.",
      ],
      example:
        "6 measurements: 38, 42, 47, 35, 44, 51 minutes — 43 on average (interviews said about 40). Of 30 planted mistakes, 4 causes were missed (13%). 2 people give a guide, not proof.",
    },
    {
      h: "Step 4. Write the hypothesis",
      figure: {
        kind: "formula",
        title: "The 5 parts of a hypothesis",
        parts: [
          { label: "Solution and audience", value: "An agent for maths teachers" },
          { label: "Metric", value: "Time per set of works" },
          { label: "Baseline and target", value: "43 → 26 minutes" },
          { label: "Mechanism", value: "The agent marks mistakes in advance" },
          { label: "Failure criterion", value: "> 34 minutes or > 13% misses" },
        ],
      },
      p: [
        "A hypothesis is a claim that can turn out to be wrong. It names the solution, the metric, the numbers before and after, why it will work and when you admit a mistake.",
      ],
      example:
        "“A marking agent for maths teachers will cut the time per set from 43 to 26 minutes with no more than 13% misses, because it marks the step and the cause of each mistake in advance. We are wrong if the time stays above 34 minutes or misses exceed 13%.”",
    },
    {
      h: "Step 4. Choose the metrics and the failure line",
      figure: {
        kind: "outcomes",
        title: "What the pilot will show",
        caption:
          "Target: 43 − 17 = 26 minutes (the agent removes 60% of the 28 minutes of searching). Threshold 34 minutes: saving less than 20% won’t pay off.",
        items: [
          { title: "Hypothesis confirmed", text: "≤ 26 minutes and misses ≤ 13%", tone: "go" },
          { title: "Partial effect", text: "27–34 minutes: explain the gap", tone: "change" },
          {
            title: "Hypothesis rejected",
            text: "> 34 minutes or misses > 13%: an honest result",
            tone: "stop",
          },
        ],
      },
      p: [
        "Choose one main metric — the reason the project exists — and 1–2 guardrail metrics that must not get worse. Otherwise time can fall while mistakes grow.",
        "Work the target out from how the solution works, and write the failure line down before the test, with a date: a Git commit will do.",
      ],
      table: {
        head: ["Metric", "Now", "Target"],
        rows: [
          ["Main: time per set", "43 min", "≤ 26 min"],
          ["Guardrail: missed causes", "13%", "≤ 13%"],
          ["Guardrail: names in requests to the model", "—", "0"],
        ],
      },
    },
    {
      h: "Step 5. The Problem Passport: what you hand in",
      figure: {
        kind: "equation",
        title: "Problem Passport: 10 points",
        ops: ["+", "+", "+", "="],
        items: [
          { value: "3", label: "Problem and evidence" },
          { value: "3", label: "Analogues" },
          { value: "2", label: "Novelty and rights" },
          { value: "2", label: "Hypothesis and metrics" },
          { value: "10", label: "points, week 2" },
        ],
      },
      p: [
        "One document of 1–2 pages that brings together the three lessons. Attach the interview notes and the search log separately. Due in week 2.",
      ],
      table: {
        head: ["Section", "What’s inside", "Points"],
        rows: [
          [
            "Problem and evidence",
            "Problem Statement, card, 3+ interviews with quotes, root cause",
            "3",
          ],
          ["Analogues", "Matrix of 5+ analogues of 3 types, search log, white spot", "3"],
          ["Novelty and rights", "Novelty statement, 3 checks, 3 lines on rights", "2"],
          ["Hypothesis and metrics", "Hypothesis, measured baseline, target, failure line", "2"],
        ],
      },
    },
    {
      h: "Step 5. Example: the case’s Passport in short",
      figure: {
        kind: "stages",
        title: "Where the Passport goes",
        here: "You are here",
        current: 2,
        items: [
          { title: "Lesson 1", text: "Problem and interviews" },
          { title: "Lesson 2", text: "Analogues and white spot" },
          { title: "Lesson 3", text: "Novelty and hypothesis" },
          { title: "M2", text: "We build the agent" },
          { title: "M3", text: "We test the hypothesis" },
        ],
      },
      table: {
        head: ["Section", "Content"],
        rows: [
          [
            "Problem",
            "A maths teacher searches by hand for where reasoning broke: 40 minutes per 10 works, about 1 miss in 10",
          ],
          [
            "Analogues",
            "6 analogues of 4 types. White spot: fast analysis of the causes of mistakes without sending names outside",
          ],
          [
            "Novelty",
            "A new combination and a new constraint: step-by-step analysis + mistake map + anonymisation",
          ],
          ["Rights", "The author’s own work; libraries under MIT and Apache-2.0; synthetic data"],
          [
            "Hypothesis",
            "From 43 to 26 minutes, misses ≤ 13%. Wrong if over 34 minutes or misses over 13%",
          ],
        ],
      },
    },
  ],
  terms: [
    ["Novelty (course)", "A justified and testable difference from the analogues"],
    [
      "IP objects",
      "Program, database, invention, utility model, know-how; an idea is not protected",
    ],
    [
      "Work for hire",
      "Created as part of job duties or an employer’s assignment; the economic rights are the employer’s unless the contract says otherwise",
    ],
    [
      "Hypothesis",
      "Audience, action, effect, way of measuring and the condition under which it is wrong",
    ],
    ["Baseline", "The value of the metric before adoption, obtained by measurement"],
    ["Primary metric", "The indicator the project exists for"],
    ["Guardrail metric", "An indicator that must not get worse for the sake of the primary one"],
    [
      "Failure criterion",
      "A threshold written down in advance at which the hypothesis is rejected",
    ],
    [
      "Problem Passport",
      "A 1–2 page document: problem, evidence, analogues, novelty, rights, hypothesis, metrics",
    ],
  ],
  templates: [
    {
      name: "Novelty statement",
      body: "Unlike [analogues], our solution [difference], which allows [effect], as confirmed by [comparison, test, pilot]",
    },
    {
      name: "Hypothesis",
      body: "We believe that [agent] for [users] will change [metric] from [baseline] to [target], because [mechanism]. The hypothesis is wrong if [failure criterion]",
    },
    {
      name: "Metrics table",
      body: "Type | Metric | Baseline (n, mean, spread) | Target | Failure criterion | How and when to measure",
    },
    {
      name: "Problem Passport",
      body: "1. Problem: [Problem Statement] + card\n2. Evidence: [N interviews, quotes, root cause]\n3. Analogues: [matrix, white spot]; search log in the appendix\n4. Novelty: [statement, type, how we will test it]\n5. Rights: [who owns them, third-party components, data sources]\n6. Hypothesis: [wording + failure criterion, date written]\n7. Metrics: [table]",
    },
    {
      name: "Prompt: checking the hypothesis",
      body: "Here is my hypothesis: [hypothesis]. The baseline was measured like this: [method, n].\nFind the weak spots: what else could explain such an effect, which metric could be improved at the cost of another, whether the target is realistic, whether the failure criterion is too lenient. Don’t praise; list only the problems and how to fix them.",
    },
  ],
  practice: {
    title: "Novelty, hypothesis and a Passport draft",
    minutes: 60,
    steps: [
      "Step 1. From the white spot, choose 1–2 types of novelty and check them: difference, significance, testability. (10 min)",
      "Step 1. Write the novelty statement from the template. Replace “better” and “unique” with a specific difference and a way of testing it. (10 min)",
      "Step 2. Write 3 lines on rights: who owns them, which third-party components you take and on what terms, which data you use. (5 min)",
      "Step 3. Prepare the baseline measurement: 3 tasks, a key, a stopwatch, participants. Do one task yourself to test the instructions. (15 min)",
      "Step 4. Write the hypothesis with a target and a failure criterion, fill in the metrics table: 1 primary and 1–2 guardrails. Until you have a measurement, mark the numbers as preliminary. (10 min)",
      "Step 5. Put together a Passport draft from the template and check the hypothesis with the prompt from the templates. (10 min)",
    ],
    deliverable:
      "A draft of the Problem Passport: card, matrix, novelty, rights, hypothesis, metrics.",
  },
  homework: [
    "Step 3. Take the baseline measurement with at least 2 participants and record all the values.",
    "Step 4. Refine the target and the failure criterion from the measurement results and record the date they were written.",
    "Step 5. Go through the checklist and hand in the Problem Passport. Due in week 2.",
  ],
  checklist: [
    "The novelty statement passes the 3 checks and speaks of the analogues found, not the whole world.",
    "The rights to the result, third-party components and data sources are stated.",
    "The baseline is measured, not taken from interviews: there are values, a mean, a spread and the number of participants.",
    "The target is worked out from the mechanism.",
    "The failure criterion is written as a number, and the record has a date.",
    "1 primary metric and 1–2 guardrails are chosen.",
    "The Passport is 1–2 pages; the notes and the log are attached separately.",
  ],
  mistakes: [
    "Novelty = “we have AI”. AI is a means, not a difference from the analogues.",
    "A target without a baseline: “we’ll cut it by 50%” from who knows what.",
    "Taking the baseline from interviews instead of a measurement.",
    "Inventing the failure criterion after the experiment.",
    "Keeping only the primary metric: it is easy to improve at the cost of quality.",
    "Remembering rights only before the defence.",
  ],
  quiz: [
    {
      q: "What does copyright protect?",
      options: [
        "The idea of a solution-marking service",
        "A method for finding the cause of a mistake",
        "The program’s source code",
      ],
      correct: 2,
      why: "A program is an object of copyright. Copyright doesn’t cover ideas and methods.",
    },
    {
      q: "Which novelty statement passes the three checks?",
      options: [
        "Among the 6 analogues found, none identifies the cause of a mistake by the mistake map without sending students’ names outside; we will test it by measurement",
        "Our service is the world’s first smart checker, based on the latest neural networks and better than all others",
        "Our solution uses the most advanced neural network, so it is noticeably more accurate and convenient than all known analogues",
      ],
      correct: 0,
      why: "It has a difference from the analogues found and a way of testing it. “The world’s first” and “the most advanced neural network” can’t be tested.",
    },
    {
      q: "An interview said: “Marking takes an hour.” Can you take that as the baseline?",
      options: [
        "Yes, if all three said so",
        "No: it is an estimate by their account; a measurement is needed",
        "Yes, if you round it down",
      ],
      correct: 1,
      why: "People often misjudge their own time. A baseline is obtained by measurement on identical tasks.",
    },
    {
      q: "When is the failure criterion written down?",
      options: [
        "After the pilot, when the data is visible",
        "At the defence, if someone asks",
        "Before the experiment",
      ],
      correct: 2,
      why: "Otherwise there is a temptation to fit the conclusion to the data.",
    },
    {
      q: "Time went down by 40%, but misses doubled. How do you assess the result?",
      options: [
        "Hypothesis confirmed: the primary metric was reached",
        "Hypothesis rejected: a guardrail metric got worse",
        "Remove the misses metric from the report",
      ],
      correct: 1,
      why: "This is exactly what a guardrail metric is for: a faster but more error-prone check is not a success. Hiding data is not allowed.",
    },
    {
      q: "You write a program as an assignment from your employer. Who owns the economic rights by default?",
      options: [
        "The employer, unless the contract says otherwise",
        "You, as the author",
        "The developer of the AI agent",
      ],
      correct: 0,
      why: "This is set by article 14 of the copyright law. Personal non-economic rights stay with the author.",
    },
    {
      q: "What helps show your contribution to code written together with an agent?",
      options: [
        "A repository name with your surname",
        "A “written without AI” note in the README",
        "A log: what you decided, what the agent generated, what you changed",
      ],
      correct: 2,
      why: "Under article 23 of the AI law the result is protected only if a person made a creative contribution, and you need to be able to show it. A false note breaks the rule of honest disclosure.",
    },
  ],
};
