import type { Module } from "../types";

// Module 0 in English: the whole course in one two-hour lesson on the running case.
export const m0: Module = {
  id: "m0",
  code: "M0",
  title: "Quick Start",
  subtitle: "The whole course in 2 hours: five modules on one case",
  hours: 2,
  result: "A one-page project plan: from the problem to the first buyer",
  direct: true,
  lessons: [
    {
      id: "m0-l1",
      num: 0,
      title: "The whole course in 2 hours",
      hours: 2,
      goal: "Walk the whole path of the course on one case — from the problem to the prototype, the pilot, the article and the startup — and sketch the same path for your own project.",
      outcome:
        "A one-page project plan: a problem with numbers, a hypothesis with a failure threshold, an agent diagram, a pilot plan, the contribution and the first buyer.",
      theory: [
        {
          h: "Why this lesson: see the whole path before the first step",
          figure: {
            kind: "stats",
            title: "Three failures the course protects you from",
            caption:
              "Each module closes its own trap: M1 — a product nobody needs, M2 — blind trust in AI, M3 — a result that looks good but was never tested.",
            items: [
              {
                value: "42%",
                label: "of failed startups named no market need as the reason",
                source: "CB Insights, 101 post-mortems",
              },
              {
                value: "$5,000",
                label: "fine for lawyers who cited cases invented by ChatGPT",
                source: "Mata v. Avianca, 2023",
              },
              {
                value: "36%",
                label: "of replications confirmed the significant result of the original studies",
                source: "Science, 2015",
              },
            ],
          },
          p: [
            "The course runs for 16 weeks and has five modules. Each module answers its own question and hands a finished result to the next. Once you see the whole path, it is clear why you write numbers down in the first weeks and why the course doesn’t end with a working prototype.",
            "This lesson is the whole course in brief, on one case. Details, templates and points come in Lessons 1–18; right now you will sketch a plan of your whole project.",
          ],
          table: {
            head: ["Module", "Main question", "What you get"],
            rows: [
              [
                "M1. Problem",
                "Is there a real problem, and how are you different?",
                "A Problem Passport with a hypothesis",
              ],
              [
                "M2. Prototype with AI",
                "Does the solution work, and can it be trusted?",
                "A tested prototype at a link",
              ],
              ["M3. Pilot", "Does it help real people?", "A pilot report"],
              [
                "M4. Article",
                "What new knowledge have you gained?",
                "The skeleton of a research article",
              ],
              [
                "M5. Startup",
                "Who will pay for it?",
                "A model, economics, a pitch and a 90-day plan",
              ],
            ],
          },
          rule: "Each module hands the next one not an impression but a number written down in advance.",
          example:
            "In the case, a maths teacher spends about 40 minutes marking a set of 10 works. Over the course this complaint travels the whole path: the measurement gives 43 minutes, the hypothesis 26, a prototype is tested on 20 solutions, a pilot with 12 teachers gives 28 minutes, and then comes an article on a pilot study and a calculation of what a private school will pay for it.",
        },
        {
          h: "What a problem, a hypothesis, an MVP, a pilot and a contribution are",
          figure: {
            kind: "formula",
            title: "The five results of the course",
            parts: [
              { label: "M1", value: "Problem Passport" },
              { label: "M2", value: "Prototype" },
              { label: "M3", value: "Pilot report" },
              { label: "M4", value: "Article" },
              { label: "M5", value: "Pitch and plan" },
            ],
          },
          p: [
            "The whole course rests on a few ideas. If you grasp them now, every later lesson will sharpen something familiar instead of introducing something new from scratch.",
          ],
          table: {
            head: ["Term", "In plain words", "Where in the course"],
            rows: [
              [
                "Problem",
                "A specific person’s loss, with numbers: who, when, how much",
                "Lessons 1–2",
              ],
              [
                "Hypothesis",
                "What will change, by how much, and when you will admit you were wrong",
                "Lesson 3",
              ],
              [
                "LLM",
                "A model that continues text by probabilities rather than knowing facts",
                "Lesson 4",
              ],
              [
                "Coding agent",
                "A program that writes code from your tasks; you are responsible",
                "Lessons 7–8",
              ],
              ["MVP", "One end-to-end scenario, enough to test the hypothesis", "Lesson 9"],
              [
                "Golden set",
                "Examples with answers known in advance, for an honest test",
                "Lesson 10",
              ],
              ["Pilot", "Testing the benefit on real people by a protocol", "Lessons 13–14"],
              [
                "Contribution",
                "New testable knowledge, not a description of the product",
                "Lesson 15",
              ],
              [
                "Unit economics",
                "How much one customer brings in and how much they cost",
                "Lesson 17",
              ],
            ],
          },
        },
        {
          h: "Where to start: the 5 steps of this lesson",
          figure: {
            kind: "route",
            title: "The lesson’s route: 50 minutes of practice",
            items: [
              { title: "Problem and hypothesis", result: "2 lines with numbers", tag: "12 min" },
              { title: "Agent", result: "A diagram: input, steps, human", tag: "12 min" },
              { title: "Pilot", result: "Who, how many, what we measure", tag: "10 min" },
              { title: "Contribution", result: "One sentence", tag: "6 min" },
              { title: "Buyer", result: "Who pays and what proves demand", tag: "10 min" },
            ],
          },
          p: [
            "Each step of the lesson is one module of the course. First you read how the running case went through that module, then you write the same for your project. The result is a one-page draft that you will refine throughout the course.",
          ],
          table: {
            head: ["Step", "Module", "What you do", "Time"],
            rows: [
              ["1", "M1", "Write down the problem and the hypothesis with numbers", "12 minutes"],
              ["2", "M2", "Draw the agent and decide what it does on its own", "12 minutes"],
              ["3", "M3", "Plan a test on people", "10 minutes"],
              ["4", "M4", "Phrase the new knowledge the project will give", "6 minutes"],
              ["5", "M5", "Name the buyer and the proof of demand", "10 minutes"],
            ],
          },
          rule: "An empty cell in the plan is not a mistake but a question that the matching lesson will answer.",
        },
        {
          h: "Step 1. M1: a real problem instead of an idea",
          figure: {
            kind: "formula",
            title: "A problem is written so that it can be measured",
            parts: [
              { label: "Who", value: "A maths teacher" },
              { label: "When", value: "Marks written solutions" },
              { label: "What they lose", value: "Time spent finding mistakes" },
              { label: "How much", value: "40 minutes per 10 works" },
              { label: "How often", value: "12 sets a week" },
            ],
          },
          p: [
            "Why: a project starts not with technology but with a specific person’s loss. The idea of an “agent for teachers” promises nothing until you know whose loss it cuts and by how much.",
            "In M1 you find a problem in your profession and test it with interviews: you ask about the last time it happened, not about the future. Then you look for every way people cope today — from ready-made services to Excel, a colleague or doing nothing — and find the “white spot”: what matters to people and what the analogues don’t do.",
          ],
          list: [
            "A problem is written with numbers: who, when, what they lose, how much and how often.",
            "Interviews are about past experience: at least 3 conversations with people who do this work themselves.",
            "An analogue is any way of coping today; “there are no analogues” is not accepted without a search log.",
            "A white spot is weak in every analogue, matters to people and is within your reach.",
          ],
          rule: "Dropping a problem after the interviews is a good result: you won’t spend the course on a product nobody needs.",
          example:
            "In the case, 3 interviews showed that marking a set takes about 40 minutes, and the root of the problem is a map of typical mistakes that is written down nowhere. Among 6 analogues there is no fast way that sees the cause of a mistake and doesn’t send students’ names outside. That is the white spot.",
        },
        {
          h: "Step 1. M1: a hypothesis with numbers written in advance",
          figure: {
            kind: "outcomes",
            title: "The verdict rule, written before the test",
            items: [
              { title: "Confirmed", text: "≤ 26 minutes and misses ≤ 13%", tone: "go" },
              {
                title: "Partial effect",
                text: "27–34 minutes: target not reached",
                tone: "change",
              },
              { title: "Rejected", text: "> 34 minutes or misses > 13%", tone: "stop" },
            ],
          },
          p: [
            "Why: if the numbers appear after the experiment, any result can be called a success.",
            "Lesson 3 turns the white spot into a novelty statement and a five-part hypothesis: the solution and who it is for, the metric, the baseline and the target, the mechanism, and the failure criterion. The baseline is not taken from interviews — it is measured.",
          ],
          rule: "A number written before the experiment is more honest than a number explained after it.",
          example:
            "Measuring 2 teachers on 6 sets gave an average of 43 minutes (range 35–51) and 13% of mistake causes missed. Hypothesis: the assistant will cut marking from 43 to 26 minutes with no rise in misses; it is wrong if more than 34 minutes remain. All of this is the Problem Passport, 10 points.",
        },
        {
          h: "Step 2. M2: what the model can do and what the agent should be",
          figure: {
            kind: "cards",
            title: "Four decisions about the model and the agent (Lessons 4–6)",
            items: [
              {
                title: "Model",
                text: "Picks a likely word, not a checked fact",
                note: "Open every reference yourself",
              },
              {
                title: "Workflow or agent",
                text: "If the steps are known in advance, no agent is needed",
                note: "The case’s MVP is a chain of steps",
              },
              {
                title: "Tools",
                text: "The model asks, the application acts",
                note: "Sending a task — only by the teacher’s button",
              },
              {
                title: "Risks",
                text: "Text in the data is data, not a command",
                note: "An attack through a solution’s text was repelled",
              },
            ],
          },
          p: [
            "Why: an LLM is at the heart of the prototype. If you don’t know its limits, it is easy to build a project on a confident fabrication.",
            "An LLM continues text by probabilities: it can confidently invent a reference, agree with your mistake and answer the same request differently. So you start with the simplest design: if the steps are the same for every case, you need not an autonomous agent but a chain of steps (a workflow) in which the model is one of the steps.",
          ],
          rule: "Do the simplest thing that solves the problem. An AI result is not checked until you have checked it.",
          example:
            "In the case the steps are the same for every solution, so the MVP is a chain: find the step with the mistake, name its cause using the map of 20 typical errors, suggest the next task. The whole map fits into the request, so RAG isn’t needed. Sending a task to a student is an irreversible action, and only the teacher’s button does it.",
        },
        {
          h: "Step 2. M2: you build with a coding agent, and you are responsible",
          figure: {
            kind: "chain",
            title: "The path of one change (Lessons 7–8)",
            start: "A task for the agent",
            end: "A link to the prototype",
            items: ["Branch", "Pull request and diff", "Check by hand", "Merge or revert"],
          },
          p: [
            "Why: you don’t need to program in this course. The coding agent writes the code, while you set tasks, read the changes and answer for the result.",
            "Git is the safety net: the agent works in a separate branch, you look at the diff before the merge and roll the change back if it goes wrong. The project’s rules are written in AGENTS.md, the tasks in a MoSCoW backlog, and every task is a line in the delegation log.",
          ],
          list: [
            "One task — one change that can be checked in 10 minutes.",
            "The agent saying “done” is not a check: open the result and walk through the scenario.",
            "Keys and passwords live only in environment variables on the server, never in the code or in a chat.",
          ],
          rule: "You delegate a task to the agent, not the responsibility.",
        },
        {
          h: "Step 2. M2: MVP, testing, publication and defence",
          figure: {
            kind: "equation",
            title: "The cost of marking one set",
            caption:
              "Prices are illustrative: write down the source and the date of every model price.",
            ops: ["×", "×", "="],
            items: [
              { value: "$0.004", label: "one model call" },
              { value: "2", label: "calls per solution" },
              { value: "10", label: "solutions in a set" },
              { value: "$0.08", label: "per set" },
            ],
          },
          p: [
            "Why: a successful demo proves nothing. You need numbers on a set of examples and thresholds written down before the run.",
            "An MVP is one end-to-end scenario, not a cut-down version of everything you planned. It is tested on a golden set with known answers: Precision shows what share of what was found is correct, Recall what share of everything was found. Then the prototype is attacked, published at a link with the key only on the server, and you prepare a 7–10-minute defence.",
          ],
          table: {
            head: ["Lesson", "What you hand in", "Points"],
            rows: [
              ["8", "Backlog, AGENTS.md and the delegation log", "10"],
              ["9", "MVP and the interim defence", "15"],
              ["10", "Verification and testing report", "15"],
              ["11", "Final prototype at a link", "25"],
              ["12", "Defence and understanding of the architecture", "10"],
            ],
          },
          example:
            "In the case, on a golden set of 20 synthetic solutions with 30 planted mistakes, the assistant correctly found 27: Recall 90%, Precision 84%. After the error map was corrected there were fewer false alarms, and all 7 red team attacks were repelled.",
        },
        {
          h: "Step 3. M3: the benefit for real people",
          figure: {
            kind: "equation",
            title: "The case’s pilot: minutes per set for 12 teachers",
            caption: "11 of the 12 participants worked faster with the assistant.",
            ops: ["−", "="],
            items: [
              { value: "43 min", label: "without the assistant" },
              { value: "28 min", label: "with the assistant" },
              { value: "15 min", label: "saved, or 35%" },
            ],
          },
          p: [
            "Why: good tests prove that the system works, but not that it helps people. That is tested only on people — by a protocol written down before the first participant.",
            "Lesson 13 is the pilot design: the hypothesis from M1 unchanged, a “before / after” design with counterbalanced order, 10–20 participants from the target group, informed consent and a dry run on one person. Lesson 14 is honest analysis: every participant in the table, the mean with the range, a verdict by the rule from M1 and a conclusion no wider than the data.",
          ],
          rule: "The verdict is given by the rule written before the data, not by the mood after it.",
          example:
            "In the case 12 teachers marked one set with the assistant and another without it: 43 minutes against 28. The 26-minute target wasn’t reached and the 34-minute threshold wasn’t exceeded — the verdict is “partial effect”. Interviews explained the gap: the teachers still reread the solutions because they didn’t yet trust the analysis.",
        },
        {
          h: "Step 4. M4: the result as a scholarly contribution",
          figure: {
            kind: "formula",
            title: "An article from what is already done (IMRaD)",
            parts: [
              { label: "Introduction", value: "Problem Passport and analogues" },
              { label: "Methods", value: "Pilot protocol" },
              { label: "Results", value: "Pilot report" },
              { label: "Discussion", value: "Limitations and the next step" },
            ],
          },
          p: [
            "Why: a working prototype is not yet science. A contribution is new testable knowledge that stays true if you remove the product’s name.",
            "Lesson 15 is the research track: a research question (RQ), a literature search by protocol, synthesis instead of retelling, ablation — switching off one component at a time — and an article skeleton in IMRaD. You won’t have to write from scratch: the sections are already in your course results.",
          ],
          rule: "12 participants make a pilot study, not proof of effectiveness. Call the work what it is.",
          example:
            "The case’s question: how does an explicit map of typical mistakes affect marking time and the number of misses? Ablation answered with a number: without the error map, Recall on the golden set falls from 90% to 67%.",
        },
        {
          h: "Step 5. M5: who will pay and what to do next",
          figure: {
            kind: "equation",
            title: "The assistant’s benefit for a private school per month",
            ops: ["×", "=", "×", "="],
            items: [
              { value: "15 min", label: "saved per set" },
              { value: "52", label: "sets a month" },
              { value: "13 h", label: "a month" },
              { value: "5,000 ₸", label: "cost of an hour" },
              { value: "65,000 ₸", label: "benefit a month" },
            ],
          },
          p: [
            "Why: a good product doesn’t sell itself. In a review of 111 failed startups, 35% found out too late that the market didn’t need their product.",
            "M5 is the startup track: separate the user from the buyer, express the benefit in money, size the market bottom-up and work out the unit economics (LTV / CAC of at least 3), climb the ladder of evidence of demand, build a 3-minute pitch and a 90-day plan with stop criteria.",
          ],
          rule: "What counts is what people did, not what they said: a letter of intent weighs more than praise.",
          example:
            "In the case the user is the teacher, but a private school pays: a subscription of 25,000 ₸ a month against a benefit of about 65,000 ₸. LTV / CAC = 4.4, but the market is 22.5 m ₸ a year: a small business, not a venture company, and an honest conclusion like that is a result too.",
        },
        {
          h: "Rules that apply throughout the course",
          figure: {
            kind: "contrast",
            title: "How the course asks you to work with AI",
            bad: "Don’t",
            good: "Do",
            rows: [
              ["Paste real student data into a chat", "Only synthetic or de-identified data"],
              [
                "Keep an API key in the code or in a chat",
                "The key lives in an environment variable on the server",
              ],
              [
                "Take a model’s answer as fact",
                "Check it against a source or on a set of examples",
              ],
              [
                "Give the agent an irreversible action",
                "Anything irreversible only by a human’s button",
              ],
            ],
          },
          p: [
            "These rules are the same for every lesson and every project. They protect the people whose data passes through the prototype, your money and your reputation.",
          ],
          list: [
            "The agent gets access only to the repository it needs: least privilege.",
            "Keep a log of your work with the agent and disclose your use of AI honestly.",
          ],
          rule: "A human decides and is responsible. AI prepares a draft; you check it and accept it.",
        },
      ],
      terms: [
        [
          "Problem",
          "A specific person’s loss with numbers: who, when, what they lose, how much, how often",
        ],
        ["White spot", "What matters to people and what analogues don’t do; the basis of novelty"],
        [
          "Hypothesis",
          "What will change and by how much, with a baseline, a target and a failure criterion",
        ],
        ["Baseline", "The value of a metric before the solution, obtained by measurement"],
        ["Workflow", "A chain of known steps in which the model is one of the steps"],
        ["Coding agent", "A program that writes code from your tasks; you are responsible"],
        ["MVP", "One end-to-end scenario for testing the hypothesis"],
        [
          "Precision / Recall",
          "The share of correct among what was found / the share found among everything",
        ],
        ["Pilot", "Testing the benefit on real people by a protocol written in advance"],
        ["Scholarly contribution", "New testable knowledge, not a description of the product"],
        ["LTV / CAC", "A customer’s value over their whole lifetime / the cost of acquiring them"],
      ],
      templates: [
        {
          name: "A one-page project plan",
          body: "Problem: [who] when [situation] loses [how much] [how often]\nHypothesis: [metric] from [baseline] to [target]; wrong if [failure threshold]\nAgent: input → [steps] → result; the human decides [what]\nData for the model: [what goes out and why it may be shared]\nPilot: [who, how many participants, what we measure]\nContribution: [new knowledge without the product’s name]\nBuyer: [who pays, how much, what action will prove demand]",
        },
        {
          name: "A five-part hypothesis",
          body: "We believe that [solution] for [whom] will change [metric] from [baseline] to [target], because [mechanism]. The hypothesis is wrong if [failure threshold].",
        },
        {
          name: "Prompt: find the weak spots of the plan",
          body: "Here is my project plan: [plan]. Find its 3 weakest spots: where there are no numbers, where the solution was chosen in advance, where the conclusion is wider than the data. Don’t suggest new features and don’t praise the plan.",
        },
      ],
      practice: {
        title: "A one-page project plan",
        minutes: 50,
        steps: [
          "Step 1. Write the problem by the formula and the hypothesis: baseline, target and failure threshold. No measurement yet — mark the number as an estimate. (12 min)",
          "Step 2. Draw the agent: input, 2–4 steps, result. Mark what the human decides and what data goes to the model. (12 min)",
          "Step 3. Plan the pilot: who the participants are, how many and what you will measure. (10 min)",
          "Step 4. Phrase the contribution in one sentence without the product’s name. (6 min)",
          "Step 5. Name the buyer, the price and one action that will prove demand. (10 min)",
        ],
        deliverable:
          "A one-page project plan: problem, hypothesis, agent diagram, pilot plan, contribution and buyer.",
      },
      homework: [
        "Step 1. Talk to one person from your profession about the last time the problem cost them time, and write down their numbers.",
        "Step 5. Mark in the plan which lesson of the course will fill each empty cell.",
      ],
      checklist: [
        "The problem is written with numbers: who, when, how much, how often.",
        "The hypothesis has a baseline, a target and a failure threshold.",
        "The agent diagram shows what the model does and what the human decides.",
        "Only de-identified or synthetic data goes to the model.",
        "The pilot plan names the participants, their number and how you will measure.",
        "The buyer is named, along with the action that will prove demand.",
      ],
      mistakes: [
        "Starting with technology: “I’ll build an agent” without knowing whose loss it cuts.",
        "Taking the baseline from interviews instead of a measurement.",
        "Building an autonomous agent where a chain of steps is enough.",
        "Treating a successful demo as proof of benefit.",
        "Confusing the user with the buyer and asking “how much would you pay?”.",
      ],
      quiz: [
        {
          q: "Which interview question gets a fact rather than a polite answer?",
          options: [
            "Would you use an AI assistant for marking works?",
            "How many minutes did your last marking of a set of works take?",
            "Do you agree that marking works takes a lot of time?",
          ],
          correct: 1,
          why: "A question about the recent past gives a number. Questions about the future and about agreement collect politeness.",
        },
        {
          q: "Why is the failure criterion written down before the experiment?",
          options: [
            "To make the result easier to explain later",
            "So that no result can be called a success after the fact",
            "The presentation template requires it",
          ],
          correct: 1,
          why: "A threshold invented after the data gets fitted to the data.",
        },
        {
          q: "The marking steps are the same for every solution. What should the MVP be?",
          options: [
            "An autonomous agent that chooses the steps itself",
            "A chain of steps (a workflow) in which the model is one of the steps",
            "Several agents that argue with each other",
          ],
          correct: 1,
          why: "If the path is known in advance, a workflow is simpler, cheaper and more reliable. An agent is needed when the next step depends on an intermediate result.",
        },
        {
          q: "The coding agent reports: “Done, everything works.” What next?",
          options: [
            "Merge at once: the agent checked it itself",
            "Look at the diff and walk through the scenario by hand",
            "Ask the agent to confirm once more",
          ],
          correct: 1,
          why: "The agent’s words are not a check. You are responsible for the result.",
        },
        {
          q: "A set has 30 planted mistakes. The assistant flagged 32 places, 27 of them correctly. What is Recall?",
          options: ["84%", "90%", "27%"],
          correct: 1,
          why: "Recall is what was found among everything: 27 / 30 = 90%. Precision is what is correct among what was found: 27 / 32 = 84%.",
        },
        {
          q: "The target is 26 minutes, the failure threshold 34. The pilot showed 28 minutes with misses no higher than 13%. What is the verdict?",
          options: ["The hypothesis is confirmed", "Partial effect", "The hypothesis is rejected"],
          correct: 1,
          why: "The target wasn’t reached, but the threshold wasn’t exceeded: that is what the rule written in M1 decides.",
        },
        {
          q: "Which of these is a scholarly contribution rather than a description of a product?",
          options: [
            "We built a convenient AI assistant for teachers",
            "An explicit map of typical mistakes cuts marking time with no rise in misses",
            "Our assistant works in Russian and Kazakh",
          ],
          correct: 1,
          why: "A contribution stays true without the product’s name: it is knowledge that can be tested.",
        },
        {
          q: "What proves demand most strongly?",
          options: [
            "Praise at a presentation",
            "A promise: “we’ll definitely buy it”",
            "A signed letter of intent or a paid pilot",
          ],
          correct: 2,
          why: "What counts is what people did, not what they said.",
        },
      ],
    },
  ],
};
