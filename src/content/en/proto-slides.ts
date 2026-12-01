// A lesson's own presentation in English: the same slides, kinds and numbers as the Russian file
// src/content/proto-slides.ts (checked by src/test/proto-slides.test.ts).
import type { ProtoSlides } from "../proto-slides";

export const protoSlides: ProtoSlides = {
  "m1-l1": [
    {
      kind: "lesson-title",
      nav: "Start",
      eyebrow: "Lesson 1 · M1 Problem Discovery & Innovation",
      title: "A professional problem and CustDev",
      lead: "How to find a real problem in your profession and test it with people before you build a product.",
      meta: ["2 academic hours", "Practice — 60 minutes", "At home — 3 interviews"],
      robot: "wave",
    },
    {
      kind: "stat",
      nav: "Why",
      eyebrow: "Why this lesson",
      title: "Why projects go nowhere",
      value: "42%",
      text: "of failed start-ups named a lack of demand as the reason: the product was built, but people did not need it",
      source: "CB Insights, 101 post-mortems of failed start-ups",
      facts: [
        { value: "≈ 20%", label: "of new organisations close in their first year (BLS, USA)" },
        { value: "≈ 50%", label: "close within 5 years (BLS, USA)" },
      ],
      note: "Quibi raised $1.75 billion, launched in April 2020 and shut down in October of the same year.",
      robot: "search",
    },
    {
      kind: "route",
      nav: "Why",
      eyebrow: "The approach",
      title: "CustDev: testing the problem before development",
      lead: "Steve Blank described 4 stages. In this lesson you work on the first one.",
      items: [
        { title: "Customer discovery", text: "Do people have this problem?", tag: "Now" },
        {
          title: "Customer validation",
          text: "Are they ready to use a solution or pay for it?",
          tag: "Later",
        },
        { title: "Customer creation", text: "How do you reach the wider market?", tag: "Later" },
        {
          title: "Company building",
          text: "How does a project grow into an organisation?",
          tag: "Later",
        },
      ],
      current: 0,
      rule: "CustDev does not prove that a product will take off. It shows cheaply that nobody needs it.",
      robot: "tablet",
    },
    {
      kind: "compare",
      nav: "Why",
      eyebrow: "The approach",
      title: "The usual path and CustDev",
      labels: ["The usual path", "CustDev"],
      rows: [
        {
          topic: "Where we start",
          bad: "With an idea and features",
          good: "With people and their problem",
        },
        {
          topic: "When we learn the truth",
          bad: "After the launch, when the money is spent",
          good: "Before development, while change is cheap",
        },
        {
          topic: "What counts as proof",
          bad: "Praise and forecasts",
          good: "Recent cases, numbers and attempts to solve the problem",
        },
        { topic: "What a mistake costs", bad: "Months of work", good: "A few conversations" },
      ],
      robot: "search",
    },
    {
      kind: "route",
      nav: "Why",
      eyebrow: "The lesson's route",
      title: "5 steps from a problem to a decision",
      lead: "Today you build nothing. You find out the truth about the problem.",
      items: [
        { title: "Find 3 problems", text: "Write each one down with numbers", tag: "In class" },
        {
          title: "Score and choose",
          text: "The screening table and the leading problem",
          tag: "In class",
        },
        { title: "Prepare the interviews", text: "A script and invitations", tag: "In class" },
        { title: "Hold 3 interviews", text: "20 minutes each, with notes", tag: "At home" },
        { title: "Find the cause", text: "5 whys, the JTBD and a decision", tag: "At home" },
      ],
      rule: "Go through every step before you think about an agent.",
      robot: "wave",
    },
    {
      kind: "formula",
      nav: "Step 1",
      eyebrow: "Step 1 · A problem, not an idea",
      title: "A problem is written down so that it can be measured",
      idea: "“An agent for teachers”",
      parts: [
        { label: "Who", value: "A maths teacher" },
        { label: "In what situation", value: "Goes through written solutions by hand" },
        { label: "What they lose", value: "Time spent finding mistakes" },
        { label: "How much", value: "40 minutes per set of 10 pieces of work" },
        { label: "How often", value: "12 sets a week" },
      ],
      rule: "Who → in what situation → what they lose → how much → how often.",
      robot: "search",
    },
    {
      kind: "points",
      nav: "Step 1",
      eyebrow: "Step 1 · Where to look",
      title: "You need 3 problems to have something to compare",
      items: [
        {
          term: "Your own work",
          text: "What did you do by hand last week, copy between files or re-check after others?",
        },
        {
          term: "A specialist you know",
          text: "“What took the most time last week? Show me what it looks like.”",
        },
        {
          term: "Observation",
          text: "Sit next to someone for an hour: people get used to losses and stop mentioning them.",
        },
        { term: "Professional chats", text: "Search for “by hand”, “again”, “how do you do”." },
      ],
      rule: "Is there a workaround — a home-made spreadsheet, a macro, an intern on the task? Then the loss is real.",
      robot: "search",
    },
    {
      kind: "scores",
      nav: "Step 2",
      eyebrow: "Step 2 · Screening",
      title: "We choose by criteria, not by liking the idea",
      criteria: ["Frequency", "Cost", "Structure", "Data", "Testability", "Safety"],
      total: "Total",
      items: [
        {
          name: "Going through written solutions",
          scores: [2, 2, 2, 1, 2, 1],
          verdict: "10 — take it",
          pass: true,
        },
        {
          name: "The term report",
          scores: [0, 1, 2, 1, 1, 2],
          verdict: "7 — too low",
          pass: false,
        },
        {
          name: "Predicting the final mark",
          scores: [1, 2, 0, 0, 0, 0],
          verdict: "3 — reject",
          pass: false,
        },
      ],
      rule: "A problem passes with 9 of 12 or more and no zero for Data or Safety.",
      robot: "tablet",
    },
    {
      kind: "compare",
      nav: "Step 3",
      eyebrow: "Step 3 · The Mom Test",
      title: "Ask about the past, not about the idea",
      labels: ["Bad", "Good"],
      rows: [
        {
          bad: "“Would you use an AI agent to go through solutions?”",
          good: "“Tell me how you went through the work last time”",
        },
        {
          bad: "“Does going through work usually take a lot of time?”",
          good: "“How long did the last one take?”",
        },
        {
          bad: "“How much would you pay for it?”",
          good: "“What have you already tried? What did it cost?”",
        },
      ],
      rule: "The question is about the past, has no “would” and does not mention your idea.",
      robot: "search",
    },
    {
      kind: "timeline",
      nav: "Step 3",
      eyebrow: "Step 3 · The script",
      title: "A 20-minute interview",
      items: [
        {
          time: "0–2 min",
          title: "Introduction",
          text: "“I'm studying how you do this work. I'm not selling anything.”",
        },
        {
          time: "2–10 min",
          title: "The last case",
          text: "“Tell me about the last time: how did it start, where did you get stuck?”",
        },
        {
          time: "10–15 min",
          title: "The cost",
          text: "“How long did it take? How often? What happens if you get it wrong?”",
        },
        {
          time: "15–18 min",
          title: "Attempts to solve it",
          text: "“What have you already tried? Why didn't it work?”",
        },
        { time: "18–20 min", title: "Closing", text: "“Who else is worth talking to?”" },
      ],
      rule: "You need 3 interviews with people who do this work themselves.",
      robot: "tablet",
    },
    {
      kind: "points",
      nav: "Step 4",
      eyebrow: "Step 4 · Notes",
      title: "Facts apart from guesses",
      items: [
        {
          term: "Quotes word for word",
          text: "In quotation marks, with conclusions on a separate line.",
        },
        {
          term: "Numbers labelled",
          text: "“In their words” or “measured”: people misjudge their own time.",
        },
        { term: "Right after the conversation", text: "While you still remember the details." },
        {
          term: "No personal data",
          text: "No names or documents. If you need an example, ask for an anonymised one.",
        },
      ],
      rule: "“Great idea!” → “Thank you. How did you deal with it last time?”",
      robot: "search",
    },
    {
      kind: "chain",
      nav: "Step 5",
      eyebrow: "Step 5 · 5 whys",
      title: "A complaint is a symptom. We look for the cause",
      items: [
        {
          q: "Why does going through the work take 40 minutes?",
          a: "Every solution is read step by step by hand",
        },
        {
          q: "Why by hand?",
          a: "An automatic check sees only a wrong answer, not where the reasoning broke",
        },
        {
          q: "Why not just mark the answer?",
          a: "The cause of the mistake matters, and an answer key cannot see it",
        },
        {
          q: "Why is the cause found from scratch each time?",
          a: "The map of typical mistakes is not written down anywhere",
        },
      ],
      end: "Two causes: the map of mistakes is not written down, and there is no tool to analyse the reasoning. The first is solved without AI.",
      robot: "search",
    },
    {
      kind: "quote",
      nav: "Step 5",
      eyebrow: "Step 5 · JTBD",
      title: "What job a person wants to get done",
      template: "When [situation], I want to [action], so that [result]",
      quote:
        "“When I receive written solutions, I want to see straight away where and why each pupil's reasoning broke, so that I can give them the next step the same day”",
      note: "A JTBD has no solution of yours in it — only the person's goal.",
      robot: "wave",
    },
    {
      kind: "outcomes",
      nav: "Step 5",
      eyebrow: "Step 5 · The decision",
      title: "After the interviews — one of three decisions",
      items: [
        {
          title: "We go on",
          text: "At least 2 of 3 described the problem themselves, recalled a recent case and gave numbers",
          tone: "go",
        },
        {
          title: "We change the wording",
          text: "The loss is real, but a different step, role or cause is what hurts",
          tone: "change",
        },
        {
          title: "We drop it",
          text: "No recent case and no numbers: “inconvenient, but bearable”",
          tone: "stop",
        },
      ],
      rule: "Dropping a problem is a good result: you will not spend the course on a product nobody needs.",
      robot: "trophy",
    },
    {
      kind: "tasks",
      nav: "Summary",
      eyebrow: "Practice",
      title: "What to do",
      groups: [
        {
          title: "In class · 60 minutes",
          items: [
            "Write down 3 problems using the formula",
            "Score them on 6 criteria and choose one",
            "Write a script of 7 questions and hold an 8-minute practice interview",
            "Send invitations to at least 5 people",
          ],
        },
        {
          title: "At home, before lesson 2",
          items: [
            "Hold 3 interviews of 20 minutes and fill in the notes",
            "Build a chain of 5 whys",
            "Write the JTBD and make a decision",
          ],
        },
      ],
      result:
        "the screening table, the script, 3 sets of notes, the chain of whys, the JTBD and a decision",
      robot: "tablet",
    },
    {
      kind: "summary",
      nav: "Summary",
      eyebrow: "The lesson in brief",
      title: "Key points",
      points: [
        "A project starts with a specific person's loss, not with a technology",
        "A problem is written down with numbers — otherwise the result cannot be checked",
        "Ask about the past and keep quiet about your idea",
        "A complaint is a symptom: look for the cause; sometimes AI is not needed",
        "Dropping a problem is a result too",
      ],
      next: "lesson 2 — wording the problem and analysing analogues.",
      robot: "trophy",
    },
  ],
};
