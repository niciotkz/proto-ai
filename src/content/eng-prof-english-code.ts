// The course "Professionally oriented foreign language (English)" of Proto AI Engineering (ПОИЯ,
// semester 3, after the general course in eng-english-code.ts): the structure of its lessons and the
// English material, shared by all languages. Core lessons follow the weeks of the discipline's plan
// (eng-course-2.ts), one lesson a week.
// Examples are English texts about the teacher's agent (lang "en": read them, listen to them),
// the Parsons problems order the lines of a text, and the tasks are writing checked by rules in the
// browser (src/lib/text-check.ts). src/test/eng-lessons.test.ts checks that every model answer meets
// its rules and every starter does not. The material uses US spelling, as most documentation does.
import { en } from "./eng-code-util";
import type { EngLessonPlan } from "./eng-lessons";

const weekdays = ["by Monday", "by Tuesday", "by Wednesday", "by Thursday", "by Friday"];

export const profEnglishLessons: readonly EngLessonPlan[] = [
  // ── Topic 1: reading technical documentation ──────────────────────────────────────────────
  {
    id: "reading",
    kind: "core",
    topic: 0,
    week: 1,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          checker.check_steps(steps, *, strict=False)

          Check every step of a solution and return a list of errors.

          Each step is a string such as "3/4 + 1/4 = 1". Steps are checked in order;
          an error in one step does not stop the check of the next ones.

          Parameters
            steps (list[str]): the steps of one solution, in order.
            strict (bool): if True, a step without "=" raises ValueError.
                           Default: False, such steps are skipped.

          Returns
            A list of Error objects. An empty list means the solution is correct.

          Note: fractions are compared after reduction, so "2/4" equals "1/2".
        `,
      },
      {
        lang: "en",
        code: en`
          Changed in version 0.4: check_steps() accepts mixed numbers such as "1 1/2".

          Deprecated since version 0.5: check_all() will be removed in 1.0.
          Use check_set() instead.

          Warning: the checker does not read handwriting. Upload typed steps
          or a photo that has passed text recognition.
        `,
      },
      {
        lang: "en",
        code: en`
          Question: What happens if a step has no "="?
          Where:    check_steps(), parameter strict
          Answer:   By default, the step is skipped. With strict=True,
                    the function raises ValueError.
          Source:   docs/reference/check_steps.md
        `,
      },
    ],
    parsons: [
      "Read the question and choose two key words.",
      "Skim the page: headings, code and bold text.",
      "Scan for the key words with Ctrl+F.",
      "Read the paragraph around them closely.",
      "Write the answer in one sentence and add the link.",
    ],
    practice: [
      {
        starter: en`
          1. What does check_steps() return? It returns ___.
          2. Which error can strict mode raise? ___
          3. Since which version is check_all() deprecated? Since version ___.
          4. What should you use instead of check_all()? ___
        `,
        solution: en`
          1. What does check_steps() return? It returns a list of Error objects.
          2. Which error can strict mode raise? ValueError
          3. Since which version is check_all() deprecated? Since version 0.5.
          4. What should you use instead of check_all()? check_set()
        `,
        rules: [
          { all: ["a list of error", "ValueError", "version 0.5", "check_set()"] },
          { none: ["___"] },
        ],
      },
      {
        starter: "",
        solution:
          "check_steps() raises ValueError only in strict mode, when one of the steps has no equals sign. Without strict mode, such a step is simply skipped.",
        rules: [
          { all: ["strict", "ValueError"] },
          { none: ["a step without"] },
          { words: [12, 45] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "doc-types",
    kind: "core",
    topic: 0,
    week: 2,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Tutorial
            In this tutorial, we will check our first set of works.
            You will need about 15 minutes.

          How-to guide
            How to export a report to PDF
            1. Open the report.  2. Click Export.  3. Choose PDF.

          Reference
            export_report(report, format="html")
            Return the report as a file in the given format.

          Explanation
            Why the checker reduces fractions first
            Students often write 2/4 instead of 1/2, and both answers are correct.
        `,
      },
      {
        lang: "en",
        code: en`
          Tutorial:     Now let's run the checker on the folder you created.
          How-to:       Run the checker on the folder: python -m checker works/
          Reference:    --out PATH   Folder for the report. Default: ./report
          Explanation:  The report goes to a separate folder, so a new check
                        never overwrites the works themselves.
        `,
      },
      {
        lang: "en",
        code: en`
          I want to...                          Open the...
          learn the tool from zero              tutorial
          solve one task right now              how-to guide
          check a parameter or a default        reference
          understand why it works this way      explanation
        `,
      },
    ],
    parsons: [
      "How to check a set of works",
      "Before you start, install the checker package.",
      "1. Put all works of the set in one folder.",
      "2. Run: python -m checker works/",
      "3. Open report/index.html in a browser.",
      "If the report is empty, see Troubleshooting.",
    ],
    practice: [
      {
        starter: en`
          Name the genre of each page: tutorial, how-to, reference or explanation.

          A. "How to add a new error type"
          B. "check_set(folder, *, strict=False): Check every work in a folder."
          C. "In this tutorial, you will build your first report."
          D. "Why the agent never shows a student's name to the model"
          E. "How to run the checker every night"

          A: ___
          B: ___
          C: ___
          D: ___
          E: ___
        `,
        solution: en`
          Name the genre of each page: tutorial, how-to, reference or explanation.

          A. "How to add a new error type"
          B. "check_set(folder, *, strict=False): Check every work in a folder."
          C. "In this tutorial, you will build your first report."
          D. "Why the agent never shows a student's name to the model"
          E. "How to run the checker every night"

          A: how-to
          B: reference
          C: tutorial
          D: explanation
          E: how-to
        `,
        rules: [
          { all: ["A: how-to", "B: reference", "C: tutorial", "D: explanation", "E: how-to"] },
        ],
      },
      {
        starter: "The --out option sets the folder where the report is saved.",
        solution:
          "Use --out to choose the folder for the report: python -m checker works/ --out reports/",
        rules: [
          { starts: ["Use", "Add", "Set", "Pass", "Run", "Choose"] },
          { all: ["--out"] },
          { words: [4, 25] },
        ],
      },
    ],
    quiz: [2, 0, 1],
  },
  {
    id: "api-reference",
    kind: "core",
    topic: 0,
    week: 3,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          POST /check

          Checks one student's work and returns the errors found.

          Request body (JSON)
            work_id   integer   required   ID of the work.
            steps     array     required   The steps as strings, in order.
            strict    boolean   optional   Fail on a step without "=". Default: false.

          Response 200
            errors    array     One object per error: step, kind and hint.

          Errors
            404   No work with this work_id.
            422   A step cannot be read.
        `,
      },
      {
        lang: "en",
        code: en`
          curl -X POST https://api.example.com/check \
            -H "Content-Type: application/json" \
            -d '{"work_id": 7, "steps": ["2/4 + 1/4 = 3/8"]}'

          {
            "errors": [
              {"step": 1, "kind": "fractions",
               "hint": "Add the numerators and keep the denominator."}
            ]
          }
        `,
      },
      {
        lang: "en",
        code: en`
          POST /check takes a work ID and the steps of a solution.
          It returns a list of errors; each error has a step number, a kind and a hint.
          If a step cannot be read, the endpoint returns status 422.
        `,
      },
    ],
    parsons: [
      "POST /check",
      "Checks one student's work and returns the errors found.",
      "Request body: work_id, steps and an optional strict flag.",
      "Response 200: a list of errors with step, kind and hint.",
      "Errors: 404 for an unknown work, 422 for a step that cannot be read.",
      "Example: curl -X POST https://api.example.com/check",
    ],
    practice: [
      {
        starter: en`
          POST /check takes ___ and ___.
          It returns ___.
          If there is no work with this ID, it returns status ___.
        `,
        solution: en`
          POST /check takes a work ID and the steps of a solution.
          It returns a list of errors.
          If there is no work with this ID, it returns status 404.
        `,
        rules: [
          { any: ["work ID", "work_id"] },
          { all: ["steps", "errors", "404"] },
          { none: ["___"] },
        ],
      },
      {
        starter: en`
          GET /report/{set_id}
          Returns the report for a set of works.
          Path parameters
            set_id   integer   required   ID of the set.
          Query parameters
            format   string    optional   "html" or "json". Default: "html".
          Errors
            404   No set with this set_id.

          Summary:
        `,
        solution: en`
          GET /report/{set_id}
          Returns the report for a set of works.
          Path parameters
            set_id   integer   required   ID of the set.
          Query parameters
            format   string    optional   "html" or "json". Default: "html".
          Errors
            404   No set with this set_id.

          Summary:
          GET /report takes the ID of a set and an optional format, html or json.
          It returns the report for that set. If there is no set with this ID,
          it returns status 404.
        `,
        rules: [
          { all: ["takes"] },
          { any: ["if there is no", "if no set", "if the set", "if a set"] },
          { words: [55, 120] },
        ],
      },
    ],
    quiz: [0, 2, 1],
  },

  // ── Topic 2: README, issue and pull request ───────────────────────────────────────────────
  {
    id: "readme",
    kind: "core",
    topic: 1,
    week: 4,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          # teacher-agent

          Finds errors in students' math solutions step by step and suggests
          what to practice next.

          ## Why

          Checking a set of 10 works by hand takes a teacher 43 minutes.
          With the agent, it takes 26 minutes.

          ## Installation

              pip install -r requirements.txt

          ## Usage

              python -m checker works/

          ## License

          MIT
        `,
      },
      {
        lang: "en",
        code: en`
          Before:  We made a program which will check the works of the students.
          After:   Checks students' works step by step.

          Before:  You need to install the requirements first.
          After:   Install the requirements: pip install -r requirements.txt
        `,
      },
      {
        lang: "en",
        code: en`
          ## Usage

          Check a folder of works:

              python -m checker works/

          You should see:

              Checked 10 works: 7 errors in 4 works.
              Report: report/index.html
        `,
      },
    ],
    parsons: [
      "# teacher-agent",
      "Finds errors in students' math solutions step by step.",
      "## Why",
      "## Installation",
      "## Usage",
      "## License",
    ],
    practice: [
      {
        starter: "",
        solution: "Finds errors in students' math solutions and suggests the next exercise.",
        rules: [
          { starts: ["Finds", "Checks", "Helps", "Shows", "Explains"] },
          { words: [6, 20] },
          { none: ["I", "we", "very", "program"] },
        ],
      },
      {
        starter: en`
          ## Installation

          ## Usage
        `,
        solution: en`
          ## Installation

              pip install -r requirements.txt

          ## Usage

              python -m checker works/

          You should see a report in report/index.html.
        `,
        rules: [
          { all: ["## Installation", "## Usage", "pip install", "python -m checker"] },
          { any: ["you should see", "you will see", "you get"] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },
  {
    id: "issues",
    kind: "core",
    topic: 1,
    week: 5,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Title: Correct step is marked as an error when the answer is not reduced

          **Steps to reproduce**
          1. Create a work with the step "1/4 + 1/4 = 2/4".
          2. Run python -m checker works/.
          3. Open the report for this work.

          **Expected behavior**
          The step is marked as correct: 2/4 equals 1/2.

          **Actual behavior**
          The step is marked as an arithmetic error.

          **Environment**
          checker 0.4.2, Python 3.12, Windows 11
        `,
      },
      {
        lang: "en",
        code: en`
          Vague:    The export doesn't work.
          Precise:  Export to PDF stops with "ValueError: unknown font" after step 2.

          Vague:    The report is wrong.
          Precise:  The report shows 7 errors; the works contain 5.
        `,
      },
      {
        lang: "en",
        code: en`
          Title: Add a CSV export of the report

          It would be helpful to export the report as CSV, so that teachers
          can open it in a spreadsheet. Would a --format csv option work?
          I'm happy to open a pull request.
        `,
      },
    ],
    parsons: [
      "Title: Report counts hidden files as works",
      "**Steps to reproduce**",
      "1. Run python -m checker works/ on a folder with 10 works.",
      "**Expected behavior**",
      'The report says "Checked 10 works".',
      "**Actual behavior**",
      'The report says "Checked 11 works".',
    ],
    practice: [
      {
        starter: "It doesn't work!!!",
        solution: "Export to PDF stops with an error when a work has more than 20 steps",
        rules: [
          { none: ["doesn't work", "!"] },
          { any: ["when", "if", "after", "with"] },
          { words: [6, 16] },
        ],
      },
      {
        starter: en`
          Title:

          **Steps to reproduce**

          **Expected behavior**

          **Actual behavior**
        `,
        solution: en`
          Title: Report counts 11 works when the folder has 10

          **Steps to reproduce**
          1. Put 10 works in the folder works/.
          2. Run python -m checker works/.
          3. Open report/index.html.

          **Expected behavior**
          The report says "Checked 10 works".

          **Actual behavior**
          The report says "Checked 11 works". The hidden file .DS_Store is counted as a work.
        `,
        rules: [
          { all: ["1.", "10 works", "11 works"] },
          { none: ["doesn't work"] },
          { words: [30, 140] },
        ],
      },
    ],
    quiz: [0, 1, 2],
  },
  {
    id: "pull-requests",
    kind: "core",
    topic: 1,
    week: 6,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Title: Count only .txt files as works

          ## What
          The checker now counts only .txt files in the folder.

          ## Why
          Hidden files such as .DS_Store were counted as works (#14).

          ## How to test
          1. Put 10 works and a hidden file in works/.
          2. Run python -m checker works/.
          3. The report says "Checked 10 works".

          Closes #14
        `,
      },
      {
        lang: "en",
        code: en`
          Harsh:   This is wrong. Why would anyone use a list here?
          Better:  Could we use a dict here? Finding a student by ID would be faster.

          Harsh:   Bad name.
          Better:  nit: maybe count_works instead of cnt? It reads more clearly.
        `,
      },
      {
        lang: "en",
        code: en`
          Reply:   Good catch, thanks! Fixed in a3f9c21.
          Reply:   I kept the list because the order of the steps matters here.

          Commit:  Count only .txt files as works
                   (imperative, no period at the end, up to 50 characters)
        `,
      },
    ],
    parsons: [
      "Title: Count only .txt files as works",
      "## What",
      "The checker now counts only .txt files.",
      "## Why",
      "Hidden files were counted as works (#14).",
      "## How to test",
      "Run python -m checker works/ and check that the report says 10 works.",
      "Closes #14",
    ],
    practice: [
      {
        starter: en`
          Title:

          ## What

          ## Why

          ## How to test
        `,
        solution: en`
          Title: Show the hint next to each error in the report

          ## What
          The report now shows the hint for each error next to the step.

          ## Why
          Teachers had to open every work to see the hints (#21).

          ## How to test
          1. Run python -m checker works/.
          2. Open report/index.html: each error has a hint.

          Closes #21
        `,
        rules: [{ all: ["## What", "## Why", "## How to test", "Closes #"] }, { words: [30, 150] }],
      },
      {
        starter: "This is wrong. Use a dict, not a list.",
        solution:
          "Could we use a dict here instead of a list? Finding a student by ID would be faster.",
        rules: [
          { any: ["could we", "what do you think", "how about", "maybe", "would it"] },
          { none: ["wrong", "bad"] },
          { all: ["dict"] },
          { words: [8, 40] },
        ],
      },
    ],
    quiz: [2, 1, 0],
  },

  // ── Topic 3: technical vocabulary and precise wording ─────────────────────────────────────
  {
    id: "precision",
    kind: "core",
    topic: 2,
    week: 7,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          add a feature         remove a dependency      rename a function
          return a value        raise an error           validate the input
          store the data        fetch a page             render a template
          run the tests         open an issue            merge a branch
        `,
      },
      {
        lang: "en",
        code: en`
          The agent MUST NOT send students' names to the model.
          The agent MUST check every step of a solution.
          The report SHOULD show a hint for each error.
          The teacher MAY export the report as PDF.
        `,
      },
      {
        lang: "en",
        code: en`
          Vague:    The report should load fast.
          Precise:  The report must open in under 2 seconds for a set of 30 works.

          Vague:    The agent should handle big classes.
          Precise:  The agent must check a set of up to 40 works in one run.
        `,
      },
    ],
    parsons: [
      "When a teacher uploads a set of works,",
      "the agent must check every step",
      "and show the report",
      "within 30 seconds.",
    ],
    practice: [
      {
        starter: en`
          Fill in MUST, MUST NOT, SHOULD or MAY:

          1. The agent ___ store students' full names in the logs. (forbidden)
          2. The agent ___ check every step of a solution. (required)
          3. The report ___ show a hint for each error. (recommended)
          4. The teacher ___ export the report as PDF. (optional)
        `,
        solution: en`
          Fill in MUST, MUST NOT, SHOULD or MAY:

          1. The agent MUST NOT store students' full names in the logs. (forbidden)
          2. The agent MUST check every step of a solution. (required)
          3. The report SHOULD show a hint for each error. (recommended)
          4. The teacher MAY export the report as PDF. (optional)
        `,
        rules: [{ all: ["must not store", "must check", "should show", "may export"] }],
      },
      {
        starter: "The checker should be fast and work with big files.",
        solution: "The checker must check a file of up to 5 MB in under 3 seconds.",
        rules: [
          { none: ["fast", "big"] },
          { any: ["second", "ms", "minute"] },
          { any: ["MB", "KB", "works", "steps"] },
          { any: ["must", "should"] },
          { words: [8, 40] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "numbers",
    kind: "core",
    topic: 2,
    week: 8,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          1,250 works          one thousand two hundred and fifty works
          0.6                  zero point six
          60%                  sixty percent
          26 min               twenty-six minutes
          2.5 MB               two point five megabytes
          25,000 KZT a month   twenty-five thousand tenge a month
        `,
      },
      {
        lang: "en",
        code: en`
          Checking a set of 10 works took 43 minutes by hand.
          With the agent, it took 26 minutes: 17 minutes less,
          or about 40% less time.
          Finding the errors took 28 minutes before; the agent cut this by 60%.
        `,
      },
      {
        lang: "en",
        code: en`
          If a step has no "=", the checker skips it.
          When a set has more than 40 works, the agent splits it into two runs.
          Unless strict is True, the checker never raises ValueError.
          The report stays available as long as the set is not deleted.
        `,
      },
    ],
    parsons: [
      "The chart shows the time teachers spent on one set of 10 works.",
      "Before the pilot, checking took 43 minutes on average.",
      "With the agent, it fell to 26 minutes.",
      "That is 17 minutes, or about 40%, less.",
      "Overall, the agent saved the most time on finding errors.",
    ],
    practice: [
      {
        starter: en`
          Use the pilot data: 43 minutes by hand, 26 minutes with the agent.

          Checking time fell ___ minutes.
          That is ___ minutes less.
          The new process takes about ___ less time.
        `,
        solution: en`
          Use the pilot data: 43 minutes by hand, 26 minutes with the agent.

          Checking time fell from 43 to 26 minutes.
          That is 17 minutes less.
          The new process takes about 40% less time.
        `,
        rules: [{ all: ["from 43 to 26", "17 minutes less"] }, { any: ["40%", "40 percent"] }],
      },
      {
        starter: "",
        solution:
          "The chart shows the average time 12 teachers spent on one set of 10 works. Before the pilot, checking took 43 minutes. With the agent, the time fell to 26 minutes, which is about 40% less. Most of the time was saved on finding errors.",
        rules: [
          { any: ["fell", "dropped", "decreased", "went down"] },
          { all: ["43", "26"] },
          { any: ["%", "percent"] },
          { any: ["12 teachers", "twelve teachers"] },
          { words: [30, 90] },
        ],
      },
    ],
    quiz: [0, 2, 1],
  },
  {
    id: "false-friends",
    kind: "core",
    topic: 2,
    week: 9,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          We realized the export last week.    →  We implemented the export last week.
          The actual version is 0.5.           →  The current version is 0.5.
          Teachers control the reports.        →  Teachers check the reports.
          The app is ready for exploitation.   →  The app is ready for use.
          Read the instruction.                →  Read the guide.
        `,
      },
      {
        lang: "en",
        code: en`
          informations       →  information
          softwares          →  software
          an advice          →  some advice, a piece of advice
          depend from        →  depend on
          discuss about      →  discuss
          explain me         →  explain to me
          in the internet    →  on the internet
        `,
      },
      {
        lang: "en",
        code: en`
          Machine:  The teacher can to see the informations about errors in the internet.
          Edited:   The teacher can see information about the errors online.
        `,
      },
    ],
    parsons: [
      "Read the whole translation once without stopping.",
      "Check every term against the project glossary.",
      "Fix false friends and verb forms.",
      "Add or remove articles: a, an, the.",
      "Read the text aloud and shorten long sentences.",
    ],
    practice: [
      {
        starter: en`
          We realized the CSV export last week.
          The actual version of the checker is 0.5.
          Teachers control every report before parents see it.
        `,
        solution: en`
          We implemented the CSV export last week.
          The current version of the checker is 0.5.
          Teachers check every report before parents see it.
        `,
        rules: [
          { none: ["realized", "actual", "control"] },
          { all: ["implemented"] },
          { any: ["current version", "latest version"] },
          { any: ["check every", "review every"] },
        ],
      },
      {
        starter:
          "The informations about errors are saving in the file, and the teacher can to see it in the internet.",
        solution:
          "Information about the errors is saved in a file, and the teacher can see it online.",
        rules: [
          { none: ["informations", "are saving", "can to", "in the internet"] },
          { all: ["information"] },
          { any: ["is saved", "is stored"] },
          { words: [10, 30] },
        ],
      },
    ],
    quiz: [2, 0, 1],
  },

  // ── Topic 4: oral presentation and answering questions ────────────────────────────────────
  {
    id: "demo",
    kind: "core",
    topic: 3,
    week: 10,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          0:00  Problem    Checking 10 works takes a teacher 43 minutes.
          0:30  Solution   Our agent finds the errors and names their causes.
          1:00  Demo       Let's check a real set of works.
          2:30  Results    In the pilot, 12 teachers needed 26 minutes.
          2:50  Ask        We're looking for two schools for the next pilot.
        `,
      },
      {
        lang: "en",
        code: en`
          Today I'd like to show you how our agent checks math homework.
          Let me start with the problem.
          Now let's see it in action. I'm uploading a set of 10 works.
          As you can see, the agent has marked step 3 in red.
          To sum up: 17 minutes saved on every set.
        `,
      },
      {
        lang: "en",
        code: en`
          About 130 words per minute: 3 minutes is about 390 words.

          deVELoper     aNALysis     ALgorithm     reQUIREment
          efFIcient     TEMplate     DAta          INterface
        `,
      },
    ],
    parsons: [
      "Today I'd like to show you how our agent checks math homework.",
      "Let me start with the problem: one set of 10 works takes 43 minutes.",
      "Now let's see it in action.",
      "As you can see, the agent marks the wrong step and explains the cause.",
      "To sum up, teachers in the pilot saved 17 minutes per set.",
      "Thank you! I'm happy to take your questions.",
    ],
    practice: [
      {
        starter: "",
        solution:
          "Every week, a math teacher checks sets of 10 works. One set takes 43 minutes by hand, and most of this time goes to finding errors and their causes.",
        rules: [
          { all: ["43"] },
          { any: ["minutes"] },
          { any: ["teacher", "teachers"] },
          { words: [15, 60] },
        ],
      },
      {
        starter: en`
          Opening:  ___
          Problem:  ___
          Demo:     ___
          Summary:  ___
        `,
        solution: en`
          Opening:  Today I'd like to show you our agent for math teachers.
          Problem:  Let me start with the problem.
          Demo:     Now let's see it in action.
          Summary:  To sum up, the agent saves 17 minutes per set.
        `,
        rules: [
          { any: ["today i'd like", "today i would like", "today i want", "today i'll show"] },
          { any: ["let me start", "let's start", "first,"] },
          { any: ["let's see", "let me show", "now let's"] },
          { any: ["to sum up", "in short", "to summarize"] },
          { none: ["___"] },
        ],
      },
    ],
    quiz: [1, 2, 0],
  },
  {
    id: "slides",
    kind: "core",
    topic: 3,
    week: 11,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Topic title:      Results
          Assertion title:  The agent cuts checking time from 43 to 26 minutes

          Topic title:      Pilot
          Assertion title:  12 teachers checked their classes' works with the agent
        `,
      },
      {
        lang: "en",
        code: en`
          ✓ A full sentence with a verb
          ✓ Present simple, active voice
          ✓ A number, when you have one
          ✓ Two lines at most, about 12 words
          ✗ "Some results", "Overview", "Misc"
        `,
      },
      {
        lang: "en",
        code: en`
          Before (one slide):
            - Problem: 43 minutes per set
            - Agent finds errors
            - Pilot with 12 teachers
            - Price: 25,000 tenge a month

          After (four slides):
            1. Checking one set takes a teacher 43 minutes
            2. The agent finds each error and its cause
            3. In the pilot, 12 teachers needed 26 minutes per set
            4. A school pays 25,000 tenge a month
        `,
      },
    ],
    parsons: [
      "Checking one set of works takes a teacher 43 minutes",
      "Most of this time goes to finding errors",
      "The agent finds each error and names its cause",
      "In the pilot, 12 teachers needed 26 minutes per set",
      "We need two schools for the next pilot",
    ],
    practice: [
      {
        starter: "Results",
        solution: "The agent cut checking time from 43 to 26 minutes",
        rules: [
          { words: [5, 14] },
          { any: ["43", "26", "17", "40%"] },
          { any: ["cut", "cuts", "saves", "saved", "reduces", "reduced", "fell"] },
        ],
      },
      {
        starter: en`
          Slide: Our product
          - finds errors in steps
          - explains the cause
          - pilot: 12 teachers, 26 minutes per set
        `,
        solution: en`
          Slide 1: The agent finds each error and explains its cause
          Slide 2: In the pilot, 12 teachers needed 26 minutes per set
        `,
        rules: [{ all: ["Slide 1:", "Slide 2:", "12 teachers"] }, { none: ["Our product"] }],
      },
    ],
    quiz: [0, 1, 1],
  },
  {
    id: "questions",
    kind: "core",
    topic: 3,
    week: 12,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Q: How long does a check take?
          A: About 30 seconds for a set of 10 works. The model is called twice
             per work, so that's 20 calls per set. Does that answer your question?
        `,
      },
      {
        lang: "en",
        code: en`
          Do you mean the price for one teacher or for the whole school?
          Could you repeat the last part, please?
          If I understand correctly, you're asking how we protect students' data.
        `,
      },
      {
        lang: "en",
        code: en`
          That's a good question. I don't have the exact numbers with me,
          but I'll check and email you today.

          That's a bit outside today's topic. Can we talk about it after the session?
        `,
      },
    ],
    parsons: [
      "Thank you for the question.",
      "In short, a school pays 25,000 tenge a month.",
      "The price includes a fixed number of sets per month.",
      "Does that answer your question?",
    ],
    practice: [
      {
        starter: en`
          Question from the audience: What about privacy?

          Your clarifying question:
        `,
        solution: en`
          Question from the audience: What about privacy?

          Your clarifying question:
          Do you mean how we store students' names, or what we send to the model?
        `,
        rules: [
          {
            any: [
              "do you mean",
              "are you asking",
              "could you clarify",
              "if i understand correctly",
            ],
          },
          { words: [12, 40] },
        ],
      },
      {
        starter: "",
        solution:
          "Thank you for the question. A school pays 25,000 tenge a month. The agent saves teachers time worth about 65,000 tenge a month. Does that answer your question?",
        rules: [
          { any: ["25,000", "25 000", "25000"] },
          { any: ["a month", "per month"] },
          { any: ["does that answer", "does this answer", "is that clear"] },
          { words: [15, 70] },
        ],
      },
    ],
    quiz: [2, 0, 1],
  },

  // ── Topic 5: business email and calls with the team ───────────────────────────────────────
  {
    id: "email",
    kind: "core",
    topic: 4,
    week: 13,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Subject: Pilot of a math homework checker at your school

          Dear Ms. Novak,

          I'm writing to propose a free pilot of our agent,
          which checks math homework step by step.

          In our first pilot, 12 teachers cut checking time
          from 43 to 26 minutes per set.

          Could we schedule a 20-minute call next week to discuss it?

          Best regards,
          Aruzhan Bekova
          Teacher Agent team
        `,
      },
      {
        lang: "en",
        code: en`
          Direct:   Send me the data by Friday.
          Polite:   Could you send me the data by Friday?
          Softer:   Would it be possible to send the data by Friday?
          Softest:  I was wondering if you could send the data by Friday.
        `,
      },
      {
        lang: "en",
        code: en`
          Reply:      Thank you for your quick reply. Tuesday at 15:00 CET works for us.
          Reminder:   Just a quick reminder about our call tomorrow at 15:00 CET.
          Follow-up:  I'm following up on my email of March 3 about the pilot.
        `,
      },
    ],
    parsons: [
      "Subject: Call about the pilot",
      "Dear Ms. Novak,",
      "Thank you for your reply.",
      "Could we talk on Tuesday at 15:00 CET?",
      "Best regards,",
      "Aruzhan Bekova",
    ],
    practice: [
      {
        starter: "Send me the list of classes till Friday.",
        solution: "Could you send me the list of classes by Friday?",
        rules: [
          { any: ["could you", "would you", "would it be possible", "i was wondering"] },
          { all: ["Friday"] },
          { none: ["till"] },
        ],
      },
      {
        starter: "",
        solution: en`
          Subject: A free pilot of a math homework checker

          Dear Mr. Weber,

          I'm writing to propose a pilot of our agent at your school. It checks
          math homework step by step and shows the teacher the cause of each error.
          In our first pilot, 12 teachers needed 26 minutes per set instead of 43.

          Would you be interested? Could we have a short call next week?

          Best regards,
          Aruzhan Bekova
        `,
        rules: [
          { all: ["Subject:", "Dear", "pilot", "Best regards"] },
          { any: ["could", "would"] },
          { words: [50, 160] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "calls",
    kind: "core",
    topic: 4,
    week: 14,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Yesterday I finished the CSV export.
          Today I'm going to fix the hint for fractions.
          Blockers: I need access to the test server.
        `,
      },
      {
        lang: "en",
        code: en`
          Let's get started. We have 15 minutes and three items.
          The first item is the pilot schedule.
          Let's move on to the next item.
          This needs more time. Let's take it offline.
        `,
      },
      {
        lang: "en",
        code: en`
          So, to confirm:
          - Daniyar will send the report template by Wednesday.
          - Aigerim will book a room for the pilot by Friday.
          - We'll meet again next Monday at 10:00.
        `,
      },
    ],
    parsons: [
      "Good morning, everyone.",
      "Yesterday I fixed the bug with hidden files.",
      "Today I'm going to write tests for the report.",
      "Blockers: none.",
      "That's all from me.",
    ],
    practice: [
      {
        starter: "",
        solution:
          "Yesterday I added the CSV export. Today I'm going to write tests for it. No blockers.",
        rules: [
          { any: ["yesterday"] },
          { any: ["today"] },
          { any: ["blocker", "blocked"] },
          { words: [12, 60] },
        ],
      },
      {
        starter: "notes: template - Daniyar? room for pilot, Aigerim, sometime next week",
        solution: en`
          - Daniyar will send the report template by Wednesday.
          - Aigerim will book a room for the pilot by Friday.
        `,
        rules: [
          { all: ["Daniyar will", "Aigerim will"] },
          { any: weekdays },
          { none: ["sometime"] },
        ],
      },
    ],
    quiz: [0, 2, 1],
  },
  {
    id: "teams",
    kind: "core",
    topic: 4,
    week: 15,
    minutes: 45,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Unclear:  Let's meet tomorrow at 10.
          Clear:    Let's meet on Tuesday at 10:00 Astana time (UTC+5), 06:00 CET.

          Unclear:  Pls check asap.
          Clear:    Could you review pull request #21 by Thursday 18:00 UTC?
        `,
      },
      {
        lang: "en",
        code: en`
          Avoid:    touch base, ballpark figure, ASAP, the ball is in your court
          Use:      talk, rough estimate, by Thursday, it's your decision now

          Feedback: I'd suggest splitting this function: it does three things.
                    Could you add a test for an empty folder?
        `,
      },
      {
        lang: "en",
        code: en`
          Subject: Summary: call on the pilot, March 12

          Hi all,

          Decisions
          - We start the pilot on April 1 with two schools.

          Action items
          - Daniyar: send the report template by March 15.
          - Aigerim: confirm the schools by March 20.

          Open questions
          - Do schools need a printed report?

          Best,
          Aruzhan
        `,
      },
    ],
    parsons: [
      "Subject: Summary: call on the pilot",
      "Decisions",
      "- We start the pilot with two schools.",
      "Action items",
      "- Daniyar: send the report template by Friday.",
      "Open questions",
      "- Do schools need a printed report?",
    ],
    practice: [
      {
        starter: "Let's touch base tmrw at 10, a ballpark figure is ok.",
        solution: "Let's talk on Wednesday at 10:00 Astana time (UTC+5). A rough estimate is fine.",
        rules: [
          { none: ["touch base", "tmrw", "ballpark"] },
          { any: ["UTC", "Astana time", "CET"] },
          { words: [8, 40] },
        ],
      },
      {
        starter: "",
        solution: en`
          Subject: Summary: call on the pilot

          Hi all,

          Decisions
          - We start the pilot with two schools in April.

          Action items
          - Daniyar: send the report template by Friday.
          - Aigerim: confirm the schools by Monday.

          Open questions
          - Do the schools need a printed report?

          Best,
          Aruzhan
        `,
        rules: [{ all: ["Decisions", "Action items"] }, { any: weekdays }, { words: [30, 150] }],
      },
    ],
    quiz: [2, 1, 0],
  },

  // ── The product layer: the English version of the project ─────────────────────────────────
  {
    id: "project",
    kind: "project",
    minutes: 90,
    ai: 3,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          README.md      what, why, installation, usage, license
          docs/api.md    POST /check and GET /report with examples
          pitch.md       a 3-minute script, about 390 words
          demo.mp4       the recorded demo with English subtitles
        `,
      },
      {
        lang: "en",
        code: en`
          Here is my README. Do not rewrite it. List up to 10 problems
          with grammar, unclear sentences and wrong terms, and explain each
          in one line. I will fix them myself.
        `,
      },
      {
        lang: "en",
        code: en`
          [ ] A new user can install and run it from the README alone.
          [ ] Every endpoint has a request and a response example.
          [ ] The pitch takes 3 minutes when read aloud.
          [ ] No false friends: realize, actual, control, exploitation.
        `,
      },
    ],
    practice: [
      {
        starter: en`
          ## Quick start
        `,
        solution: en`
          ## Quick start

          1. Install the requirements:

                 pip install -r requirements.txt

          2. Check the example works:

                 python -m checker examples/

          You should see a report in report/index.html.
        `,
        rules: [
          { all: ["## Quick start", "pip install", "python -m checker"] },
          { any: ["you should see", "you will see"] },
          { words: [15, 100] },
        ],
      },
      {
        starter: "",
        solution: en`
          A math teacher spends 43 minutes on one set of homework, and most of it
          goes to finding errors. Our agent finds each error and names its cause.
          In our pilot, 12 teachers needed 26 minutes per set.

          ...

          We are looking for two schools for the next pilot. Thank you!
          I'm happy to take your questions.
        `,
        rules: [
          { all: ["43", "26"] },
          { any: ["pilot"] },
          { any: ["thank you"] },
          { words: [40, 130] },
        ],
      },
    ],
    quiz: [1, 0, 2],
  },

  // ── Directions: one genre of English documentation per product type ───────────────────────
  {
    id: "web",
    kind: "track",
    track: "web",
    minutes: 30,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Check a set of math homework in 26 minutes, not 43
          The agent finds every error, names its cause and suggests the next exercise.
          [Start a free pilot]   [See how it works]
        `,
      },
      {
        lang: "en",
        code: en`
          Feature:  Step-by-step checking with a language model
          Benefit:  See exactly which step a student got wrong, and why

          Feature:  CSV export
          Benefit:  Open the results in the spreadsheet you already use
        `,
      },
    ],
    practice: [
      {
        starter: en`
          Headline:
          Subheadline:
          Button:
        `,
        solution: en`
          Headline: Spend 17 fewer minutes on every set of homework
          Subheadline: The agent checks each step and explains every error to the teacher.
          Button: Try it with your class
        `,
        rules: [
          { all: ["Headline:", "Subheadline:", "Button:"] },
          { any: ["26", "43", "17", "40%"] },
          { words: [12, 45] },
        ],
      },
    ],
    quiz: [0, 1],
  },
  {
    id: "ai",
    kind: "track",
    track: "ai",
    minutes: 30,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          What the agent can do
          - Check every step of a typed solution.
          - Name the type of each error: arithmetic, fractions, sign or transfer.
          - Suggest the next exercise for the student.
        `,
      },
      {
        lang: "en",
        code: en`
          What the agent cannot do
          - It does not read handwriting.
          - It can be wrong: always check its hints before you send them.
          - It never sees students' names: works are sent without them.
        `,
      },
    ],
    practice: [
      {
        starter: en`
          ## Limitations
        `,
        solution: en`
          ## Limitations

          - The agent cannot read handwriting: upload typed steps.
          - It can be wrong, so check every hint before you show it to a student.
          - It does not grade works: the teacher gives the grade.
        `,
        rules: [
          { all: ["cannot"] },
          { any: ["can be wrong", "may be wrong", "makes mistakes", "can make mistakes"] },
          { any: ["check", "review"] },
          { words: [20, 90] },
        ],
      },
    ],
    quiz: [1, 0],
  },
  {
    id: "ml",
    kind: "track",
    track: "ml",
    minutes: 30,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Model: error-type classifier v2
          Intended use: label errors in math solutions of grades 5 to 9.
          Training data: 4,200 steps labeled by 3 teachers.
          Metrics: accuracy 0.91 and macro F1 0.86 on 600 test steps.
        `,
      },
      {
        lang: "en",
        code: en`
          Limitations: not tested on geometry. Accuracy drops to 0.74
          on steps longer than 60 characters.
          Do not use the model to grade students without a teacher's review.
        `,
      },
    ],
    practice: [
      {
        starter: en`
          Metrics:
          Limitations:
        `,
        solution: en`
          Metrics: accuracy 0.88 on 500 test steps from grades 7 and 8.
          Limitations: not tested on word problems. Do not use it without a teacher's review.
        `,
        rules: [
          { all: ["Metrics:", "Limitations:"] },
          { any: ["accuracy", "F1", "precision", "recall"] },
          { any: ["not tested", "does not work", "drops", "should not", "do not use"] },
          { words: [15, 90] },
        ],
      },
    ],
    quiz: [0, 1],
  },
  {
    id: "mobile",
    kind: "track",
    track: "mobile",
    minutes: 30,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Title (up to 30 characters):  Math Homework Checker
          Subtitle:                     Find each error and its cause
          First line of description:    See every error in a student's solution in seconds.
        `,
      },
      {
        lang: "en",
        code: en`
          What's new in 1.3
          - Export a report as CSV.
          - Fixed: hidden files are no longer counted as works.
          - Long solutions are checked faster.
        `,
      },
    ],
    practice: [
      {
        starter: "What's new in 1.4",
        solution: en`
          What's new in 1.4
          - Hints are shown next to each error.
          - Fixed: the app no longer closes when a photo is too large.
        `,
        rules: [{ all: ["What's new", "1.4"] }, { any: ["fixed"] }, { words: [12, 60] }],
      },
    ],
    quiz: [1, 0],
  },
  {
    id: "iot",
    kind: "track",
    track: "iot",
    minutes: 30,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          Connect the classroom climate sensor
          1. Turn off the power.
          2. Connect the sensor to port A1.
          3. Turn on the power. The light blinks green.
          4. Open the app and tap Add device.
        `,
      },
      {
        lang: "en",
        code: en`
          WARNING: Risk of electric shock. Turn off the power before you open the case.
          CAUTION: Do not place the sensor near a heater: the readings will be wrong.
          NOTE: The sensor sends data every 30 minutes.
        `,
      },
    ],
    practice: [
      {
        starter: "Connect the sensor to Wi-Fi",
        solution: en`
          Connect the sensor to Wi-Fi
          1. Press and hold the button for 5 seconds.
          2. In the app, choose your school network.
          3. Enter the password and tap Connect.
          CAUTION: Use the school network, not a guest network.
        `,
        rules: [
          { all: ["1.", "2.", "3."] },
          { any: ["WARNING:", "CAUTION:"] },
          { words: [20, 80] },
        ],
      },
    ],
    quiz: [0, 1],
  },
  {
    id: "fintech",
    kind: "track",
    track: "fintech",
    minutes: 30,
    ai: 2,
    language: "en",
    examples: [
      {
        lang: "en",
        code: en`
          POST /payments
          Creates a payment for a school subscription.

          Body
            amount      integer   required   In tiyn: 2500000 is 25,000 tenge.
            currency    string    required   "KZT".
            school_id   integer   required   ID of the school.

          Headers
            Idempotency-Key   required   A unique key: a repeated request
                                         with the same key creates no new payment.
        `,
      },
      {
        lang: "en",
        code: en`
          Errors
            400   amount is not a positive integer.
            409   A payment with this Idempotency-Key already exists.

          Example
            curl -X POST https://api.example.com/payments \
              -H "Idempotency-Key: 7f3c9a" \
              -d '{"amount": 2500000, "currency": "KZT", "school_id": 12}'
        `,
      },
    ],
    practice: [
      {
        starter: en`
          POST /refunds
          Body
            payment_id   integer   required
            amount       integer   optional
        `,
        solution: en`
          POST /refunds
          Body
            payment_id   integer   required   ID of the payment to refund.
            amount       integer   optional   In tiyn. Default: the full amount of the payment.
        `,
        rules: [{ all: ["ID of the payment"] }, { any: ["tiyn"] }, { any: ["default"] }],
      },
    ],
    quiz: [1, 0],
  },
];
