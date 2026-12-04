import type { QuizItem } from "../types";

// English version of src/content/m0-checks.ts: one quick question for every step of lesson 0.
export const m0Checks: Record<string, QuizItem[]> = {
  "m0-l1": [
    {
      q: "Where does the baseline of a hypothesis come from?",
      options: [
        "From interviews: “about 40 minutes”",
        "From a measurement: timing several identical tasks",
        "From the analogues’ advertising",
      ],
      correct: 1,
      why: "A number from an interview is a spoken estimate. The baseline comes from a measurement: in the case it gave 43 minutes instead of 40.",
    },
    {
      q: "The assistant flagged 20 places, 18 of them correctly, and the set has 24 errors in all. What is Recall?",
      options: ["75%", "90%", "83%"],
      correct: 0,
      why: "Recall = correctly found ÷ all errors = 18 ÷ 24 = 75%. 18 ÷ 20 = 90% is Precision.",
    },
    {
      q: "A task took 40 minutes without the assistant and 30 with it. What is the effect?",
      options: ["10%", "25%", "33%"],
      correct: 1,
      why: "Effect = (40 − 30) ÷ 40 = 25%. You divide by the “before” value: 10 ÷ 30 ≈ 33% is the baseline mistake.",
    },
    {
      q: "How do you check that a sentence is a research contribution and not a product description?",
      options: [
        "Add the prototype’s name to it",
        "Remove the prototype’s name from it: the meaning must stay",
        "Shorten it to five words",
      ],
      correct: 1,
      why: "If the meaning stays without the product’s name, it is knowledge that can be tested.",
    },
    {
      q: "The saving is 30 minutes per work, 20 works a month, an hour costs 3,000 ₸. What is the value per month?",
      options: ["30,000 ₸", "60,000 ₸", "1,800,000 ₸"],
      correct: 0,
      why: "30 × 20 = 600 minutes = 10 hours; 10 × 3,000 ₸ = 30,000 ₸. Forget to turn minutes into hours and you get 1,800,000 ₸.",
    },
  ],
};
