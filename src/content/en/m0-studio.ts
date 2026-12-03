import type { StudioStep } from "../types";

// English version of src/content/m0-studio.ts. Field ids match the Russian ones, so answers a
// student wrote stay attached to the same fields in either language.
export const m0Studio: Record<string, StudioStep[]> = {
  "m0-l1": [
    {
      example: [
        [
          "Problem",
          "A maths teacher spends about 40 minutes marking a set of 10 works, 12 sets a week (3 interviews).",
        ],
        [
          "Hypothesis",
          "The assistant will cut marking from 43 to 26 minutes with no rise in misses; the hypothesis is wrong if more than 34 minutes remain.",
        ],
      ],
      fields: [
        {
          id: "problem",
          label: "Problem",
          hint: "Who → when → what they lose → how much → how often",
        },
        {
          id: "hypothesis",
          label: "Hypothesis",
          hint: "Metric: baseline → target, and the threshold at which you admit you were wrong",
        },
      ],
    },
    {
      example: [
        ["Input", "The text of a student’s solution without a name or class."],
        [
          "Steps",
          "Find the step with the mistake → name its cause from the error map → suggest the next task.",
        ],
        [
          "The human decides",
          "The teacher checks the analysis and sends the task to the student personally.",
        ],
      ],
      fields: [
        {
          id: "steps",
          label: "What the assistant does",
          hint: "Input → 2–4 steps → result. The steps are the same every time, so it is a workflow",
        },
        {
          id: "human",
          label: "What the human decides",
          hint: "Irreversible actions and final decisions — only by a human’s button",
        },
        {
          id: "data",
          label: "What data goes to the model",
          hint: "Only de-identified or synthetic",
        },
      ],
    },
    {
      example: [
        ["Participants", "12 maths teachers from three schools."],
        ["Design", "One set with the assistant, another without it; the order alternates."],
        ["What we measure", "Minutes per set and missed causes of mistakes."],
      ],
      fields: [
        {
          id: "people",
          label: "Who and how many participants",
          hint: "10–20 people from the target group, not just acquaintances",
        },
        {
          id: "measure",
          label: "What and how you measure",
          hint: "The metric from the hypothesis, measured the same way as the baseline",
        },
      ],
    },
    {
      example: [
        [
          "Contribution",
          "An explicit map of typical mistakes cuts marking time with no rise in misses.",
        ],
        ["Check", "Without the error map, Recall on the golden set falls from 90% to 67%."],
      ],
      fields: [
        {
          id: "contribution",
          label: "The contribution in one sentence",
          hint: "Remove the product’s name: the meaning should remain",
        },
      ],
    },
    {
      example: [
        ["Buyer", "A private school; the user is the teacher."],
        ["Benefit and price", "About 65,000 ₸ of benefit a month for a 25,000 ₸ subscription."],
        ["Proof of demand", "A letter of intent from the school."],
      ],
      fields: [
        {
          id: "buyer",
          label: "Who pays and for what",
          hint: "The user and the buyer may be different people",
        },
        {
          id: "proof",
          label: "An action that will prove demand",
          hint: "A waiting list, a letter of intent, a paid pilot — not praise",
        },
      ],
    },
  ],
};
