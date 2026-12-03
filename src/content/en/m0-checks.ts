import type { QuizItem } from "../types";

// English version of src/content/m0-checks.ts: one quick question for every step of lesson 0.
export const m0Checks: Record<string, QuizItem[]> = {
  "m0-l1": [
    {
      q: "Where does the baseline for a hypothesis come from?",
      options: [
        "From interviews: “about 40 minutes”",
        "From a measurement: timing several identical tasks",
        "From the analogues’ advertising",
      ],
      correct: 1,
      why: "A number from an interview is an estimate from someone’s words. A baseline comes from a measurement: in the case it was 43 minutes instead of 40.",
    },
    {
      q: "Which of the assistant’s actions happens only at a human’s button?",
      options: [
        "Finding the step with a mistake in a solution",
        "Sending a task to a student",
        "Showing the teacher the marking table",
      ],
      correct: 1,
      why: "Sending can’t be undone. The system may read and show things on its own, but only a human does what is irreversible.",
    },
    {
      q: "Why is the pilot protocol fixed before the first participant?",
      options: [
        "So as not to forget the plan",
        "So that the hypothesis and the criteria can’t be fitted to the data",
        "The personal data law requires it",
      ],
      correct: 1,
      why: "Anything decided after the first participant is already fitting.",
    },
    {
      q: "How do you check that a sentence is a scholarly contribution and not a product description?",
      options: [
        "Add the prototype’s name to it",
        "Remove the prototype’s name from it: the meaning should remain",
        "Cut it down to five words",
      ],
      correct: 1,
      why: "If the meaning remains without the product’s name, it is knowledge that can be tested.",
    },
    {
      q: "Who is the buyer in the running case?",
      options: [
        "The student whose solutions are marked",
        "The teacher who uses the assistant",
        "The private school that pays for the subscription",
      ],
      correct: 2,
      why: "The user and the buyer are different roles: the teacher uses it, and the school pays.",
    },
  ],
};
