import type { StudioStep } from "../types";

// English version of src/content/m0-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in either language.
export const m0Studio: Record<string, StudioStep[]> = {
  "m0-l1": [
    {
      example: [
        [
          "Problem",
          "A maths teacher marking a set of 10 works spends about 40 minutes finding errors, 12 sets a week.",
        ],
        [
          "Hypothesis",
          "The assistant will cut marking from 43 to 26 minutes because it marks the step and the cause of each error in advance; wrong if more than 34 minutes.",
        ],
      ],
      fields: [
        {
          id: "problem",
          label: "Problem",
          hint: "Who + situation + what they lose + how much + how often",
        },
        {
          id: "hypothesis",
          label: "Hypothesis",
          hint: "Metric: baseline → target, mechanism and failure threshold",
        },
      ],
    },
    {
      example: [
        [
          "Diagram",
          "A solution without a name → the step with the error → the cause from the map of 20 errors → the next task; the teacher sends it.",
        ],
        [
          "Task for the agent",
          "“Add a ‘cause of error’ column; don’t change the input; check it on 3 solutions from the golden set.”",
        ],
        ["Quality", "20 synthetic solutions, 30 errors; main metric — Recall: 90%, Precision 84%."],
      ],
      fields: [
        {
          id: "steps",
          label: "The assistant’s diagram",
          hint: "Input → 2–4 steps → result; what the person decides",
        },
        {
          id: "data",
          label: "What data goes to the model",
          hint: "Only de-identified or synthetic",
        },
        {
          id: "task",
          label: "First task for the coding agent",
          hint: "What to do + what not to touch + how to check it in 10 minutes",
        },
        {
          id: "quality",
          label: "Golden set and main metric",
          hint: "How many examples, which answer is correct; Recall or Precision",
        },
      ],
    },
    {
      example: [
        ["Participants", "12 maths teachers from 3 schools; a dry run with 1 teacher."],
        [
          "Design and metric",
          "A set with and without the assistant, in alternating order; minutes per set and misses.",
        ],
        [
          "Verdict",
          "43 → 28 minutes, effect ≈ 35%: the 26-minute target is not reached, the threshold of 34 is not exceeded.",
        ],
      ],
      fields: [
        {
          id: "people",
          label: "Who the participants are and how many",
          hint: "10–20 people from the target group, not only people you know",
        },
        {
          id: "measure",
          label: "Design and metric",
          hint: "“Before / after”; the metric is measured the same way as the baseline",
        },
        {
          id: "verdict",
          label: "Verdict rule",
          hint: "At what numbers the hypothesis is confirmed, partly confirmed or rejected",
        },
      ],
    },
    {
      example: [
        [
          "Contribution",
          "An explicit map of typical errors cuts marking time without more misses.",
        ],
        [
          "Ablation",
          "Without the error map Recall falls from 90% to 67%: the contribution is 23 pp.",
        ],
        [
          "RQ",
          "How does an explicit map of errors affect maths teachers’ marking time and misses?",
        ],
      ],
      fields: [
        {
          id: "contribution",
          label: "The contribution in one sentence",
          hint: "Without the product’s name; which component you switch off for the ablation",
        },
        {
          id: "rq",
          label: "Research question (RQ)",
          hint: "How does [component] affect [whose] [metric]?",
        },
      ],
    },
    {
      example: [
        ["Buyer", "A private school; the user is the teacher."],
        [
          "Value and price",
          "15 min × 52 sets = 13 h × 5,000 ₸ = 65,000 ₸ a month; subscription 25,000 ₸.",
        ],
        ["Demand", "A letter of intent from the school."],
      ],
      fields: [
        {
          id: "buyer",
          label: "Who pays",
          hint: "The user and the buyer can be different people",
        },
        {
          id: "value",
          label: "Value in money and price",
          hint: "Time saved × frequency × hourly rate; the price is below the value",
        },
        {
          id: "proof",
          label: "An action that proves demand",
          hint: "A waiting list, a letter of intent, a paid pilot — not praise",
        },
      ],
    },
  ],
};
