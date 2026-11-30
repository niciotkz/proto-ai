// "Professionally oriented foreign language (English)" lessons, English text. Original: ../eng-prof-english.ts; material: ../eng-prof-english-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const profEnglishText: EngLessonTexts = {
  reading: {
    title: "Reading technical documentation: skimming, scanning, close reading",
    goal: "Find an answer in English documentation quickly: know which way of reading you need, which words to search for and how to write the answer in your own words.",
    blocks: [
      {
        title: "Three ways to read",
        text: "Nobody reads documentation from the first line to the last. **Skimming** means running your eyes over headings, code and highlighted text to see what the page is about. **Scanning** means looking for a specific word or number, for example with Ctrl+F. **Close reading** means reading a whole paragraph, with its notes and default values.\n\nThe example is the reference for `check_steps()` from the `checker` package of our agent. Skimming tells you that the function returns a list of errors; close reading tells you that a step without `=` is skipped unless `strict` is on.",
      },
      {
        title: "Signal words",
        text: "Documentation has signal words worth looking at first: **Note** is an important detail, **Warning** a risk of errors or data loss, **Deprecated** something outdated that will be removed, **Changed in version** a change in behaviour, **Default** the value used when a parameter is not passed, **Returns** what the function gives back.\n\nThese words are handy for searching: in the example you can see at once that `check_all()` is deprecated and `check_set()` replaces it.",
      },
      {
        title: "The answer in your own words",
        text: "Write down what you found briefly: the question, where you found it, the answer in your own words and a link. Retelling tests understanding better than copying: if you cannot say it more simply, you have not understood the paragraph yet.\n\nSimple patterns are enough for a retelling: **It returns…**, **If…, it…**, **By default…**. Add new words to the project glossary with an example from the documentation; by the end of the course it will be your own dictionary.",
      },
    ],
    parsons:
      "Put together a plan for finding an answer in documentation: from the question to an answer with a link.",
    practice: [
      {
        task: "Find the answers in the reference from examples 1 and 2 and fill in the gaps `___`.",
        hint: "Search for the words `Returns`, `raises` and `Deprecated`.",
      },
      {
        task: "Explain in English, in your own words, when `check_steps()` raises an error. Do not copy the sentence from the documentation.",
        hint: "Use `only in strict mode` and name the error `ValueError`.",
      },
    ],
    mistakes: [
      "Reading the whole page when you need one parameter: find it with search first.",
      "Skipping **Note** and **Warning**: they most often hold the answer to “why doesn't it work”.",
      "Copying a sentence from the documentation instead of retelling it: then nobody can see whether you understood it.",
    ],
    quiz: [
      {
        q: "You need the default value of the `strict` parameter. Which way of reading fits?",
        options: [
          "Read the whole page in order",
          "Search for the word Default and read the line around it",
          "Look only at the headings",
        ],
        why: "A default value is a specific fact: searching for the signal word finds it faster.",
      },
      {
        q: "What does the label **Deprecated** mean in documentation?",
        options: [
          "The function is outdated and will be removed, so switch to its replacement",
          "The function is faster than before",
          "The function is not ready yet",
        ],
        why: "Deprecated warns in advance: the code still works but will break in a future version.",
      },
      {
        q: "Why retell the answer you found in your own words?",
        options: [
          "It is shorter",
          "GitHub requires it",
          "A retelling shows whether you understood it",
        ],
        why: "If you cannot say a paragraph more simply, a word or a condition in it is still unclear.",
      },
    ],
    layer:
      "Start the project glossary `docs/glossary.md`: 10 English terms from the documentation of the libraries your product uses, each with a translation and an example sentence linked to its source.",
  },

  "doc-types": {
    title: "Documentation genres: tutorial, how-to, reference, explanation",
    goal: "Tell the four documentation genres apart by purpose and language, open the right one and write in each genre in its own words.",
    blocks: [
      {
        title: "Four genres, four purposes",
        text: "Good projects split their documentation into four genres (the Diátaxis approach). A **tutorial** teaches from zero through one worked example. A **how-to guide** solves one task step by step. A **reference** describes parameters, values and errors precisely. An **explanation** answers the question “why is it built this way”.\n\nThe example shows the beginnings of four pages of the `checker` documentation. The first line gives the genre away: “In this tutorial…”, “How to…”, a function signature, “Why…”.",
      },
      {
        title: "Each genre has its own language",
        text: "A tutorial talks to the reader: **we**, **let's**, **you will**. A how-to is made of imperatives: **Run…**, **Open…**, **Choose…**. A reference is written in the present tense with no extra words: **Returns…**, **Default:**. An explanation reasons: **because**, **so**, **this means**.\n\nThe example states the same fact about the `--out` parameter in all four genres.",
      },
      {
        title: "Which page to open",
        text: "The choice depends on the task. Learning a tool: a tutorial. One action to do right now: a how-to. Checking a parameter or a default value: the reference. Understanding why a solution is the way it is: an explanation.\n\nDo not mix the genres in your own product's documentation: an instruction full of explanations gets in the way of someone in a hurry, and a reference without examples gets in the way of someone learning.",
      },
    ],
    parsons:
      "Put together a how-to guide: the title, the preparation, three steps and what to do if the report is empty.",
    practice: [
      {
        task: "Name the genre of each of the five pages and write it instead of `___`.",
        hint: "Look at the first words: `How to`, a function signature, `In this tutorial`, `Why`.",
      },
      {
        task: "Rewrite the reference line as a step of a how-to guide: an imperative sentence with the command.",
        hint: "Start with a verb such as `Use` and keep `--out`.",
      },
    ],
    mistakes: [
      "Writing a how-to as a story (“first we thought…”) instead of short steps with verbs.",
      "Looking for a parameter's value in a tutorial: exact data lives in the reference.",
      "Mixing teaching, instructions and reference on one page.",
    ],
    quiz: [
      {
        q: "A page starts with `How to export a report to PDF`. Which genre is it?",
        options: ["Tutorial", "Reference", "How-to guide"],
        why: "A how-to solves one specific task step by step, and its title names the task.",
      },
      {
        q: "In which genre are `Returns…` and `Default:` typical?",
        options: ["Reference", "Tutorial", "Explanation"],
        why: "A reference describes briefly and precisely what a function takes and returns.",
      },
      {
        q: "A student meets a tool for the first time. Which page should they start with?",
        options: ["The reference", "The tutorial", "The explanation"],
        why: "A tutorial starts from zero with one example and expects no knowledge of the tool.",
      },
    ],
    layer:
      "Split your product's future documentation into four sections by genre and write one line for each: what it will contain and who it is for.",
  },

  "api-reference": {
    title: "Reading an API reference and code examples",
    goal: "Read an API reference — the request, parameters, response and errors — and retell it in English in three sentences.",
    blocks: [
      {
        title: "What a reference entry is made of",
        text: "An entry in an API reference usually has the same parts: the method and path (`POST /check`), one line on its purpose, the request parameters with their types and the label **required** or **optional**, the response and the error codes. Read it like a table: the required parameters first, then the default values, then the errors.\n\nIn the example `POST /check` has two required parameters and one optional one, and the errors 404 and 422 tell “no such work” apart from “a step could not be read”.",
      },
      {
        title: "The example before the text",
        text: "A request example is often clearer than the description: it shows what the data really looks like. Match the example against the reference: which fields it has, which it leaves out and what came back.\n\nThe example sends one step, `2/4 + 1/4 = 3/8`, and the agent returns one error of the kind `fractions` with a hint. The field `strict` is not sent, so its default value applies.",
      },
      {
        title: "A retelling in three sentences",
        text: "A short retelling of an endpoint follows a pattern: what it takes (**takes**), what it returns (**returns**) and what happens on an error (**if…**). Use the present tense and the third person.\n\nSuch a retelling is useful in a README, in a pull request description and at the project defence: in 15 seconds the listener knows what the endpoint does.",
      },
    ],
    parsons:
      "Put together the reference entry for `POST /check`: the path, the purpose, the request body, the response, the errors and an example.",
    practice: [
      {
        task: "Fill in the gaps `___` in the retelling of `POST /check` using the reference from example 1.",
        hint: "The required parameters are `work_id` and `steps`; find the code for a missing work under `Errors`.",
      },
      {
        task: "Retell the reference for `GET /report/{set_id}` in two or three sentences after the line `Summary:`.",
        hint: "Pattern: `takes`, `returns`, `If there is no`.",
      },
    ],
    mistakes: [
      "Missing the label **required**: a request without a required field returns an error.",
      "Skipping the errors section: it answers the question of what went wrong.",
      "Retelling a reference at length instead of in three sentences: what it takes, what it returns, what happens on an error.",
    ],
    quiz: [
      {
        q: "What does the label **optional** on a parameter mean?",
        options: [
          "You may leave it out, and then its default value applies",
          "It is sent only in a header",
          "It is outdated",
        ],
        why: "An optional parameter can be skipped: the server then uses the value labelled Default.",
      },
      {
        q: "`POST /check` returned 422. What does that mean according to the reference in the lesson?",
        options: [
          "There is no work with this work_id",
          "The server is overloaded",
          "One of the steps could not be read",
        ],
        why: "Under Errors, code 422 is a step that cannot be read and 404 is a missing work.",
      },
      {
        q: "Which verb opens the first sentence of an endpoint retelling?",
        options: ["Raises", "Takes", "Deprecated"],
        why: "A retelling starts with what the endpoint takes and then says what it returns.",
      },
    ],
    layer:
      "Describe one endpoint of your product in `docs/api.md` following the lesson's pattern: purpose, parameters labelled required or optional, response, errors and a request example.",
  },

  readme: {
    title: "README: purpose, installation, run example",
    goal: "Write a README that lets a stranger understand what the project does, install it and see the first result within 5 minutes.",
    blocks: [
      {
        title: "Four questions a README answers",
        text: "A README answers four questions in order: what it is (one line), why it exists (which problem it solves), how to install it and how to run it. Then come the licence and how to help the project.\n\nThe first line of the description matters most: it shows in repository lists and in search. In the example it starts with a third-person verb — **Finds errors…** — and says straight away what the agent does. The **Why** section gives numbers: 43 and 26 minutes per set.",
      },
      {
        title: "Present simple and imperative",
        text: "A README uses two grammars. What the project does is in the **present simple**, third person: **Checks**, **Shows**, **Finds**. What the reader should do is in the imperative: **Install**, **Run**, **Open**. Drop “we”, “I” and the future tense: **We made a program which will check…** becomes **Checks…**.\n\nThe example shows two such edits: the sentences get shorter and more precise.",
      },
      {
        title: "Show the result",
        text: "The **Usage** section does not end with a command: write what the person will see after running it (**You should see:**). Then the reader knows everything works and notices an error if the result is different.\n\nPut commands in separate code blocks, not inside a sentence: people copy them whole.",
      },
    ],
    parsons: "Put the README sections in the usual order: from the name to the licence.",
    practice: [
      {
        task: "Write a one-line description of the agent for the README: start with a third-person verb, without “I” and “we”.",
        hint: "Start with `Finds` or `Checks`.",
      },
      {
        task: "Fill in the sections `## Installation` and `## Usage`: the commands and what the user will see.",
        hint: "You need `pip install`, `python -m checker` and the phrase `You should see`.",
      },
    ],
    mistakes: [
      "Opening a README with the story of how it was made instead of one line on what the project does.",
      "Giving commands without the expected result: the reader cannot tell whether it worked.",
      "Writing “we will” or “our program will”: a README uses the present tense.",
    ],
    quiz: [
      {
        q: "Which opening is better for a README description?",
        options: [
          "We made a program which will check works",
          "Checks students' math works step by step",
          "This is my project",
        ],
        why: "A third-person verb says at once what the project does.",
      },
      {
        q: "What should follow the run command in the Usage section?",
        options: [
          "The history of the project",
          "A list of authors",
          "What the user will see after running it",
        ],
        why: "The expected result shows that the installation went right.",
      },
      {
        q: "Which verb form do installation steps need?",
        options: [
          "The imperative: Install, Run",
          "The future tense: will install",
          "The past tense: installed",
        ],
        why: "Steps are instructions to the reader, so they take the imperative.",
      },
    ],
    layer:
      "Write the English README of your product's repository: a one-line description, a Why section with the pilot's numbers, installation, running with the expected result, and the licence.",
  },

  issues: {
    title: "Issue: steps to reproduce, expected and actual",
    goal: "Write a bug report that another developer can reproduce without questions, and suggest a new feature politely.",
    blocks: [
      {
        title: "A report anyone can reproduce",
        text: "A good bug report has a title, steps to reproduce (**Steps to reproduce**), the expected behaviour (**Expected behavior**), the actual behaviour (**Actual behavior**) and the environment: the versions of the program, the language and the system.\n\nThe title says what happens and when: not “error in the report” but **Correct step is marked as an error when the answer is not reduced**. The steps are a numbered list in the imperative, so they can be followed one by one.",
      },
      {
        title: "Precise verbs instead of “doesn't work”",
        text: "The phrase **doesn't work** tells a developer nothing. Describe what exactly happens: **stops with**, **returns**, **shows**, **is marked as**, and quote the error message in full.\n\nThe expected behaviour is written in the present tense (**The step is marked as correct**), and so is the actual one, with numbers and quotes: **The report shows 7 errors; the works contain 5**.",
      },
      {
        title: "Feature requests and etiquette",
        text: "A feature request starts with the benefit: **It would be helpful to…, so that…**, and offers a solution as a question: **Would a --format csv option work?** One issue, one problem. Before writing, search for similar issues: a duplicate gets closed.\n\nThe phrase **I'm happy to open a pull request** shows that you are ready to help, not only asking.",
      },
    ],
    parsons:
      "Put together a bug issue: the title, a step to reproduce, the expected and the actual behaviour.",
    practice: [
      {
        task: "Rewrite the issue title “It doesn't work!!!” so that it is clear what breaks and when.",
        hint: "Name the action and the condition: `when`, `if` or `after`.",
      },
      {
        task: "Write an issue: the folder has 10 works, but the report says 11 were checked — the hidden file `.DS_Store` is counted as a work.",
        hint: "Number the steps `1.`, and quote `Checked 10 works` and `Checked 11 works` in the expected and actual behaviour.",
      },
    ],
    mistakes: [
      "Writing “doesn't work” without steps: the developer cannot reproduce the error.",
      "Putting several errors into one issue: one fix cannot close it.",
      "Leaving out the versions of the program and the system: the error may exist in only one of them.",
    ],
    quiz: [
      {
        q: "Which section lets a developer reproduce the error on their machine?",
        options: ["Steps to reproduce", "Environment", "Title"],
        why: "The steps lead from a clean start to the error.",
      },
      {
        q: "Which issue title is better?",
        options: ["Bug!!!", "Export to PDF stops with an error after step 2", "Please fix ASAP"],
        why: "It names the action, the result and the moment it happens.",
      },
      {
        q: "How do you suggest a new feature politely?",
        options: [
          "You must add CSV export.",
          "Add CSV now.",
          "It would be helpful to export the report as CSV.",
        ],
        why: "It would be helpful… explains the benefit and makes no demand.",
      },
    ],
    layer:
      "Add the template `.github/ISSUE_TEMPLATE/bug_report.md` with the sections Steps to reproduce, Expected behavior, Actual behavior and Environment to your product's repository and write two real issues with it.",
  },

  "pull-requests": {
    title: "Pull requests and code review comments: polite and precise",
    goal: "Describe a pull request so that it is easy to review, comment on someone else's code politely and to the point, and reply to comments on your own.",
    blocks: [
      {
        title: "The pull request description",
        text: "A pull request title is an imperative sentence about what the change does: **Count only .txt files as works**. The description has three sections: **What** (what changed), **Why** (the reason, with a link to the issue) and **How to test** (how to check it, step by step). The line **Closes #14** closes the issue automatically after the merge.\n\nThe reviewer should understand the change from the description without reading all the code.",
      },
      {
        title: "Comments are about the code, not the person",
        text: "A code comment describes the code and offers a solution as a question: **Could we…?**, **What do you think about…?**, **Maybe…?** Explain the reason: **…would be faster**. Small matters of taste are marked **nit:**, and the author may leave them.\n\nIn the example the harsh comments are rewritten so that the meaning stays and the urge to argue goes.",
      },
      {
        title: "Replies and commit messages",
        text: "Reply to a comment briefly: **Good catch, thanks!** and the commit with the fix, for example `a3f9c21`. If you disagree, explain: **I kept the list because…** Keep the tone calm, with no excuses.\n\nA commit message is in the imperative, with no full stop, up to 50 characters: it completes the sentence “If applied, this commit will…”.",
      },
    ],
    parsons:
      "Put together a pull request description: the title, the What, Why and How to test sections and the line that closes the issue.",
    practice: [
      {
        task: "Write a pull request: the report now shows the hint next to each error, issue #21.",
        hint: "You need the sections `## What`, `## Why`, `## How to test` and the line `Closes #21`.",
      },
      {
        task: "Rewrite a harsh code comment politely, keeping the point: use a dict instead of a list.",
        hint: "Start with `Could we` and explain the reason.",
      },
    ],
    mistakes: [
      "Describing a pull request with the single word “fixes”: the reviewer has to guess.",
      "Judging the person (“you did it again…”) instead of the code.",
      "Answering a comment silently with a new commit: say what was fixed and where.",
    ],
    quiz: [
      {
        q: "Which pull request title is written correctly?",
        options: ["Fixed some stuff", "I have fixed the bug.", "Count only .txt files as works"],
        why: "An imperative sentence without a full stop says what the merge will do.",
      },
      {
        q: "What does the label **nit:** mean in a comment?",
        options: [
          "An error that blocks the merge",
          "A small matter of taste that the author may leave",
          "A request to delete a file",
        ],
        why: "Nit comes from nitpick: a trifle, and the author decides.",
      },
      {
        q: "What does the line `Closes #14` do in a pull request description?",
        options: [
          "Closes issue #14 after the merge",
          "Closes the pull request itself",
          "Deletes branch #14",
        ],
        why: "GitHub links the pull request to the issue and closes it on merge.",
      },
    ],
    layer:
      "Add the template `.github/pull_request_template.md` with What, Why and How to test sections to the repository and review a classmate's pull request with it in English.",
  },

  precision: {
    title: "Development vocabulary: action verbs, modality, precision",
    goal: "Talk about code with precise verbs, tell the required from the desirable in requirements and replace vague words with measurable ones.",
    blocks: [
      {
        title: "Development verbs",
        text: "Fixed phrases matter in technical texts: **raise an error** (not make), **run the tests**, **open an issue**, **merge a branch**, **return a value**. The wrong verb changes the meaning: **fetch** means to get over the network, **store** to save, **render** to draw.\n\nLearn whole phrases rather than single words: they are easier to use in speech and writing.",
      },
      {
        title: "Must, should, may",
        text: "In requirements, modal verbs have exact meanings (the RFC 2119 standard): **MUST** means required, **MUST NOT** forbidden, **SHOULD** recommended (you may deviate for a reason) and **MAY** optional. Specifications write them in capitals so that they are not confused with ordinary speech.\n\nIn the example, not sending students' names to the model is a **MUST NOT**: it is required by the personal data law, not a wish.",
      },
      {
        title: "Measurable instead of vague",
        text: "Words like **fast**, **big**, **soon** and **user-friendly** cannot be checked. Replace them with a number, a unit and a condition: **under 2 seconds for a set of 30 works**. The requirement then becomes a test that can pass or fail.\n\nThe check is simple: could you write an automated test for this sentence? If not, make it more precise.",
      },
    ],
    parsons: "Build a requirement from its parts: when, who, what it does and how fast.",
    practice: [
      {
        task: "Fill in MUST, MUST NOT, SHOULD or MAY according to the hint in brackets.",
        hint: "`forbidden` is `MUST NOT`, `optional` is `MAY`.",
      },
      {
        task: "Rewrite the vague requirement about speed and big files so that it is measurable: with numbers and units.",
        hint: "Remove `fast` and `big`, add a size in `MB` and a time in `seconds`.",
      },
    ],
    mistakes: [
      "Writing **make an error** instead of **raise an error** and **do a commit** instead of **make a commit**.",
      "Mixing up **must** and **should**: a requirement turns into a wish.",
      "Leaving **fast** and **easy** in requirements: no test can check them.",
    ],
    quiz: [
      {
        q: "Which phrase is right for an exception in code?",
        options: ["make an error", "raise an error", "do an error"],
        why: "An exception in code is raised; make a mistake is said of a person.",
      },
      {
        q: "How do you write a prohibition in a requirement?",
        options: ["MUST NOT", "SHOULD NOT maybe", "MAY NOT"],
        why: "MUST NOT is an absolute prohibition under RFC 2119.",
      },
      {
        q: "Which requirement can be checked?",
        options: [
          "The app must be fast",
          "The app should be user-friendly",
          "The report must open in under 2 seconds",
        ],
        why: "A number and a unit turn the requirement into a test.",
      },
    ],
    layer:
      "Rewrite your product's requirements in English in `docs/requirements.md`: each with MUST, SHOULD or MAY and, where possible, a number and a unit.",
  },

  numbers: {
    title: "Numbers, units, comparisons and conditions in technical texts",
    goal: "Write and say numbers correctly, compare results and describe conditions the way English technical texts do.",
    blocks: [
      {
        title: "How numbers are written and said",
        text: "English separates thousands with a comma and decimals with a point: **1,250** is one thousand two hundred and fifty, **0.6** is zero point six. Percentages are read as **percent**, and units are usually abbreviated: **26 min**, **2.5 MB**. Tenge is written as a word or a currency code: **25,000 tenge** or **KZT**.\n\nListen to the example: numbers are said as whole numbers, not digit by digit.",
      },
      {
        title: "Comparisons",
        text: "Results are compared with **from … to …**, **… less than …**, **twice as fast** and **by … minutes**. Be careful with percentages: a time going from 43 to 26 minutes is **17 minutes less** or **about 40% less time**, not “40% faster”.\n\nThe example describes the pilot: the absolute numbers first, then the difference, then the percentage.",
      },
      {
        title: "Conditions",
        text: "A program's behaviour is described with conditional sentences in the present tense: **If a step has no equals sign, the checker skips it.** Besides **if**, you will need **when** (every time), **unless** (if not) and **as long as** (while).\n\nThese sentences take no **will** after **if**: correct is **If the set is empty, the agent returns…**",
      },
    ],
    parsons:
      "Put together a chart description: what it shows, before, after, the difference and the conclusion.",
    practice: [
      {
        task: "Fill in the gaps using the pilot data: 43 minutes by hand, 26 with the agent.",
        hint: "You need `from 43 to 26`, `17 minutes less` and the percentage.",
      },
      {
        task: "Describe the results of the pilot with 12 teachers in 3–4 sentences: before, after and the difference in percent.",
        hint: "Use `fell`, name `43` and `26` minutes and `12 teachers`.",
      },
    ],
    mistakes: [
      "Writing decimals with a comma: in English, **2,5 MB** reads as “twenty-five”.",
      "Mixing up **less time** and **faster**: 40% less time is not the same as 40% faster.",
      "Putting **will** after **if** when describing conditions.",
    ],
    quiz: [
      {
        q: "How do you write “two and a half megabytes” in English?",
        options: ["2.5 MB", "2,5 MB", "2:5 MB"],
        why: "Decimals are separated with a point; the comma separates thousands.",
      },
      {
        q: "The time fell from 43 to 26 minutes. How do you say it precisely?",
        options: ["The agent is 40% faster", "The time is 40% more", "The time is about 40% less"],
        why: "The difference of 17 minutes is about 40% of the original 43: that is less time, not speed.",
      },
      {
        q: "Which conditional sentence is correct?",
        options: [
          "If the set will be empty, the agent returns nothing",
          "If the set is empty, the agent returns nothing",
          "If the set empty, the agent will returns nothing",
        ],
        why: "When describing a program's behaviour, if takes the present tense.",
      },
    ],
    layer:
      "Describe the main chart of your product for the pilot report in English: what it shows, before, after and the difference in numbers and percent.",
  },

  "false-friends": {
    title: "False friends and typical mistakes",
    goal: "Spot false friends and the typical grammar mistakes of Russian- and Kazakh-speaking developers, and post-edit machine translation.",
    blocks: [
      {
        title: "False friends",
        text: "Words that look like Russian ones often mean something else. **Realize** means “become aware of”; to make a feature work is **implement** (Russian `реализовать`). **Actual** means “real, factual”; the latest version is the **current version** (Russian `актуальная`). **Control** means “manage”; quality control is **check** or **review**. **Exploitation** is the exploitation of people; running a system is **operation** or **use**.\n\nThe example shows five such mistakes and their corrections.",
      },
      {
        title: "Typical grammar mistakes",
        text: "**Information**, **software**, **advice** and **feedback** are uncountable: no -s ending and no article **a**. Prepositions differ from Russian ones: **depend on** (not from), **on the internet** (not in), **discuss** without about, **explain to me** (not explain me).\n\nThese mistakes do not stop people from understanding the text, but they give away machine translation or haste at once.",
      },
      {
        title: "Post-editing machine translation",
        text: "Machine translation saves time, but it has to be edited: check the terms against the project glossary, fix false friends and verb forms, put in the articles and read the text aloud. Long sentences are better split.\n\nIn the example one sentence had four mistakes: **can to**, **informations**, **errors** without an article and **in the internet**.",
      },
    ],
    parsons:
      "Put the steps of post-editing a machine translation in order: from the first reading to reading aloud.",
    practice: [
      {
        task: "Fix the false friends in three sentences.",
        hint: "Replace `realized`, `actual` and `control`.",
      },
      {
        task: "Post-edit the machine translation: fix the uncountable noun, the verb form and the prepositions.",
        hint: "`information` without -s, `is saved`, `can see`, `online`.",
      },
    ],
    mistakes: [
      "Using **realize** to mean “implement”.",
      "Adding -s to **information**, **software** and **feedback**.",
      "Publishing machine translation without checking it against the glossary.",
    ],
    quiz: [
      {
        q: "How do you say that the team built the export?",
        options: [
          "We realized the export",
          "We actualized the export",
          "We implemented the export",
        ],
        why: "Realize means become aware of; to build a feature is implement.",
      },
      {
        q: "Which sentence is grammatically correct?",
        options: [
          "The information is saved online",
          "The informations are saved in the internet",
          "An information is saved",
        ],
        why: "Information is uncountable, and the right phrase is on the internet or online.",
      },
      {
        q: "What does **the current version** mean?",
        options: ["The factual version", "The present, latest version", "A future version"],
        why: "Current means present or latest; actual means real or factual.",
      },
    ],
    layer:
      "Add a False friends section to the project glossary: 10 mistakes that you or machine translation made in the product's texts, with corrections.",
  },

  demo: {
    title: "The structure of a technical talk and demo",
    goal: "Build a 3-minute product demo — problem, solution, demo, results and an ask — with signposts that guide the listener.",
    blocks: [
      {
        title: "Three minutes, five parts",
        text: "A short demo follows a plan: the problem (about 30 seconds), the solution (30 seconds), the demo itself (90 seconds), the results (20 seconds) and an ask to the audience (10 seconds). The problem comes with a number: **Checking 10 works takes a teacher 43 minutes**. The ask is specific: **We're looking for two schools for the next pilot**.\n\nThe example sets the plan out with timings.",
      },
      {
        title: "Signposts and demo language",
        text: "Signposts guide the listener through the talk: **Today I'd like to show you…**, **Let me start with the problem**, **Now let's see it in action**, **To sum up…**. During the demo, use the present continuous for what you are doing (**I'm uploading a set of works**) and comment on the result: **As you can see…**.\n\nIf the live demo fails, do not apologise at length: **Let me show you a recording instead.**",
      },
      {
        title: "Pace and stress",
        text: "A calm speaking pace is about 130 words per minute, so 3 minutes need about 390 words of text. Technical words often take their stress somewhere other than in Russian: **deVELoper**, **aNALysis**, **ALgorithm**, **DAta**.\n\nPress Listen next to the example and repeat the words aloud: it is the quickest way to change the habit.",
      },
    ],
    parsons:
      "Put together a demo script: the greeting, the problem, the demo, the result, the summary and the move to questions.",
    practice: [
      {
        task: "Write the opening of the demo: the problem in 2–3 sentences with a number from the pilot.",
        hint: "Name the time, `43` minutes, and who spends it — a `teacher`.",
      },
      {
        task: "Choose a signpost for each part of the demo instead of `___`.",
        hint: "`Today I'd like…`, `Let me start…`, `Now let's see…`, `To sum up…`.",
      },
    ],
    mistakes: [
      "Starting with the team's story instead of the listener's problem.",
      "Showing the product in silence: comment on every action.",
      "Ending with “that's all” instead of a specific ask.",
    ],
    quiz: [
      {
        q: "How should a 3-minute demo start?",
        options: [
          "With the story of the team",
          "With the problem and a number that shows it",
          "With the technologies the product is built on",
        ],
        why: "A problem with a number explains at once why the listener should keep listening.",
      },
      {
        q: "Which signpost fits the move to the live demo?",
        options: ["To sum up", "In conclusion", "Now let's see it in action"],
        why: "It announces the demo, while to sum up and in conclusion end the talk.",
      },
      {
        q: "About how many words of text do 3 minutes of speech need?",
        options: ["about 390", "about 900", "about 100"],
        why: "At about 130 words per minute, 3 minutes need about 390 words.",
      },
    ],
    layer:
      "Write the script of a 3-minute English demo of your product (about 390 words) following the lesson's plan and read it aloud with a timer.",
  },

  slides: {
    title: "Slides: assertion headlines and one idea per slide",
    goal: "Write slide headlines as full assertion sentences and split overloaded slides so that each carries one idea.",
    blocks: [
      {
        title: "The assertion headline",
        text: "A topic headline (**Results**) makes the listener look for the conclusion. An assertion headline states it at once: **The agent cuts checking time from 43 to 26 minutes**. The body of the slide proves the headline: a chart, a screenshot or one number.\n\nThis approach is called assertion–evidence: the claim in the headline, the proof on the slide.",
      },
      {
        title: "Headline rules",
        text: "A headline is a full sentence with a verb, in the present simple and the active voice, with a number if there is one, and no longer than two lines (about 12 words). Words like **Overview**, **Some results** and **Misc** show that the idea has not been put into words yet.\n\nThe check: read only the headlines in a row, and they should retell the talk.",
      },
      {
        title: "One idea per slide",
        text: "A slide with a list of four points on different topics is better as four slides. Keep the text on a slide short and say the rest aloud: the listener cannot read a paragraph and listen to you at the same time.\n\nIn the example one overloaded slide became four, each with its own assertion headline.",
      },
    ],
    parsons: "Put the slide headlines in order so that they tell the story of the talk.",
    practice: [
      {
        task: "Rewrite the topic headline “Results” as an assertion headline with a number.",
        hint: "You need a verb like `cuts` and the numbers `43` and `26`.",
      },
      {
        task: "Split the overloaded slide into two, each with an assertion headline.",
        hint: "Start the lines with `Slide 1:` and `Slide 2:` and keep `12 teachers`.",
      },
    ],
    mistakes: [
      "Naming slides with one word: **Results**, **Problem**.",
      "Putting the talk on the slide in paragraphs.",
      "Putting several conclusions on one slide.",
    ],
    quiz: [
      {
        q: "Which slide headline is an assertion?",
        options: [
          "The agent cuts checking time from 43 to 26 minutes",
          "Results of the pilot",
          "Some numbers",
        ],
        why: "It is a full sentence with a verb and a conclusion.",
      },
      {
        q: "What should you get if you read only the headlines in a row?",
        options: [
          "A list of topics",
          "A retelling of the talk",
          "A documentation table of contents",
        ],
        why: "Together, assertion headlines tell the whole story.",
      },
      {
        q: "What do you do with a slide of four points on different topics?",
        options: [
          "Make the font smaller",
          "Split it into several slides with one idea each",
          "Leave it as it is",
        ],
        why: "One idea per slide: the listener follows your speech instead of reading.",
      },
    ],
    layer:
      "Make 5–7 English slides for your product demo: assertion headlines only and one piece of evidence on each slide.",
  },

  questions: {
    title: "Questions and answers: clarify, answer, check understanding",
    goal: "Answer questions after a talk briefly and to the point, clarify an unclear question and say honestly when you do not know.",
    blocks: [
      {
        title: "The answer first, then one detail",
        text: "A good answer starts with the answer itself: **About 30 seconds for a set of 10 works.** Then comes one detail or number, and at the end a check: **Does that answer your question?** A long introduction (“that's a very interesting question, and…”) only eats time.\n\nIn the example the answer fits into three sentences.",
      },
      {
        title: "Clarify the question",
        text: "If a question is unclear, do not guess — clarify: **Do you mean…?**, **Could you repeat the last part, please?**, **If I understand correctly, you're asking…** Clarifying shows respect for the person asking and gives you time to think.\n\nIf the question is ambiguous, name the options: **for one teacher or for the whole school?**",
      },
      {
        title: "When you do not know",
        text: "Do not make numbers up. Say so honestly and promise a specific action: **I don't have the exact numbers with me, but I'll check and email you today.** Answer an off-topic question politely and move the conversation: **Can we talk about it after the session?**\n\nKeep the promise: write down the question and the contact.",
      },
    ],
    parsons:
      "Put together an answer to a question about the price: thanks, the answer, a detail and a check of understanding.",
    practice: [
      {
        task: "Someone in the audience asked “What about privacy?”. Ask a clarifying question.",
        hint: "Start with `Do you mean` and offer two options.",
      },
      {
        task: "Answer the question “How much does it cost?” following the lesson's pattern: answer, detail, check of understanding.",
        hint: "The price is `25,000 tenge a month`; end with `Does that answer your question?`.",
      },
    ],
    mistakes: [
      "Starting an answer with a long introduction instead of the answer.",
      "Answering a question nobody asked instead of clarifying.",
      "Making up numbers you do not have at hand.",
    ],
    quiz: [
      {
        q: "How do you start an answer to “How long does a check take?”?",
        options: [
          "That's a very interesting and important question...",
          "Let me tell you about our team first.",
          "About 30 seconds for a set of 10 works.",
        ],
        why: "The answer comes first and the details after it.",
      },
      {
        q: "The question is unclear. What do you say?",
        options: [
          "Do you mean the price for one teacher or for the school?",
          "I don't understand you.",
          "Next question, please.",
        ],
        why: "A clarification with options helps both the person asking and you.",
      },
      {
        q: "You do not have the exact data. What do you do?",
        options: [
          "Name a rough number at random",
          "Say so honestly and promise to send the data",
          "Change the subject",
        ],
        why: "An honest answer and a kept promise keep trust.",
      },
    ],
    layer:
      "List 10 questions the jury is likely to ask about your product, write short English answers to them following the lesson's pattern and practise them in pairs.",
  },

  email: {
    title: "Business email: request, reply, reminder",
    goal: "Write short business emails in English: with a clear subject, the purpose in the first line, a polite request and a signature.",
    blocks: [
      {
        title: "The structure of an email",
        text: "The subject is specific: **Pilot of a math homework checker at your school**, not “Hello”. The greeting is **Dear Ms. Novak,** (by surname) or **Hi Anna,** (if you are on informal terms). The first sentence states the purpose: **I'm writing to propose…** Then come one or two details with numbers, a clear request and the signature: **Best regards,** and your name.\n\nIn the example the email to a partner takes a few short paragraphs.",
      },
      {
        title: "A polite request",
        text: "A direct order like **Send me the data** sounds rude. Politeness grows with indirectness: **Could you send…?** → **Would it be possible to send…?** → **I was wondering if you could send…** Give the deadline precisely: **by Friday**, not **till** or **asap**.\n\nThe higher the addressee's status and the bigger the request, the softer the wording.",
      },
      {
        title: "Reply, reminder, follow-up",
        text: "A reply starts with thanks: **Thank you for your quick reply.** A reminder is short and without reproach: **Just a quick reminder about…** If there is no answer for several days, send a follow-up: **I'm following up on my email about…**\n\nIf the addressee is in another country, give the time zone: **15:00 CET**.",
      },
    ],
    parsons:
      "Put together a short email: the subject, the greeting, thanks, the request and the signature.",
    practice: [
      {
        task: "Rewrite the rude request politely and keep the deadline.",
        hint: "Start with `Could you` and replace `till` with `by`.",
      },
      {
        task: "Write an email to the head of a school abroad proposing a pilot of the agent.",
        hint: "You need `Subject:`, `Dear`, the word `pilot`, a request with `Could` and the signature `Best regards`.",
      },
    ],
    mistakes: [
      "Writing without a subject or with the subject “Hello”.",
      "Making requests in the imperative: **Send me…**",
      "Giving a time without a time zone in an email abroad.",
    ],
    quiz: [
      {
        q: "Which email subject is better?",
        options: ["Hello", "Pilot of a math homework checker at your school", "Important!!!"],
        why: "A specific subject helps to find the email and shows its purpose at once.",
      },
      {
        q: "Which request is more polite?",
        options: [
          "Would it be possible to send the data by Friday?",
          "Send the data by Friday.",
          "You must send the data.",
        ],
        why: "An indirect request with would softens it.",
      },
      {
        q: "How do you end a business email?",
        options: ["Bye!!!", "Waiting for your answer!", "Best regards, and your name"],
        why: "Best regards is a neutral, polite sign-off for a business email.",
      },
    ],
    layer:
      "Write an English email to your teacher on behalf of the team: a proposal to pilot the product, one result figure and a request for a call.",
  },

  calls: {
    title: "Calls: stand-up, agenda, agreements",
    goal: "Report on your work briefly at a stand-up, run a call with an agenda and record agreements with an owner and a deadline.",
    blocks: [
      {
        title: "A stand-up in three sentences",
        text: "A stand-up is a short daily call. Everyone says three things: what they did yesterday (**Yesterday I finished…**, past simple), what they will do today (**Today I'm going to…**) and what is in the way (**Blockers:…**). No details: discussion happens after the stand-up.\n\nIn the example it all fits into 15 seconds.",
      },
      {
        title: "Running a call",
        text: "The host opens the call and names the time and the agenda: **Let's get started. We have 15 minutes and three items.** The move to the next item: **Let's move on to the next item.** If a topic grows, it is taken out: **Let's take this offline** — we will discuss it separately.\n\nThe agenda is sent in advance and repeated at the start of the call.",
      },
      {
        title: "Agreements",
        text: "At the end the host goes over the outcome: **So, to confirm:** and the points — who does what by when: **Daniyar will send the report template by Wednesday.** Without an owner and a deadline an agreement usually does not happen.\n\nThe outcome is written down and sent the same day.",
      },
    ],
    parsons:
      "Put together a stand-up update: the greeting, yesterday, today, blockers and the close.",
    practice: [
      {
        task: "Write your stand-up update: yesterday, today, blockers.",
        hint: "`Yesterday I…`, `Today I'm going to…` and `Blockers:` or `No blockers`.",
      },
      {
        task: "Turn the messy note into agreements: who does what by when.",
        hint: "`Daniyar will … by Wednesday`, `Aigerim will … by Friday`.",
      },
    ],
    mistakes: [
      "Turning a stand-up into a discussion of a task.",
      "Recording an agreement without an owner and a deadline.",
      "Mixing up tenses: what was done yesterday is past simple, plans are **going to**.",
    ],
    quiz: [
      {
        q: "How do you say at a stand-up that you finished a task yesterday?",
        options: [
          "Yesterday I finished the export.",
          "Yesterday I finish the export.",
          "Yesterday I will finish the export.",
        ],
        why: "An action finished yesterday takes the past simple.",
      },
      {
        q: "What does **Let's take this offline** mean?",
        options: [
          "Turn off the internet",
          "End the call",
          "Discuss the topic separately, after the call",
        ],
        why: "It is a polite way to move a growing topic out of the shared call.",
      },
      {
        q: "Which record of an agreement is complete?",
        options: [
          "Template — someday",
          "Daniyar will send the template by Wednesday",
          "We should do the template",
        ],
        why: "It has an owner, an action and a deadline.",
      },
    ],
    layer:
      "Hold a week of stand-ups in English with your team and save the outcome of one call with its agreements — who, what and by when — in `docs/meetings.md`.",
  },

  teams: {
    title: "Intercultural communication in a distributed team",
    goal: "Work with colleagues in other countries and time zones: write clearly and without idioms, give feedback politely and sum up a call in an email.",
    blocks: [
      {
        title: "Time zones and asynchronous work",
        text: "In a distributed team, times always come with a time zone: **10:00 Astana time (UTC+5)**, and deadlines are specific: **by Thursday 18:00 UTC**. A message should be clear without a call: what is needed, by when and where to get the data.\n\nAbbreviations like **pls** and **asap** read as haste and disrespect.",
      },
      {
        title: "Plain English and feedback",
        text: "For many colleagues English is not their first language either. Avoid idioms: instead of **touch base**, just **talk**; instead of **ballpark figure**, **rough estimate**. Give feedback on the work and with a suggestion: **I'd suggest splitting this function: it does three things.**\n\nSome cultures speak directly, others more softly; if in doubt, ask how the person understood your message.",
      },
      {
        title: "The call summary email",
        text: "Within a day of a call, send its summary: **Decisions** (what was decided), **Action items** (who does what by when) and **Open questions** (what is left). It protects you from “we agreed differently”.\n\nIn the example the summary of a call about the pilot fits into one short email.",
      },
    ],
    parsons: "Put together a call summary email: the subject, decisions, tasks and open questions.",
    practice: [
      {
        task: "Rewrite the message without idioms or abbreviations and with a time zone.",
        hint: "Remove `touch base`, `tmrw` and `ballpark` and add `UTC+5`.",
      },
      {
        task: "Write the summary of a call about the pilot: decisions and tasks with owners and deadlines.",
        hint: "The sections `Decisions` and `Action items`, deadlines like `by Friday`.",
      },
    ],
    mistakes: [
      "Setting a time without a time zone.",
      "Writing in idioms and abbreviations that only native speakers understand.",
      "Not sending a summary: a week later everyone remembers the agreements differently.",
    ],
    quiz: [
      {
        q: "How do you set up a call with a colleague in Germany?",
        options: [
          "Let's meet tomorrow at 10.",
          "Let's meet asap.",
          "Let's meet on Tuesday at 10:00 Astana time (UTC+5), 06:00 CET.",
        ],
        why: "A time in both time zones leaves no room for mistakes.",
      },
      {
        q: "What can replace **ballpark figure** in an email?",
        options: ["final number", "rough estimate", "ballpark"],
        why: "Rough estimate says the same thing without the idiom.",
      },
      {
        q: "Which sections does a call summary email need?",
        options: [
          "Decisions, Action items, Open questions",
          "Hello, Text, Bye",
          "Agenda, Jokes, Thanks",
        ],
        why: "Decisions, tasks and open questions are everything needed for work after the call.",
      },
    ],
    layer:
      "Hold a call with a foreign or imaginary user of your product and send a summary email following the lesson's pattern.",
  },

  project: {
    title: "The English version of the product: README, API description and pitch",
    goal: "Put together the English version of the product — README, API description, a 3-minute pitch script and a recorded demo — using AI as an editor, not an author.",
    blocks: [
      {
        title: "What the English version includes",
        text: "The English version is four files in the repository: a README with the purpose, installation and running, `docs/api.md` with request examples, a pitch script of about 390 words and a recorded demo with English subtitles. With them you can show the product at an international hackathon and find a reviewer.\n\nEach part builds on lessons of the course: README, the API reference, the demo, questions and answers.",
      },
      {
        title: "AI as an editor, not an author",
        text: "The AI level in this project is 3: AI helps you edit, but you write the text. Ask it not to rewrite the text but to find problems and explain them: that is how you learn, and the text stays yours. Keep a list of your typical mistakes and check new texts against it.\n\nThe example is a prompt that forbids the model to rewrite the text.",
      },
      {
        title: "Review before publishing",
        text: "Before publishing, ask a classmate to go through a checklist: install the product from the README alone, find an example for every endpoint, read the pitch aloud within 3 minutes and look for false friends.\n\nTurn the comments into issues and close them with pull requests.",
      },
    ],
    practice: [
      {
        task: "Write the `## Quick start` section of the README: installation, running the example and the expected result.",
        hint: "You need `pip install`, `python -m checker` and `You should see`.",
      },
      {
        task: "Write the opening and the ending of the pitch: the problem with the pilot's numbers, and thanks with an ask.",
        hint: "Name `43` and `26` minutes and the word `pilot`, and finish with `Thank you`.",
      },
    ],
    mistakes: [
      "Asking AI to write the whole text and not checking it.",
      "Writing the README from memory without testing the installation on a clean computer.",
      "Reading the pitch from a sheet without rehearsing with a timer.",
    ],
    quiz: [
      {
        q: "What does AI do at level 3 in this project?",
        options: [
          "Writes the README for the student",
          "Finds mistakes and explains them, while the student writes the text",
          "Is not used",
        ],
        why: "AI works as an editor: you learn from the edits, and the text stays yours.",
      },
      {
        q: "How do you check that the README is enough?",
        options: [
          "Install the product from it on a clean computer",
          "Count the words",
          "Ask the author",
        ],
        why: "Only a clean installation shows whether a step is missing.",
      },
      {
        q: "About how many words does a 3-minute pitch script have?",
        options: ["about 100", "about 1000", "about 390"],
        why: "At about 130 words per minute, that is about 390 words.",
      },
    ],
    layer:
      "Publish the English version of your product in one pull request: the README, `docs/api.md`, the pitch script and the recorded demo with subtitles, reviewed by a classmate.",
  },

  web: {
    title: "Documentation and landing page of a SaaS product in English",
    goal: "Write the first screen of a landing page and feature descriptions in English so that a customer sees the benefit at once.",
    blocks: [
      {
        title: "The first screen of a landing page",
        text: "The first screen answers the question “what do I get”: a headline with the benefit and a number (**…in 26 minutes, not 43**), a subheadline on how it works and one main button with a verb: **Start a free pilot**. A second button is for those who want details.\n\nWrite for the teacher, not for a developer: no names of technologies.",
      },
      {
        title: "Benefits before features",
        text: "A feature says what the product can do (**CSV export**); a benefit says what the user gets (**Open the results in the spreadsheet you already use**). The landing page shows benefits; the documentation shows features and how to use them.\n\nIn the example each feature is rewritten as a benefit.",
      },
    ],
    practice: [
      {
        task: "Write the first screen of a landing page: a headline with a number, a subheadline and the button text.",
        hint: "Fill in `Headline:`, `Subheadline:` and `Button:`; the headline has a number from the pilot.",
      },
    ],
    mistakes: [
      "Listing technologies on the landing page instead of benefits.",
      "Making several main buttons with different actions.",
    ],
    quiz: [
      {
        q: "Which button text is better for the first screen?",
        options: ["Start a free pilot", "Submit", "Click here"],
        why: "A verb and a benefit say what will happen after the click.",
      },
      {
        q: "What goes on a landing page: the feature or the benefit?",
        options: [
          "The feature: CSV export",
          "The benefit: open the results in the spreadsheet you know",
          "The name of the technology",
        ],
        why: "Customers buy a result, not a feature.",
      },
    ],
    layer:
      "Write the English landing page of your product: the first screen, three benefits, a questions section and a link to the documentation.",
  },

  ai: {
    title: "The agent's user guide: capabilities and limitations",
    goal: "Describe honestly in English what the agent can and cannot do and how users should check its answers.",
    blocks: [
      {
        title: "What the agent can do",
        text: "The section **What the agent can do** lists its capabilities as short points with verbs: **Check every step…**, **Name the type of each error…**, **Suggest the next exercise…**. Only what the agent really does in the current version.\n\nPeople trust a product that does not promise too much.",
      },
      {
        title: "Limitations and responsibility",
        text: "The section **What the agent cannot do** matters just as much: **It does not read handwriting**, **It can be wrong: always check its hints**. Say what happens to the data: **It never sees students' names**.\n\nLimitations protect both the user and the team: the teacher knows where to double-check.",
      },
    ],
    practice: [
      {
        task: "Write the `## Limitations` section: what the agent cannot do and why its answers need checking.",
        hint: "Use `cannot`, `can be wrong` and `check`.",
      },
    ],
    mistakes: [
      "Promising that the agent “never makes mistakes”.",
      "Hiding what data the model receives.",
    ],
    quiz: [
      {
        q: "How do you say honestly that the agent makes mistakes?",
        options: [
          "The agent is always right.",
          "It can be wrong: always check its hints.",
          "Errors are impossible.",
        ],
        why: "Users must know that the answers need checking.",
      },
      {
        q: "Why does a user guide need a limitations section?",
        options: [
          "So that the user knows where to double-check",
          "So that the guide is longer",
          "GitHub requires it",
        ],
        why: "Limitations show where the agent cannot be trusted without checking.",
      },
    ],
    layer:
      "Write the English user guide of the agent: capabilities, limitations, what data it receives and how to check its answers.",
  },

  ml: {
    title: "A model card in English: data, metrics, limitations",
    goal: "Describe a model with a model card in English: intended use, data, metrics and limitations.",
    blocks: [
      {
        title: "The sections of a model card",
        text: "A model card is a short document about a model: **Intended use** (what it is for), **Training data** (what it was trained on), **Metrics** (how good it is and on what data that was measured). Numbers come with their conditions: **accuracy 0.91 … on 600 test steps**.\n\nSuch cards are published with models on Hugging Face and in research papers.",
      },
      {
        title: "Limitations and honesty",
        text: "The **Limitations** section says where the model is weaker: **not tested on geometry**, **accuracy drops to 0.74 on long steps**. It also says how the model must not be used: **Do not use the model to grade students without a teacher's review**.\n\nA good card helps others not to use the model where it fails.",
      },
    ],
    practice: [
      {
        task: "Fill in the sections `Metrics:` and `Limitations:` of the model card.",
        hint: "Name a metric such as `accuracy` and where the model was not tested: `not tested`.",
      },
    ],
    mistakes: [
      "Giving a metric without the data it was measured on.",
      "Leaving out the limitations: the model will be used where it fails.",
    ],
    quiz: [
      {
        q: "What goes next to a metric?",
        options: [
          "The data and the number of examples it was measured on",
          "The author's name",
          "The colour of the chart",
        ],
        why: "Without the conditions of measurement, a number cannot be compared or checked.",
      },
      {
        q: "What is the Intended use section for?",
        options: [
          "Listing the authors",
          "Saying what the model is meant for",
          "Giving the licence",
        ],
        why: "It limits where the model may be used.",
      },
    ],
    layer:
      "Write the English model card of your product: intended use, data, metrics with their conditions and limitations.",
  },

  mobile: {
    title: "The app store listing and help in English",
    goal: "Write an app's store page and the release notes of a version in English.",
    blocks: [
      {
        title: "The store page",
        text: "On an app's store page you get a few lines: the name (up to 30 characters), the subtitle and the first line of the description, which is visible without tapping “more”. Write the benefit briefly: **Find each error and its cause**.\n\nPut the keywords people search for into the name and the subtitle.",
      },
      {
        title: "What's new in a version",
        text: "Release notes (**What's new**) are a short list: new features with a verb (**Export a report as CSV**) and fixes with the word **Fixed:**. Do not write “bug fixes and improvements” without details: users want to know what changed for them.",
      },
    ],
    practice: [
      {
        task: "Write the release notes of version 1.4: one new feature and one fix.",
        hint: "Start with `What's new in 1.4` and add a line with `Fixed:`.",
      },
    ],
    mistakes: [
      "Writing “bug fixes and improvements” instead of specific changes.",
      "Giving the app a long name that the store will cut.",
    ],
    quiz: [
      {
        q: "Which release note is better?",
        options: [
          "Bug fixes and improvements.",
          "Fixed: hidden files are no longer counted as works.",
          "New version!",
        ],
        why: "It says what exactly was fixed.",
      },
      {
        q: "Which part of the description is visible without tapping “more”?",
        options: ["The first line", "The last paragraph", "The list of changes"],
        why: "That is why the main benefit goes in the first line.",
      },
    ],
    layer:
      "Prepare the English store page of your app and the release notes of the current version.",
  },

  iot: {
    title: "A device manual in English: connection and safety",
    goal: "Write the steps for connecting a device and its safety messages in English, following the accepted rules.",
    blocks: [
      {
        title: "Connection steps",
        text: "A manual is numbered steps in the imperative, one action per step: **Turn off the power.**, **Connect the sensor to port A1.** After an important step, say what the person should see: **The light blinks green.**\n\nThe example connects a classroom climate sensor.",
      },
      {
        title: "Safety messages",
        text: "Safety messages differ by level: **WARNING** is a danger to people, **CAUTION** a risk of damaging the device or the data, **NOTE** useful information. Name the danger first, then how to avoid it: **Turn off the power before you open the case.**",
      },
    ],
    practice: [
      {
        task: "Write the steps for connecting the sensor to Wi-Fi and one safety message.",
        hint: "Steps `1.`, `2.`, `3.` and a line with `CAUTION:` or `WARNING:`.",
      },
    ],
    mistakes: [
      "Putting several actions into one step.",
      "Mixing up WARNING and NOTE: a danger looks like a tip.",
    ],
    quiz: [
      {
        q: "Which word marks a danger to people?",
        options: ["WARNING", "NOTE", "TIP"],
        why: "WARNING is the strongest level of safety message.",
      },
      {
        q: "How do you write a step of a manual?",
        options: [
          "The power should be turned off by the user.",
          "Turn off the power.",
          "Turning off the power.",
        ],
        why: "The imperative and one action per step.",
      },
    ],
    layer:
      "Write the English manual for your product's device: step-by-step connection, a check of the result and the safety messages.",
  },

  fintech: {
    title: "Payment API documentation in English",
    goal: "Describe a payment endpoint in English: parameters, amounts, the idempotency key, errors and a request example.",
    blocks: [
      {
        title: "Payment parameters",
        text: "A payment API reference must give the units: the amount in tiyn as an integer (**2500000 is 25,000 tenge**) and the currency as the code **KZT**. The header **Idempotency-Key** protects against double charges: repeating a request with the same key creates no new payment.\n\nThe example creates a payment for a school subscription.",
      },
      {
        title: "Errors and an example",
        text: "Every error gets a code and a reason in plain words: **400 — amount is not a positive integer**, **409 — a payment with this key already exists**. The request example shows all the required fields: a developer copies it and changes the values.",
      },
    ],
    practice: [
      {
        task: "Complete the parameter descriptions of `POST /refunds`: what each is and in which units the amount is.",
        hint: "For `payment_id`, `ID of the payment`; for `amount`, the unit `tiyn` and the `Default` value.",
      },
    ],
    mistakes: [
      "Leaving out the units of the amount.",
      "Describing an error by its code without a reason.",
    ],
    quiz: [
      {
        q: "What is the Idempotency-Key header for?",
        options: [
          "Making the payment faster",
          "Making sure a repeated request does not create a second payment",
          "Encrypting the amount",
        ],
        why: "The server recognises the repeat by its key and does not charge twice.",
      },
      {
        q: "How do you send 25 000 tenge to the API from the lesson?",
        options: ["2500000 in tiyn", "25.000", "25 000 KZT as a string"],
        why: "The amount is sent as an integer in tiyn: 25 000 tenge is 2 500 000 tiyn.",
      },
    ],
    layer:
      "Describe your product's payment API in English: creating a payment, a refund, the errors and a request example with an idempotency key.",
  },
};
