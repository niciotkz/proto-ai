import type { Module } from "../types";

// Module 0 in English: the whole course in one two-hour lesson. Each step is one module of the
// course and each block one idea: brief theory, its formula, the formula on the running case and
// the practice for the student's own project (see src/content/m0.ts).
export const m0: Module = {
  id: "m0",
  code: "M0",
  title: "Quick Start",
  subtitle: "The whole course in 2 hours: theory, formula and practice for every module",
  hours: 2,
  result: "A one-page project plan: 7 lines built on the course formulas",
  direct: true,
  lessons: [
    {
      id: "m0-l1",
      num: 0,
      title: "The whole course in 2 hours",
      hours: 2,
      goal: "Learn the key formulas of the five modules — problem, hypothesis, quality, effect, contribution and value — and apply each one to your own project.",
      outcome:
        "A one-page project plan: problem, hypothesis, assistant diagram, quality check, pilot, contribution and buyer — with numbers from the course formulas.",
      theory: [
        {
          h: "The course on one page",
          p: [
            "The course is 5 modules, 18 lessons and 16 weeks. Each module answers one question and hands in a document the next one builds on. Each step of this lesson is one module: theory, a formula, an example on the case and practice for your project.",
          ],
          table: {
            head: ["Module", "Question", "Key formula", "Result"],
            rows: [
              [
                "M1. Problem",
                "Is there a real problem?",
                "Problem = who + situation + what they lose + how much + how often",
                "A problem passport with a hypothesis",
              ],
              [
                "M2. AI prototype",
                "Does the solution work?",
                "Recall = correctly found ÷ all errors",
                "A tested prototype at a link",
              ],
              [
                "M3. Pilot",
                "Does it help people?",
                "Effect = (before − after) ÷ before",
                "A pilot report",
              ],
              [
                "M4. Article",
                "What new did we learn?",
                "Contribution = metric with the component − without it",
                "The skeleton of a research article",
              ],
              [
                "M5. Startup",
                "Who will pay for it?",
                "Value = time saved × frequency × hourly rate",
                "A pitch and a 90-day plan",
              ],
            ],
          },
          example:
            "The course case is an AI assistant for a maths teacher: it finds the error in a student’s solution, names the cause and suggests the next task. Its numbers run through every module: hypothesis 43 → 26 minutes, prototype Recall 90%, a pilot with 12 teachers — 28 minutes, a subscription of 25,000 ₸ a month.",
        },
        {
          h: "Step 1. M1. Problem: a person’s loss in numbers",
          p: [
            "A project starts not with technology but with a specific person’s loss. “An agent for teachers” is an idea for a solution; the problem is who loses what and how much. The numbers come from interviews about the last time it happened, not from plans for the future.",
          ],
          formula: "Problem = who + situation + what they lose + how much + how often",
          figure: {
            kind: "formula",
            title: "The formula on the case",
            parts: [
              { label: "Who", value: "A maths teacher" },
              { label: "Situation", value: "Marking written solutions" },
              { label: "What they lose", value: "Time spent finding errors" },
              { label: "How much", value: "≈ 40 minutes per 10 works" },
              { label: "How often", value: "12 sets a week" },
            ],
          },
          list: [
            "Interview at least 3 people who do this work themselves.",
            "An analogue is any way of coping today: a service, Excel, a colleague, “doing nothing”.",
            "White spot = matters to people + weak in every analogue + within your reach. It is the basis of novelty.",
          ],
          example:
            "3 interviews: marking a set takes about 40 minutes, 12 sets a week, that is 8 hours a week. None of the 6 analogues names the cause of an error or keeps students’ names inside the school — that is the white spot.",
          practice:
            "Write your problem with the formula and work out the loss per week. Done when it has a person, a situation, a number and a frequency and no words “AI”, “agent” or “app”.",
        },
        {
          h: "Step 1. Hypothesis: numbers before the test",
          p: [
            "A hypothesis is a testable promise: which metric the solution will change, from what value and to what. The baseline is measured, not taken from interviews. The failure threshold is written down before the test, otherwise any result can be declared a success.",
          ],
          formula:
            "We believe that [solution] for [whom] will change [metric] from [baseline] to [target] because [mechanism]. The hypothesis is wrong if [threshold].",
          figure: {
            kind: "outcomes",
            title: "The case’s verdict rule, written before the test",
            items: [
              { title: "Confirmed", text: "≤ 26 minutes and misses ≤ 13%", tone: "go" },
              {
                title: "Partial effect",
                text: "27–34 minutes: the target is not reached",
                tone: "change",
              },
              { title: "Rejected", text: "> 34 minutes or misses > 13%", tone: "stop" },
            ],
          },
          example:
            "Measured with 2 teachers on 6 sets: 43 minutes (range 35–51) and 13% of error causes missed. Hypothesis: the assistant will cut marking from 43 to 26 minutes because it marks the step and the cause of each error in advance; it is wrong if more than 34 minutes remain.",
          practice:
            "Write your hypothesis with the formula. No measurement yet — mark the baseline as an estimate and time 3–6 identical tasks before Lesson 3.",
        },
        {
          h: "Step 2. M2. Design: the simplest thing that solves the problem",
          p: [
            "An LLM continues text by probabilities: it can confidently make up a fact or a reference and agree with your mistake. So its answer is a draft that gets checked, and the design you choose is the simplest one.",
          ],
          formula: "Cost = price per call × calls per work × number of works",
          figure: {
            kind: "equation",
            title: "The cost of marking one set",
            caption:
              "Prices are illustrative: record the source and the date of every model price.",
            ops: ["×", "×", "="],
            items: [
              { value: "$0.004", label: "one model call" },
              { value: "2", label: "calls per solution" },
              { value: "10", label: "solutions in a set" },
              { value: "$0.08", label: "per set" },
            ],
          },
          list: [
            "The steps are the same in every case — you need a chain of steps (workflow). An agent is needed only if the next step depends on an intermediate result.",
            "An irreversible action — send, delete, pay — is done only by a person’s button.",
            "Only de-identified or synthetic data goes to the model.",
          ],
          example:
            "The marking steps are always the same, so the MVP is a workflow: a solution without a name → the step with the error → the cause from a map of 20 typical errors → the next task. The teacher sends the task to the student.",
          practice:
            "Draw your assistant as “input → 2–4 steps → result”, mark what the person decides and what data goes to the model, and work out the cost of one work.",
        },
        {
          h: "Step 2. Build: the agent writes the code, you answer for it",
          p: [
            "You don’t need to program in this course: a coding agent writes the code from your tasks. Your job is to set the task, read the changes (diff) and check the result by hand.",
          ],
          formula: "Change = task → branch → diff → check by hand → merge or revert",
          figure: {
            kind: "chain",
            title: "The path of one change",
            start: "Task for the agent",
            end: "Prototype at a link",
            items: ["Branch", "Diff", "Check by hand", "Merge or revert"],
          },
          list: [
            "Task = what to do + what not to touch + how to check it in 10 minutes.",
            "“Done” from the agent is not a check: open the result and go through the scenario.",
            "The API key lives in an environment variable on the server, never in the code or the chat.",
          ],
          example:
            "The case’s task: “Add a ‘cause of error’ column to the marking table; don’t change the input; check it on 3 solutions from the golden set.” The agent worked in a branch, the diff had 3 files, the check passed — merge.",
          practice:
            "Write the first task for the coding agent for your prototype with the formula: what to do, what not to touch, how to check it in 10 minutes.",
        },
        {
          h: "Step 2. Quality: numbers on the golden set",
          p: [
            "A successful demo proves nothing. Quality is measured on a golden set — examples whose answers are known in advance — and the main metric is chosen before the first run.",
          ],
          formula:
            "Recall = correctly found ÷ all errors · Precision = correctly found ÷ all flagged",
          figure: {
            kind: "stats",
            title: "Checking the case’s prototype",
            items: [
              {
                value: "90%",
                label: "Recall: 27 of the 30 planted errors found",
                source: "27 ÷ 30",
              },
              {
                value: "84%",
                label: "Precision: 27 of the 32 flagged places are real errors",
                source: "27 ÷ 32",
              },
              {
                value: "7 of 7",
                label: "red team attacks repelled",
                source: "Text in the data is not a command",
              },
            ],
          },
          list: [
            "Low Recall — the assistant misses errors; low Precision — it raises false alarms.",
            "After the numbers, the prototype is attacked: text in the data is data, not a command.",
          ],
          example:
            "The case’s golden set is 20 synthetic solutions with 30 planted errors. The main metric is Recall: a missed error costs more than an extra check.",
          practice:
            "Describe your golden set: how many examples, what the correct answer in them is and which metric is the main one — Recall or Precision.",
        },
        {
          h: "Step 3. M3. Pilot: the protocol before the first participant",
          p: [
            "Tests prove that the system works, but not that it helps people. That is checked with people, by a protocol written before the first participant and not changed afterwards.",
          ],
          formula:
            "Protocol = hypothesis from M1 + “before / after” design + 10–20 participants + metric + consent and dry run",
          figure: {
            kind: "formula",
            title: "The case’s protocol",
            parts: [
              { label: "Hypothesis", value: "43 → 26 minutes, threshold 34" },
              {
                label: "Design",
                value: "A set with and without the assistant, in alternating order",
              },
              { label: "Participants", value: "12 teachers from 3 schools" },
              { label: "Metric", value: "Minutes per set and misses" },
              { label: "Ethics", value: "Consent and a dry run with 1 teacher" },
            ],
          },
          list: [
            "Participants come from the target group, not only people you know.",
            "The metric is measured the same way as the baseline in M1.",
          ],
          practice:
            "Write your pilot protocol: who the participants are and how many, what the design is and what you measure.",
        },
        {
          h: "Step 3. Result: the effect and a verdict by the rule",
          p: [
            "Every participant goes into the table, even the inconvenient ones. You count the mean with its spread, and the verdict comes from the rule written in M1, not from an impression.",
          ],
          formula: "Effect = (before − after) ÷ before",
          figure: {
            kind: "equation",
            title: "The case’s pilot: minutes per set for 12 teachers",
            caption: "11 of the 12 participants worked faster with the assistant.",
            ops: ["−", "="],
            items: [
              { value: "43 min", label: "without the assistant" },
              { value: "28 min", label: "with the assistant" },
              { value: "15 min", label: "saved: 15 ÷ 43 ≈ 35%" },
            ],
          },
          example:
            "28 minutes: the target of 26 is not reached and the threshold of 34 is not exceeded — the verdict is “partial effect”. Interviews explained the gap: teachers reread the solutions because they did not trust the marking yet.",
          practice:
            "Add the verdict rule to your protocol: at what numbers your hypothesis is confirmed, gives a partial effect or is rejected.",
        },
        {
          h: "Step 4. M4. Contribution: knowledge, not a product",
          p: [
            "A working prototype is not yet science. A research contribution is new testable knowledge that stays true if you remove the product’s name. It is measured by ablation: switch off one component and see how far the metric falls.",
          ],
          formula: "Contribution of a component = metric with it − metric without it",
          figure: {
            kind: "equation",
            title: "The case’s ablation: Recall on the golden set",
            ops: ["−", "="],
            items: [
              { value: "90%", label: "with the error map" },
              { value: "67%", label: "without the error map" },
              { value: "23 pp", label: "contribution of the error map" },
            ],
          },
          example:
            "The case’s contribution: an explicit map of typical errors cuts marking time without more misses. The assistant’s name is removed from the sentence — the meaning stays.",
          practice:
            "Write your project’s contribution in one sentence without the product’s name and name the component you will switch off for the ablation.",
        },
        {
          h: "Step 4. Article: built from what is already done",
          p: [
            "An article is not written from scratch: its sections are already in the course results. Start with a research question (RQ) and call the work what it is: 12 participants make a pilot study, not proof.",
          ],
          formula: "Article (IMRaD) = Introduction + Methods + Results + Discussion",
          figure: {
            kind: "formula",
            title: "Where the sections come from",
            parts: [
              { label: "Introduction", value: "The problem passport and the analogues" },
              { label: "Methods", value: "The pilot protocol" },
              { label: "Results", value: "The pilot report" },
              { label: "Discussion", value: "Limitations and the next step" },
            ],
          },
          example:
            "The case’s RQ: how does an explicit map of typical errors affect maths teachers’ marking time and number of misses?",
          practice:
            "Write your project’s RQ with the template: how does [component] affect [whose] [metric]?",
        },
        {
          h: "Step 5. M5. Value in money for the one who pays",
          p: [
            "The user and the buyer are different roles: the teacher uses it, the school pays. The buyer is shown the value in money, and the price must be well below the value.",
          ],
          formula: "Value per month = time saved per work × works per month × hourly rate",
          figure: {
            kind: "equation",
            title: "The assistant’s value for a private school per month",
            ops: ["×", "=", "×", "="],
            items: [
              { value: "15 min", label: "saved per set" },
              { value: "52", label: "sets a month" },
              { value: "13 h", label: "a month" },
              { value: "5,000 ₸", label: "cost of an hour" },
              { value: "65,000 ₸", label: "value per month" },
            ],
          },
          example:
            "The subscription is 25,000 ₸ a month against a value of 65,000 ₸: the school gets 2.6 times more than it pays.",
          practice:
            "Name your project’s buyer, work out the value for them with your own numbers and set the price below the value.",
        },
        {
          h: "Step 5. Economics and proof of demand",
          p: [
            "A business lives if a customer brings in clearly more than it costs to win them. Demand is proven by what people do, not by praise.",
          ],
          formula: "LTV = ARPU × margin × lifetime; LTV ÷ CAC ≥ 3",
          figure: {
            kind: "equation",
            title: "The case’s LTV / CAC: aim for at least 3",
            ops: ["÷", "="],
            items: [
              { value: "264,000 ₸", label: "LTV: 25,000 ₸ × 0.88 × 12 months" },
              { value: "60,000 ₸", label: "CAC: winning one school" },
              { value: "4.4", label: "pays back with room to spare" },
            ],
          },
          list: [
            "The market is counted bottom-up: customers × price × 12 months.",
            "The demand ladder: interview → waiting list → letter of intent → paid pilot.",
          ],
          example:
            "The case’s market is 75 schools × 25,000 ₸ × 12 = 22.5 m ₸ a year: a small business, not a venture company, and an honest conclusion like that is a result too.",
          practice:
            "Choose one action that will prove demand for your project — a waiting list, a letter of intent or a paid pilot — and name who will take it.",
        },
        {
          h: "Cheat sheet: 10 course formulas",
          table: {
            head: ["Formula", "How to calculate", "Case"],
            rows: [
              [
                "Problem",
                "who + situation + what they lose + how much + how often",
                "maths teacher, ≈ 40 min per 10 works, 12 times a week",
              ],
              [
                "Hypothesis",
                "baseline → target, mechanism, failure threshold",
                "43 → 26 minutes, threshold 34",
              ],
              ["Cost", "price per call × calls per work × works", "$0.004 × 2 × 10 = $0.08"],
              ["Recall", "correctly found ÷ all errors", "27 ÷ 30 = 90%"],
              ["Precision", "correctly found ÷ all flagged", "27 ÷ 32 ≈ 84%"],
              ["Effect", "(before − after) ÷ before", "(43 − 28) ÷ 43 ≈ 35%"],
              ["Contribution", "metric with the component − without it", "90% − 67% = 23 pp"],
              [
                "Value",
                "time saved × frequency × hourly rate",
                "13 h × 5,000 ₸ = 65,000 ₸ a month",
              ],
              ["LTV ÷ CAC", "ARPU × margin × lifetime ÷ CAC, at least 3", "264,000 ÷ 60,000 = 4.4"],
              ["Market", "customers × price × 12 months", "75 × 25,000 ₸ × 12 = 22.5 m ₸"],
            ],
          },
          rule: "A person decides and answers for it: AI prepares a draft, you check it.",
        },
      ],
      terms: [
        [
          "Problem",
          "A specific person’s loss in numbers: who, in what situation, what they lose, how much, how often",
        ],
        [
          "White spot",
          "Matters to people, weak in every analogue and within your reach; the basis of novelty",
        ],
        [
          "Hypothesis",
          "Metric, baseline, target, mechanism and failure threshold, written before the test",
        ],
        ["Baseline", "The value of the metric before the solution, obtained by measurement"],
        ["Workflow", "A chain of known steps in which the model is one step"],
        ["Coding agent", "A program that writes code from your tasks; you answer for it"],
        ["Golden set", "Examples with answers known in advance, for an honest check"],
        ["Recall / Precision", "Share found among all errors / share correct among those flagged"],
        ["Pilot", "Testing the benefit with people by a protocol written in advance"],
        ["Ablation", "Switching off one component to measure its contribution"],
        ["IMRaD", "The structure of an article: Introduction, Methods, Results, Discussion"],
        ["LTV / CAC", "What a customer brings over all time / what it costs to win them"],
      ],
      templates: [
        {
          name: "One-page project plan",
          body: "1. Problem: [who] in [situation] loses [how much] [how often]\n2. Hypothesis: [metric] from [baseline] to [target] because [mechanism]; wrong if [threshold]\n3. Diagram: input → [2–4 steps] → result; the person decides [what]; [what data] goes to the model\n4. Quality: a golden set of [N] examples; main metric — [Recall or Precision]\n5. Pilot: [who], [N] participants, [before / after] design, we measure [metric]; verdict: [rule]\n6. Contribution: [knowledge without the product’s name]; for the ablation we switch off [component]\n7. Buyer: [who pays]; value [amount] a month; price [amount]; demand will be proven by [action]",
        },
        {
          name: "Hypothesis by the formula",
          body: "We believe that [solution] for [whom] will change [metric] from [baseline] to [target] because [mechanism]. The hypothesis is wrong if [threshold].",
        },
        {
          name: "Prompt: find the weak spots of the plan",
          body: "Here is my project plan: [plan]. Find its 3 weakest spots: where there are no numbers, where a number is not from a measurement, where a conclusion is wider than the data. Don’t suggest new features and don’t praise the plan.",
        },
      ],
      practice: {
        title: "One-page project plan",
        minutes: 50,
        steps: [
          "Step 1. Problem and hypothesis by the formulas; a baseline without a measurement is marked as an estimate. (12 min)",
          "Step 2. The “input → steps → result” diagram, the first task for the agent and the golden set. (15 min)",
          "Step 3. The pilot protocol and the verdict rule. (10 min)",
          "Step 4. The contribution in one sentence and the RQ. (5 min)",
          "Step 5. Buyer, value in money, price and the action that will prove demand. (8 min)",
        ],
        deliverable:
          "A one-page project plan: 7 lines built on the course formulas — from the problem to the buyer.",
      },
      homework: [
        "Step 1. Ask one person in your field about the last time the problem took their time, and write down their numbers: how much and how often.",
        "Step 5. Mark every number in the plan: measured, estimated or empty — and which lesson of the course will fill the empty cell.",
      ],
      checklist: [
        "The problem is written with the formula: who, situation, what they lose, how much, how often.",
        "The hypothesis has a baseline, a target, a mechanism and a failure threshold.",
        "The diagram shows what the model does, what the person decides and what data goes to the model.",
        "The golden set is described and the main quality metric is chosen.",
        "The pilot protocol has participants, a design, a metric and a verdict rule.",
        "The contribution is written without the product’s name, and there is an RQ.",
        "The value is counted in money; the buyer, the price and the action that will prove demand are named.",
      ],
      mistakes: [
        "Starting with technology: “I’ll build an agent” without knowing whose loss it cuts.",
        "Taking the baseline from interviews instead of a measurement.",
        "Making up the failure threshold after the data.",
        "Building an autonomous agent where a workflow is enough.",
        "Dividing the saving by the “after” value instead of “before” and getting an inflated effect.",
        "Confusing the user with the buyer and asking “how much would you pay?”.",
      ],
      quiz: [
        {
          q: "Which interview question gives a number rather than a polite answer?",
          options: [
            "Would you use an AI assistant for marking works?",
            "How many minutes did your last marking of a set of works take?",
            "Do you agree that marking works takes a lot of time?",
          ],
          correct: 1,
          why: "A question about the recent past gives a number. Questions about the future and about agreement collect politeness.",
        },
        {
          q: "The target is 26 minutes, the failure threshold is 34. The pilot showed 28 minutes, with misses no higher than 13%. What is the verdict?",
          options: ["Hypothesis confirmed", "Partial effect", "Hypothesis rejected"],
          correct: 1,
          why: "The target is not reached, but the threshold is not exceeded: that is what the rule written in M1 decides.",
        },
        {
          q: "The marking steps are the same for every solution. What should the MVP be?",
          options: [
            "An autonomous agent that chooses its own steps",
            "A chain of steps (workflow) in which the model is one step",
            "Several agents that argue with each other",
          ],
          correct: 1,
          why: "If the path is known in advance, a workflow is simpler, cheaper and more reliable. An agent is needed when the next step depends on an intermediate result.",
        },
        {
          q: "The set has 30 planted errors. The assistant flagged 32 places, 27 of them correctly. What is Recall?",
          options: ["90%", "84%", "27%"],
          correct: 0,
          why: "Recall = correctly found ÷ all errors = 27 ÷ 30 = 90%. 27 ÷ 32 ≈ 84% is Precision.",
        },
        {
          q: "Marking took 43 minutes without the assistant and 28 with it. What is the effect?",
          options: ["15%", "35%", "54%"],
          correct: 1,
          why: "Effect = (43 − 28) ÷ 43 ≈ 35%. You divide by the “before” value: 15 ÷ 28 ≈ 54% is the baseline mistake.",
        },
        {
          q: "Recall with the error map is 90%, without it 67%. What is the error map’s contribution?",
          options: ["67 pp", "157%", "23 pp"],
          correct: 2,
          why: "Contribution = metric with the component − without it: 90 − 67 = 23 percentage points.",
        },
        {
          q: "The saving is 15 minutes per set, 52 sets a month, a teacher’s hour costs 5,000 ₸. What is the value per month?",
          options: ["65,000 ₸", "260,000 ₸", "3,900,000 ₸"],
          correct: 0,
          why: "15 × 52 = 780 minutes = 13 hours; 13 × 5,000 ₸ = 65,000 ₸. Convert minutes to hours first.",
        },
        {
          q: "What proves demand most strongly?",
          options: [
            "Praise at a presentation",
            "A promise: “we’ll definitely buy”",
            "A signed letter of intent or a paid pilot",
          ],
          correct: 2,
          why: "What counts is what people did, not what they said.",
        },
      ],
    },
  ],
};
