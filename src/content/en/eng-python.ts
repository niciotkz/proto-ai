// "Programming in Python" lessons, English text. Source: ../eng-python.ts; code: ../eng-python-code.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const pythonText: EngLessonTexts = {
  values: {
    title: "Values, variables and types",
    goal: "Store values in variables, tell int, float, str and bool apart and check one step of a pupil's solution.",
    blocks: [
      {
        title: "Values and variables",
        text: "A program works with **values**: numbers, text, true and false. A variable is a name for a value: `total = a + b` computes the right-hand side and binds the name `total` to it. The `=` sign is not the equality of maths but assignment.\n\nEvery value has a **type**: `int` is a whole number, `float` a fraction, `str` text, `bool` `True` or `False`. The `type()` function shows the type. Division `/` always gives a `float`, `//` the whole part, `%` the remainder, `**` a power.",
      },
      {
        title: "Text and f-strings",
        text: 'A string is text in quotes. The notebook line `"12 + 7 = 19"` is just text to a program: it cannot be computed until its parts become numbers. `int("19")` turns text into a whole number, `str(19)` does the opposite.\n\nAn f-string puts values right into the text: `f"Answer: {written}"`, and the braces may hold expressions. Note that `"19" + "1"` glues strings together, while `int("19") + 1` adds numbers.',
      },
      {
        title: "Comparisons and logic",
        text: "`==` compares and `=` assigns — never mix them up. A comparison gives a `bool`: `expected == written` is `True` or `False`. Conditions combine with `and`, `or`, `not`, and Python allows chains such as `0 < written <= 100`.\n\nFractions are stored in binary only approximately, so `0.1 + 0.2 == 0.3` is `False`. For marks and money this matters: compare after `round()` or keep whole numbers (points, tiyn).",
      },
    ],
    predict: {
      question: "What will the program print? Think about whether `y` changes when `x` changes.",
      explain:
        "`y = x * 2` is computed once, at the moment of assignment: `y` becomes 10. The new value of `x` does not affect `y` — it is a stored value, not a spreadsheet formula.",
    },
    practice: [
      {
        task: "Check the step “38 − 5 = 32”: compute `expected` and store in `is_right` the result of comparing it with `written`.",
        hint: "`expected = a - b`, then compare with `==`.",
      },
      {
        task: "Work out how many minutes per set the agent saves (43 → 26) and print a line exactly like `Saved 17 min (40%)`.",
        hint: "The percent is `round(saved / before * 100)`; build the line with an f-string.",
      },
    ],
    mistakes: [
      "`=` instead of `==` in a comparison: `if written = 19` is a syntax error.",
      'Adding text to a number: `"19" + 1` gives a `TypeError` — call `int("19")` first.',
      "Comparing fractions directly: `0.1 + 0.2 == 0.3` is false.",
    ],
    quiz: [
      {
        q: "What does `7 // 2` give?",
        options: ["3", "3.5", "4"],
        why: "`//` drops the fractional part: 7 // 2 = 3, and the remainder 7 % 2 = 1.",
      },
      {
        q: 'What does `print("19" + "1")` print?',
        options: ["20", "191", "A TypeError"],
        why: "Both parts are strings, and `+` glues them together.",
      },
      {
        q: "What is the type of the value `19.0`?",
        options: ["int", "str", "float"],
        why: "The point makes the number a fraction: it is a `float`.",
      },
    ],
    layer:
      "Describe in the agent's README the step format “a op b = c” with three examples and their right answers — this is the specification you will write the code against.",
  },

  flow: {
    title: "Conditions and loops",
    goal: "Make decisions with `if/elif/else` and go through the steps of a solution with `for` and `while` loops.",
    blocks: [
      {
        title: "Conditions",
        text: "`if` runs a block only when its condition is true. `elif` is checked when the conditions above are false, and `else` catches everything else. A block is defined by an **indent** of 4 spaces — this is syntax, not decoration.\n\nIn the example the agent tells three cases apart: a right answer, an off-by-one error (a common arithmetic slip) and other errors. Order matters: Python checks the conditions from top to bottom and runs the first true one.",
      },
      {
        title: "The for loop",
        text: "`for` walks through a sequence: a list, a string, a `range()`. `range(len(answers))` gives the numbers 0, 1, 2… — handy for comparing two lists. Python counts from zero, so the pupil sees `i + 1`.\n\nA loop answers the question “what to do with each step”. In two lessons you will replace `range(len(...))` with the more convenient `enumerate` and `zip`.",
      },
      {
        title: "while, break and continue",
        text: "`while` repeats a block while its condition is true — useful when you do not know in advance how many steps you need. `break` leaves the loop at once: once the first error is found there is no need to look further. `continue` skips the rest of the current step and moves to the next one.\n\nMake sure the `while` condition becomes false at some point: forget `step += 1`, and the loop never ends.",
      },
    ],
    predict: {
      question:
        "What will the program print? Walk through the loop on paper: which values of `n` go into the sum?",
      explain:
        "`range(1, 5)` gives 1, 2, 3, 4. For even numbers `continue` skips the addition, so only 1 and 3 are added: the result is 4.",
    },
    parsons: "Build a program that counts the wrong steps and prints how many there are.",
    practice: [
      {
        task: "Count in `correct` how many steps are solved right.",
        hint: "Go through `range(len(answers))` and do `correct += 1` when the answers match.",
      },
      {
        task: "Store in `first_wrong` the number (from 1) of the first wrong step and stop the loop with `break`.",
        hint: "The step number is `i + 1`; right after the assignment comes `break`.",
      },
    ],
    mistakes: [
      "A missing indent after `if` or `for` — `IndentationError`.",
      "An endless `while`: the condition never becomes false.",
      "Mixed-up numbering: `range(3)` is 0, 1, 2, not 1, 2, 3.",
    ],
    quiz: [
      {
        q: "How many times does the body of `for i in range(3)` run?",
        options: ["2", "3", "4"],
        why: "`range(3)` gives 0, 1, 2 — three values.",
      },
      {
        q: "What does `break` do?",
        options: [
          "Leaves the loop at once",
          "Moves to the next step of the loop",
          "Starts the loop again",
        ],
        why: "`continue` moves to the next step; `break` ends the loop.",
      },
      {
        q: "When does an `elif` block run?",
        options: [
          "Always after `if`",
          "When all the conditions are true",
          "When the conditions above are false and its own is true",
        ],
        why: "Python checks the conditions from top to bottom and runs the first matching block.",
      },
    ],
    layer:
      "A `check_steps.py` script in the repository: it goes through the steps of one work and prints a verdict for each.",
  },

  functions: {
    title: "Functions",
    goal: "Move the step check into a function with parameters and `return`, understand scope and describe a function with a docstring and type hints.",
    blocks: [
      {
        title: "def and return",
        text: "A function is a named piece of a program that takes **parameters** and **returns** a result with `return`. `check_step(a, op, b, written)` can be called for any step — the check is written once.\n\n`return` ends the function and hands a value back to the caller; a function without `return` returns `None`. That is why a check should return `True` or `False` rather than print: a returned value can be stored, compared and tested.",
      },
      {
        title: "Default parameters, documentation and types",
        text: "A parameter can have a default value: `digits: int = 0`. Arguments are passed by position or by name — `percent_saved(43, 28, digits=1)` reads more clearly.\n\nThe string right after `def` is a **docstring**: `help()` and the editor show it. Python does not check the type hints `before: float` and `-> float` when it runs, but they document the intent and help the editor and the coding agent find mistakes.",
      },
      {
        title: "Scope",
        text: "Variables created inside a function are **local**: they live only while it runs. In the example `result` exists inside `double`, and using it outside gives a `NameError`. Read the last line of the error: Python names both the error type and the name.\n\nA good function depends only on its parameters and returns a result — such a function is easy to test and reuse.",
      },
    ],
    predict: {
      question:
        "What do the three calls of `f` print? Note the default value and the keyword arguments.",
      explain:
        "`f(3)` → 3² = 9; `f(2, 3)` → 2³ = 8; `f(y=1, x=5)` → 5¹ = 5. Keyword arguments can come in any order.",
    },
    parsons: "Build a function that computes the expected result of a step.",
    practice: [
      {
        task: "Write `check_step(a, op, b, written)` for the operations `+`, `-`, `*` and `/`.",
        hint: "Compute `expected` in `if/elif/else` branches and return `expected == written`.",
      },
      {
        task: "Write `percent_saved(before, after)`: the share of time saved in percent, rounded to a whole number.",
        hint: "`round((before - after) / before * 100)`.",
      },
    ],
    mistakes: [
      "`print` instead of `return`: the function prints but returns `None`.",
      "Using a local variable outside the function — `NameError`.",
      "Calling a function before it is defined in the file.",
    ],
    quiz: [
      {
        q: "What does a function without `return` return?",
        options: ["0", "An empty string", "None"],
        why: "Without `return` a function returns `None`.",
      },
      {
        q: "What is `f(3)` for `def f(x, y=2): return x ** y`?",
        options: ["5", "9", "6"],
        why: "`y` defaults to 2: 3 ** 2 = 9.",
      },
      {
        q: "Why should `check_step` return its result rather than print it?",
        options: [
          "The result can be used further and tested",
          "print is slower",
          "return prints too",
        ],
        why: "A returned value is data; printed text cannot be used by the program.",
      },
    ],
    layer: "The `check_step` function with a docstring and type hints in `checker/check.py`.",
  },

  lists: {
    title: "Lists and tuples",
    goal: "Keep the steps of a solution in a list, go through two lists together with `enumerate` and `zip` and build new lists in one line.",
    blocks: [
      {
        title: "Lists",
        text: "A list keeps values in order: `steps = [...]`. `len(steps)` is its length, `steps[0]` the first element, `steps[-1]` the last, `steps[1:3]` a **slice** from element 1 to element 2 (the right edge is not included). `append` adds an element at the end.\n\nA list is **mutable**: its methods change it in place. A set of 10 works is a list, and each work is a list of steps.",
      },
      {
        title: "enumerate and zip",
        text: '`enumerate(seq, start=1)` gives “number, element” pairs — no more `range(len(...))`. `zip(a, b)` walks two lists at once and gives pairs of matching elements.\n\nTogether they read like a sentence: “for each number and pair (got, wanted)”. `"ok" if got == want else "error"` is a conditional expression, a short `if` inside a line. The `in` operator checks whether a value is in the list.',
      },
      {
        title: "List comprehensions and tuples",
        text: "The list comprehension `[t for t in times if t < 45]` builds a new list from the matching elements — in one line and without `append`. `sorted()` returns a sorted copy, `max()` and `min()` the extremes.\n\nA **tuple** `(26, 28)` is like a list but cannot be changed. Tuples suit data that must not change, such as a pair of time measurements with the agent.",
      },
    ],
    predict: {
      question: "Think first: does `b = a` copy the list or not? What will the program print?",
      explain:
        "`b = a` does not copy the list; it gives it a second name. `append` through `b` changes the same list, so `a` is now `[1, 2, 3, 4]` too. A copy is `a.copy()` or `a[:]`.",
    },
    parsons: "Build a function that returns the number of the first wrong step.",
    practice: [
      {
        task: "Write `first_wrong(answers, expected)`: the number (from 1) of the first step where the answers differ, or `None`.",
        hint: "`for i, (got, want) in enumerate(zip(answers, expected), start=1)` and `return i` when they differ; after the loop, `return None`.",
      },
      {
        task: "Write `wrong_steps(answers, expected)`: the numbers of all wrong steps. Use a list comprehension.",
        hint: "`[i for i, (got, want) in enumerate(...) if got != want]`.",
      },
    ],
    mistakes: [
      "Taking `b = a` for a copy: both names point to one list.",
      "Going out of range: `steps[10]` in a list of three elements is an `IndexError`.",
      "The slice `steps[1:3]` does not include the element at index 3.",
    ],
    quiz: [
      {
        q: "What does `steps[-1]` return?",
        options: ["The first element", "The last element", "An error"],
        why: "Negative indexes count from the end: -1 is the last.",
      },
      {
        q: "`b = a`, then `b.append(4)`. What happened to `a`?",
        options: ["Nothing changed", "An error: a list cannot change", "It changed too"],
        why: "`a` and `b` are two names of the same list.",
      },
      {
        q: "What is `[t for t in [43, 35, 51] if t < 45]`?",
        options: ["[43, 35]", "[51]", "[43, 35, 51]"],
        why: "Only the values below 45 go into the new list.",
      },
    ],
    layer:
      "The `first_wrong` function in `checker/check.py`: the number of the first wrong step of a work.",
  },

  dicts: {
    title: "Dictionaries and sets",
    goal: "Keep the data of a work in a dictionary, count errors by kind and find the topics two classes share with sets.",
    blocks: [
      {
        title: "Dictionaries",
        text: 'A dictionary keeps **key → value** pairs: `work["student"]` returns the name. If the key is missing, square brackets give a `KeyError`, while `work.get("score", 0)` returns a default value. Assigning to a key adds or changes an entry.\n\n`items()` gives key-value pairs for a loop. A dictionary is the natural format of one work — pupil, class, minutes, answers — and it turns into JSON almost unchanged.',
      },
      {
        title: "Counting",
        text: "A typical job of the agent is counting errors by kind. The pattern: `counts[kind] = counts.get(kind, 0) + 1` — take the current number (or 0) and add one.\n\nThe standard library has a ready-made `Counter`: `Counter(errors).most_common(1)` gives the most frequent kind at once. It pays to know both: your own loop is clear and flexible, `Counter` is shorter.",
      },
      {
        title: "Sets and nested structures",
        text: 'A **set** `{...}` keeps only unique values, with no order. `&` is the intersection (topics two classes share), `|` the union. Checking `x in s` in a set is instant even with a million elements.\n\nStructures nest: a dictionary of classes where each class has its own dictionary with the number of works and errors. You reach the data with a chain of keys: `report["7A"]["errors"]`.',
      },
    ],
    predict: {
      question: "What will the program print? What does `get` return for a missing key?",
      explain:
        '`d.get("b", 0)` gives 0, and 5 is added — `"b": 5` appears. Then `"a"` grows to 2. The dictionary prints as `{\'a\': 2, \'b\': 5}`.',
    },
    parsons: "Build a function that counts the errors of each kind.",
    practice: [
      {
        task: "Write `count_kinds(kinds)`: a dictionary “error kind → how many times it occurs”.",
        hint: "Start with an empty dictionary and use `counts.get(kind, 0) + 1`.",
      },
      {
        task: "Write `top_kind(kinds)`: the most frequent kind of error.",
        hint: "Count first, then `max(counts, key=counts.get)` — the key with the largest value.",
      },
    ],
    mistakes: [
      '`work["score"]` for a missing key — `KeyError`; use `get`.',
      "Changing a dictionary while looping over it — `RuntimeError`.",
      "Expecting order from a set: it has none.",
    ],
    quiz: [
      {
        q: 'What does `work.get("score", 0)` return when there is no `"score"` key?',
        options: ["KeyError", "0", "None"],
        why: "`get` returns its second argument when the key is missing.",
      },
      {
        q: "What does a set keep?",
        options: [
          "Values in order, with repeats",
          "Key-value pairs",
          "Only unique values, with no order",
        ],
        why: "Repeats disappear in a set, and order is not guaranteed.",
      },
      {
        q: "How do you get both the key and the value of a dictionary `d` in a loop?",
        options: ["`for k in d.values()`", "`for k, v in d.items()`", "`for k, v in d`"],
        why: "`items()` gives (key, value) pairs.",
      },
    ],
    layer: "The `count_kinds` function and an “errors by kind” report for a set of works.",
  },

  strings: {
    title: "Strings and parsing text",
    goal: "Parse the step line “12 + 7 = 19” into numbers and an operation, coping with spaces and typographic signs.",
    blocks: [
      {
        title: "String methods",
        text: "Strings are immutable: their methods return a **new** string. `strip()` removes spaces at the edges, `split(\"=\")` cuts a string at a separator and gives a list of parts, `join` glues a list together with a separator.\n\n`repr()` shows a string with its quotes and spaces — so you can see that `'12 + 7 '` has an extra space on the right. This is a common source of errors when parsing input.",
      },
      {
        title: "Parsing a step",
        text: "The `parse_step` function turns a pupil's line into data. First we cut at `=` and get the expression and the answer. Then `split()` with no argument cuts the expression at any spaces — however many there were. Unpacking `a, op, b = ...` assigns three parts at once.\n\nFinally `int()` turns the text into numbers. The function returns a **tuple** of four values — convenient to pass on to `check_step`.",
      },
      {
        title: "Signs and formatting",
        text: "A teacher pastes text from Word, where a typographic minus `−` stands instead of `-` and the sign `×` instead of `*`. To Python these are different characters, so the text is **normalised** with `replace` before parsing.\n\nf-strings can align: `{name:<8}` to the left in 8 characters, `{n:>3}` to the right in 3. This is how even report tables are built.",
      },
    ],
    predict: {
      question: 'How many parts does `split(",")` give, and what is the third part?',
      explain:
        "Between two commas in a row there is an empty string, so there are four parts: `['a', 'b', '', 'c']`, and `parts[2] == \"\"` is `True`.",
    },
    parsons: "Build a step-parsing function that also accepts the typographic minus.",
    practice: [
      {
        task: 'Write `parse_step(text)`: `"12 + 7 = 19"` → `(12, "+", 7, 19)`. Cope with extra spaces and the signs `−` and `×`.',
        hint: 'First `replace` for `−` and `×`, then `split("=")`, then `split()` the expression and `int()`.',
      },
      {
        task: "Write `format_row(student, errors)`: the name aligned left in 8 characters and the number aligned right in 3.",
        hint: '`f"{student:<8}{errors:>3}"`.',
      },
    ],
    mistakes: [
      "Expecting `strip()` to change the string in place: the result must be assigned.",
      '`split(" ")` instead of `split()`: double spaces give empty parts.',
      'Not normalising `−` and `×`: `int("−5")` fails.',
    ],
    quiz: [
      {
        q: 'What does `" 19 ".strip()` return?',
        options: ["' 19 '", "'19'", "The number 19"],
        why: "`strip` removes the spaces at the edges and returns a string.",
      },
      {
        q: 'What does `"12 + 7".split()` return?',
        options: ["['12', '+', '7']", "['12 + 7']", "['12', '7']"],
        why: "`split()` with no argument cuts at spaces.",
      },
      {
        q: 'Why is `"−" == "-"` `False`?',
        options: ["A Python bug", "Spaces get in the way", "They are different Unicode characters"],
        why: "The typographic minus U+2212 and the hyphen-minus U+002D are different characters.",
      },
    ],
    layer: "The `parse_step` function in `checker/parse.py`: parsing a step with normalised signs.",
  },

  classes: {
    title: "Classes and dataclasses",
    goal: "Describe a step and a work as objects with data and methods, and use `@dataclass` to skip boilerplate code.",
    blocks: [
      {
        title: "Class and object",
        text: "A class describes what data an object holds and what it can do. `__init__` runs when an object is created and stores the data in **attributes** through `self`. `self` is the object the method was called on.\n\nThe methods `expected()` and `is_right()` work with the step's attributes. Instead of four separate variables we now have one `Step` object that can check itself.",
      },
      {
        title: "dataclass",
        text: "For classes that are “data containers” there is `@dataclass`: you list the fields with their types, and Python writes `__init__`, a readable `__repr__` and the comparison `__eq__` for you.\n\nA list default needs `field(default_factory=list)`: with `= []` every object would share **one** list. `==` on dataclasses compares the fields — two works with the same data are equal.",
      },
      {
        title: "Properties and choosing a structure",
        text: "`@property` makes a method look like an attribute: `r.share` is computed on every access, without brackets. So the report always shows the current share of errors.\n\nWhen a class and when a dictionary? A dictionary for data “as is” from JSON. A class when the data has behaviour (check a step, find the first error) and you want the editor and the tests to know its structure.",
      },
    ],
    predict: {
      question: "What will the program print? How does a dataclass compare objects and print them?",
      explain:
        "`P` has the field `y` defaulting to 0, so `P(1)` and `P(1, 0)` are equal. Printing shows the class name and the fields: `P(x=2, y=3)`.",
    },
    parsons: "Build the dataclass `Step` with a `total()` method.",
    practice: [
      {
        task: "Describe a dataclass `Step(a, op, b, written)` with an `is_right()` method for `+`, `-` and `*`.",
        hint: "Fields with types under `@dataclass`; the method returns the comparison of the expected value with `written`.",
      },
      {
        task: "Describe a dataclass `Work(student, steps)` with a `first_wrong()` method: the number of the first wrong step or `None`.",
        hint: "Go through `enumerate(self.steps, start=1)` and call `step.is_right()`.",
      },
    ],
    mistakes: [
      "A missing `self` in a method's parameters or when reaching an attribute.",
      "`= []` as a default in a dataclass: use `field(default_factory=list)`.",
      "Calling a property with brackets: `r.share()` instead of `r.share`.",
    ],
    quiz: [
      {
        q: "What is `self` in a method?",
        options: ["The class itself", "The object the method was called on", "A global variable"],
        why: "`self` is the specific object: `step.is_right()` passes `step` as `self`.",
      },
      {
        q: "What does `@dataclass` generate?",
        options: ["`__init__`, `__repr__` and `__eq__`", "A database table", "An API server"],
        why: "A dataclass saves you the boilerplate of the constructor, printing and comparison.",
      },
      {
        q: "Why `field(default_factory=list)`?",
        options: [
          "So the list gets sorted",
          "So it works faster",
          "So each object gets its own list",
        ],
        why: "Otherwise all objects would share one default list.",
      },
    ],
    layer:
      "The dataclasses `Step` and `Work` instead of tuples and dictionaries in the checking code.",
  },

  modules: {
    title: "Modules, packages and the environment",
    goal: "Use the standard library, split the agent's code into a package of modules and keep its dependencies in a virtual environment.",
    blocks: [
      {
        title: "import and the standard library",
        text: "A module is a file of code that you bring in with `import`. Python has a large **standard library**: `statistics` computes the mean and the median, `math` has mathematical functions, `datetime` handles dates.\n\nThree forms of import: `import math` (used as `math.ceil`), `from datetime import date` (the name directly) and `import math as m` (a short alias). Before writing your own, check whether the standard library already has it.",
      },
      {
        title: "The agent's package",
        text: 'When the code grows, it is split into modules, and the modules into a **package**: a folder with `__init__.py`. `parse.py` parses steps, `check.py` checks them and imports the parsing: `from checker.parse import parse_step`. Tests live separately, in `tests/`.\n\nCode a module needs only when run directly goes under `if __name__ == "__main__":` — it does not run on import. A package\'s `__main__.py` runs with `python -m checker`.',
      },
      {
        title: "The virtual environment and dependencies",
        text: "Every project has its own library versions. A **virtual environment** `.venv` is a separate folder with Python and the project's packages, so projects do not get in each other's way. `pip install` puts a package into the active environment.\n\n`pip freeze > requirements.txt` records the exact versions: then a classmate, CI and the server install the same with `pip install -r requirements.txt`. The `.venv` folder is not added to Git.",
      },
    ],
    predict: {
      question: "What will the program print? How does `floor` differ from `round`?",
      explain: "`floor(2.9)` rounds down — 2. `mean([1, 2, 3, 4])` = 10 / 4 = 2.5.",
    },
    practice: [
      {
        task: "Write `summary(times)`: a dictionary with the mean (rounded to one digit), the median and the maximum.",
        hint: "`statistics.mean`, `statistics.median`, `max`; wrap the mean in `round(..., 1)`.",
      },
      {
        task: "Write `days_until(start, end)`: how many days there are from one date to another.",
        hint: "The difference of two `date` values is a `timedelta`, and it has `.days`.",
      },
    ],
    mistakes: [
      "Naming your file `statistics.py` or `json.py`: it hides the standard library module.",
      "Installing packages without an active environment — they land in the shared Python.",
      "Adding `.venv` to Git.",
    ],
    quiz: [
      {
        q: "What is a virtual environment for?",
        options: [
          "Its own package versions for each project",
          "To make Python faster",
          "It is a cloud server",
        ],
        why: "An environment isolates the dependencies of projects from each other.",
      },
      {
        q: 'When does the code under `if __name__ == "__main__":` run?',
        options: ["Always, even on import", "Only when the file is run directly", "Never"],
        why: 'On import `__name__` is the module\'s name, not `"__main__"`.',
      },
      {
        q: "Where are a project's dependencies written down?",
        options: [
          "In code comments",
          "Only in the README",
          "In `requirements.txt` or `pyproject.toml`",
        ],
        why: "Then anyone can recreate the environment with one command.",
      },
    ],
    layer:
      "The `checker/` package with `parse.py` and `check.py`, a virtual environment and `requirements.txt` in the repository.",
  },

  files: {
    title: "Files and JSON",
    goal: "Read and write files and keep a set of works and a report in JSON and CSV.",
    blocks: [
      {
        title: "Reading and writing files",
        text: '`open(path, "w")` opens a file for writing, `"r"` (the default) for reading, `"a"` for appending. The `with` statement closes the file by itself, even if an error happens inside.\n\nAlways give `encoding="utf-8"`: otherwise Kazakh and Russian letters may be read wrongly on another system. A file is read line by line with `for line in f`; lines arrive with `\\n` at the end, so they are cleaned with `strip()`. In this lesson files are created in the browser\'s memory and disappear when the page reloads.',
      },
      {
        title: "JSON",
        text: "JSON is the common language of data exchange: the browser, the server, a mobile app and a model all understand it. `json.dumps` turns dictionaries and lists into text, `json.loads` turns it back; for files there are `json.dump` and `json.load`.\n\n`ensure_ascii=False` keeps letters as they are instead of codes like `\\u04d8`, and `indent=2` makes the text readable. In JSON `null` becomes `None`, and `true` becomes `True`.",
      },
      {
        title: "pathlib and CSV",
        text: "`pathlib.Path` makes paths easy: `read_text`, `write_text`, `exists`, `suffix`. CSV is a table in a text file that Excel opens. `csv.writer` adds quotes by itself wherever the data contains commas.\n\nFor the deputy head a CSV report is handy: it can be opened, sorted and printed without a programmer.",
      },
    ],
    predict: {
      question: "What do `null` and the array become when JSON is parsed?",
      explain: "`null` becomes `None` and the array a list of two elements: `None 2` is printed.",
    },
    parsons: "Build a program that saves a report as JSON and reads it back.",
    practice: [
      {
        task: "Write `save_report(path, report)` and `load_report(path)`: writing a dictionary to a JSON file and reading it back.",
        hint: '`with open(path, "w", encoding="utf-8") as f: json.dump(report, f)`, and for reading, `json.load(f)`.',
      },
      {
        task: "Write `count_lines(path)`: how many non-empty lines the file has.",
        hint: "`sum(1 for line in f if line.strip())`.",
      },
    ],
    mistakes: [
      "Opening a file without `with` and forgetting to close it: the data may not be written.",
      'Leaving out `encoding="utf-8"` — on another computer the letters turn into strange symbols.',
      "Mixing up `json.dump` (to a file) and `json.dumps` (to a string).",
    ],
    quiz: [
      {
        q: "Why write `with open(...)`?",
        options: ["The file is closed automatically", "It is faster", "It creates a folder"],
        why: "`with` closes the file even when an error happens inside the block.",
      },
      {
        q: "What does `json.dumps(data)` return?",
        options: ["A dictionary", "A file", "A string"],
        why: "`dumps` is “dump to string”: JSON text.",
      },
      {
        q: 'Why `encoding="utf-8"`?',
        options: [
          "To compress the file",
          "So letters read correctly on any system",
          "Numbers need it",
        ],
        why: "The default encoding depends on the system, while UTF-8 is the same everywhere.",
      },
    ],
    layer: "Loading a set from `works.json` and writing `report.json` in the `checker` package.",
  },

  http: {
    title: "HTTP and APIs",
    goal: "Understand an HTTP request and response, send and receive JSON, keep keys out of the code and check a service's answer.",
    blocks: [
      {
        title: "Request and response",
        text: "HTTP is the language programs use to talk over a network. A client sends a **request** (`GET` to fetch, `POST` to send data), and the server returns a **response** with a status code and a body. `200` is success, `4xx` a client error (`404` not found, `401` no access), `5xx` a server error.\n\nThe `requests` library makes a request in one line. Always set a `timeout`, or a stuck server will hang your program too. The browser's Python has no network, so run such examples on your computer.",
      },
      {
        title: "Sending JSON and keys",
        text: "`requests.post(url, json=payload)` sends a dictionary as JSON. An access key goes in the `Authorization` header and comes from an **environment variable** `os.environ[...]`, not from the code: code ends up in Git, and everyone would see the key.\n\n`raise_for_status()` turns 4xx and 5xx responses into an exception, so an error cannot pass unnoticed. This is the same path the teacher's agent uses to send a set for checking.",
      },
      {
        title: "Check the answer",
        text: "The answer of an outside service is unchecked data. Before using a field, make sure it exists and has the right type: `isinstance(value, int)`. If not, stop with a clear error instead of failing further down the code.\n\nThe answer of a language model is parsed the same way: it may return the wrong format, and the program must notice.",
      },
    ],
    predict: {
      question: "What does the loop print for the codes 200, 401 and 500?",
      explain:
        '`get` returns the description from the dictionary or `"?"` when the code is not there — and 401 is not.',
    },
    practice: [
      {
        task: "Write `build_payload(steps)`: a request body with the list of steps and their number.",
        hint: 'Return the dictionary `{"steps": steps, "count": len(steps)}`.',
      },
      {
        task: "Write `read_answer(text)`: parse the JSON and return `first_wrong`; if the field is missing or not an `int`, a `ValueError`.",
        hint: '`data.get("first_wrong")`, a check with `isinstance(value, int)`, otherwise `raise ValueError(...)`.',
      },
    ],
    mistakes: [
      "An API key right in the code — it leaks together with the repository.",
      "A request without `timeout` — the program may hang forever.",
      "Using a field of the answer without checking — a `KeyError` in an unexpected place.",
    ],
    quiz: [
      {
        q: "What does the response code 404 mean?",
        options: ["The resource is not found", "All is well", "A server error"],
        why: "4xx are client errors; 404 means there is no such address or resource.",
      },
      {
        q: "Where should an API key be kept?",
        options: ["In the code — it is handy", "In the README", "In an environment variable"],
        why: "Code goes into Git, while an environment variable stays on the machine.",
      },
      {
        q: "Why `timeout=10` in a request?",
        options: [
          "To repeat the request 10 times",
          "So the program does not wait forever",
          "To speed up the server",
        ],
        why: "Without a timeout a stuck server hangs the program.",
      },
    ],
    layer:
      "The `llm.py` module: a request to the model with the key from an environment variable and a check of the answer.",
  },

  errors: {
    title: "Exceptions",
    goal: "Read an error traceback, catch the exceptions you expect and report bad data with your own exceptions.",
    blocks: [
      {
        title: "The traceback",
        text: 'When something goes wrong, Python raises an **exception** and prints a traceback. Read it **from the bottom**: the last line names the type (`ValueError`) and the cause, and the lines above show where it happened.\n\nThe example fails on purpose: `int("nineteen")` cannot turn a word into a number. Run it and find the line number and the message in the output.',
      },
      {
        title: "try and except",
        text: "`try` wraps code that may fail, and `except ValueError` catches a **specific** exception. `else` runs if there was no error, `finally` always.\n\nCatch only what you expect and know how to handle. A bare `except:` hides every error, typos in the code included, and such a program is very hard to debug.",
      },
      {
        title: "raise and your own exceptions",
        text: "`raise` reports an error yourself. Your own class `StepFormatError(ValueError)` names the problem precisely, and inheriting from `ValueError` lets you also catch it as a general value error.\n\nIn the agent an unreadable step must not stop the checking of the whole set: it is skipped with a “needs the teacher” mark, and the other works are checked on.",
      },
    ],
    predict: {
      question: "What will the program print? Does `finally` run if the error was caught?",
      explain:
        "There is no index 5 in the list → `IndexError`, `except` sets `x = 0`, then `finally` always adds 1: 1 is printed.",
    },
    parsons: "Build a safe division function that returns `None` when dividing by zero.",
    practice: [
      {
        task: "Write `safe_parse(text)`: a step parsed into a tuple, or `None` if the step cannot be read.",
        hint: "Wrap the parsing in `try` and return `None` in `except ValueError`.",
      },
      {
        task: "Write `parse_strict(text)`: like step parsing, but if the text has no `=`, a `ValueError` whose message contains the text.",
        hint: 'Check `"=" not in text` and call `raise ValueError(f"...{text!r}")`.',
      },
    ],
    mistakes: [
      "A bare `except:` hides real errors.",
      "Reading a traceback from the top and never reaching the point in the last line.",
      "Silently returning `None` where the caller needs to know the reason.",
    ],
    quiz: [
      {
        q: "When does a `finally` block run?",
        options: ["Always", "Only on an error", "Only without an error"],
        why: "`finally` is for clean-up: close, save, release.",
      },
      {
        q: "Why is `except Exception: pass` everywhere a bad idea?",
        options: [
          "It is slower",
          "Python forbids it",
          "Errors get hidden, and the bug cannot be found",
        ],
        why: "The program carries on with wrong data, and the source of the problem is lost.",
      },
      {
        q: 'Which exception does `int("x")` raise?',
        options: ["TypeError", "ValueError", "KeyError"],
        why: "The type of the argument is right (a string); its value is wrong.",
      },
    ],
    layer:
      "Unreadable steps do not stop the check: a `StepFormatError` and a “needs the teacher” mark in the report.",
  },

  tests: {
    title: "pytest tests",
    goal: "Write tests for the agent's functions, run them with pytest and use them to check code written by the coding agent.",
    blocks: [
      {
        title: "assert and test functions",
        text: "`assert condition` passes silently when the condition is true and raises an `AssertionError` when it is not. A test is a function named `test_...` that calls the code with a known input and checks the result.\n\nA good test checks both the right case and the wrong one: a function that always returns `True` would pass only the first.",
      },
      {
        title: "pytest",
        text: "pytest finds the `test_*.py` files and the `test_*` functions by itself: `pytest -q` runs them all and shows what failed and why. `@pytest.mark.parametrize` runs one test on many inputs — each row of the table becomes a separate check.\n\nThe browser has no project files, so run this example in the agent's repository.",
      },
      {
        title: "Tests as a specification",
        text: "A test can be written **before** the code: first a table “input → expected answer”, then a function that passes it. This states the task more precisely than words do.\n\nThis is the main tool for working with a coding agent: it writes code confidently even when it is wrong. Your tests are the line its code must pass before it gets into the product.",
      },
    ],
    predict: {
      question: "The function has a bug. What do the two checks and `all()` show?",
      explain:
        "`add(2, 2)` returns 0, not 4 — `False`; `add(3, 0)` is right by chance — `True`. `all` gives `False` if there is a single false. One lucky case proves nothing.",
    },
    practice: [
      {
        task: "The checks fail: `percent_saved` has a bug. Find it and fix it.",
        hint: "Saved means “before minus after”.",
      },
      {
        task: "Finish `test_parse_step()` with at least three `assert` lines: a plain step, extra spaces, the “−” sign.",
        hint: '`assert parse_step("12 + 7 = 19") == (12, "+", 7, 19)` and two more checks.',
      },
    ],
    mistakes: [
      "A test that always passes: no check of the wrong case.",
      "Fitting the expected value to what the code returned instead of to the right answer.",
      "Checking only the “happy path” without empty and odd inputs.",
    ],
    quiz: [
      {
        q: "When is a test useful?",
        options: ["When it can fail on a real bug", "When it always passes", "When it is long"],
        why: "A test that cannot fail checks nothing.",
      },
      {
        q: "What does `@pytest.mark.parametrize` do?",
        options: ["Speeds tests up", "Runs one test on many inputs", "Skips a test"],
        why: "Each set of parameters is a separate run of the test.",
      },
      {
        q: "Why test the code written by the coding agent?",
        options: [
          "Only for the grade",
          "The agent never makes mistakes",
          "The agent can be confidently wrong, and the tests catch it",
        ],
        why: "Confident-looking code is not proof that it is right.",
      },
    ],
    layer:
      "A `tests/` folder with tests of `parse_step`, `check_step` and `first_wrong`; everything passes with `pytest -q`.",
  },

  project: {
    title: "Project: the module that checks a set",
    goal: "Build the subject's layer — a `checker` package that checks a set of works — with tests, a README and a pull request.",
    blocks: [
      {
        title: "The plan of the layer",
        text: "The layer of “Programming in Python” is the product's first code: a module that takes a set of works and finds the first wrong step in each. It is built from the functions of the earlier lessons: parsing, checking a step, checking a work, a report on the set.\n\nEach function lives in its own module and is covered by tests. It runs with one command: `python -m checker works.json > report.json`.",
      },
      {
        title: "Putting it together",
        text: "The example is the whole core in one file. `check_work` returns the number of the first wrong or **unreadable** step: such a step cannot be passed silently, the teacher must see it. A dictionary comprehension builds the report for all pupils, and `Counter` counts the clean works and the works to check.\n\nRun the example, then change the steps and make sure the report changes as you expect.",
      },
      {
        title: "Definition of done",
        text: "The layer is done when the code is in the `checker` package, the tests pass (`pytest -q`), the README has a run example, and the changes came through a branch and a pull request reviewed by the teacher and a classmate.\n\nHere you can already work with the coding agent (AI level 4): ask it to suggest a structure or refactor the code, but every change passes your tests, and the pull request carries your AI-use statement.",
      },
    ],
    predict: {
      question: "What does `check_work` return for the two lists of results?",
      explain:
        "In the first, all steps are right — `None`. In the second, the first `False` is at the second step — `2`; the third step is not checked any more.",
    },
    practice: [
      {
        task: "Write `check_set(works)`: for each pupil, the number of the first wrong or unreadable step, or `None`.",
        hint: "Go through `works.items()`; wrap parsing and checking a step in `try`, and treat an error as a wrong step.",
      },
      {
        task: "Write `summary(report)`: how many works there are in total and how many have errors.",
        hint: "`len(report)` and a sum over the values that are not `None`.",
      },
    ],
    mistakes: [
      "Passing an unreadable step as right — the teacher never learns about the problem.",
      "Merging the layer into `main` without review and tests.",
      "Handing in work without an AI-use statement.",
    ],
    quiz: [
      {
        q: "When is the subject's layer handed in?",
        options: [
          "When the code works on my laptop",
          "When there is a screenshot",
          "When the code, tests and README are merged after review",
        ],
        why: "The layer is what lives in the product and was checked by others.",
      },
      {
        q: "Why a separate branch and a pull request?",
        options: [
          "So the changes are reviewed before merging into `main`",
          "Git requires it",
          "It is faster",
        ],
        why: "Review catches the mistakes the author does not see.",
      },
      {
        q: "What does `None` mean for a pupil in the `check_set` report?",
        options: ["The work is empty", "All steps are right", "The program failed"],
        why: "`None` means no wrong step was found.",
      },
    ],
    layer:
      "The subject's layer: the `checker` package with tests and a README merged into the product through a reviewed pull request.",
  },

  web: {
    title: "FastAPI: the first HTTP handler",
    goal: "Turn the check function into a web service: a `POST /check` handler that validates its input.",
    blocks: [
      {
        title: "A FastAPI handler",
        text: 'FastAPI turns a function into an address of a web service. The decorator `@app.post("/check")` binds the function to a method and a path, and the pydantic model `Work` describes the request body. FastAPI itself checks that `steps` is a list of strings and answers with a 422 error if it is not.\n\nRun it with `uvicorn main:app --reload`, and interactive API documentation appears at `/docs`. The browser cannot run a server, so the example is for your repository.',
      },
      {
        title: "Validating data by hand",
        text: "To see what FastAPI does for you, let us write the validation by hand: the handler gets the request body as a dictionary, checks it and returns a pair “status code, response body”.\n\nA bad request is no reason for the server to fail: it is an answer to the client with a 4xx code and a clear explanation. A server must not break because of what came from outside.",
      },
    ],
    practice: [
      {
        task: 'Write `handle(body)`: `(400, {"detail": "no steps"})` if there are no steps or the list is empty, otherwise `(200, {"count": number of steps})`.',
        hint: '`body.get("steps")` returns `None` when the key is missing; `not steps` is true both for `None` and for `[]`.',
      },
    ],
    mistakes: [
      "Failing with a 500 on bad input instead of answering with a 4xx.",
      "Trusting the request body without checking its types.",
    ],
    quiz: [
      {
        q: "Which response code suits wrong data in a request?",
        options: ["200", "422 or 400", "500"],
        why: "4xx is a client error, and 500 means the server itself failed.",
      },
      {
        q: "What does a pydantic model give you in FastAPI?",
        options: [
          "Automatic validation and documentation of the request body",
          "A database",
          "Encryption",
        ],
        why: "From the model FastAPI checks the input and builds `/docs`.",
      },
    ],
    layer:
      "A `POST /check` endpoint over the `checker` package with input validation and a request example in the README.",
  },

  ai: {
    title: "Calling an LLM: the prompt as code and parsing the answer",
    goal: "Build the prompt with a function, call the model through the official SDK and check its JSON answer before trusting it.",
    blocks: [
      {
        title: "The prompt as code",
        text: "The agent's prompt is not a hand-typed string but the result of a function: the steps are numbered and the answer format is spelled out. So the prompt is the same for every work, and it can be tested and kept in Git together with the code.\n\nNote the answer format: we ask for JSON with two fields only. The more precise the format, the easier it is for the program to read the answer.",
      },
      {
        title: "Calling the model",
        text: "The official `anthropic` SDK sends the request: the model, a token limit, the system instruction and the user's message. The key comes from the environment variable `ANTHROPIC_API_KEY`. The `fallbacks` parameter hands the request to another model if the first one declines to answer.\n\nThe answer is a list of blocks: we take the text one and parse the JSON. Before that we check `stop_reason`: when the model declines there is no answer text. The browser has no network, so the example is for your repository.",
      },
    ],
    practice: [
      {
        task: 'Write `parse_answer(text)`: JSON `{"first_wrong": int or null, "reason": str}` → the tuple `(first_wrong, reason)`, and a `ValueError` for anything else.',
        hint: "`json.loads`, then check the types with `isinstance`; `json.JSONDecodeError` already inherits from `ValueError`.",
      },
    ],
    mistakes: [
      "Trusting the model's answer without checking its format.",
      "Keeping the API key in the code or in the prompt.",
    ],
    quiz: [
      {
        q: "Why is it better to build the prompt with a function?",
        options: [
          "The model answers faster",
          "It is cheaper",
          "It is the same for every work and can be tested and kept in Git",
        ],
        why: "The prompt is part of the product's code.",
      },
      {
        q: "What should you do with the model's JSON answer before using it?",
        options: [
          "Check its format and field types",
          "Show it to the teacher at once",
          "Nothing: the model does not make mistakes",
        ],
        why: "The model may return the wrong format, and the program must notice.",
      },
    ],
    layer:
      "The `llm.py` module: the prompt as a function, a call to the model through the SDK and a check of the answer with `parse_answer`, with tests.",
  },

  ml: {
    title: "NumPy and pandas: a table instead of lists",
    goal: "Compute over NumPy arrays without loops and group the data of works in a pandas table.",
    blocks: [
      {
        title: "NumPy arrays",
        text: "NumPy applies an operation to a whole array at once: `before - after` subtracts element by element, `.mean()` gives the mean, `.round(1)` rounds. The code is shorter and, on large data, dozens of times faster than loops.\n\nThe first run loads NumPy into the browser, which can take a few seconds.",
      },
      {
        title: "pandas tables",
        text: 'A DataFrame is a table with columns of different types, like an Excel sheet in code. `groupby("class")["errors"].sum()` adds up errors by class, and the filter `df[df["errors"] > 0]` keeps only the rows with errors.\n\nThis is the basis of preparing data for a model: before training, the table has to be collected, cleaned and understood.',
      },
    ],
    practice: [
      {
        task: "Write `errors_by_class(df)`: a dictionary “class → total errors” with `groupby`.",
        hint: '`df.groupby("class")["errors"].sum().to_dict()`.',
      },
    ],
    mistakes: [
      "Writing loops where NumPy computes everything in one operation.",
      'Mixing up `df["col"]` (a column) and `df[condition]` (a row filter).',
    ],
    quiz: [
      {
        q: "What does `before - after` do for NumPy arrays?",
        options: [
          "An error: arrays cannot be subtracted",
          "Subtracts element by element",
          "Removes the shared elements",
        ],
        why: "NumPy operations apply to each element.",
      },
      {
        q: 'What does `df.groupby("class")["errors"].sum()` return?',
        options: [
          "The total number of errors",
          "The number of classes",
          "The sum of errors for each class separately",
        ],
        why: "`groupby` splits the rows into groups, and `sum` adds up inside each.",
      },
    ],
    layer: "A notebook analysing the pilot: review time and errors by class in pandas.",
  },

  mobile: {
    title: "Python for an app's back end",
    goal: "Send a mobile app only what changed since its last sync and automate the build with a script.",
    blocks: [
      {
        title: "Syncing",
        text: "A phone is often offline, so the app keeps data on the device and syncs. To avoid sending everything again, the phone sends the version number it has already seen, and the server returns only the changed records and the new version.\n\nThis saves traffic and battery, and a teacher's work marked offline is not lost.",
      },
      {
        title: "A build script",
        text: "Python is handy for service scripts: raising the app's version, assembling the configuration, renaming resources. The script reads `app.json`, increases the patch number and writes the file back.\n\nSuch a script runs in CI before every build, so versions never get mixed up.",
      },
    ],
    practice: [
      {
        task: 'Write `bump(version)`: `"1.4.9"` → `"1.4.10"` — add one to the last number.',
        hint: '`split(".")`, `map(int, ...)` and an f-string back.',
      },
    ],
    mistakes: [
      'Comparing versions as strings: `"1.10" < "1.9"` is `True`.',
      "Sending the phone all the data on every sync.",
    ],
    quiz: [
      {
        q: "Why does the phone send its version number when it syncs?",
        options: [
          "So the server returns only the changes",
          "For password security",
          "To update the app in the store",
        ],
        why: "This way only what the phone does not have yet is sent.",
      },
      {
        q: "Why can't versions be compared as strings?",
        options: [
          "Strings are longer",
          "Python forbids it",
          '`"1.10" < "1.9"`: strings are compared character by character',
        ],
        why: "Compare numbers: split the version at the dots.",
      },
    ],
    layer: "A version-based sync endpoint and a `bump_version.py` script for building the app.",
  },

  iot: {
    title: "MicroPython: reading a sensor",
    goal: "Read a sensor on an ESP32 board and turn noisy readings into a steady value.",
    blocks: [
      {
        title: "MicroPython on a board",
        text: "MicroPython is Python for microcontrollers. The `machine` module gives access to the board's pins: `ADC` reads the voltage of an analogue sensor and returns a number from 0 to 4095. A loop with `time.sleep(1)` polls the sensor once a second.\n\nThis code runs on the board, not in the browser: you need an ESP32 and a USB cable.",
      },
      {
        title: "Smoothing and converting to percent",
        text: "Raw readings are noisy: a random spike of 3500 among values around 3000 would distort the decision “water or not”. A moving average over the last three values smooths out the spikes.\n\nThe `to_percent` function converts a raw number into moisture using two calibration points: “dry” and “wet”. Each sensor is calibrated separately.",
      },
    ],
    practice: [
      {
        task: "Write `moving_average(values, size)`: for each value, the average of it and at most `size − 1` values before it.",
        hint: "The slice `values[max(0, i - size + 1): i + 1]` for each `i`.",
      },
    ],
    mistakes: [
      "Deciding on a single reading without smoothing.",
      "Using one sensor's calibration for another.",
    ],
    quiz: [
      {
        q: "Why a moving average?",
        options: ["To read the sensor faster", "To smooth out random spikes", "To save battery"],
        why: "An average over a window reduces the effect of a single noisy value.",
      },
      {
        q: "Where does code with `from machine import ADC` run?",
        options: ["On the microcontroller", "In the browser", "On a cloud server"],
        why: "The `machine` module exists only in MicroPython on the board.",
      },
    ],
    layer: "Firmware that reads the sensor, smooths the value and sends it to the server.",
  },

  fintech: {
    title: "Money in code: whole tiyn and Decimal",
    goal: "Keep amounts free of rounding errors — in whole tiyn or in Decimal — and split a payment without losing a single tiyn.",
    blocks: [
      {
        title: "Why not float",
        text: "`0.1 + 0.2` gives `0.30000000000000004`: a binary fraction cannot hold decimal parts exactly. Over thousands of operations the error builds up, and the balance does not add up.\n\nThe first solution is to keep money in **whole tiyn**: 25 000 ₸ = 2 500 000 tiyn. A fee is computed with integers (`//`), and tenge appear only for display.",
      },
      {
        title: "Decimal",
        text: '`Decimal` keeps decimal numbers exactly. Create it from a **string**: `Decimal("0.1")`, not from `0.1`. `quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)` rounds to a tiyn by a rule an accountant understands.\n\nA 2.5% fee on 25 000 ₸ is exactly 625.00 ₸, and the amount after the deduction adds up to the tiyn.',
      },
    ],
    practice: [
      {
        task: "Write `split_payment(total, parts)`: split an amount in tiyn into parts that differ by at most one tiyn and add up to exactly `total`.",
        hint: "`divmod(total, parts)` gives the base part and the remainder; the first “remainder” parts get one tiyn more.",
      },
    ],
    mistakes: [
      "Keeping money in a `float`.",
      "Creating a `Decimal` from a float: `Decimal(0.1)` inherits the error.",
    ],
    quiz: [
      {
        q: "How should money amounts be kept reliably?",
        options: ["In a float, rounded on display", "As a string", "In whole tiyn or in Decimal"],
        why: "Integers and Decimal do not build up the error of binary fractions.",
      },
      {
        q: "What is the right way to create a Decimal of 0.1?",
        options: ["`Decimal(0.1)`", '`Decimal("0.1")`', "`Decimal(1/10)`"],
        why: "From a string Decimal takes the exact decimal value.",
      },
    ],
    layer:
      "A money module: amounts in tiyn, the fee and splitting a payment, with tests accurate to the tiyn.",
  },
};
