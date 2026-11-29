// "Databases and SQL" lessons, English text. Original: ../eng-db.ts.
import type { EngLessonTexts } from "../eng-lessons";

export const dbText: EngLessonTexts = {
  relational: {
    title: "The relational model: tables, keys, relationships",
    goal: "Describe the product's data as tables, choose primary and foreign keys and link tables so that the database itself rejects references to nowhere.",
    blocks: [
      {
        title: "A relation is a table with rules",
        text: "The relational model describes data as **relations**: tables where each row is one fact and each column is one property with its own type. Unlike a spreadsheet, a table has no “order of rows” and never holds two identical rows: every row can be named unambiguously by its **key**.\n\n`CREATE TABLE` sets the structure: column names, types (`INTEGER`, `TEXT`, `REAL`) and constraints such as `NOT NULL`. `INSERT` adds rows, `SELECT` reads them. In SQLite an `INTEGER PRIMARY KEY` column is numbered automatically: in the example the pupils got their numbers without our help.",
      },
      {
        title: "Primary and foreign keys",
        text: "A **primary key** (`PRIMARY KEY`) identifies a row. It can be a natural key, something already in the data such as the IIN, or a surrogate one: a number with no meaning, like `id`. Pupils' names do not work as keys: two Aruzhans in one year group are easy to find.\n\nA **foreign key** (`REFERENCES classes(id)`) points to a row of another table and so builds a one-to-many relationship: a class has many pupils, a pupil has one class. The database checks the reference on every write: in the example a pupil could not be added to a class that does not exist, `FOREIGN KEY constraint failed`. In SQLite the check is switched on by `PRAGMA foreign_keys = ON`; on this platform it is already on.",
      },
      {
        title: "Relationships and the ER diagram",
        text: "Relationships between entities are drawn as an **ER diagram** (entity–relationship): boxes are tables, lines are foreign keys, and the ends of the lines say “one” or “many”. A many-to-many relationship cannot be stored directly: a teacher teaches several classes and a class has several teachers. It is split into a **link table** with two foreign keys.\n\nIn the example `teaching` keeps teacher–class pairs with the subject, and the composite primary key `(teacher_id, class_id, subject)` does not let the same pair be written twice. A query with two `JOIN`s turns the link table into a readable list; joins are covered in detail in Lesson 5.",
      },
    ],
    predict: {
      question:
        "What does the query print? Note which `id` Timur gets when a row with `id = 10` was inserted before him.",
      explain:
        "Aruzhan and Daniyar got numbers 1 and 2 automatically, Miras got 10 explicitly. For a new row SQLite takes the largest `id` plus one, so Timur got 11, not 3.",
    },
    parsons:
      "Put together the script: two tables, one row in each and a query that prints the pupil with their class. The order matters: the foreign key does not let a pupil in before their class.",
    practice: [
      {
        task: "Create the table `classes` with the columns `id`, `name` and `teacher_id`, which refers to `teachers(id)`. Add the teacher Saule with `id = 1` and her class 7A with `id = 1`.",
        hint: "`teacher_id INTEGER NOT NULL REFERENCES teachers(id)`; insert the teacher before the class.",
      },
      {
        task: "Teachers teach subjects in several classes: a many-to-many relationship. Create the link table `teaching (teacher_id, class_id, subject)` with foreign keys and a composite primary key and record that Saule teaches algebra in 7A and 8A and Marat teaches geometry in 7A.",
        hint: "The composite key: `PRIMARY KEY (teacher_id, class_id, subject)`. Numbers: Saule is 1, Marat is 2, 7A is 1, 8A is 2.",
      },
    ],
    mistakes: [
      "Keeping a list in one cell (“7A,7B”): a foreign key cannot check such a reference and an index cannot find it.",
      "Using a name or surname as the key: duplicates are certain, and a change of surname breaks every reference.",
      "Forgetting that SQLite checks foreign keys only after `PRAGMA foreign_keys = ON`.",
    ],
    quiz: [
      {
        q: "What identifies a row of a table unambiguously?",
        options: ["The primary key", "The order of rows in the table", "The first column"],
        why: "A table has no order of rows and the values of the first column may repeat; only the key names a row.",
      },
      {
        q: "How does the relational model store a many-to-many relationship?",
        options: [
          "As a comma-separated list of ids in one cell",
          "As a separate link table with two foreign keys",
          "As two identical columns in each table",
        ],
        why: "Each pair is a row of the link table: foreign keys check it and the composite primary key guards it.",
      },
      {
        q: "What does `INTEGER PRIMARY KEY` do in SQLite when an insert gives no `id`?",
        options: ["Reports an error", "Leaves NULL", "Assigns the next number automatically"],
        why: "The column becomes an alias of rowid: SQLite takes the largest number plus one.",
      },
    ],
    layer:
      "Draw the ER diagram of the teacher agent's data: teachers, classes, pupils, works and the errors found. Mark each relationship as one-to-many or many-to-many, choose the keys and put the diagram into `docs/` in the repository.",
  },

  "normal-forms": {
    title: "Normalisation: functional dependencies and 1NF–3NF",
    goal: "Find update, insertion and deletion anomalies in a table and split it into tables in third normal form without losing data.",
    blocks: [
      {
        title: "The anomalies of one wide table",
        text: "A paper journal typed into one table is handy for the first few minutes. The teacher's name repeats in every row of the class, and after one row is edited the database “knows” two different teachers of 7A: an **update anomaly**. In the example `DISTINCT` shows both `Saule` and `Saule A.`.\n\nThere are two more troubles. An **insertion anomaly**: a new class with its teacher cannot be recorded until it has at least one work. A **deletion anomaly**: delete the last work of a class and you lose who teaches it. The cause is the same: one row mixes facts about different entities.",
      },
      {
        title: "Functional dependencies and first normal form",
        text: "A **functional dependency** `A → B` means that the value of A determines the value of B. Here `student → class` (a pupil has one class) and `class → teacher`. Dependencies come from the rules of the domain, not from chance coincidences in the data.\n\n**First normal form (1NF)**: one value per cell. The column `errors` with a list such as `fractions,arithmetic` breaks it: `LIKE` finds a work with an error but cannot tell how many errors there are or of which kinds. When every error is a row of its own, an ordinary `GROUP BY` counts them by kind (more on it in Lesson 6).",
      },
      {
        title: "Second and third normal forms",
        text: "**2NF**: with a composite key, every non-key column depends on the whole key. The key of a work is `(student, topic)`; the score depends on the pair, but the class depends on the pupil alone, so the class moves to the table of pupils.\n\n**3NF**: non-key columns do not depend on one another. `teacher` depends on `class`, not on the pupil: a transitive dependency, so the teacher moves to the table of classes. In the example `INSERT … SELECT DISTINCT` splits the journal into three tables: now the teacher of 7A is written once and changed with one command. Denormalise deliberately and later, when measurements show that joins really get in the way.",
      },
    ],
    predict: {
      question:
        "The teacher was changed only in the row with the topic `equations`. How many different teachers does class 7A have now?",
      explain:
        "Class 7A has three rows in the journal and only one of them now says `Saule A.`. `count(DISTINCT teacher)` counts different values, and there are two. That is the update anomaly.",
    },
    parsons:
      "Split the journal into 3NF: the tables of classes and pupils, filling them from the journal and a check query. Classes go first: pupils refer to them.",
    practice: [
      {
        task: "Bring the errors to 1NF: create `work_errors (student, topic, kind)` and record all 7 errors from the column `journal.errors`, one row per error.",
        hint: "Daniyar has 4 errors in two works, Zhansaya has 3 in one; one row is already inserted.",
      },
      {
        task: "Split the journal into 3NF: the tables `classes (name, teacher)` and `students (name, class)` with keys, filled from `journal` with `INSERT … SELECT DISTINCT`. Then make Marat the teacher of 7B with one command.",
        hint: "`INSERT INTO classes SELECT DISTINCT class, teacher FROM journal;` and the same for pupils; then `UPDATE classes`.",
      },
    ],
    mistakes: [
      "Keeping a list of values in a cell and picking it apart with `LIKE`.",
      "Copying properties of another entity into the row “for convenience”, such as the teacher's name in every work.",
      "Moving data without `DISTINCT`: the repeats run into the primary key.",
    ],
    quiz: [
      {
        q: "A table is in 1NF if…",
        options: [
          "each cell holds one value",
          "it has a foreign key",
          "it has fewer than ten columns",
        ],
        why: "1NF requires atomic values; a list in a cell breaks it.",
      },
      {
        q: "`student → class` and `class → teacher`. Which normal form is broken if the teacher is stored in the table of pupils?",
        options: ["1NF", "3NF", "None"],
        why: "The teacher depends on the class, not on the pupil: a transitive dependency, which 3NF removes.",
      },
      {
        q: "What is an update anomaly?",
        options: [
          "A slow UPDATE on a big table",
          "One fact is stored in several rows and diverges after an edit",
          "A syntax error in UPDATE",
        ],
        why: "While a fact repeats, it can be fixed in one row and forgotten in the others.",
      },
    ],
    layer:
      "Check the schema from the last lesson: write down the functional dependencies of every table and make sure it is in 3NF. If you denormalise somewhere for speed, write the reason in the README.",
  },

  constraints: {
    title: "Integrity constraints: keys, NOT NULL, UNIQUE, CHECK",
    goal: "Describe the rules of the data as constraints so that the database itself rejects a wrong write, and choose what a foreign key does on delete.",
    blocks: [
      {
        title: "NOT NULL, UNIQUE and CHECK",
        text: "A constraint is a rule the database checks on every write. `NOT NULL` forbids an empty value, `UNIQUE` forbids a repeat (a second class 7A), `CHECK` allows any condition on the row: a score from 2 to 5, a step number above zero. In the example all three inserts are rejected and there are still 10 works.\n\nA constraint works whoever writes to the database: your server, a migration script or a colleague at the console. A check in the code gives the user a clear message, but the database remains the last line of defence.",
      },
      {
        title: "Foreign keys",
        text: "A foreign key does not let a row refer to a row that does not exist: the database rejected the error for work 99. It also does not let you delete a row that others refer to: Aruzhan has works, so deleting her is rejected too, or the works would be left without a pupil.\n\nWhat happens on delete is set explicitly: `NO ACTION` (the default) and `RESTRICT` forbid the delete, `CASCADE` deletes the dependent rows, `SET NULL` clears the reference. Choose by meaning: comments on an error are useless without the error, but the history of scores must not be lost when a pupil is deleted.",
      },
      {
        title: "Cascades and default values",
        text: "In the example the comments refer to an error with `ON DELETE CASCADE`: delete the error and both comments disappear. `DEFAULT` fills in a value that was not given: in the agent's database `confirmed` is 0 until the teacher confirms the error.\n\nBe careful with `NULL`: `CHECK (score BETWEEN 2 AND 5)` lets `NULL` through, because a comparison with an unknown gives “unknown”, not “false”. If a value is required, add `NOT NULL`.",
      },
    ],
    predict: {
      question:
        "`INSERT OR IGNORE` silently skips a row that would break a constraint. Which classes starting with 9 end up in the table?",
      explain:
        "The second 9A breaks the `UNIQUE` name and is skipped, so 9A keeps teacher 1. Class 9B is inserted with teacher 2.",
    },
    parsons:
      "Put together a table of grades with constraints, insert one grade and check that the date was filled in by default.",
    practice: [
      {
        task: "Create the table `checks`, the agent's checks of works, so that the database rejects a reference to a work that does not exist, `minutes` not above zero and a `verdict` other than `ok` and `errors`. Empty values are forbidden too.",
        hint: "`REFERENCES works(id)`, `CHECK (minutes > 0)`, `CHECK (verdict IN ('ok', 'errors'))` and `NOT NULL` on every column.",
      },
      {
        task: "The comments on error 5 do not let it be deleted. Change the table `comments` so that deleting an error deletes its comments too.",
        hint: "Add `ON DELETE CASCADE` to the foreign key.",
      },
    ],
    mistakes: [
      "Relying only on checks in the code: a script or a manual `UPDATE` gets round them.",
      "Putting `CASCADE` everywhere: deleting a pupil silently wipes the whole history of their works.",
      "Forgetting that `CHECK` lets `NULL` through: without `NOT NULL` an empty value passes.",
    ],
    quiz: [
      {
        q: "Can `score = NULL` be inserted when there is `CHECK (score BETWEEN 2 AND 5)`?",
        options: [
          "No, CHECK forbids it",
          "Yes: NULL does not break CHECK, NOT NULL is needed as well",
          "Only when there is a DEFAULT",
        ],
        why: "A comparison with NULL gives “unknown”, and CHECK rejects only “false”.",
      },
      {
        q: "What does `ON DELETE CASCADE` do when an error is deleted?",
        options: [
          "Deletes the related comments too",
          "Forbids the delete",
          "Sets error_id of the comments to NULL",
        ],
        why: "A cascade carries the delete over to the dependent rows; `SET NULL` clears the reference.",
      },
      {
        q: "Why may a foreign key not work in SQLite?",
        options: [
          "SQLite does not support foreign keys",
          "The check is switched on by the command PRAGMA foreign_keys = ON",
          "A foreign key works only for numbers",
        ],
        why: "For compatibility SQLite checks foreign keys only when the connection switches them on.",
      },
    ],
    layer:
      "Add constraints to the agent's schema: scores from 2 to 5, a step above zero, an error kind from a list, foreign keys with a deliberate `ON DELETE`. For every constraint write a test insert that the database must reject.",
  },

  select: {
    title: "SELECT: filtering, sorting and NULL",
    goal: "Pick the rows and columns you need, sort the result and handle empty values correctly.",
    blocks: [
      {
        title: "SELECT, FROM, WHERE",
        text: "A query reads like this: from a table (`FROM`) take the rows that meet the condition (`WHERE`) and show the listed columns (`SELECT`). Conditions are built from the comparisons `=`, `<>`, `<`, `>=` and the connectives `AND`, `OR`, `NOT`; there is `IN (…)` for lists, `BETWEEN` for ranges and `LIKE` for patterns (`%` means any characters).\n\nIn the example only the works on fractions with a score of 4 or more are left. List the columns explicitly instead of `SELECT *`: the query does not break when a column is added to the table and does not pull in what it does not need.",
      },
      {
        title: "ORDER BY and LIMIT",
        text: "Without `ORDER BY` the order of rows is not guaranteed: today it matches the order of inserts, tomorrow it may not. `ORDER BY class_id DESC, name` sorts by class in descending order and by name within a class. `LIMIT` keeps the first rows and `OFFSET` skips the beginning: that is how pages of results are built.\n\nSorting happens after `WHERE`, and `LIMIT` at the very end: the database first selects and orders the rows, then cuts off the ones you need.",
      },
      {
        title: "NULL is an unknown value",
        text: "`NULL` is neither zero nor an empty string but “unknown”: Timur's work has no score yet. Any comparison with `NULL` gives “unknown”, so `score = NULL` finds nothing, not even the empty score itself. Check with `IS NULL` and `IS NOT NULL`.\n\n`COALESCE(score, 'not graded')` shows a value instead of `NULL`. Remember the three-valued logic: `NOT (score < 3)` does not pick the row with `NULL` either.",
      },
    ],
    predict: {
      question:
        "How many rows does each query count? There are 10 works, and one of them has no score yet.",
      explain:
        "Two works got a score below 3. The negation picks 7, not 8: for the work with `NULL` the condition `score < 3` is unknown, and `NOT` of unknown is unknown too.",
    },
    parsons:
      "Put together the query: the names of pupils from classes 1 and 2 that contain the letter “a”, in alphabetical order.",
    practice: [
      {
        task: "Print `id`, `student_id` and `score` of the works on `equations` with a score of 2 or 3, sorted by score and then by `id`.",
        hint: "`WHERE topic = 'equations' AND score IN (2, 3)` and `ORDER BY score, id`.",
      },
      {
        task: "Print the `id` and score of the works of pupils 1 and 5 in ascending `id`; show 0 instead of an empty score.",
        hint: "`COALESCE(score, 0) AS score`.",
      },
    ],
    mistakes: [
      "Writing `= NULL` instead of `IS NULL`: such a query is always empty.",
      "Relying on the order of rows without `ORDER BY`.",
      "Mixing `AND` and `OR` without brackets: `AND` binds tighter, and the condition reads differently from what you meant.",
    ],
    quiz: [
      {
        q: "What does `WHERE score = NULL` return?",
        options: ["The rows without a score", "No rows at all", "An error"],
        why: "A comparison with NULL gives “unknown”, and the row does not pass the filter.",
      },
      {
        q: "How do you find works without a score?",
        options: ["WHERE score IS NULL", "WHERE score = ''", "WHERE score == NULL"],
        why: "NULL has its own operator, IS NULL.",
      },
      {
        q: "How does `ORDER BY class_id DESC, name` sort?",
        options: [
          "By name only",
          "By class_id in descending order, and by name within a class",
          "By name, then by class_id",
        ],
        why: "Sort keys apply in order: the second one separates rows with an equal first one.",
      },
    ],
    layer:
      "Write three queries for the teacher into `db/queries.sql`: works not yet checked, works with a score of 2 and the last five works of a class. Each with explicit columns and an `ORDER BY`.",
  },

  joins: {
    title: "Joins: INNER, LEFT and self-joins",
    goal: "Collect data from several tables, understand which rows an inner join loses and find rows that have no match.",
    blocks: [
      {
        title: "INNER JOIN",
        text: "`JOIN … ON` puts side by side the rows of two tables that meet the condition, usually the equality of a foreign key and a primary key: `c.id = s.class_id`. The aliases `AS s` and `AS c` make the query shorter and remove ambiguity: both tables have a column `name`.\n\nAn inner join keeps only the rows that found a match. Forget the `ON` condition and you get a Cartesian product: every row with every row.",
      },
      {
        title: "LEFT JOIN and rows without a match",
        text: "`LEFT JOIN` keeps every row of the left table; where there is no match, the right columns are filled with `NULL`. That is how rows without a match are found, such as pupils without a single work. In our database that is Sofia.\n\nA trap: a condition on the right table in `WHERE` throws away the rows with `NULL` and turns the `LEFT JOIN` into an inner join. A condition that belongs to finding the match goes into `ON`.",
      },
      {
        title: "Several joins and self-joins",
        text: "Joins chain: error → work → pupil → class. Each next `JOIN` may refer only to the tables joined before it.\n\nA table can be joined with itself under two aliases. In the example `f` is the work on fractions and `q` the work on equations of the same pupil, so one row shows how the score changed. Daniyar had 3 and now has 2: a reason to look closer.",
      },
    ],
    predict: {
      question:
        "There are 8 pupils and 10 works, and Sofia has no works. How many rows does each query give?",
      explain:
        "The inner join gives a row per work: 10. The left join adds Sofia with `NULL` values: 11.",
    },
    parsons:
      "Put together the report: pupil, step and kind of every error in the works on fractions. Join the tables along the chain, from the error to the pupil.",
    practice: [
      {
        task: "For the teacher of 7A print the pupil's name, the topic, the step and the kind of every error found, sorted by name, topic and step.",
        hint: "Add `JOIN classes AS c ON c.id = s.class_id` and `WHERE c.name = '7A'`.",
      },
      {
        task: "Find the pupils who have no work on `equations`. The query in the starter finds nothing: fix it.",
        hint: "Move `w.topic = 'equations'` from `WHERE` into `ON`.",
      },
    ],
    mistakes: [
      "Forgetting `ON`: 8 pupils and 10 works turn into 80 rows.",
      "Filtering the right table in `WHERE` after a `LEFT JOIN` and losing the rows without a match.",
      "Not giving aliases: `name` from two tables becomes ambiguous.",
    ],
    quiz: [
      {
        q: "How many rows does `students JOIN classes` without an `ON` condition give for 8 pupils and 3 classes?",
        options: ["8", "11", "24"],
        why: "Without a condition every row is joined with every row: 8 × 3 = 24.",
      },
      {
        q: "How does LEFT JOIN differ from INNER JOIN?",
        options: [
          "It keeps the rows of the left table without a match, filling the right side with NULL",
          "It is faster",
          "It sorts the result",
        ],
        why: "An inner join drops the rows without a match, a left join keeps them.",
      },
      {
        q: "Where should `w.topic = 'equations'` go so that a LEFT JOIN does not lose pupils without such works?",
        options: ["Into WHERE", "Into ON", "Into ORDER BY"],
        why: "In ON the condition takes part in finding the match instead of dropping rows after the join.",
      },
    ],
    layer:
      "Write a query for the teacher's screen: all errors found in their class with the pupil's name, topic and step. Test it on a pupil without works: they must not disappear from the class list.",
  },

  aggregates: {
    title: "Aggregates, GROUP BY, HAVING and window functions",
    goal: "Calculate summary figures over groups of rows, filter the groups and rank rows within a group without losing them.",
    blocks: [
      {
        title: "Aggregate functions",
        text: "`count`, `sum`, `avg`, `min` and `max` fold many rows into one value. `count(*)` counts rows, while `count(score)` counts only non-empty values: 10 works, 9 graded. The other aggregates skip `NULL` too: the average of 3.44 is taken over nine scores.\n\n`round(avg(score), 2)` rounds to two decimal places. Beware of dividing integers: in SQL `1 / 3` gives 0; to get a fraction, multiply by `1.0`.",
      },
      {
        title: "GROUP BY and HAVING",
        text: "`GROUP BY kind` splits the rows into groups with the same kind of error, and aggregates are calculated within each group. After grouping, `SELECT` may contain the grouping columns and aggregates: other values differ within a group, and PostgreSQL reports an error on them.\n\n`WHERE` filters rows before grouping, `HAVING` filters groups after it. In the example the kinds with 3 errors or more are left: arithmetic and fractions. `sum(confirmed)` also shows how many of them the teacher confirmed.",
      },
      {
        title: "Window functions",
        text: "A window function calculates over a group of rows without folding them. `rank() OVER (PARTITION BY c.name ORDER BY count(e.id) DESC)` numbers the pupils within each class by the number of errors: Daniyar is first in 7A, while Aigerim and Sofia share second place in 8A.\n\n`OVER ()` without a partition looks at the whole result: that is how a row's share of the total is calculated. Other common window functions: `row_number`, `lag` (the value of the previous row) and the running total `sum(...) OVER (ORDER BY ...)`.",
      },
    ],
    predict: {
      question:
        "For each topic the query counts rows and scores. What does it print? Remember the work without a score.",
      explain:
        "Each topic has 5 works. All 5 on equations are graded, on fractions only 4: `count(score)` skips the `NULL` of Timur's work.",
    },
    parsons:
      "Put together the query: the number of errors found per topic, only for topics with more than 4 errors.",
    practice: [
      {
        task: "Calculate the average score of every class rounded to two decimal places; print the class name and the average, classes in alphabetical order.",
        hint: "`GROUP BY c.name`, `round(avg(w.score), 2)` and `ORDER BY c.name`.",
      },
      {
        task: "Next to the number of errors of each kind add the column `percent`, the share of all errors in per cent with one decimal place.",
        hint: "`round(100.0 * count(*) / sum(count(*)) OVER (), 1)`.",
      },
    ],
    mistakes: [
      "Putting a column into `SELECT` that is not in `GROUP BY`: SQLite takes the value from one of the group's rows, PostgreSQL refuses.",
      "Filtering by an aggregate in `WHERE` instead of `HAVING`.",
      "Dividing integers and getting 0 instead of a share.",
    ],
    quiz: [
      {
        q: "How does `count(*)` differ from `count(score)`?",
        options: [
          "It does not",
          "count(score) does not count the rows where score is NULL",
          "count(*) skips NULL",
        ],
        why: "count(*) counts whole rows, count(column) counts non-empty values.",
      },
      {
        q: "Where do you filter groups by the value of an aggregate?",
        options: ["WHERE", "HAVING", "ORDER BY"],
        why: "WHERE works before grouping, when there are no aggregates yet.",
      },
      {
        q: "What does `OVER (PARTITION BY class)` do?",
        options: [
          "Folds the rows like GROUP BY",
          "Calculates the function within each class without folding the rows",
          "Removes repeats",
        ],
        why: "The window says which rows to calculate over, and the rows of the result stay where they are.",
      },
    ],
    layer:
      "Make a summary for the teacher: errors by kind over the week, the share of each kind and the top 3 pupils by the number of errors in every class. This is the basis of the product's report screen.",
  },

  storage: {
    title: "How data is stored: pages and B-trees",
    goal: "Understand how the database lays a table out in pages and why a search by key is fast, and read your first query plan.",
    blocks: [
      {
        title: "Pages",
        text: "A database stores data not as rows but as **pages**: blocks of one size, 4096 bytes by default in SQLite and 8 KB in PostgreSQL. A disk is best read and written in whole blocks, so reading one row means reading its page.\n\nIn the example a table of 20000 rows took about 140 pages. `PRAGMA page_size` and `PRAGMA page_count` show the page size and the number of pages of the whole database. The fewer pages a query has to read, the faster it is.",
      },
      {
        title: "The B-tree",
        text: "A table in SQLite is a **B-tree** ordered by its key (`rowid`): the upper pages hold the bounds of ranges and the lower ones hold the rows. To find a row by its key, the database goes down from the root to a leaf and reads a few pages instead of all of them.\n\n`EXPLAIN QUERY PLAN` shows how the database will run a query. `SEARCH works USING INTEGER PRIMARY KEY` is a walk down the key's tree, `SCAN works` is reading the whole table in a row. For 10 works the difference is invisible, for a million it decides everything.",
      },
      {
        title: "What a search costs",
        text: "One index page holds hundreds of keys, so the tree is low: each level multiplies its reach by hundreds. The example counts the levels with 200 keys per page: a million rows takes 3 page reads, a hundred million takes 4.\n\nA full scan, on the contrary, grows with the table: 100 times more rows means 100 times more pages. Hence the main idea of the next lessons: a fast query is one that reads few pages.",
      },
    ],
    predict: {
      question:
        "The rows were inserted in the order 30, 10, 20, and the query has no `ORDER BY`. In what order do they come out?",
      explain:
        "The table is a B-tree on `rowid`, and a full scan walks it from left to right: 10, 20, 30, that is a, b, c. Do not rely on it: the plan may change, so the order is set explicitly.",
    },
    parsons:
      "Put together a recursive query that produces the numbers from 1 to 5 and their squares. That is a quick way to fill tables for measurements.",
    practice: [
      {
        task: "Fill the table `big` with 5000 rows using `WITH RECURSIVE`, where `student_id` is `i % 8 + 1`. The last query of the starter must count 625 rows of pupil 3.",
        hint: "Take the example from the theory and replace 20000 with 5000.",
      },
      {
        task: "The condition `id + 0` hides the key from the database, and it reads the whole table. Rewrite both queries so that the plan becomes `SEARCH` and the result stays the same.",
        hint: "Compare the key itself: `WHERE id BETWEEN 3 AND 5`.",
      },
    ],
    mistakes: [
      "Assuming that the rows “come sorted anyway” and not writing `ORDER BY`.",
      "Testing speed on 10 rows: the difference shows on thousands and millions.",
      "Keeping big files in rows: the pages multiply and everything gets slower.",
    ],
    quiz: [
      {
        q: "What is a page of a database file?",
        options: [
          "A block of fixed size in which the database reads and writes data",
          "One row of a table",
          "A separate file for each table",
        ],
        why: "A disk is best read in blocks, so the database divides the file into pages of one size.",
      },
      {
        q: "What does `SCAN works` mean in a query plan?",
        options: ["A search by an index", "Reading the whole table row by row", "Sorting"],
        why: "SCAN is a full scan; a search down a tree is shown as SEARCH.",
      },
      {
        q: "Why is a search by the primary key in a B-tree fast?",
        options: [
          "The whole table is kept in memory",
          "It goes through a few levels of the tree instead of all the pages",
          "Keys are shorter than rows",
        ],
        why: "Each level narrows the search a hundredfold, so there are few levels.",
      },
    ],
    layer:
      "Generate 100000 works in the agent's test database and time a query by `id` and by topic. Write both plans and times into `docs/performance.md`: you will come back to them after indexes.",
  },

  indexes: {
    title: "Indexes: single-column, composite, covering",
    goal: "Create indexes for specific queries, choose the order of columns in a composite index and understand the cost of every index.",
    blocks: [
      {
        title: "An index is a separate B-tree",
        text: "An index is one more B-tree, ordered by the chosen columns; each of its entries also holds the row's `rowid`. Without an index, searching for a pupil's works is `SCAN works`. After `CREATE INDEX works_student ON works(student_id)` the plan becomes `SEARCH … USING INDEX works_student (student_id=?)`: the database finds the keys in the index and fetches the rows by `rowid`.\n\nAn index does not change the result of a query, only the way to it. That is why indexes are added and removed without touching the application's code.",
      },
      {
        title: "Composite indexes and the leftmost prefix",
        text: "The composite index `(student_id, submitted)` is ordered by pupil first and by date within a pupil, like a phone book by surname and first name. It helps the query “a pupil's works by date”: it both finds them and sorts them without a separate sort.\n\nBut it does not help a search by date alone, and the plan shows `SCAN works` again: looking a first name up in the phone book means going through it all. This is the **leftmost prefix rule**: an index works for conditions on its first columns. Put first the column most often searched for by equality.",
      },
      {
        title: "Covering indexes and the cost of indexes",
        text: "If every column the query needs is in the index, the table does not have to be read at all: the plan says `USING COVERING INDEX`. In the example `kind` is in the index `(work_id, kind)` but `step` is not, so the second query reads the table again.\n\nAn index is not free: it takes space and is updated on every `INSERT`, `UPDATE` and `DELETE`. An index on every column slows writes down and hardly speeds reads up. Create indexes for real frequent queries and check the plan.",
      },
    ],
    predict: {
      question:
        "A unique index forbids a pupil two works on the same topic. How many works will pupil 1 have if they already have works on `fractions` and `equations`?",
      explain:
        "The first insert would break the uniqueness of the pair and is skipped by `OR IGNORE`; the second one, on `geometry`, goes through. There were 2, now there are 3.",
    },
    parsons:
      "Put together the script: an index on the kind of error and the plan of a query that counts the errors of kind `sign`. The index has to exist before the database builds the plan.",
    practice: [
      {
        task: "Create an index with which the query “works on fractions by ascending score” needs neither a full scan nor a separate sort (`TEMP B-TREE` in the plan).",
        hint: "A composite index `(topic, score)`: the equality condition first, then the sort column.",
      },
      {
        task: "The teacher often opens the report “confirmed errors by kind”. Create an index with which the query does not read the table at all.",
        hint: "A covering index `(confirmed, kind)`.",
      },
    ],
    mistakes: [
      "Creating an index on every column “just in case”.",
      "Mixing up the order of a composite index: `(submitted, student_id)` does not help a search by pupil.",
      "Not looking at the plan after creating an index: the optimiser may not have chosen it.",
    ],
    quiz: [
      {
        q: "There is an index `(student_id, submitted)`. Which query can use it for searching?",
        options: ["WHERE submitted = ?", "WHERE student_id = ?", "None"],
        why: "The index is ordered by student_id first: that is its leftmost prefix.",
      },
      {
        q: "What does `COVERING INDEX` in a plan mean?",
        options: [
          "The index holds every column the query needs, so the table is not read",
          "The index covers every table of the database",
          "The index is unique",
        ],
        why: "The whole query is answered from the index.",
      },
      {
        q: "What does every index cost?",
        options: [
          "Nothing",
          "Space and slower writes: INSERT and UPDATE update the index too",
          "The index removes repeats",
        ],
        why: "An index is a copy of part of the data, and it has to be kept up to date.",
      },
    ],
    layer:
      "Take the three most frequent queries of the agent from `db/queries.sql` and create indexes for them in a separate migration. Add the plans and times before and after to `docs/performance.md`.",
  },

  plans: {
    title: "The query plan and the optimiser",
    goal: "Read a query plan, see why the database does not use an index and rewrite a query so that it reads less data.",
    blocks: [
      {
        title: "The optimiser chooses the plan itself",
        text: "SQL says **what** to get, and the optimiser decides **how**: which index to take and in what order to join the tables. It compares the cost of the options using statistics: how many rows a table has and how varied the values are.\n\nIn the example there is an index on `student_id`, but the optimiser chose differently: go through the 10 works (`SCAN w`) and find the pupil of each by the primary key (`SEARCH s`). For a small table this is cheaper. The plan of a join reads from top to bottom: the upper line is the outer loop, the lower one is what is looked up for each of its rows.",
      },
      {
        title: "Why an index is not used",
        text: "An index holds the values of a column, not the result of a function of it. `substr(submitted, 1, 7) = '2026-10'` makes the database compute the function for every row, so it is `SCAN` again. The same selection written as a range, `submitted >= '2026-10-01' AND submitted < '2026-11-01'`, uses the index: `SEARCH … (submitted>? AND submitted<?)`.\n\nAn index is lost in the same way by `lower(topic)`, by `LIKE` with `%` at the start of the pattern, by arithmetic on the column (`id + 0`) and by comparing text with a number. A condition that can use an index is called **sargable**: the column stands in it on its own.",
      },
      {
        title: "EXPLAIN ANALYZE in PostgreSQL",
        text: "In PostgreSQL `EXPLAIN` shows the plan with estimates, and `EXPLAIN ANALYZE` also runs the query and writes the actual figures. The main comparison is `rows` in the estimate against `actual … rows`: if the optimiser expected 1 row and got 5000, its statistics are out of date and the plan is probably bad.\n\n`Seq Scan` is a full scan, `Index Scan` a search by an index, `Index Only Scan` a covering index. Statistics are refreshed by `ANALYZE`; in PostgreSQL the background autovacuum usually does it, but after a big data load it is run by hand.",
      },
    ],
    predict: {
      question:
        "`ANALYZE` collects statistics into the service table `sqlite_stat1`. For a table without indexes it holds one row: the table name and the number of rows. What does the query print?",
      explain:
        "These are the row counts of the training database: 10 errors, 2 marking sessions, 8 pupils, 2 teachers and 10 works. `classes` has an index for `UNIQUE`, so its row is not in the selection. These are the numbers the optimiser compares plans with.",
    },
    parsons:
      "Put together the script: an index on the date and a query for the works of 12 October 2026 written as a range, so that the database can use the index.",
    practice: [
      {
        task: "The database has the index `works_topic`, but the query does not use it because of a function. Rewrite both queries so that the plan shows `USING INDEX works_topic` and the result does not change.",
        hint: "The topics are already written in lower case: compare `topic = 'equations'` without `lower()`.",
      },
      {
        task: "Create indexes with which the query “errors of pupil 2” needs neither `SCAN` nor a temporary `AUTOMATIC` index that the database builds itself on every run.",
        hint: "You need two indexes: on `works(student_id)` and on `errors(work_id)`.",
      },
    ],
    mistakes: [
      "Wrapping an indexed column in a function in `WHERE`.",
      "Judging speed by the plan on an empty database: statistics and the optimiser's decisions depend on the data.",
      "Forgetting `ANALYZE` after a big load: the optimiser counts with old numbers.",
    ],
    quiz: [
      {
        q: "Why does `WHERE substr(submitted, 1, 7) = '2026-10'` not use the index on `submitted`?",
        options: [
          "The index holds the column's values, not the result of a function",
          "substr is not allowed in WHERE",
          "Indexes work only with numbers",
        ],
        why: "To compare the result of a function, it has to be computed for every row.",
      },
      {
        q: "What does `ANALYZE` do?",
        options: [
          "Speeds up every query at once",
          "Collects the statistics the optimiser uses to choose a plan",
          "Checks the syntax of queries",
        ],
        why: "Without statistics the optimiser guesses how many rows each step returns.",
      },
      {
        q: "A PostgreSQL plan shows `rows=1` and `actual rows=5000`. What does that mean?",
        options: [
          "The query failed",
          "The statistics are out of date: the estimate is far from reality",
          "The index is unique",
        ],
        why: "The optimiser chose a plan for 1 row; with 5000 it may be very slow.",
      },
    ],
    layer:
      "Find the slowest query of the agent on a test database of 100000 works, take its plan apart and rewrite the query or add an index. Write the plan before and after into `docs/performance.md`.",
  },

  transactions: {
    title: "Transactions and the ACID properties",
    goal: "Group changes into a transaction, roll them back on an error and explain what the letters of ACID guarantee.",
    blocks: [
      {
        title: "All or nothing",
        text: "Moving 5 points from one pupil to another takes two `UPDATE`s. If the server goes down between them, the points vanish. A **transaction** makes the commands one whole: `BEGIN` opens it and `COMMIT` makes all the changes permanent at once.\n\nBefore `COMMIT` the changes are visible only inside the transaction, after it to everyone and for good. In SQLite without `BEGIN` every command is a transaction of its own, so related changes are always wrapped explicitly.",
      },
      {
        title: "ROLLBACK and errors",
        text: "`ROLLBACK` undoes everything done since the start of the transaction. In the example the second update breaks `CHECK (balance >= 0)`: pupil 2 has only 3 points. The command is rejected, but the first update has already run, and `ROLLBACK` undoes it: the balances stay 10, 3 and 7.\n\nIn an application it looks like this: begin a transaction, run the steps, roll back on any error, otherwise commit. Commit a transaction after an error and half of the transfer is saved.",
      },
      {
        title: "ACID and savepoints",
        text: "**A**tomicity: all or nothing. **C**onsistency: after the transaction every constraint holds. **I**solation: parallel transactions do not get in each other's way (more in the next lesson). **D**urability: what is committed survives a crash, because the database writes its journal to disk before it answers “done”.\n\n`SAVEPOINT` puts a mark inside a transaction, and `ROLLBACK TO` rolls back to it, keeping what was done before. In the example the bonus of 100 points is undone, and the +1 for the first pupil stays.",
      },
    ],
    predict: {
      question:
        "Inside a transaction every balance was set to zero, the sum was counted and the transaction was rolled back. What do the two sum queries print?",
      explain:
        "Inside the transaction its own changes are already visible: the sum is 0. `ROLLBACK` brought back 10 + 3 + 7, that is 20.",
    },
    parsons:
      "Put together a transfer of 2 points from pupil 3 to pupil 1 in one transaction and a check of the balances.",
    practice: [
      {
        task: "Move 6 points from pupil 1 to pupil 3 in one transaction.",
        hint: "Wrap both `UPDATE`s in `BEGIN;` and `COMMIT;`.",
      },
      {
        task: "A transfer of 5 points from pupil 2 is impossible: they have only 3. Right now the script commits the credit anyway. Fix it so that the balances do not change on an error.",
        hint: "Replace `COMMIT` with `ROLLBACK`: an application rolls back on any error inside a transaction.",
      },
    ],
    mistakes: [
      "Running the debit and the credit as separate commands without a transaction.",
      "Committing a transaction after an error: half of the operation is saved.",
      "Keeping a transaction open while the user is thinking: other queries have to wait.",
    ],
    quiz: [
      {
        q: "What does atomicity, the A in ACID, guarantee?",
        options: [
          "A transaction is carried out completely or not at all",
          "A transaction runs fast",
          "The data is encrypted",
        ],
        why: "Atomicity means “all or nothing”.",
      },
      {
        q: "What does ROLLBACK do?",
        options: [
          "Saves the changes",
          "Undoes every change since the start of the transaction",
          "Repeats the transaction",
        ],
        why: "A rollback returns the data to its state before BEGIN.",
      },
      {
        q: "What is SAVEPOINT for?",
        options: [
          "Rolling back part of a transaction without losing the rest",
          "Making a backup",
          "Speeding up COMMIT",
        ],
        why: "ROLLBACK TO undoes only the changes after the mark.",
      },
    ],
    layer:
      "Find operations of several steps in the agent's data layer, such as saving the check of a set with its errors or moving a pupil to another class, and run each in a transaction. Add a test where the second step fails and the data stays as it was.",
  },

  isolation: {
    title: "Concurrency anomalies and isolation levels",
    goal: "Recognise a lost update and other anomalies, understand the isolation levels and choose the protection: an atomic update or optimistic locking.",
    blocks: [
      {
        title: "The lost update",
        text: "Two teachers give a bonus to the same pupil at the same time. Each read the balance 3, added their own amount and wrote the result: 3 + 5 and 3 + 2. The second write overwrites the first, and instead of 10 the balance is 5: a **lost update**. The example models it with two reads and two writes.\n\nOther anomalies: a **dirty read**, seeing someone else's uncommitted changes; a **non-repeatable read**, reading a row twice and getting different values; a **phantom**, a repeated query finding new rows; **write skew**, two transactions checking the same condition and both breaking it.",
      },
      {
        title: "Isolation levels",
        text: "The SQL standard sets the levels **Read Uncommitted**, **Read Committed**, **Repeatable Read** and **Serializable**, each forbidding more anomalies than the one before. PostgreSQL uses Read Committed by default: each command sees the data committed by the time it starts. At Repeatable Read a transaction reads a snapshot taken at its start, and on a write conflict it gets an error and has to try again, as the example of two sessions shows.\n\nSQLite is simpler: only one transaction can write at a time, so its transactions are serialisable. But that does not save you from a lost update when the read and the write are different transactions, as in the first example.",
      },
      {
        title: "Atomic updates and optimistic locking",
        text: "The simplest protection is not to read the value into the application but to change it in the database: `SET balance = balance + 5`. The database itself takes the current value at the moment of writing.\n\nWhen a change is more complex, **optimistic locking** helps: the row has a column `version`, and `UPDATE` works only if the version has not changed since it was read: `WHERE work_id = 7 AND version = 1`. Teacher A saved the score and raised the version to 2; teacher B with the old version changed 0 rows (`changes()`), and the application offers them to reload the data.",
      },
    ],
    predict: {
      question: "The same two bonuses, but as atomic updates. What will the balance of pupil 2 be?",
      explain: "Each `UPDATE` adds to the current value: 3 + 5 + 2 = 10. Nothing is lost.",
    },
    parsons:
      "Put together an optimistic update: the score 4 is saved only if the version of work 7 is still 1, and the version goes up.",
    practice: [
      {
        task: "The starter repeats the mistake from the example and loses a bonus. Rewrite both credits (5 and 2 points to pupil 2) so that the total is 10.",
        hint: "`UPDATE points SET balance = balance + 5 WHERE student_id = 2;` and the same for the 2 points.",
      },
      {
        task: "You opened work 7 when it had the score 2 and version 1, but a colleague has already saved theirs. Save the score 5 with a version check and print how many rows changed.",
        hint: "`WHERE work_id = 7 AND version = 1` and `version = version + 1`; then `SELECT changes() AS saved`.",
      },
    ],
    mistakes: [
      "Reading a value into the application, changing it and writing it back without protection.",
      "Thinking that a transaction at Read Committed protects against a lost update by itself.",
      "Not retrying a transaction after a serialisation error.",
    ],
    quiz: [
      {
        q: "Two sessions read balance = 3 and wrote 3 + 5 and 3 + 2. What is the anomaly called?",
        options: ["A dirty read", "A lost update", "A phantom"],
        why: "The second write overwrote the first: one update is lost.",
      },
      {
        q: "Which isolation level does PostgreSQL use by default?",
        options: ["Read Uncommitted", "Read Committed", "Serializable"],
        why: "Read Committed: each command sees the data committed by the time it starts.",
      },
      {
        q: "What is the column version for in optimistic locking?",
        options: [
          "So that UPDATE works only if nobody changed the row after it was read",
          "To keep the history of changes",
          "To sort the rows",
        ],
        why: "A version that does not match means the data is stale, and the write does not happen.",
      },
    ],
    layer:
      "Find places in the agent where a value is read, changed in the code and written back, such as the teacher confirming an error. Make them atomic or add a column `version` and a test of two simultaneous saves.",
  },

  locks: {
    title: "Locks, MVCC and deadlocks",
    goal: "Understand who waits for whom when writing in parallel, how MVCC lets readers go without waiting, and build operations without deadlocks.",
    blocks: [
      {
        title: "Locks",
        text: "So that two transactions do not spoil one row, the database takes **locks**. In PostgreSQL `UPDATE` locks the changed rows until the end of the transaction: a second session that wants to change the same row waits for the first one's `COMMIT` or `ROLLBACK` and goes on with the new value. `SELECT … FOR UPDATE` locks rows in advance, at the time of reading.\n\nSQLite locks the whole database for writing: there is one writer and the others wait. `BEGIN IMMEDIATE` takes the right to write at once, so that the transaction does not stumble over someone else's in the middle of its work.",
      },
      {
        title: "MVCC: readers do not wait for writers",
        text: "PostgreSQL keeps several **versions of a row** (multi-version concurrency control): a change creates a new version, and the old one stays while someone can see it. A reader gets a **snapshot**, the versions committed by the time it started, and does not wait for writers. In the example session A at Repeatable Read sees 4 new works although B has already marked one: the snapshot does not change until the end of the transaction.\n\nOld versions are cleaned up over time by `VACUUM`. Long transactions get in the way of the cleaning: while they are open, the database keeps versions for their snapshots.",
      },
      {
        title: "Deadlocks and the job queue",
        text: "A **deadlock**: transaction A has locked row 1 and waits for row 3, while B has locked 3 and waits for 1. Neither gives way, and PostgreSQL aborts one of the transactions with the error `deadlock detected`. The best protection is to lock rows always in the same order, for example by ascending `id`, and to keep transactions short.\n\nAnother technique is claiming with one command. The agent takes the next work from the queue with a single `UPDATE … WHERE id = (SELECT …) RETURNING id`: the check and the claim are indivisible, and two workers never take the same work. In PostgreSQL `FOR UPDATE SKIP LOCKED` is added to the subquery so that the workers do not wait for each other.",
      },
    ],
    predict: {
      question:
        "Works 1 and 2 are already checked. Which work does the agent take with this command?",
      explain:
        "The subquery finds the first work with the status `new`, which is 3; `UPDATE` changes its status and `RETURNING` returns its `id`.",
    },
    parsons:
      "Put together the command with which `agent-1` takes the next new work from the queue and gets its number.",
    practice: [
      {
        task: "Works 1 and 2 have already been taken by `agent-1`. The starter only finds the next work and does not claim it. Write one command with which `agent-2` takes the next new work and returns its `id`.",
        hint: "`UPDATE queue SET status = 'checking', worker = 'agent-2' WHERE id = (SELECT …) RETURNING id;`",
      },
      {
        task: "Two transactions move points between pupils 1 and 3 and update the rows in different orders: run in parallel, that is a deadlock. Rewrite the second transaction so that both update the rows in ascending `student_id`. A trigger records the order of updates in the table `touched`.",
        hint: "In the second transaction update pupil 1 first, then pupil 3; the sums do not change.",
      },
    ],
    mistakes: [
      "Updating the same rows in different transactions in different orders.",
      "Keeping a transaction open while waiting for the user or an external API.",
      "Doing “find a free work” and “take it” as two commands: two agents take the same one.",
    ],
    quiz: [
      {
        q: "What is a deadlock?",
        options: [
          "Two transactions wait for each other and cannot go on",
          "A table locked for ever",
          "An error in an index",
        ],
        why: "Each holds what the other needs; the database aborts one of them.",
      },
      {
        q: "Why does reading not wait for writing in PostgreSQL?",
        options: [
          "Reading happens outside transactions",
          "Thanks to MVCC the reader sees its own snapshot of row versions",
          "PostgreSQL forbids parallel writes",
        ],
        why: "The writer creates a new version, and the reader keeps seeing the old one.",
      },
      {
        q: "How do you prevent deadlocks when moving points?",
        options: [
          "Lock rows always in the same order, for example by id",
          "Switch transactions off",
          "Add an index",
        ],
        why: "With a common order no transaction holds a row that another one waits for.",
      },
    ],
    layer:
      "Build the agent's queue of works to check: a table with statuses and claiming the next work with one command. Run two workers and make sure that no work is checked twice.",
  },

  migrations: {
    title: "Schema migrations and their versions",
    goal: "Change the schema of a live database with versioned migrations, adding columns and rebuilding tables, without losing data or breaking the application.",
    blocks: [
      {
        title: "A migration is a numbered schema change",
        text: "The schema grows with the product: a new column, table or index. A **migration** is a numbered change script, and the database remembers which ones are applied. Frameworks (Alembic, Django, Prisma) keep a table of applied migrations, and SQLite has the number `PRAGMA user_version` for this.\n\nThe rules: a migration runs in a transaction so that it is never half applied; an applied migration is not edited, a new one is written; the same chain of migrations brings any database of the project to the current schema. In the example the column `comment` and version 2 appeared together.",
      },
      {
        title: "Changes without downtime",
        text: "`ALTER TABLE … ADD COLUMN` adds a column instantly. A required column is added to a table with data together with a `DEFAULT`: existing rows get the default value. In the example every work got `teacher`, and then those handed in from 12 October were changed to `agent`.\n\nBig changes are split into steps so that the old and the new version of the application can run at the same time: add the new column → fill it → switch the code → remove the old one. A column that running code still reads must not be dropped.",
      },
      {
        title: "Rebuilding a table",
        text: "SQLite cannot do everything: for example, it cannot add a `CHECK` to an existing column. Then the table is rebuilt: create a new one with the right schema, copy the data with `INSERT … SELECT`, drop the old one and rename the new one, all in one transaction and with foreign key checks switched off during the move.\n\nIn the example `errors` still has 10 rows after the rebuild, and the database no longer accepts the error kind `typo`.",
      },
    ],
    predict: {
      question:
        "Pupils got a column for the year group with `DEFAULT 7`, and the pupils of class 3 were given 8. What does the grouping print?",
      explain:
        "Every pupil got 7 by default, and the pupils of class 8A had the value changed: five with 7 and three with 8 are left.",
    },
    parsons:
      "Put together migration number 3: a new column, filling it and the version number in one transaction, and then a check.",
    practice: [
      {
        task: "Write migration 2: add the column `comment` to `errors`, fill it for errors of kind `sign` with the text `check the sign when moving terms` and set `user_version = 2`. All of it in one transaction.",
        hint: "`BEGIN;` … `ALTER TABLE` … `UPDATE` … `PRAGMA user_version = 2;` … `COMMIT;`",
      },
      {
        task: "Rebuild the table `sessions` so that `minutes` must be above zero: a new table with a `CHECK`, moving the data, dropping the old one and renaming, in one transaction.",
        hint: "`INSERT INTO sessions_new SELECT … FROM sessions;`, then `DROP TABLE sessions;` and `ALTER TABLE sessions_new RENAME TO sessions;`",
      },
    ],
    mistakes: [
      "Editing a migration that is already applied: the databases where it ran never learn about it.",
      "Adding a required column without a `DEFAULT` to a table with data.",
      "Applying a migration without a transaction and getting a schema that is “half done”.",
    ],
    quiz: [
      {
        q: "Why must an applied migration not be changed?",
        options: [
          "The databases where it ran will not learn about the change, and the schemas will diverge",
          "Migrations are read-only",
          "It slows the database down",
        ],
        why: "A migration is applied once; a fix is written as a new migration.",
      },
      {
        q: "How do you safely add a required column to a table with data?",
        options: [
          "ADD COLUMN … NOT NULL without a DEFAULT",
          "Add it with a DEFAULT, or allow NULL first, fill it and tighten it later",
          "Drop the table and create it again",
        ],
        why: "Existing rows need a value, or the constraint cannot hold.",
      },
      {
        q: "Where does SQLite keep the schema version number for an application's migrations?",
        options: [
          "PRAGMA user_version",
          "In the database file name",
          "In the table sqlite_sequence",
        ],
        why: "user_version is a number in the database file header left free for the application.",
      },
    ],
    layer:
      "Move the agent's schema to migrations: files in `db/migrations/`, a migrator that applies the new ones by `user_version`, and a test that the chain of migrations gives the same schema as one complete script.",
  },

  backup: {
    title: "Backup and restore",
    goal: "Make consistent copies of a database, restore data from them and check that a copy really works.",
    blocks: [
      {
        title: "Why copies: RPO and RTO",
        text: "A copy saves you from human mistakes (the wrong thing deleted), disk failures and break-ins. Two numbers set the requirements: **RPO**, how much data you may lose (a daily copy means up to a day), and **RTO**, how quickly you have to be back. The 3-2-1 rule: three copies, on two different media, one of them elsewhere.\n\nCopying the database file while it is being written to is wrong: some pages are caught before the write and some after. In SQLite a consistent copy is made by `backup()`, page by page, even while the application is working.",
      },
      {
        title: "A logical copy: the SQL dump",
        text: "A physical copy repeats the file byte for byte. A **logical** one is an SQL script that creates the tables and rows again: `iterdump()` in SQLite, `pg_dump` in PostgreSQL. It can be read, compared and restored into another version of the database system.\n\nIn the example the dump is the commands `CREATE TABLE` and `INSERT` inside one transaction, and `executescript(dump)` restores a database from them with the same two rows.",
      },
      {
        title: "Restoring is a process too",
        text: "A copy that has never been restored is a hope, not a copy. Restores are checked on a schedule: restore the copy into a separate database, check its integrity (`PRAGMA integrity_check` in SQLite) and compare the key figures, such as how many works and how many errors there are.\n\nIn PostgreSQL the nightly `pg_dump` is backed by an archive of the WAL journal: then the database can be restored to any minute, for example to the moment before a mistaken `DELETE`. Copies with pupils' personal data are encrypted and kept in Kazakhstan, like the database itself.",
      },
    ],
    predict: {
      question:
        "The copy was made after the first insert, and the second row was added to the original database only. What does the program print?",
      explain:
        "The copy is a snapshot taken at `backup()`: it has one row. The original database has two after the second insert.",
    },
    parsons:
      "Put together the program: a database with one row, a commit, a copy into another database and reading the value from the copy.",
    practice: [
      {
        task: "Write `backup(db, path)`: copy the database into the file `path` and return the number of works in the copy.",
        hint: "`copy = sqlite3.connect(path)`, `db.backup(copy)`, then `SELECT count(*) FROM works` in the copy.",
      },
      {
        task: "Write `restore(dump)`: a new in-memory database with everything from the dump.",
        hint: '`sqlite3.connect(":memory:")` and `executescript(dump)`.',
      },
    ],
    mistakes: [
      "Keeping the copies on the same server as the database.",
      "Never checking a restore.",
      "Copying the database file with an ordinary copy while it is being written.",
    ],
    quiz: [
      {
        q: "What does RPO = 1 hour mean?",
        options: [
          "A restore takes an hour",
          "No more than an hour of data may be lost",
          "A copy is kept for an hour",
        ],
        why: "RPO is the acceptable loss of data; the time to restore is set by RTO.",
      },
      {
        q: "Why can the database file not simply be copied while it is being written?",
        options: [
          "The copy may be inconsistent: some pages from before the write, some from after",
          "The file is locked for ever",
          "Copying is forbidden by law",
        ],
        why: "A write changes several pages, and a copy may catch it in the middle.",
      },
      {
        q: "How do you make sure a backup works?",
        options: [
          "Look at the file size",
          "Restore from it regularly and check the data",
          "Keep two copies",
        ],
        why: "Only a restore shows that the data can be brought back from the copy.",
      },
    ],
    layer:
      "Add `scripts/backup.py` to the project: a nightly copy of the agent's database, an `integrity_check` and a comparison of the number of works. Describe in the README where the copies are, how many there are and how often the restore is checked.",
  },

  app: {
    title: "Database access from code: parameters, transactions and ORMs",
    goal: "Write data access code without SQL injection, with transactions and a clear layer of functions, and understand when an ORM is needed.",
    blocks: [
      {
        title: "Parameters instead of gluing strings",
        text: "Put the user's input into the text of a query with an f-string and it becomes part of the SQL. The string `x' OR '1'='1` closes the quote and adds a condition that is always true: the query in the example returned every pupil. This is **SQL injection**, one of the most common vulnerabilities on the web.\n\n**Parameters** pass the values separately from the text of the query: `?` in sqlite3, `%s` or `$1` in PostgreSQL drivers. The database never runs a value as code, and the same input simply finds no pupil. Table and column names cannot be parameters: they are chosen from a fixed list.",
      },
      {
        title: "The data access layer",
        text: 'Queries are gathered into functions with clear names, such as `add_errors` and `find_works`, instead of being scattered all over the code. They are easier to test that way, and the schema is easier to change.\n\n`with db:` in sqlite3 commits the transaction on success and rolls it back on an exception, `executemany` runs one command for a list of values, and `row_factory = sqlite3.Row` gives access to columns by name: `row["kind"]`.',
      },
      {
        title: "ORMs",
        text: "An **ORM** (SQLAlchemy, the Django ORM, Prisma) links classes in the code with tables: a `Student` object is a row, `session.commit()` is a commit. It is handy for simple operations and type checks, and an ORM can generate schema migrations itself.\n\nThe price is queries you do not see. The classic trap is **N+1**: one query for the list of classes and then one more query for the pupils of every class. Switch on the SQL log, and write the queries for reports with `JOIN` and `GROUP BY` yourself.",
      },
    ],
    predict: {
      question: "What do the two queries with parameters print?",
      explain:
        "The string `b' OR 'x'='x` is compared with the names as a whole and matches none: 0. In the second query two parameters fill the `IN`, and `a` and `c` are found: 2.",
    },
    parsons:
      "Put together the program: a table, an insert with a parameter inside `with db:` and reading the saved score.",
    practice: [
      {
        task: "The function `find_works` glues the name into the SQL. Rewrite it with a parameter so that a search for `x' OR '1'='1` finds nothing and a name with an apostrophe does not break the query.",
        hint: "In the query `WHERE s.name = ?`, the call is `db.execute(query, (name,))`.",
      },
      {
        task: "Write `record_check(db, work_id, kinds)`: it adds a row for every kind of error in one transaction and returns how many. If even one kind is unknown, no row of this work may be left.",
        hint: "`with db:` and `db.executemany(...)` inside it; `with` rolls the transaction back on an error by itself.",
      },
    ],
    mistakes: [
      "Building SQL from input with f-strings or concatenation.",
      "Trying to pass a table or column name as a parameter: it does not work, a list of allowed names is needed.",
      "Not noticing N+1 queries behind a convenient ORM.",
    ],
    quiz: [
      {
        q: "Why is the query `f\"... WHERE name = '{name}'\"` dangerous?",
        options: [
          "It is slow",
          "The user's input becomes part of the SQL code: SQL injection is possible",
          "f-strings do not work with SQLite",
        ],
        why: "A quote in the input closes the string in the query, and the attacker's code follows.",
      },
      {
        q: "What does `with db:` do in the sqlite3 module?",
        options: [
          "Opens a new connection",
          "Commits the transaction on success and rolls it back on an exception",
          "Closes the database",
        ],
        why: "The connection works as a transaction context manager; closing it is a separate step.",
      },
      {
        q: "What is the N+1 problem in an ORM?",
        options: [
          "One query for a list and then one more query for every item",
          "The ORM creates N+1 tables",
          "An error in id numbering",
        ],
        why: "Instead of one JOIN the application makes hundreds of small queries.",
      },
    ],
    layer:
      "Gather the agent's data layer into the module `db/repo.py`: functions for saving the check of a set, finding a pupil's works and the teacher's report, only with parameters and transactions, with injection tests.",
  },

  project: {
    title: "The data layer of the teacher's agent",
    goal: "Build the product's data layer: a schema with constraints, migrations, indexes for the reports, queries without injection and a tested backup.",
    blocks: [
      {
        title: "What the data layer includes",
        text: "The data layer is not one schema but a set of parts with clear places in the repository: migrations in `db/migrations/`, the migrator, query functions and the backup script. With it the agent remembers teachers, classes, sets of works and the errors found, and shows the history of every pupil.\n\nEach part rests on a lesson of the course: keys and normalisation on the schema, indexes on fast reports, transactions on saving the check of a set, parameters on a safe search.",
      },
      {
        title: "The migrator",
        text: "The migrator reads `PRAGMA user_version`, applies only the new migrations in order and raises the version after each one, in the same transaction. Running it again changes nothing: in the example both calls returned 3, and the table `works` got the column from the third migration.\n\nThe same migrator runs when the application starts and in CI on an empty database, so that the schema is always built from the migration files and never from manual edits.",
      },
      {
        title: "The teacher's main report",
        text: "The report “confirmed errors by class and kind” joins four tables and groups the result. For 7A it shows that arithmetic causes the most mistakes, 2 confirmed errors, so the class's next lesson should start with it.\n\nThis query needs indexes on `errors(work_id)` and `works(student_id)`, and in the application the parameter `class_name` instead of glued strings.",
      },
    ],
    predict: {
      question:
        "There are two migrations in all. How many are left to apply for a database at version 0, 1 and 2?",
      explain:
        "The migrator takes the tail of the list starting at the current version: 2, 1 and 0 migrations.",
    },
    practice: [
      {
        task: "Write `migrate(db)`: apply the migrations not applied yet in order, each in a transaction with a new `user_version`, and return the version. A second call must change nothing.",
        hint: "The slice `MIGRATIONS[version:]` and `enumerate(..., start=version + 1)`; inside, `executescript` with `BEGIN`, the script, `PRAGMA user_version` and `COMMIT`.",
      },
      {
        task: "Write `errors_report(db, class_name)`: a list of pairs (error kind, number of confirmed errors) for the class, from the most to the least frequent, with a parameter instead of glued strings.",
        hint: "Join `errors`, `works`, `students` and `classes`, filter with `WHERE c.name = ? AND e.confirmed = 1` and group by `e.kind`.",
      },
    ],
    mistakes: [
      "Changing the schema of the live database by hand at the console.",
      "Building a report without indexes and noticing it only on real data.",
      "Not checking a restore from the copy.",
    ],
    quiz: [
      {
        q: "The migrator was run twice in a row. What should happen the second time?",
        options: [
          "Every migration is applied again",
          "Nothing: the version is already the latest",
          "An error",
        ],
        why: "The migrator applies only the migrations with a number above user_version.",
      },
      {
        q: "Which index does the query “a pupil's works by date” need?",
        options: ["(submitted)", "(student_id, submitted)", "(score)"],
        why: "Equality on the pupil first, then the order by date: the leftmost prefix.",
      },
      {
        q: "What must a backup plan check?",
        options: [
          "That a restore really works",
          "That a copy is smaller than 1 MB",
          "That copies are made by hand",
        ],
        why: "A copy is worth only as much as the ability to restore from it.",
      },
    ],
    layer:
      "Build the data layer in the repository: migrations, the migrator, indexes, query functions with tests and a backup script with a restore check. Open a pull request and describe the schema, the indexes and the backup plan in it.",
  },

  web: {
    title: "Multi-tenancy: the data of many organisations in one database",
    goal: "Keep the data of different schools in one database so that no query ever sees someone else's rows.",
    blocks: [
      {
        title: "An organisation column in every table",
        text: "A SaaS serves many organisations from one database. The most common way is a **shared schema**: every table has a column `org_id`, and every query filters by the organisation of the signed-in user. The index starts with `org_id` so that the queries of one school do not read the data of the others: the plan shows `SEARCH … (org_id=?)`.\n\nA forgotten condition on `org_id` is a leak of one school's data into another. That is why the filter is put in one place, the data access layer, rather than written by hand in every query.",
      },
      {
        title: "Protection at the database level",
        text: "PostgreSQL can check the tenant itself: **Row Level Security**. The policy `USING (org_id = current_setting('app.org_id')::int)` hides other organisations' rows from any query, and the application sets the current organisation once per request.\n\nThere are other models too: a separate schema or a separate database per organisation. They isolate data more strongly but make migrations and reports across all clients harder.",
      },
    ],
    practice: [
      {
        task: "Print the topics and the number of works of organisation 2 only, sorted by topic.",
        hint: "Add `WHERE org_id = 2` before `GROUP BY`.",
      },
    ],
    mistakes: [
      "Forgetting `org_id` in one query and showing a school someone else's works.",
      "Building indexes without `org_id` at the start: a query of one school reads the data of all.",
    ],
    quiz: [
      {
        q: "What is the danger of a query without a condition on `org_id` in a multi-tenant database?",
        options: [
          "It shows the data of other organisations",
          "It runs slower",
          "It returns an error",
        ],
        why: "In a shared schema only this filter separates other organisations' rows.",
      },
      {
        q: "What does Row Level Security do in PostgreSQL?",
        options: [
          "Encrypts rows",
          "Applies a row access policy to every query",
          "Creates a copy of the table for each organisation",
        ],
        why: "The policy adds a condition to every query on the table.",
      },
    ],
    layer:
      "Add `org_id` to every table of the agent and a function of the data layer that fills in the user's organisation. Write a test: a teacher of one school does not see the works of another.",
  },

  ai: {
    title: "The model call log and vector search",
    goal: "Keep a log of model calls to calculate cost and quality, and understand how search by meaning works in pgvector.",
    blocks: [
      {
        title: "The call log",
        text: "Every model call is recorded: the set, the work, the role of the call and the number of tokens. The log gives the figures that matter most to the product: a set of 10 works takes 20 calls, two per work for the check and the explanation, and 12000 tokens. These numbers give the cost price of a subscription and show when a new prompt has become more expensive.\n\nThe log is not edited after the fact and is kept without unnecessary personal data: the model does not need the pupil's name.",
      },
      {
        title: "Vector search",
        text: "So that the agent can suggest teaching notes to the teacher by meaning, texts are turned into **embeddings**, vectors of numbers, and the nearest ones are searched for. The **pgvector** extension adds to PostgreSQL the type `vector`, distance operators (`<=>` is the cosine distance) and the HNSW index for fast approximate search.\n\nThe vector and the text are kept in one row, so a search by meaning can be combined with ordinary conditions: only notes on “fractions”, or only those of your own school.",
      },
    ],
    practice: [
      {
        task: "For set 1, calculate how many calls and tokens there are on average per work; name the columns `calls_per_work` and `tokens_per_work`.",
        hint: "Divide by `count(DISTINCT work_id)`; for a fractional result multiply `count(*)` by `1.0`.",
      },
    ],
    mistakes: [
      "Not recording the tokens of every call and not knowing what checking a set costs.",
      "Keeping pupils' names and texts in the log when they are not needed.",
    ],
    quiz: [
      {
        q: "How many model calls are there on average per work if a set of 10 works takes 20 of them?",
        options: ["10", "2", "20"],
        why: "20 calls for 10 works: two per work.",
      },
      {
        q: "What does pgvector add to PostgreSQL?",
        options: [
          "The type vector, distance operators and indexes for finding the nearest vectors",
          "Full-text search",
          "Column encryption",
        ],
        why: "Finding the nearest vectors is the basis of search by meaning.",
      },
    ],
    layer:
      "Add a table of model calls to the agent and the report “calls and tokens per set over the week”. Compare it with the target of 20 calls per set of 10 works.",
  },

  ml: {
    title: "Versions of datasets and models",
    goal: "Keep dataset versions immutable and know which data every model was trained on.",
    blocks: [
      {
        title: "A model remembers its data",
        text: "A model without a reference to its dataset cannot be reproduced: the training cannot be repeated and nobody can tell why the quality changed. That is why every model has a foreign key to a dataset version, and comparing models is an ordinary `JOIN`: the best accuracy, 0.9, came from the model on `steps-text` version 1.\n\nThe table of models also holds the training parameters and the metrics: then the report “which model on which data is better” takes one query.",
      },
      {
        title: "Versions are not overwritten",
        text: "New labelling is a new version, not an edit of the old one: the pair `(name, version)` is unique, and the attempt to write a second version 2 is rejected. Old versions stay while models refer to them.\n\nThe files themselves are kept in object storage or DVC, and the database keeps the metadata: the name, the version, the number of rows and a checksum.",
      },
    ],
    practice: [
      {
        task: "For every dataset print its latest version and the number of rows in it, in alphabetical order of names.",
        hint: "Compare the version with `(SELECT max(version) FROM datasets WHERE name = d.name)`.",
      },
    ],
    mistakes: [
      "Overwriting a dataset and losing the data a working model was trained on.",
      "Keeping models without a reference to the data version.",
    ],
    quiz: [
      {
        q: "Why does a model need a foreign key to a dataset version?",
        options: [
          "To speed up training",
          "To reproduce the training and compare models by their data",
          "To compress the dataset",
        ],
        why: "Without the reference nobody knows which data a metric was obtained on.",
      },
      {
        q: "What do you do when the labelling of a dataset has been corrected?",
        options: [
          "Create a new version",
          "Edit the rows of the old version",
          "Delete the old models",
        ],
        why: "The old version is needed by the models trained on it.",
      },
    ],
    layer:
      "Add tables of dataset and model versions to the agent and the report “model, data version, metric”. Forbid editing a version that a model refers to.",
  },

  mobile: {
    title: "A local SQLite database and sync",
    goal: "Keep the app's data on the phone in SQLite and sync changes with the server by version numbers.",
    blocks: [
      {
        title: "Changes since the last sync",
        text: "A teacher in the field works without a network, and the app keeps its data in a local SQLite database. To avoid downloading everything again, every row has a **version** number that grows with every change on the server. The phone remembers the last version it received and asks only for `WHERE version > ?`.\n\nDeleted rows are not erased but marked `deleted = 1`: otherwise the phone never learns that a note has to go.",
      },
      {
        title: "Merging without losses",
        text: "An incoming change is applied with one **UPSERT** command: `INSERT … ON CONFLICT(id) DO UPDATE … WHERE excluded.version > notes.version`. A new note is inserted, and an existing one changes its text only if the incoming version is newer. In the example the edit of note 1 is accepted, and the stale edit of note 2 from an old phone is dropped.\n\nThis is the “last version wins” strategy. Where nobody's changes may be lost, the history of edits is kept and the conflict is resolved together with the user.",
      },
    ],
    practice: [
      {
        task: "The phone sent changes of version 6: note 3 is restored with a new text and note 4 is new. Apply them so that note 3 is no longer deleted and the new one is added.",
        hint: "`ON CONFLICT(id) DO UPDATE SET text = excluded.text, version = excluded.version, deleted = 0`.",
      },
    ],
    mistakes: [
      "Deleting rows on the server without a mark: phones never remove them.",
      "Overwriting data with a stale version without checking the number.",
    ],
    quiz: [
      {
        q: "How does the phone get only the new changes?",
        options: [
          "It asks for the rows with a version above the last one received",
          "It downloads the whole database again",
          "It compares the texts of the notes",
        ],
        why: "The version number grows with every change on the server.",
      },
      {
        q: "Why does the UPSERT need the condition `WHERE excluded.version > notes.version`?",
        options: [
          "To speed up the insert",
          "So that a stale change does not overwrite a newer one",
          "To delete old rows",
        ],
        why: "Without the check, the change that arrives last wins instead of the newest one.",
      },
    ],
    layer:
      "Build a local table of works with versions in the mobile prototype and the sync “changes since version N”. Test the case where two phones without a network edit the same record.",
  },

  iot: {
    title: "Time series of readings",
    goal: "Store sensor readings, fold them by hour and smooth out noise with window functions.",
    blocks: [
      {
        title: "A table of readings and aggregates over time",
        text: "A sensor in the classroom sends the temperature every half hour. The key of the table is `(device, ts)`, the device and the time, so the readings of one sensor lie side by side and are quickly selected by a range. The teacher needs a summary, not raw points: `strftime('%H:00', ts)` drops the minutes, and `GROUP BY` calculates the hourly average.\n\nOver time raw readings are folded into hourly ones and deleted, or the table grows without limit.",
      },
      {
        title: "Smoothing with a window",
        text: "Single readings are noisy. A **moving average** is the average over several neighbouring points: `avg(value) OVER (ORDER BY ts ROWS BETWEEN 1 PRECEDING AND CURRENT ROW)` averages the current and the previous reading. In the example the jump from 23 to 25.5 degrees looks smoother after smoothing.\n\nFor big volumes there are special tools, such as TimescaleDB on top of PostgreSQL or ClickHouse, but the queries in them are the same: windows and aggregates over time.",
      },
    ],
    practice: [
      {
        task: "Find the hours when the temperature in a classroom rose above 25 degrees: the device, the hour and the maximum.",
        hint: "Add `HAVING max(value) > 25` after `GROUP BY`.",
      },
    ],
    mistakes: [
      "Storing time as text in different formats: ranges and sorting stop working.",
      "Building reports on raw points instead of hourly summaries.",
    ],
    quiz: [
      {
        q: "Why is the key of the readings table `(device, ts)`?",
        options: [
          "It is shorter",
          "The readings of one device lie side by side and are quickly selected by time",
          "The time is unique on its own",
        ],
        why: "The composite key orders the rows by device first and then by time.",
      },
      {
        q: "What does `avg(value) OVER (ORDER BY ts ROWS BETWEEN 1 PRECEDING AND CURRENT ROW)` calculate?",
        options: [
          "A moving average over the current and the previous point",
          "The average over the whole table",
          "The maximum per hour",
        ],
        why: "A window of two neighbouring rows smooths out the jumps.",
      },
    ],
    layer:
      "Add a table of sensor readings to the product and a screen “classroom climate by hour”. Fold readings older than a week into hourly ones.",
  },

  fintech: {
    title: "The journal of entries: double-entry bookkeeping",
    goal: "Keep money as a journal of immutable double-entry records and check that every transaction balances.",
    blocks: [
      {
        title: "Double entry",
        text: "A balance is not kept as one number changed with `UPDATE`: it is calculated from the **journal of entries**. Every transaction has at least two rows, a debit of one account and a credit of another, and their sum is zero. A school's subscription of 25 000 ₸ is +25 000 on the school's account and −25 000 on the revenue account.\n\nAmounts are kept in whole tiyn, not in fractional tenge: division and rounding must not lose any tiyn. The balance of an account is `sum(amount)`; in the example, after a refund of 3 000 ₸, the school's account holds 22 000 ₸.",
      },
      {
        title: "History does not change",
        text: "An entry cannot be corrected or deleted: the trigger `BEFORE UPDATE` rejects any edit. A mistake is fixed with a new **reversing** transaction with opposite amounts, so that the journal shows both the mistake and the fix.\n\nIn the example transaction 4 cancelled the subscription, and the sum of all rows of transactions 1, 2 and 4 is zero. Transaction 3 is not in the selection: it has a mistake that you will come back to in the task.",
      },
    ],
    practice: [
      {
        task: "Find the transactions that do not balance: the transaction number and the sum of its entries when it is not zero.",
        hint: "`GROUP BY txn` and `HAVING sum(amount) <> 0`.",
      },
    ],
    mistakes: [
      "Keeping a balance in one field and changing it with `UPDATE` without a journal.",
      "Keeping money in `REAL`: 0.1 + 0.2 is not 0.3.",
    ],
    quiz: [
      {
        q: "What is the sum of the entries of one balanced transaction?",
        options: ["Zero", "The amount of the payment", "The account balance"],
        why: "The debit and the credit are equal in size and opposite in sign.",
      },
      {
        q: "How do you fix a wrong entry?",
        options: [
          "Change the amount with UPDATE",
          "Add a reversing transaction with opposite amounts",
          "Delete the row",
        ],
        why: "The journal is immutable: a fix is a new record, and the history is kept.",
      },
    ],
    layer:
      "If the product takes payments, keep money as a journal of entries: school subscriptions, refunds, fees. Add a daily check that every transaction balances.",
  },
};
