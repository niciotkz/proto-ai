// The course "Programming in Python" of Proto AI Engineering: the structure and the code of its
// lessons, shared by all languages. Code is English so every language shows the same program;
// the explanations are in eng-python.ts and its translations. Every example runs in Python 3.12
// and in the browser's Python (Pyodide 314, Python 3.14) unless marked `run: false`; examples
// marked `fails: true` stop with the error they teach. Checks of practice tasks are boolean
// expressions, one per line, run after the student's code (OUTPUT holds what it printed, SOURCE
// its text, raises(exc, fn, *args) tells whether a call raises).
import { py } from "./eng-code-util";
import type { EngLessonPlan } from "./eng-lessons";

export const pythonLessons: readonly EngLessonPlan[] = [
  // ── Topic 1: data types, conditions, loops, functions ─────────────────────────────────────
  {
    id: "values",
    kind: "core",
    topic: 0,
    minutes: 35,
    ai: 1,
    examples: [
      {
        code: py`
          a = 12
          b = 7
          total = a + b          # the value the pupil should get
          print(total)
          print(type(total))
          print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)
        `,
      },
      {
        code: py`
          step = "12 + 7 = 19"
          written = int("19")     # text from the notebook becomes a number
          print(f"Step: {step}")
          print(f"Written answer + 1 = {written + 1}")
          print("19" + "1", int("19") + 1)
        `,
      },
      {
        code: py`
          expected = 12 + 7
          written = 19
          is_right = expected == written
          print(is_right, expected != 20, 0 < written <= 100)
          print(0.1 + 0.2 == 0.3)          # floats are not exact
          print(round(0.1 + 0.2, 2) == 0.3)
        `,
      },
    ],
    predict: {
      code: py`
        x = 5
        y = x * 2
        x = 10
        print(x, y)
      `,
      output: "10 10",
    },
    practice: [
      {
        starter: py`
          a = 38
          b = 5
          written = 32
          # expected = ...
          # is_right = ...
        `,
        solution: py`
          a = 38
          b = 5
          written = 32
          expected = a - b
          is_right = expected == written
        `,
        check: py`
          expected == 33
          is_right is False
        `,
      },
      {
        starter: py`
          before = 43   # minutes per set of 10 works, without the agent
          after = 26    # with the agent
          # saved = ...
          # percent = ...
          # print(...)
        `,
        solution: py`
          before = 43
          after = 26
          saved = before - after
          percent = round(saved / before * 100)
          print(f"Saved {saved} min ({percent}%)")
        `,
        check: py`
          saved == 17
          percent == 40
          "Saved 17 min (40%)" in OUTPUT
        `,
      },
    ],
    quiz: [0, 1, 2],
  },
  {
    id: "flow",
    kind: "core",
    topic: 0,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          expected = 12 + 7
          written = 18
          if written == expected:
              print("correct")
          elif abs(written - expected) == 1:
              print("off by one: check the arithmetic")
          else:
              print("wrong")
        `,
      },
      {
        code: py`
          answers = [19, 38, 32]
          expected = [19, 38, 33]
          for i in range(len(answers)):
              if answers[i] == expected[i]:
                  print("step", i + 1, "ok")
              else:
                  print("step", i + 1, "error")
        `,
      },
      {
        code: py`
          answers = [19, 38, 32, 29]
          expected = [19, 38, 33, 29]
          step = 0
          while step < len(answers):
              if answers[step] != expected[step]:
                  print("first error at step", step + 1)
                  break                 # no need to look further
              step += 1
        `,
      },
    ],
    predict: {
      code: py`
        total = 0
        for n in range(1, 5):
            if n % 2 == 0:
                continue
            total += n
        print(total)
      `,
      output: "4",
    },
    parsons: [
      "answers = [19, 38, 32]",
      "expected = [19, 38, 33]",
      "errors = 0",
      "for i in range(len(answers)):",
      "    if answers[i] != expected[i]:",
      "        errors += 1",
      "print(errors)",
    ],
    practice: [
      {
        starter: py`
          answers = [19, 38, 32, 29]
          expected = [19, 38, 33, 29]
          correct = 0
          # count the steps where the answer is right
        `,
        solution: py`
          answers = [19, 38, 32, 29]
          expected = [19, 38, 33, 29]
          correct = 0
          for i in range(len(answers)):
              if answers[i] == expected[i]:
                  correct += 1
        `,
        check: py`
          correct == 3
        `,
      },
      {
        starter: py`
          answers = [19, 38, 32, 29]
          expected = [19, 38, 33, 29]
          first_wrong = None
          # store the number (from 1) of the first wrong step and stop the loop
        `,
        solution: py`
          answers = [19, 38, 32, 29]
          expected = [19, 38, 33, 29]
          first_wrong = None
          for i in range(len(answers)):
              if answers[i] != expected[i]:
                  first_wrong = i + 1
                  break
        `,
        check: py`
          first_wrong == 3
          "break" in SOURCE
        `,
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "functions",
    kind: "core",
    topic: 0,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          def check_step(a, op, b, written):
              if op == "+":
                  expected = a + b
              elif op == "-":
                  expected = a - b
              elif op == "*":
                  expected = a * b
              else:
                  expected = a / b
              return expected == written

          print(check_step(12, "+", 7, 19))
          print(check_step(38, "-", 5, 32))
        `,
      },
      {
        code: py`
          def percent_saved(before: float, after: float, digits: int = 0) -> float:
              """Share of the time saved, in percent."""
              return round((before - after) / before * 100, digits)

          print(percent_saved(43, 26))
          print(percent_saved(43, 28, digits=1))
          help(percent_saved)
        `,
      },
      {
        code: py`
          def double(x):
              result = x * 2       # result lives only inside the function
              return result

          value = double(19)
          print(value)
          print(result)            # NameError: the name is not defined here
        `,
        fails: true,
      },
    ],
    predict: {
      code: py`
        def f(x, y=2):
            return x ** y

        print(f(3), f(2, 3), f(y=1, x=5))
      `,
      output: "9 8 5",
    },
    parsons: [
      "def expected_value(a, op, b):",
      '    if op == "+":',
      "        return a + b",
      '    if op == "-":',
      "        return a - b",
      "    return a * b",
      'print(expected_value(6, "*", 7))',
    ],
    practice: [
      {
        starter: py`
          def check_step(a, op, b, written):
              # return True when a op b equals written; op is "+", "-", "*" or "/"
              ...
        `,
        solution: py`
          def check_step(a, op, b, written):
              if op == "+":
                  expected = a + b
              elif op == "-":
                  expected = a - b
              elif op == "*":
                  expected = a * b
              else:
                  expected = a / b
              return expected == written
        `,
        check: py`
          check_step(12, "+", 7, 19) is True
          check_step(38, "-", 5, 32) is False
          check_step(6, "*", 7, 42) is True
          check_step(9, "/", 2, 4.5) is True
        `,
      },
      {
        starter: py`
          def percent_saved(before, after):
              # whole percent of the time saved, rounded
              ...
        `,
        solution: py`
          def percent_saved(before, after):
              return round((before - after) / before * 100)
        `,
        check: py`
          percent_saved(43, 26) == 40
          percent_saved(10, 5) == 50
          percent_saved(28, 28) == 0
        `,
      },
    ],
    quiz: [2, 1, 0],
  },

  // ── Topic 2: collections, text and data classes ───────────────────────────────────────────
  {
    id: "lists",
    kind: "core",
    topic: 1,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          steps = ["12 + 7 = 19", "19 * 2 = 38", "38 - 5 = 32"]
          print(len(steps))
          print(steps[0], "|", steps[-1])
          steps.append("32 / 4 = 8")
          print(steps[1:3])
        `,
      },
      {
        code: py`
          answers = [19, 38, 32]
          expected = [19, 38, 33]
          for number, (got, want) in enumerate(zip(answers, expected), start=1):
              status = "ok" if got == want else "error"
              print(number, status)
          print(32 in answers)
        `,
      },
      {
        code: py`
          times = [43, 35, 51, 40]
          fast = [t for t in times if t < 45]
          print(fast, sorted(times), max(times))
          point = (26, 28)          # a tuple cannot be changed
          print(point[0], min(point))
        `,
      },
    ],
    predict: {
      code: py`
        a = [1, 2, 3]
        b = a
        b.append(4)
        print(a, len(b))
      `,
      output: "[1, 2, 3, 4] 4",
    },
    parsons: [
      "def first_wrong(answers, expected):",
      "    for i, (got, want) in enumerate(zip(answers, expected), start=1):",
      "        if got != want:",
      "            return i",
      "    return None",
      "print(first_wrong([19, 38, 32], [19, 38, 33]))",
    ],
    practice: [
      {
        starter: py`
          def first_wrong(answers, expected):
              # number (from 1) of the first step where they differ, or None
              ...
        `,
        solution: py`
          def first_wrong(answers, expected):
              for i, (got, want) in enumerate(zip(answers, expected), start=1):
                  if got != want:
                      return i
              return None
        `,
        check: py`
          first_wrong([19, 38, 32], [19, 38, 33]) == 3
          first_wrong([1, 2], [1, 2]) is None
          first_wrong([5], [6]) == 1
        `,
      },
      {
        starter: py`
          def wrong_steps(answers, expected):
              # numbers (from 1) of all wrong steps, with a list comprehension
              ...
        `,
        solution: py`
          def wrong_steps(answers, expected):
              return [i for i, (got, want) in enumerate(zip(answers, expected), start=1) if got != want]
        `,
        check: py`
          wrong_steps([1, 2, 3], [1, 0, 0]) == [2, 3]
          wrong_steps([], []) == []
          "[" in SOURCE and "for" in SOURCE
        `,
      },
    ],
    quiz: [1, 2, 0],
  },
  {
    id: "dicts",
    kind: "core",
    topic: 1,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          work = {"student": "Aru", "class": "7A", "minutes": 43}
          print(work["student"], work.get("score", 0))
          work["minutes"] = 26
          work["checked"] = True
          for key, value in work.items():
              print(key, value)
        `,
      },
      {
        code: py`
          from collections import Counter

          errors = ["sign", "arithmetic", "sign", "copy", "sign"]
          counts = {}
          for kind in errors:
              counts[kind] = counts.get(kind, 0) + 1
          print(counts)
          print(Counter(errors).most_common(1))
        `,
      },
      {
        code: py`
          topics_7a = {"fractions", "equations", "percent"}
          topics_7b = {"equations", "geometry"}
          print(topics_7a & topics_7b)
          print(sorted(topics_7a | topics_7b))
          report = {"7A": {"works": 10, "errors": 4}}
          print(report["7A"]["errors"])
        `,
      },
    ],
    predict: {
      code: py`
        d = {"a": 1}
        d["b"] = d.get("b", 0) + 5
        d["a"] += 1
        print(d)
      `,
      output: "{'a': 2, 'b': 5}",
    },
    parsons: [
      "def count_kinds(kinds):",
      "    counts = {}",
      "    for kind in kinds:",
      "        counts[kind] = counts.get(kind, 0) + 1",
      "    return counts",
      'print(count_kinds(["sign", "copy", "sign"]))',
    ],
    practice: [
      {
        starter: py`
          def count_kinds(kinds):
              # {"sign": 2, "copy": 1} for ["sign", "copy", "sign"]
              ...
        `,
        solution: py`
          def count_kinds(kinds):
              counts = {}
              for kind in kinds:
                  counts[kind] = counts.get(kind, 0) + 1
              return counts
        `,
        check: py`
          count_kinds(["sign", "copy", "sign"]) == {"sign": 2, "copy": 1}
          count_kinds([]) == {}
        `,
      },
      {
        starter: py`
          def top_kind(kinds):
              # the most frequent kind of error
              ...
        `,
        solution: py`
          def top_kind(kinds):
              counts = {}
              for kind in kinds:
                  counts[kind] = counts.get(kind, 0) + 1
              return max(counts, key=counts.get)
        `,
        check: py`
          top_kind(["sign", "copy", "sign"]) == "sign"
          top_kind(["copy"]) == "copy"
          top_kind(["a", "b", "b", "c", "b"]) == "b"
        `,
      },
    ],
    quiz: [1, 2, 1],
  },
  {
    id: "strings",
    kind: "core",
    topic: 1,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          raw = "  12 + 7 = 19  "
          clean = raw.strip()
          left, right = clean.split("=")
          print(repr(left), repr(right))
          print(right.strip(), "|", "-".join(["7A", "7B"]))
        `,
      },
      {
        code: py`
          def parse_step(text):
              expression, written = text.split("=")
              a, op, b = expression.split()      # split() with no argument splits on any spaces
              return int(a), op, int(b), int(written)

          print(parse_step("12 + 7 = 19"))
          print(parse_step("38 - 5=32"))
        `,
      },
      {
        code: py`
          text = "38 − 5 = 33"                  # a typographic minus, not "-"
          print("−" == "-")
          normal = text.replace("−", "-").replace("×", "*")
          print(normal)
          print(f"{'Step':<6}|{'ok':>4}|")
        `,
      },
    ],
    predict: {
      code: py`
        s = "a,b,,c"
        parts = s.split(",")
        print(len(parts), parts[2] == "")
      `,
      output: "4 True",
    },
    parsons: [
      "def parse_step(text):",
      '    text = text.replace("−", "-")',
      '    expression, written = text.split("=")',
      "    a, op, b = expression.split()",
      "    return int(a), op, int(b), int(written)",
      'print(parse_step("8 − 3 = 5"))',
    ],
    practice: [
      {
        starter: py`
          def parse_step(text):
              # "12 + 7 = 19" -> (12, "+", 7, 19); accept extra spaces, "−" and "×"
              ...
        `,
        solution: py`
          def parse_step(text):
              text = text.replace("−", "-").replace("×", "*")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)
        `,
        check: py`
          parse_step("12 + 7 = 19") == (12, "+", 7, 19)
          parse_step(" 38 − 5=32 ") == (38, "-", 5, 32)
          parse_step("6 × 7 = 42") == (6, "*", 7, 42)
        `,
      },
      {
        starter: py`
          def format_row(student, errors):
              # name padded to 8 characters, then the number right-aligned in 3
              ...
        `,
        solution: py`
          def format_row(student, errors):
              return f"{student:<8}{errors:>3}"
        `,
        check: py`
          format_row("Aru", 2) == "Aru" + " " * 7 + "2"
          len(format_row("Dias", 10)) == 11
        `,
      },
    ],
    quiz: [1, 0, 2],
  },
  {
    id: "classes",
    kind: "core",
    topic: 1,
    minutes: 45,
    ai: 1,
    examples: [
      {
        code: py`
          class Step:
              def __init__(self, a, op, b, written):
                  self.a = a
                  self.op = op
                  self.b = b
                  self.written = written

              def expected(self):
                  return {"+": self.a + self.b, "-": self.a - self.b, "*": self.a * self.b}[self.op]

              def is_right(self):
                  return self.expected() == self.written

          step = Step(38, "-", 5, 32)
          print(step.expected(), step.is_right())
        `,
      },
      {
        code: py`
          from dataclasses import dataclass, field

          @dataclass
          class Work:
              student: str
              answers: list[int] = field(default_factory=list)
              minutes: int = 0

          w = Work("Aru", [19, 38, 32], minutes=43)
          print(w)
          print(w.student, len(w.answers), w == Work("Aru", [19, 38, 32], 43))
        `,
      },
      {
        code: py`
          from dataclasses import dataclass

          @dataclass
          class Report:
              total: int
              errors: int

              @property
              def share(self) -> float:
                  return round(self.errors / self.total, 2) if self.total else 0.0

          r = Report(total=10, errors=3)
          print(r.share, r)
        `,
      },
    ],
    predict: {
      code: py`
        from dataclasses import dataclass

        @dataclass
        class P:
            x: int
            y: int = 0

        print(P(1) == P(1, 0), P(2, 3))
      `,
      output: "True P(x=2, y=3)",
    },
    parsons: [
      "from dataclasses import dataclass",
      "@dataclass",
      "class Step:",
      "    a: int",
      "    b: int",
      "    def total(self):",
      "        return self.a + self.b",
      "print(Step(12, 7).total())",
    ],
    practice: [
      {
        starter: py`
          from dataclasses import dataclass

          # a dataclass Step(a, op, b, written) with a method is_right()
        `,
        solution: py`
          from dataclasses import dataclass

          @dataclass
          class Step:
              a: int
              op: str
              b: int
              written: int

              def is_right(self):
                  return {"+": self.a + self.b, "-": self.a - self.b, "*": self.a * self.b}[self.op] == self.written
        `,
        check: py`
          Step(12, "+", 7, 19).is_right() is True
          Step(38, "-", 5, 32).is_right() is False
          Step(6, "*", 7, 42).is_right() is True
        `,
      },
      {
        starter: py`
          from dataclasses import dataclass

          @dataclass
          class Step:
              a: int
              op: str
              b: int
              written: int

              def is_right(self):
                  return {"+": self.a + self.b, "-": self.a - self.b, "*": self.a * self.b}[self.op] == self.written

          # a dataclass Work(student, steps) with a method first_wrong():
          # the number (from 1) of the first wrong step, or None
        `,
        solution: py`
          from dataclasses import dataclass

          @dataclass
          class Step:
              a: int
              op: str
              b: int
              written: int

              def is_right(self):
                  return {"+": self.a + self.b, "-": self.a - self.b, "*": self.a * self.b}[self.op] == self.written

          @dataclass
          class Work:
              student: str
              steps: list

              def first_wrong(self):
                  for number, step in enumerate(self.steps, start=1):
                      if not step.is_right():
                          return number
                  return None
        `,
        check: py`
          Work("Aru", [Step(1, "+", 1, 2), Step(2, "*", 2, 5)]).first_wrong() == 2
          Work("Dias", []).first_wrong() is None
        `,
      },
    ],
    quiz: [1, 0, 2],
  },

  // ── Topic 3: modules, packages and the virtual environment ────────────────────────────────
  {
    id: "modules",
    kind: "core",
    topic: 2,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          import math
          import statistics
          from datetime import date

          times = [43, 35, 51, 40]
          print(statistics.mean(times), statistics.median(times))
          print(math.ceil(42.1), date(2026, 9, 1).isoformat())
        `,
      },
      {
        lang: "text",
        run: false,
        code: py`
          agent/
          ├── checker/
          │   ├── __init__.py
          │   ├── parse.py      # def parse_step(text)
          │   └── check.py      # from checker.parse import parse_step
          ├── tests/
          │   └── test_check.py
          ├── requirements.txt
          └── README.md
        `,
      },
      {
        lang: "bash",
        run: false,
        code: py`
          python -m venv .venv
          source .venv/bin/activate        # Windows: .venv\Scripts\activate
          pip install pytest requests
          pip freeze > requirements.txt
          python -m checker works.json     # runs checker/__main__.py
        `,
      },
    ],
    predict: {
      code: py`
        import math as m
        from statistics import mean

        print(m.floor(2.9), mean([1, 2, 3, 4]))
      `,
      output: "2 2.5",
    },
    practice: [
      {
        starter: py`
          import statistics

          def summary(times):
              # {"mean": ..., "median": ..., "max": ...}; mean rounded to 1 digit
              ...
        `,
        solution: py`
          import statistics

          def summary(times):
              return {
                  "mean": round(statistics.mean(times), 1),
                  "median": statistics.median(times),
                  "max": max(times),
              }
        `,
        check: py`
          summary([43, 35, 51, 41]) == {"mean": 42.5, "median": 42.0, "max": 51}
          summary([10]) == {"mean": 10, "median": 10, "max": 10}
        `,
      },
      {
        starter: py`
          from datetime import date

          def days_until(start, end):
              # how many days from one date to another
              ...
        `,
        solution: py`
          from datetime import date

          def days_until(start, end):
              return (end - start).days
        `,
        check: py`
          days_until(date(2026, 9, 1), date(2026, 12, 25)) == 115
          days_until(date(2026, 1, 1), date(2026, 1, 1)) == 0
        `,
      },
    ],
    quiz: [0, 1, 2],
  },

  // ── Topic 4: files, JSON and HTTP requests ────────────────────────────────────────────────
  {
    id: "files",
    kind: "core",
    topic: 3,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          with open("steps.txt", "w", encoding="utf-8") as f:
              f.write("12 + 7 = 19\n38 - 5 = 32\n")

          with open("steps.txt", encoding="utf-8") as f:
              for line in f:
                  print(line.strip())
        `,
      },
      {
        code: py`
          import json

          works = [{"student": "Aru", "answers": [19, 38, 32]}]
          text = json.dumps(works, ensure_ascii=False, indent=2)
          print(text)
          data = json.loads(text)
          print(data[0]["answers"][-1])
        `,
      },
      {
        code: py`
          import csv
          from pathlib import Path

          path = Path("report.csv")
          with path.open("w", newline="", encoding="utf-8") as f:
              writer = csv.writer(f, lineterminator="\n")
              writer.writerow(["student", "errors"])
              writer.writerow(["Aru", 1])
          print(path.read_text(encoding="utf-8"))
          print(path.suffix, path.exists())
        `,
      },
    ],
    predict: {
      code: py`
        import json

        data = json.loads('{"a": [1, 2], "b": null}')
        print(data["b"], len(data["a"]))
      `,
      output: "None 2",
    },
    parsons: [
      "import json",
      'report = {"errors": 3}',
      'with open("report.json", "w") as f:',
      "    json.dump(report, f)",
      'with open("report.json") as f:',
      "    print(json.load(f))",
    ],
    practice: [
      {
        starter: py`
          import json

          def save_report(path, report):
              # write the dict to a JSON file
              ...

          def load_report(path):
              # read it back
              ...
        `,
        solution: py`
          import json

          def save_report(path, report):
              with open(path, "w", encoding="utf-8") as f:
                  json.dump(report, f, ensure_ascii=False)

          def load_report(path):
              with open(path, encoding="utf-8") as f:
                  return json.load(f)
        `,
        check: py`
          save_report("r.json", {"errors": 2, "class": "7A"}) is None
          load_report("r.json") == {"errors": 2, "class": "7A"}
        `,
      },
      {
        starter: py`
          def count_lines(path):
              # how many lines in the file are not empty
              ...
        `,
        solution: py`
          def count_lines(path):
              with open(path, encoding="utf-8") as f:
                  return sum(1 for line in f if line.strip())
        `,
        check: py`
          open("t.txt", "w", encoding="utf-8").write("a\n\nb\n") == 5
          count_lines("t.txt") == 2
        `,
      },
    ],
    quiz: [0, 2, 1],
  },
  {
    id: "http",
    kind: "core",
    topic: 3,
    minutes: 40,
    ai: 1,
    examples: [
      {
        run: false,
        code: py`
          import requests

          response = requests.get("https://api.example.com/works/7A", timeout=10)
          print(response.status_code)          # 200 means OK
          works = response.json()              # the body parsed from JSON
        `,
      },
      {
        run: false,
        code: py`
          import os
          import requests

          payload = {"steps": ["12 + 7 = 19", "38 - 5 = 32"]}
          headers = {"Authorization": f"Bearer {os.environ['CHECKER_API_KEY']}"}
          response = requests.post(
              "https://api.example.com/check", json=payload, headers=headers, timeout=30
          )
          response.raise_for_status()          # an error for 4xx and 5xx
          print(response.json()["first_wrong"])
        `,
      },
      {
        code: py`
          import json

          answer = '{"first_wrong": 2, "reason": "38 - 5 is 33, not 32"}'
          data = json.loads(answer)
          if not isinstance(data.get("first_wrong"), int):
              raise ValueError("unexpected answer")
          print(data["first_wrong"], "-", data["reason"])
        `,
      },
    ],
    predict: {
      code: py`
        codes = {200: "OK", 404: "Not Found", 500: "Server Error"}
        for code in (200, 401, 500):
            print(code, codes.get(code, "?"))
      `,
      output: "200 OK\n401 ?\n500 Server Error",
    },
    practice: [
      {
        starter: py`
          def build_payload(steps):
              # {"steps": [...], "count": number of steps}
              ...
        `,
        solution: py`
          def build_payload(steps):
              return {"steps": steps, "count": len(steps)}
        `,
        check: py`
          build_payload(["a", "b"]) == {"steps": ["a", "b"], "count": 2}
          build_payload([]) == {"steps": [], "count": 0}
        `,
      },
      {
        starter: py`
          import json

          def read_answer(text):
              # parse the JSON text; return first_wrong (an int)
              # or raise ValueError when it is missing or not an int
              ...
        `,
        solution: py`
          import json

          def read_answer(text):
              data = json.loads(text)
              value = data.get("first_wrong")
              if not isinstance(value, int):
                  raise ValueError("first_wrong must be an int")
              return value
        `,
        check: py`
          read_answer('{"first_wrong": 3}') == 3
          raises(ValueError, read_answer, "{}")
          raises(ValueError, read_answer, '{"first_wrong": "3"}')
        `,
      },
    ],
    quiz: [0, 2, 1],
  },

  // ── Topic 5: exceptions and pytest tests ──────────────────────────────────────────────────
  {
    id: "errors",
    kind: "core",
    topic: 4,
    minutes: 40,
    ai: 1,
    examples: [
      {
        code: py`
          def parse_number(text):
              return int(text)

          print(parse_number("19"))
          print(parse_number("nineteen"))      # ValueError: read the last line of the traceback
        `,
        fails: true,
      },
      {
        code: py`
          def safe_int(text):
              try:
                  value = int(text)
              except ValueError:
                  return None
              else:
                  return value
              finally:
                  print("checked:", text)

          print(safe_int("19"), safe_int("x"))
        `,
      },
      {
        code: py`
          class StepFormatError(ValueError):
              pass

          def split_step(text):
              if "=" not in text:
                  raise StepFormatError(f"no '=' in {text!r}")
              left, right = text.split("=")
              return left.strip(), right.strip()

          try:
              split_step("12 + 7 19")
          except StepFormatError as error:
              print("skip:", error)
        `,
      },
    ],
    predict: {
      code: py`
        try:
            x = [1, 2][5]
        except IndexError:
            x = 0
        finally:
            x += 1
        print(x)
      `,
      output: "1",
    },
    parsons: [
      "def safe_div(a, b):",
      "    try:",
      "        return a / b",
      "    except ZeroDivisionError:",
      "        return None",
      "print(safe_div(1, 0))",
    ],
    practice: [
      {
        starter: py`
          def safe_parse(text):
              # "12 + 7 = 19" -> (12, "+", 7, 19); None when the step cannot be read
              ...
        `,
        solution: py`
          def safe_parse(text):
              try:
                  expression, written = text.split("=")
                  a, op, b = expression.split()
                  return int(a), op, int(b), int(written)
              except ValueError:
                  return None
        `,
        check: py`
          safe_parse("12 + 7 = 19") == (12, "+", 7, 19)
          safe_parse("12 + seven = 19") is None
          safe_parse("nothing") is None
        `,
      },
      {
        starter: py`
          def parse_strict(text):
              # like parse_step, but when there is no "=" stop with a ValueError
              # whose message names the text
              ...
        `,
        solution: py`
          def parse_strict(text):
              if "=" not in text:
                  raise ValueError(f"no '=' in {text!r}")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)
        `,
        check: py`
          parse_strict("1 + 1 = 2") == (1, "+", 1, 2)
          raises(ValueError, parse_strict, "1 + 1 2")
          "raise" in SOURCE
        `,
      },
    ],
    quiz: [0, 2, 1],
  },
  {
    id: "tests",
    kind: "core",
    topic: 4,
    minutes: 45,
    ai: 1,
    examples: [
      {
        code: py`
          def check_step(a, op, b, written):
              return {"+": a + b, "-": a - b, "*": a * b}[op] == written

          def test_right_step():
              assert check_step(12, "+", 7, 19)

          def test_wrong_step():
              assert not check_step(38, "-", 5, 32)

          test_right_step()
          test_wrong_step()
          print("2 tests passed")
        `,
      },
      {
        run: false,
        code: py`
          # tests/test_check.py — run with: pytest -q
          import pytest
          from checker.check import check_step

          @pytest.mark.parametrize("a, op, b, written, ok", [
              (12, "+", 7, 19, True),
              (38, "-", 5, 32, False),
              (6, "*", 7, 42, True),
          ])
          def test_check_step(a, op, b, written, ok):
              assert check_step(a, op, b, written) is ok
        `,
      },
      {
        code: py`
          def first_wrong(answers, expected):
              for i, (got, want) in enumerate(zip(answers, expected), start=1):
                  if got != want:
                      return i
              return None

          cases = [
              (([19, 38, 32], [19, 38, 33]), 3),
              (([1, 2], [1, 2]), None),
              (([], []), None),
          ]
          for args, want in cases:
              got = first_wrong(*args)
              print("ok  " if got == want else "FAIL", args, got)
        `,
      },
    ],
    predict: {
      code: py`
        def add(a, b):
            return a - b      # a bug

        results = [add(2, 2) == 4, add(3, 0) == 3]
        print(results, all(results))
      `,
      output: "[False, True] False",
    },
    practice: [
      {
        starter: py`
          def percent_saved(before, after):
              return round((after - before) / before * 100)
        `,
        solution: py`
          def percent_saved(before, after):
              return round((before - after) / before * 100)
        `,
        check: py`
          percent_saved(43, 26) == 40
          percent_saved(10, 10) == 0
          percent_saved(10, 5) == 50
        `,
      },
      {
        starter: py`
          def parse_step(text):
              text = text.replace("−", "-")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)

          def test_parse_step():
              # three checks: a plain step, extra spaces, the "−" sign
              ...
        `,
        solution: py`
          def parse_step(text):
              text = text.replace("−", "-")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)

          def test_parse_step():
              assert parse_step("12 + 7 = 19") == (12, "+", 7, 19)
              assert parse_step("  38 - 5=32 ") == (38, "-", 5, 32)
              assert parse_step("8 − 3 = 5") == (8, "-", 3, 5)
        `,
        check: py`
          test_parse_step() is None
          SOURCE.count("assert") >= 3
        `,
      },
    ],
    quiz: [0, 1, 2],
  },

  // ── The product layer of the discipline ───────────────────────────────────────────────────
  {
    id: "project",
    kind: "project",
    minutes: 90,
    ai: 4,
    examples: [
      {
        lang: "text",
        run: false,
        code: py`
          checker/parse.py     parse_step(text) -> (a, op, b, written)
          checker/check.py     check_step(...) -> bool, check_work(steps) -> int | None
          checker/report.py    check_set(works) -> {student: first wrong step}
          checker/__main__.py  python -m checker works.json > report.json
          tests/               one test file per module
        `,
      },
      {
        code: py`
          import json
          from collections import Counter

          def parse_step(text):
              text = text.replace("−", "-").replace("×", "*")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)

          def check_step(a, op, b, written):
              return {"+": a + b, "-": a - b, "*": a * b}[op] == written

          def check_work(steps):
              for number, text in enumerate(steps, start=1):
                  try:
                      if not check_step(*parse_step(text)):
                          return number
                  except (ValueError, KeyError):
                      return number              # an unreadable step needs the teacher
              return None

          works = {"Aru": ["12 + 7 = 19", "19 × 2 = 38"], "Dias": ["38 − 5 = 32"]}
          report = {name: check_work(steps) for name, steps in works.items()}
          print(json.dumps(report))
          print(Counter("clean" if v is None else "to check" for v in report.values()))
        `,
      },
      {
        lang: "bash",
        run: false,
        code: py`
          git switch -c python-layer
          pytest -q
          git add checker tests README.md requirements.txt
          git commit -m "Checker: parse and check a set of works"
          git push -u origin python-layer      # then open a pull request for review
        `,
      },
    ],
    predict: {
      code: py`
        def check_work(results):
            for number, ok in enumerate(results, start=1):
                if not ok:
                    return number
            return None

        print(check_work([True, True]), check_work([True, False, False]))
      `,
      output: "None 2",
    },
    practice: [
      {
        starter: py`
          def parse_step(text):
              text = text.replace("−", "-").replace("×", "*")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)

          def check_step(a, op, b, written):
              return {"+": a + b, "-": a - b, "*": a * b}[op] == written

          def check_set(works):
              # {student: number of the first wrong or unreadable step, or None}
              ...
        `,
        solution: py`
          def parse_step(text):
              text = text.replace("−", "-").replace("×", "*")
              expression, written = text.split("=")
              a, op, b = expression.split()
              return int(a), op, int(b), int(written)

          def check_step(a, op, b, written):
              return {"+": a + b, "-": a - b, "*": a * b}[op] == written

          def check_set(works):
              report = {}
              for student, steps in works.items():
                  report[student] = None
                  for number, text in enumerate(steps, start=1):
                      try:
                          ok = check_step(*parse_step(text))
                      except (ValueError, KeyError):
                          ok = False
                      if not ok:
                          report[student] = number
                          break
              return report
        `,
        check: py`
          check_set({"A": ["1 + 1 = 2"], "B": ["2 * 2 = 5"]}) == {"A": None, "B": 1}
          check_set({"C": ["1 + 1 = 2", "oops"]}) == {"C": 2}
          check_set({}) == {}
        `,
      },
      {
        starter: py`
          def summary(report):
              # {"works": how many, "with_errors": how many are not None}
              ...
        `,
        solution: py`
          def summary(report):
              return {
                  "works": len(report),
                  "with_errors": sum(1 for value in report.values() if value is not None),
              }
        `,
        check: py`
          summary({"A": None, "B": 1, "C": 3}) == {"works": 3, "with_errors": 2}
          summary({}) == {"works": 0, "with_errors": 0}
        `,
      },
    ],
    quiz: [2, 0, 1],
  },

  // ── Track lessons: the project topic of each direction ────────────────────────────────────
  {
    id: "web",
    kind: "track",
    track: "web",
    minutes: 35,
    ai: 2,
    examples: [
      {
        run: false,
        code: py`
          # main.py — run with: uvicorn main:app --reload, then open /docs
          from fastapi import FastAPI
          from pydantic import BaseModel

          app = FastAPI()

          class Work(BaseModel):
              steps: list[str]

          @app.post("/check")
          def check(work: Work) -> dict:
              return {"count": len(work.steps), "first_wrong": check_work(work.steps)}
        `,
      },
      {
        code: py`
          def handle_check(body):
              steps = body.get("steps")
              if not isinstance(steps, list) or not all(isinstance(s, str) for s in steps):
                  return 422, {"detail": "steps must be a list of strings"}
              return 200, {"count": len(steps)}

          print(handle_check({"steps": ["1 + 1 = 2"]}))
          print(handle_check({"steps": "1 + 1 = 2"}))
        `,
      },
    ],
    practice: [
      {
        starter: py`
          def handle(body):
              # (400, {"detail": "no steps"}) when steps is missing or empty,
              # otherwise (200, {"count": number of steps})
              ...
        `,
        solution: py`
          def handle(body):
              steps = body.get("steps")
              if not steps:
                  return 400, {"detail": "no steps"}
              return 200, {"count": len(steps)}
        `,
        check: py`
          handle({"steps": ["a", "b"]}) == (200, {"count": 2})
          handle({"steps": []}) == (400, {"detail": "no steps"})
          handle({}) == (400, {"detail": "no steps"})
        `,
      },
    ],
    quiz: [1, 0],
  },
  {
    id: "ai",
    kind: "track",
    track: "ai",
    minutes: 40,
    ai: 3,
    examples: [
      {
        code: py`
          SYSTEM = "You check pupils' arithmetic. Answer only with JSON."

          def build_prompt(steps):
              lines = "\n".join(f"{i}. {s}" for i, s in enumerate(steps, start=1))
              return (
                  f"Steps:\n{lines}\n"
                  'Return {"first_wrong": <step number or null>, "reason": "<short text>"}'
              )

          print(SYSTEM)
          print(build_prompt(["12 + 7 = 19", "38 - 5 = 32"]))
        `,
      },
      {
        run: false,
        code: py`
          import json
          import anthropic

          client = anthropic.Anthropic()      # reads ANTHROPIC_API_KEY from the environment

          response = client.beta.messages.create(
              model="claude-opus-5-5",
              max_tokens=1000,
              betas=["server-side-fallback-2026-07-01"],
              fallbacks="default",            # another model answers if this one declines
              system=SYSTEM,
              messages=[{"role": "user", "content": build_prompt(steps)}],
          )
          if response.stop_reason == "refusal":
              raise RuntimeError("the model declined the request")
          text = next(block.text for block in response.content if block.type == "text")
          answer = json.loads(text)
        `,
      },
    ],
    practice: [
      {
        starter: py`
          import json

          def parse_answer(text):
              # JSON {"first_wrong": int or null, "reason": str} -> (first_wrong, reason);
              # raise ValueError for anything else
              ...
        `,
        solution: py`
          import json

          def parse_answer(text):
              data = json.loads(text)
              first, reason = data.get("first_wrong"), data.get("reason")
              if not (first is None or isinstance(first, int)) or not isinstance(reason, str):
                  raise ValueError("unexpected answer")
              return first, reason
        `,
        check: py`
          parse_answer('{"first_wrong": 2, "reason": "33, not 32"}') == (2, "33, not 32")
          parse_answer('{"first_wrong": null, "reason": "all right"}') == (None, "all right")
          raises(ValueError, parse_answer, '{"first_wrong": "two", "reason": "x"}')
          raises(ValueError, parse_answer, "not json")
        `,
      },
    ],
    quiz: [2, 0],
  },
  {
    id: "ml",
    kind: "track",
    track: "ml",
    minutes: 40,
    ai: 2,
    examples: [
      {
        code: py`
          import numpy as np

          before = np.array([43, 35, 51, 40])
          after = np.array([26, 28, 30, 27])
          saved = before - after               # one operation for the whole array
          print(saved, saved.mean())
          print((saved / before * 100).round(1))
        `,
      },
      {
        code: py`
          import pandas as pd

          df = pd.DataFrame({
              "class": ["7A", "7A", "7B", "7B"],
              "errors": [2, 0, 3, 1],
              "minutes": [26, 28, 30, 27],
          })
          print(df.groupby("class")["errors"].sum())
          print(df[df["errors"] > 0]["minutes"].mean())
        `,
      },
    ],
    practice: [
      {
        starter: py`
          import pandas as pd

          def errors_by_class(df):
              # {class: total errors} with groupby
              ...
        `,
        solution: py`
          import pandas as pd

          def errors_by_class(df):
              return df.groupby("class")["errors"].sum().to_dict()
        `,
        check: py`
          errors_by_class(pd.DataFrame({"class": ["7A", "7B", "7A"], "errors": [1, 2, 3]})) == {"7A": 4, "7B": 2}
          "groupby" in SOURCE
        `,
      },
    ],
    quiz: [1, 2],
  },
  {
    id: "mobile",
    kind: "track",
    track: "mobile",
    minutes: 35,
    ai: 2,
    examples: [
      {
        code: py`
          import json

          def sync_payload(works, since):
              # the phone sends the version it has; the server returns only what changed
              changed = [w for w in works if w["version"] > since]
              latest = max((w["version"] for w in works), default=since)
              return {"version": latest, "works": changed}

          works = [{"id": 1, "version": 5}, {"id": 2, "version": 9}]
          print(json.dumps(sync_payload(works, since=6)))
        `,
      },
      {
        code: py`
          import json
          from pathlib import Path

          path = Path("app.json")
          path.write_text(json.dumps({"name": "Checker", "version": "1.4.9"}))

          config = json.loads(path.read_text())
          major, minor, patch = map(int, config["version"].split("."))
          config["version"] = f"{major}.{minor}.{patch + 1}"
          path.write_text(json.dumps(config, indent=2))
          print(path.read_text())
        `,
      },
    ],
    practice: [
      {
        starter: py`
          def bump(version):
              # "1.4.9" -> "1.4.10": add one to the last number
              ...
        `,
        solution: py`
          def bump(version):
              major, minor, patch = map(int, version.split("."))
              return f"{major}.{minor}.{patch + 1}"
        `,
        check: py`
          bump("1.4.9") == "1.4.10"
          bump("0.0.0") == "0.0.1"
        `,
      },
    ],
    quiz: [0, 2],
  },
  {
    id: "iot",
    kind: "track",
    track: "iot",
    minutes: 40,
    ai: 2,
    examples: [
      {
        run: false,
        code: py`
          # MicroPython on an ESP32 board
          from machine import ADC, Pin
          import time

          sensor = ADC(Pin(34))
          sensor.atten(ADC.ATTN_11DB)          # the full range, 0..3.3 V
          while True:
              raw = sensor.read()              # 0..4095
              print(raw)
              time.sleep(1)
        `,
      },
      {
        code: py`
          readings = [3010, 2990, 3500, 3005, 2995]      # 3500 is a spike

          def to_percent(raw, dry=3500, wet=1500):
              return round((dry - raw) / (dry - wet) * 100)

          window = []
          for raw in readings:
              window = (window + [raw])[-3:]             # the last three readings
              smooth = sum(window) / len(window)
              print(raw, to_percent(raw), to_percent(smooth))
        `,
      },
    ],
    practice: [
      {
        starter: py`
          def moving_average(values, size):
              # for each value, the average of it and up to size - 1 values before it
              ...
        `,
        solution: py`
          def moving_average(values, size):
              result = []
              for i in range(len(values)):
                  window = values[max(0, i - size + 1): i + 1]
                  result.append(sum(window) / len(window))
              return result
        `,
        check: py`
          moving_average([1, 2, 3, 4], 2) == [1.0, 1.5, 2.5, 3.5]
          moving_average([5], 3) == [5.0]
          moving_average([], 3) == []
        `,
      },
    ],
    quiz: [1, 0],
  },
  {
    id: "fintech",
    kind: "track",
    track: "fintech",
    minutes: 35,
    ai: 2,
    examples: [
      {
        code: py`
          print(0.1 + 0.2)
          price = 25_000 * 100                 # 25 000 tenge kept in tiyn, as an int
          fee = price * 3 // 100               # a 3% fee, rounded down to a tiyn
          print(price, fee, f"{fee / 100:.2f} KZT")
        `,
      },
      {
        code: py`
          from decimal import Decimal, ROUND_HALF_UP

          amount = Decimal("25000.00")
          fee = (amount * Decimal("0.025")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
          print(fee, amount - fee)
          print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))
        `,
      },
    ],
    practice: [
      {
        starter: py`
          def split_payment(total, parts):
              # split an amount in tiyn into parts that differ by at most one tiyn
              # and add up to the total exactly
              ...
        `,
        solution: py`
          def split_payment(total, parts):
              base, extra = divmod(total, parts)
              return [base + 1 if i < extra else base for i in range(parts)]
        `,
        check: py`
          split_payment(1000, 3) == [334, 333, 333]
          sum(split_payment(25000, 7)) == 25000
          max(split_payment(25000, 7)) - min(split_payment(25000, 7)) <= 1
        `,
      },
    ],
    quiz: [2, 1],
  },
];
