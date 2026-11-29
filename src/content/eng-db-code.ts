// The course "Databases and SQL" of Proto AI Engineering: the structure and the code of its lessons,
// shared by all languages. Core lessons follow the weeks of the discipline's plan (eng-course-2.ts),
// one lesson a week. SQL runs in SQLite in the browser (src/lib/sql-runner.ts): every run starts from
// the lesson's database, most often SCHOOL, the data of the maths teacher's agent. Lessons 14, 15 and
// the project lesson are Python with the sqlite3 module. Every example, prediction, Parsons puzzle and
// reference solution was run in Python 3.12 with SQLite 3.49 before publishing; checks are boolean
// expressions, one per line (see sql-runner.ts for the names an SQL check can use).
import { py, sql } from "./eng-code-util";
import type { EngLessonPlan } from "./eng-lessons";

// The teacher's agent: two teachers, three classes, eight pupils, a set of ten works and the
// errors the agent found in them. Sessions are the measured marking time (43 → 26 minutes).
export const SCHOOL = sql`
  CREATE TABLE teachers (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
  );
  CREATE TABLE classes (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    teacher_id INTEGER NOT NULL REFERENCES teachers(id)
  );
  CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    class_id INTEGER NOT NULL REFERENCES classes(id)
  );
  CREATE TABLE works (
    id INTEGER PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id),
    topic TEXT NOT NULL,
    submitted TEXT NOT NULL,
    score INTEGER CHECK (score BETWEEN 2 AND 5)
  );
  CREATE TABLE errors (
    id INTEGER PRIMARY KEY,
    work_id INTEGER NOT NULL REFERENCES works(id),
    step INTEGER NOT NULL CHECK (step > 0),
    kind TEXT NOT NULL,
    confirmed INTEGER NOT NULL DEFAULT 0 CHECK (confirmed IN (0, 1))
  );
  CREATE TABLE sessions (
    id INTEGER PRIMARY KEY,
    teacher_id INTEGER NOT NULL REFERENCES teachers(id),
    day TEXT NOT NULL,
    works INTEGER NOT NULL,
    minutes INTEGER NOT NULL,
    calls INTEGER NOT NULL DEFAULT 0
  );
  INSERT INTO teachers VALUES (1, 'Saule'), (2, 'Marat');
  INSERT INTO classes VALUES (1, '7A', 1), (2, '7B', 1), (3, '8A', 2);
  INSERT INTO students VALUES
    (1, 'Aruzhan', 1), (2, 'Daniyar', 1), (3, 'Miras', 1),
    (4, 'Zhansaya', 2), (5, 'Timur', 2),
    (6, 'Aigerim', 3), (7, 'Ilyas', 3), (8, 'Sofia', 3);
  INSERT INTO works VALUES
    (1, 1, 'fractions', '2026-10-05', 5),
    (2, 2, 'fractions', '2026-10-05', 3),
    (3, 3, 'fractions', '2026-10-05', 4),
    (4, 4, 'fractions', '2026-10-06', 2),
    (5, 5, 'fractions', '2026-10-06', NULL),
    (6, 1, 'equations', '2026-10-12', 4),
    (7, 2, 'equations', '2026-10-12', 2),
    (8, 4, 'equations', '2026-10-13', 3),
    (9, 6, 'equations', '2026-10-14', 5),
    (10, 7, 'equations', '2026-10-14', 3);
  INSERT INTO errors VALUES
    (1, 2, 2, 'fractions', 1),
    (2, 2, 4, 'arithmetic', 1),
    (3, 3, 3, 'arithmetic', 1),
    (4, 4, 1, 'fractions', 1),
    (5, 4, 3, 'fractions', 0),
    (6, 4, 5, 'arithmetic', 1),
    (7, 7, 2, 'sign', 1),
    (8, 7, 3, 'transfer', 1),
    (9, 8, 2, 'sign', 0),
    (10, 10, 4, 'transfer', 1);
  INSERT INTO sessions VALUES
    (1, 1, '2026-10-05', 10, 43, 0),
    (2, 1, '2026-10-12', 10, 26, 20);
`;

// Lesson 2: the paper journal typed into one wide table.
const JOURNAL = sql`
  CREATE TABLE journal (
    student TEXT,
    class TEXT,
    teacher TEXT,
    topic TEXT,
    score INTEGER,
    errors TEXT
  );
  INSERT INTO journal VALUES
    ('Aruzhan', '7A', 'Saule', 'fractions', 5, ''),
    ('Daniyar', '7A', 'Saule', 'fractions', 3, 'fractions,arithmetic'),
    ('Zhansaya', '7B', 'Saule', 'fractions', 2, 'fractions,fractions,arithmetic'),
    ('Daniyar', '7A', 'Saule', 'equations', 2, 'sign,transfer');
`;

// Lessons 10–12: bonus points of pupils.
const POINTS = sql`
  CREATE TABLE points (
    student_id INTEGER PRIMARY KEY,
    balance INTEGER NOT NULL CHECK (balance >= 0)
  );
  INSERT INTO points VALUES (1, 10), (2, 3), (3, 7);
`;

const MARKS = sql`
  CREATE TABLE marks (
    work_id INTEGER PRIMARY KEY,
    score INTEGER,
    version INTEGER NOT NULL DEFAULT 1
  );
`;

// Lesson 12: the agent's queue of works to check.
const QUEUE = sql`
  CREATE TABLE queue (
    id INTEGER PRIMARY KEY,
    work_id INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'checking', 'done')),
    worker TEXT
  );
  INSERT INTO queue (work_id) VALUES (1), (2), (3), (4);
`;

// Track lessons.
const TENANTS = sql`
  CREATE TABLE orgs (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
  CREATE TABLE works (
    id INTEGER PRIMARY KEY,
    org_id INTEGER NOT NULL REFERENCES orgs(id),
    topic TEXT NOT NULL,
    score INTEGER
  );
  CREATE INDEX works_org_topic ON works(org_id, topic);
  INSERT INTO orgs VALUES (1, 'School 12'), (2, 'Lyceum 3');
  INSERT INTO works (org_id, topic, score) VALUES
    (1, 'fractions', 5), (1, 'fractions', 3), (1, 'equations', 4),
    (2, 'fractions', 2), (2, 'equations', 5), (2, 'equations', 3);
`;

const CALLS = sql`
  CREATE TABLE calls (
    id INTEGER PRIMARY KEY,
    set_id INTEGER NOT NULL,
    work_id INTEGER NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('check', 'explain')),
    tokens INTEGER NOT NULL
  );
  WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 10)
  INSERT INTO calls (set_id, work_id, role, tokens)
  SELECT 1, i, 'check', 900 FROM n
  UNION ALL
  SELECT 1, i, 'explain', 300 FROM n;
`;

const DATASETS = sql`
  CREATE TABLE datasets (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    version INTEGER NOT NULL,
    rows INTEGER NOT NULL,
    UNIQUE (name, version)
  );
  CREATE TABLE models (
    id INTEGER PRIMARY KEY,
    dataset_id INTEGER NOT NULL REFERENCES datasets(id),
    accuracy REAL NOT NULL
  );
  INSERT INTO datasets VALUES
    (1, 'error-photos', 1, 800), (2, 'error-photos', 2, 1200),
    (3, 'steps-text', 1, 5000), (4, 'error-photos', 3, 1500),
    (5, 'steps-text', 2, 6200);
  INSERT INTO models VALUES (1, 1, 0.81), (2, 2, 0.86), (3, 4, 0.84), (4, 3, 0.9);
`;

const NOTES = sql`
  CREATE TABLE notes (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    version INTEGER NOT NULL,
    deleted INTEGER NOT NULL DEFAULT 0
  );
  INSERT INTO notes VALUES
    (1, 'Repeat fractions with Daniyar', 3, 0),
    (2, 'Call Zhansaya''s parents', 5, 0),
    (3, 'Old reminder', 2, 1);
`;

const READINGS = sql`
  CREATE TABLE readings (
    device TEXT NOT NULL,
    ts TEXT NOT NULL,
    value REAL NOT NULL,
    PRIMARY KEY (device, ts)
  );
  INSERT INTO readings VALUES
    ('class-7A', '2026-10-05 09:05', 21.5), ('class-7A', '2026-10-05 09:35', 23.0),
    ('class-7A', '2026-10-05 10:05', 25.5), ('class-7A', '2026-10-05 10:35', 26.0),
    ('class-8A', '2026-10-05 09:10', 19.0), ('class-8A', '2026-10-05 10:10', 20.5);
`;

// Amounts are in tiyn: + debit, − credit; a balanced transaction sums to zero.
const LEDGER = sql`
  CREATE TABLE entries (
    id INTEGER PRIMARY KEY,
    txn INTEGER NOT NULL,
    account TEXT NOT NULL,
    amount INTEGER NOT NULL
  );
  CREATE TRIGGER entries_append_only BEFORE UPDATE ON entries
  BEGIN
    SELECT RAISE(ABORT, 'the ledger is append-only');
  END;
  INSERT INTO entries (txn, account, amount) VALUES
    (1, 'school-12', 2500000), (1, 'revenue', -2500000),
    (2, 'revenue', 300000), (2, 'school-12', -300000),
    (3, 'school-12', 2500000), (3, 'revenue', -2000000);
`;

export const dbLessons: readonly EngLessonPlan[] = [
  // ── Topic 1: the relational model and normalisation ───────────────────────────────────────
  {
    id: "relational",
    kind: "core",
    topic: 0,
    week: 1,
    minutes: 40,
    ai: 2,
    sql: "",
    examples: [
      {
        lang: "sql",
        code: sql`
          CREATE TABLE students (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL
          );
          INSERT INTO students (name) VALUES ('Aruzhan'), ('Daniyar'), ('Miras');
          SELECT id, name FROM students;
        `,
      },
      {
        lang: "sql",
        fails: true,
        code: sql`
          CREATE TABLE classes (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL UNIQUE
          );
          CREATE TABLE students (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            class_id INTEGER NOT NULL REFERENCES classes(id)
          );
          INSERT INTO classes VALUES (1, '7A'), (2, '7B');
          INSERT INTO students VALUES (1, 'Aruzhan', 1), (2, 'Zhansaya', 2);
          INSERT INTO students VALUES (3, 'Timur', 5);   -- there is no class 5
          SELECT students.name, classes.name AS class
          FROM students JOIN classes ON classes.id = students.class_id;
        `,
      },
      {
        lang: "sql",
        code: sql`
          CREATE TABLE teachers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
          CREATE TABLE classes (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
          CREATE TABLE teaching (
            teacher_id INTEGER NOT NULL REFERENCES teachers(id),
            class_id INTEGER NOT NULL REFERENCES classes(id),
            subject TEXT NOT NULL,
            PRIMARY KEY (teacher_id, class_id, subject)
          );
          INSERT INTO teachers VALUES (1, 'Saule'), (2, 'Marat');
          INSERT INTO classes VALUES (1, '7A'), (2, '8A');
          INSERT INTO teaching VALUES (1, 1, 'algebra'), (1, 2, 'algebra'), (2, 1, 'geometry');
          SELECT t.name, c.name AS class, teaching.subject
          FROM teaching
          JOIN teachers AS t ON t.id = teaching.teacher_id
          JOIN classes AS c ON c.id = teaching.class_id
          ORDER BY t.name, class;
        `,
      },
    ],
    predict: {
      code: sql`
        CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT);
        INSERT INTO t (name) VALUES ('Aruzhan'), ('Daniyar');
        INSERT INTO t (id, name) VALUES (10, 'Miras');
        INSERT INTO t (name) VALUES ('Timur');
        SELECT id, name FROM t;
      `,
      output: "1 | Aruzhan\n2 | Daniyar\n10 | Miras\n11 | Timur",
    },
    parsons: [
      "CREATE TABLE classes (id INTEGER PRIMARY KEY, name TEXT NOT NULL);",
      "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, class_id INTEGER REFERENCES classes(id));",
      "INSERT INTO classes VALUES (1, '7A');",
      "INSERT INTO students VALUES (1, 'Aruzhan', 1);",
      "SELECT students.name, classes.name FROM students JOIN classes ON classes.id = students.class_id;",
    ],
    practice: [
      {
        starter: sql`
          CREATE TABLE teachers (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL
          );
          -- CREATE TABLE classes (...);
          -- INSERT INTO teachers ...;
          -- INSERT INTO classes ...;
        `,
        solution: sql`
          CREATE TABLE teachers (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL
          );
          CREATE TABLE classes (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            teacher_id INTEGER NOT NULL REFERENCES teachers(id)
          );
          INSERT INTO teachers VALUES (1, 'Saule');
          INSERT INTO classes VALUES (1, '7A', 1);
        `,
        check: py`
          db.execute("SELECT name FROM teachers WHERE id = 1").fetchone() == ("Saule",)
          db.execute("SELECT name, teacher_id FROM classes").fetchall() == [("7A", 1)]
          [fk[2] for fk in db.execute("PRAGMA foreign_key_list(classes)")] == ["teachers"]
        `,
      },
      {
        setup: sql`
          CREATE TABLE teachers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
          CREATE TABLE classes (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
          INSERT INTO teachers VALUES (1, 'Saule'), (2, 'Marat');
          INSERT INTO classes VALUES (1, '7A'), (2, '8A');
        `,
        starter: sql`
          -- CREATE TABLE teaching (...);
          -- INSERT INTO teaching VALUES ...;
        `,
        solution: sql`
          CREATE TABLE teaching (
            teacher_id INTEGER NOT NULL REFERENCES teachers(id),
            class_id INTEGER NOT NULL REFERENCES classes(id),
            subject TEXT NOT NULL,
            PRIMARY KEY (teacher_id, class_id, subject)
          );
          INSERT INTO teaching VALUES (1, 1, 'algebra'), (1, 2, 'algebra'), (2, 1, 'geometry');
        `,
        check: py`
          db.execute("SELECT count(*) FROM teaching").fetchone()[0] == 3
          sorted(c[1] for c in db.execute("PRAGMA table_info(teaching)") if c[5]) == ["class_id", "subject", "teacher_id"]
          raises(sqlite3.IntegrityError, db.execute, "INSERT INTO teaching VALUES (1, 1, 'algebra')")
          raises(sqlite3.IntegrityError, db.execute, "INSERT INTO teaching VALUES (3, 1, 'algebra')")
        `,
      },
    ],
    quiz: [0, 1, 2],
  },
  {
    id: "normal-forms",
    kind: "core",
    topic: 0,
    week: 2,
    minutes: 45,
    ai: 2,
    sql: JOURNAL,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT student, class, teacher FROM journal;
          UPDATE journal SET teacher = 'Saule A.' WHERE student = 'Aruzhan';
          SELECT DISTINCT class, teacher FROM journal ORDER BY class, teacher;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT student, topic FROM journal WHERE errors LIKE '%fractions%';
          CREATE TABLE work_errors (student TEXT, topic TEXT, kind TEXT);
          INSERT INTO work_errors VALUES
            ('Daniyar', 'fractions', 'fractions'), ('Daniyar', 'fractions', 'arithmetic'),
            ('Zhansaya', 'fractions', 'fractions'), ('Zhansaya', 'fractions', 'fractions'),
            ('Zhansaya', 'fractions', 'arithmetic'),
            ('Daniyar', 'equations', 'sign'), ('Daniyar', 'equations', 'transfer');
          SELECT kind, count(*) AS errors
          FROM work_errors
          GROUP BY kind
          ORDER BY errors DESC, kind;
        `,
      },
      {
        lang: "sql",
        code: sql`
          CREATE TABLE classes (name TEXT PRIMARY KEY, teacher TEXT NOT NULL);
          CREATE TABLE students (name TEXT PRIMARY KEY, class TEXT NOT NULL REFERENCES classes(name));
          CREATE TABLE works (
            student TEXT NOT NULL REFERENCES students(name),
            topic TEXT NOT NULL,
            score INTEGER,
            PRIMARY KEY (student, topic)
          );
          INSERT INTO classes SELECT DISTINCT class, teacher FROM journal;
          INSERT INTO students SELECT DISTINCT student, class FROM journal;
          INSERT INTO works SELECT student, topic, score FROM journal;
          SELECT * FROM classes;
          SELECT count(*) AS students, (SELECT count(*) FROM works) AS works FROM students;
        `,
      },
    ],
    predict: {
      code: sql`
        UPDATE journal SET teacher = 'Saule A.' WHERE topic = 'equations';
        SELECT count(DISTINCT teacher) FROM journal WHERE class = '7A';
      `,
      output: "2",
    },
    parsons: [
      "CREATE TABLE classes (name TEXT PRIMARY KEY, teacher TEXT NOT NULL);",
      "CREATE TABLE students (name TEXT PRIMARY KEY, class TEXT REFERENCES classes(name));",
      "INSERT INTO classes SELECT DISTINCT class, teacher FROM journal;",
      "INSERT INTO students SELECT DISTINCT student, class FROM journal;",
      "SELECT s.name, c.teacher FROM students AS s JOIN classes AS c ON c.name = s.class;",
    ],
    practice: [
      {
        starter: sql`
          CREATE TABLE work_errors (student TEXT, topic TEXT, kind TEXT);
          INSERT INTO work_errors VALUES ('Daniyar', 'fractions', 'fractions');
          -- the other six errors from journal.errors, one row each
        `,
        solution: sql`
          CREATE TABLE work_errors (student TEXT, topic TEXT, kind TEXT);
          INSERT INTO work_errors VALUES
            ('Daniyar', 'fractions', 'fractions'),
            ('Daniyar', 'fractions', 'arithmetic'),
            ('Zhansaya', 'fractions', 'fractions'),
            ('Zhansaya', 'fractions', 'fractions'),
            ('Zhansaya', 'fractions', 'arithmetic'),
            ('Daniyar', 'equations', 'sign'),
            ('Daniyar', 'equations', 'transfer');
        `,
        check: py`
          db.execute("SELECT count(*) FROM work_errors").fetchone()[0] == 7
          db.execute("SELECT kind, count(*) FROM work_errors GROUP BY kind ORDER BY kind").fetchall() == [("arithmetic", 2), ("fractions", 3), ("sign", 1), ("transfer", 1)]
          db.execute("SELECT count(*) FROM work_errors WHERE student = 'Zhansaya'").fetchone()[0] == 3
        `,
      },
      {
        starter: sql`
          -- CREATE TABLE classes (...);
          -- CREATE TABLE students (...);
          -- INSERT INTO classes SELECT DISTINCT ...;
          -- INSERT INTO students SELECT DISTINCT ...;
          -- UPDATE classes ...;
        `,
        solution: sql`
          CREATE TABLE classes (name TEXT PRIMARY KEY, teacher TEXT NOT NULL);
          CREATE TABLE students (name TEXT PRIMARY KEY, class TEXT NOT NULL REFERENCES classes(name));
          INSERT INTO classes SELECT DISTINCT class, teacher FROM journal;
          INSERT INTO students SELECT DISTINCT student, class FROM journal;
          UPDATE classes SET teacher = 'Marat' WHERE name = '7B';
        `,
        check: py`
          db.execute("SELECT name, teacher FROM classes ORDER BY name").fetchall() == [("7A", "Saule"), ("7B", "Marat")]
          db.execute("SELECT name, class FROM students ORDER BY name").fetchall() == [("Aruzhan", "7A"), ("Daniyar", "7A"), ("Zhansaya", "7B")]
        `,
      },
    ],
    quiz: [0, 1, 1],
  },
  {
    id: "constraints",
    kind: "core",
    topic: 0,
    week: 3,
    minutes: 40,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        fails: true,
        code: sql`
          INSERT INTO works (student_id, topic, submitted, score)
          VALUES (1, 'fractions', '2026-10-20', 6);
          INSERT INTO classes (name, teacher_id) VALUES ('7A', 2);
          INSERT INTO students (name, class_id) VALUES (NULL, 1);
          SELECT count(*) AS works FROM works;
        `,
      },
      {
        lang: "sql",
        fails: true,
        code: sql`
          INSERT INTO errors (work_id, step, kind) VALUES (99, 1, 'sign');
          DELETE FROM students WHERE id = 1;
          SELECT count(*) AS students FROM students;
        `,
      },
      {
        lang: "sql",
        code: sql`
          CREATE TABLE comments (
            id INTEGER PRIMARY KEY,
            error_id INTEGER NOT NULL REFERENCES errors(id) ON DELETE CASCADE,
            text TEXT NOT NULL CHECK (length(text) > 0)
          );
          INSERT INTO comments (error_id, text)
          VALUES (1, 'See step 2'), (1, 'A typical fractions mistake');
          SELECT count(*) AS comments FROM comments;
          DELETE FROM errors WHERE id = 1;
          SELECT count(*) AS comments FROM comments;
        `,
      },
    ],
    predict: {
      code: sql`
        INSERT OR IGNORE INTO classes (name, teacher_id) VALUES ('9A', 1);
        INSERT OR IGNORE INTO classes (name, teacher_id) VALUES ('9A', 2);
        INSERT OR IGNORE INTO classes (name, teacher_id) VALUES ('9B', 2);
        SELECT name, teacher_id FROM classes WHERE name LIKE '9%';
      `,
      output: "9A | 1\n9B | 2",
    },
    parsons: [
      "CREATE TABLE grades (",
      "  work_id INTEGER PRIMARY KEY REFERENCES works(id),",
      "  score INTEGER NOT NULL CHECK (score BETWEEN 2 AND 5),",
      "  graded_on TEXT NOT NULL DEFAULT '2026-10-20'",
      ");",
      "INSERT INTO grades (work_id, score) VALUES (5, 4);",
      "SELECT work_id, score, graded_on FROM grades;",
    ],
    practice: [
      {
        starter: sql`
          CREATE TABLE checks (
            id INTEGER PRIMARY KEY,
            work_id INTEGER,
            minutes INTEGER,
            verdict TEXT
          );
          INSERT INTO checks (work_id, minutes, verdict) VALUES (1, 3, 'ok');
        `,
        solution: sql`
          CREATE TABLE checks (
            id INTEGER PRIMARY KEY,
            work_id INTEGER NOT NULL REFERENCES works(id),
            minutes INTEGER NOT NULL CHECK (minutes > 0),
            verdict TEXT NOT NULL CHECK (verdict IN ('ok', 'errors'))
          );
          INSERT INTO checks (work_id, minutes, verdict) VALUES (1, 3, 'ok');
        `,
        check: py`
          raises(sqlite3.IntegrityError, db.execute, "INSERT INTO checks (work_id, minutes, verdict) VALUES (1, 0, 'ok')")
          raises(sqlite3.IntegrityError, db.execute, "INSERT INTO checks (work_id, minutes, verdict) VALUES (1, 3, 'maybe')")
          raises(sqlite3.IntegrityError, db.execute, "INSERT INTO checks (work_id, minutes, verdict) VALUES (99, 3, 'ok')")
          db.execute("SELECT count(*) FROM checks").fetchone()[0] == 1
        `,
      },
      {
        starter: sql`
          CREATE TABLE comments (
            id INTEGER PRIMARY KEY,
            error_id INTEGER NOT NULL REFERENCES errors(id),
            text TEXT NOT NULL
          );
          INSERT INTO comments (error_id, text) VALUES (5, 'Check the common denominator');
          INSERT INTO comments (error_id, text) VALUES (5, 'Not confirmed by the teacher yet');
          DELETE FROM errors WHERE id = 5;
        `,
        solution: sql`
          CREATE TABLE comments (
            id INTEGER PRIMARY KEY,
            error_id INTEGER NOT NULL REFERENCES errors(id) ON DELETE CASCADE,
            text TEXT NOT NULL
          );
          INSERT INTO comments (error_id, text) VALUES (5, 'Check the common denominator');
          INSERT INTO comments (error_id, text) VALUES (5, 'Not confirmed by the teacher yet');
          DELETE FROM errors WHERE id = 5;
        `,
        check: py`
          db.execute("SELECT count(*) FROM errors WHERE id = 5").fetchone()[0] == 0
          db.execute("SELECT count(*) FROM comments").fetchone()[0] == 0
          [fk[6] for fk in db.execute("PRAGMA foreign_key_list(comments)")] == ["CASCADE"]
        `,
      },
    ],
    quiz: [1, 0, 1],
  },

  // ── Topic 2: SQL — selection, joins, aggregates ───────────────────────────────────────────
  {
    id: "select",
    kind: "core",
    topic: 1,
    week: 4,
    minutes: 40,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT id, student_id, score
          FROM works
          WHERE topic = 'fractions' AND score >= 4;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT name, class_id
          FROM students
          ORDER BY class_id DESC, name
          LIMIT 4;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT id, score FROM works WHERE score = NULL;
          SELECT id, score FROM works WHERE score IS NULL;
          SELECT id, COALESCE(score, 'not graded') AS score FROM works WHERE student_id = 5;
        `,
      },
    ],
    predict: {
      code: sql`
        SELECT count(*) FROM works WHERE score < 3;
        SELECT count(*) FROM works WHERE NOT (score < 3);
      `,
      output: "2\n7",
    },
    parsons: [
      "SELECT name",
      "FROM students",
      "WHERE class_id IN (1, 2)",
      "  AND name LIKE '%a%'",
      "ORDER BY name;",
    ],
    practice: [
      {
        starter: sql`
          SELECT id, student_id, score
          FROM works;
        `,
        solution: sql`
          SELECT id, student_id, score
          FROM works
          WHERE topic = 'equations' AND score IN (2, 3)
          ORDER BY score, id;
        `,
        check: py`
          ROWS == [(7, 2, 2), (8, 4, 3), (10, 7, 3)]
        `,
      },
      {
        starter: sql`
          SELECT id, score
          FROM works
          WHERE student_id IN (1, 5)
          ORDER BY id;
        `,
        solution: sql`
          SELECT id, COALESCE(score, 0) AS score
          FROM works
          WHERE student_id IN (1, 5)
          ORDER BY id;
        `,
        check: py`
          ROWS == [(1, 5), (5, 0), (6, 4)]
        `,
      },
    ],
    quiz: [1, 0, 1],
  },
  {
    id: "joins",
    kind: "core",
    topic: 1,
    week: 5,
    minutes: 45,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT s.name, c.name AS class
          FROM students AS s
          JOIN classes AS c ON c.id = s.class_id
          WHERE c.name = '7B'
          ORDER BY s.name;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT s.name, w.id AS work
          FROM students AS s
          LEFT JOIN works AS w ON w.student_id = s.id
          WHERE w.id IS NULL;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT s.name, f.score AS fractions, q.score AS equations
          FROM works AS f
          JOIN works AS q ON q.student_id = f.student_id AND q.topic = 'equations'
          JOIN students AS s ON s.id = f.student_id
          WHERE f.topic = 'fractions'
          ORDER BY s.name;
        `,
      },
    ],
    predict: {
      code: sql`
        SELECT count(*) FROM students JOIN works ON works.student_id = students.id;
        SELECT count(*) FROM students LEFT JOIN works ON works.student_id = students.id;
      `,
      output: "10\n11",
    },
    parsons: [
      "SELECT s.name, e.step, e.kind",
      "FROM errors AS e",
      "JOIN works AS w ON w.id = e.work_id",
      "JOIN students AS s ON s.id = w.student_id",
      "WHERE w.topic = 'fractions'",
      "ORDER BY s.name, e.step;",
    ],
    practice: [
      {
        starter: sql`
          SELECT s.name, w.topic, e.step, e.kind
          FROM errors AS e
          JOIN works AS w ON w.id = e.work_id
          JOIN students AS s ON s.id = w.student_id
          ORDER BY s.name, w.topic, e.step;
        `,
        solution: sql`
          SELECT s.name, w.topic, e.step, e.kind
          FROM errors AS e
          JOIN works AS w ON w.id = e.work_id
          JOIN students AS s ON s.id = w.student_id
          JOIN classes AS c ON c.id = s.class_id
          WHERE c.name = '7A'
          ORDER BY s.name, w.topic, e.step;
        `,
        check: py`
          ROWS == [("Daniyar", "equations", 2, "sign"), ("Daniyar", "equations", 3, "transfer"), ("Daniyar", "fractions", 2, "fractions"), ("Daniyar", "fractions", 4, "arithmetic"), ("Miras", "fractions", 3, "arithmetic")]
        `,
      },
      {
        starter: sql`
          SELECT s.name
          FROM students AS s
          LEFT JOIN works AS w ON w.student_id = s.id
          WHERE w.topic = 'equations' AND w.id IS NULL
          ORDER BY s.name;
        `,
        solution: sql`
          SELECT s.name
          FROM students AS s
          LEFT JOIN works AS w ON w.student_id = s.id AND w.topic = 'equations'
          WHERE w.id IS NULL
          ORDER BY s.name;
        `,
        check: py`
          ROWS == [("Miras",), ("Sofia",), ("Timur",)]
        `,
      },
    ],
    quiz: [2, 0, 1],
  },
  {
    id: "aggregates",
    kind: "core",
    topic: 1,
    week: 6,
    minutes: 45,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT count(*) AS works,
                 count(score) AS graded,
                 round(avg(score), 2) AS average,
                 min(score) AS worst,
                 max(score) AS best
          FROM works;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT kind, count(*) AS errors, sum(confirmed) AS confirmed
          FROM errors
          GROUP BY kind
          HAVING count(*) >= 3
          ORDER BY errors DESC, kind;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT c.name AS class, s.name, count(e.id) AS errors,
                 rank() OVER (PARTITION BY c.name ORDER BY count(e.id) DESC) AS place
          FROM students AS s
          JOIN classes AS c ON c.id = s.class_id
          LEFT JOIN works AS w ON w.student_id = s.id
          LEFT JOIN errors AS e ON e.work_id = w.id
          GROUP BY c.name, s.id, s.name
          ORDER BY class, place, s.name;
        `,
      },
    ],
    predict: {
      code: sql`
        SELECT topic, count(*), count(score)
        FROM works
        GROUP BY topic
        ORDER BY topic;
      `,
      output: "equations | 5 | 5\nfractions | 5 | 4",
    },
    parsons: [
      "SELECT w.topic, count(e.id) AS errors",
      "FROM works AS w",
      "LEFT JOIN errors AS e ON e.work_id = w.id",
      "GROUP BY w.topic",
      "HAVING count(e.id) > 4",
      "ORDER BY errors DESC;",
    ],
    practice: [
      {
        starter: sql`
          SELECT c.name AS class, avg(w.score) AS average
          FROM works AS w
          JOIN students AS s ON s.id = w.student_id
          JOIN classes AS c ON c.id = s.class_id;
        `,
        solution: sql`
          SELECT c.name AS class, round(avg(w.score), 2) AS average
          FROM works AS w
          JOIN students AS s ON s.id = w.student_id
          JOIN classes AS c ON c.id = s.class_id
          GROUP BY c.name
          ORDER BY c.name;
        `,
        check: py`
          ROWS == [("7A", 3.6), ("7B", 2.5), ("8A", 4.0)]
        `,
      },
      {
        starter: sql`
          SELECT kind, count(*) AS errors
          FROM errors
          GROUP BY kind
          ORDER BY kind;
        `,
        solution: sql`
          SELECT kind,
                 count(*) AS errors,
                 round(100.0 * count(*) / sum(count(*)) OVER (), 1) AS percent
          FROM errors
          GROUP BY kind
          ORDER BY kind;
        `,
        check: py`
          ROWS == [("arithmetic", 3, 30.0), ("fractions", 3, 30.0), ("sign", 2, 20.0), ("transfer", 2, 20.0)]
          "OVER" in SQL.upper()
        `,
      },
    ],
    quiz: [1, 1, 1],
  },

  // ── Topic 3: indexes and query plans ──────────────────────────────────────────────────────
  {
    id: "storage",
    kind: "core",
    topic: 2,
    week: 7,
    minutes: 40,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          CREATE TABLE big (id INTEGER PRIMARY KEY, student_id INTEGER, note TEXT);
          WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 20000)
          INSERT INTO big SELECT i, i % 8 + 1, 'work number ' || i FROM n;
          SELECT count(*) AS rows FROM big;
          PRAGMA page_size;
          PRAGMA page_count;
        `,
      },
      {
        lang: "sql",
        code: sql`
          EXPLAIN QUERY PLAN SELECT * FROM works WHERE id = 7;
          EXPLAIN QUERY PLAN SELECT * FROM works WHERE topic = 'fractions';
        `,
      },
      {
        code: py`
          import math

          fanout = 200  # keys that fit into one page of the tree
          for rows in (10_000, 1_000_000, 100_000_000):
              levels = math.ceil(math.log(rows, fanout))
              print(f"{rows:>11,} rows: {levels} page reads to find one")
        `,
      },
    ],
    predict: {
      code: sql`
        CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT);
        INSERT INTO t VALUES (30, 'c'), (10, 'a'), (20, 'b');
        SELECT name FROM t;
      `,
      output: "a\nb\nc",
    },
    parsons: [
      "WITH RECURSIVE n(i) AS (",
      "  SELECT 1",
      "  UNION ALL",
      "  SELECT i + 1 FROM n WHERE i < 5",
      ")",
      "SELECT i, i * i AS square FROM n;",
    ],
    practice: [
      {
        starter: sql`
          CREATE TABLE big (id INTEGER PRIMARY KEY, student_id INTEGER, note TEXT);
          -- WITH RECURSIVE ... INSERT INTO big SELECT ...;
          SELECT count(*) FROM big WHERE student_id = 3;
        `,
        solution: sql`
          CREATE TABLE big (id INTEGER PRIMARY KEY, student_id INTEGER, note TEXT);
          WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 5000)
          INSERT INTO big SELECT i, i % 8 + 1, 'work number ' || i FROM n;
          SELECT count(*) FROM big WHERE student_id = 3;
        `,
        check: py`
          db.execute("SELECT count(*) FROM big").fetchone()[0] == 5000
          ROWS == [(625,)]
        `,
      },
      {
        starter: sql`
          EXPLAIN QUERY PLAN SELECT id, topic FROM works WHERE id + 0 BETWEEN 3 AND 5;
          SELECT id, topic FROM works WHERE id + 0 BETWEEN 3 AND 5;
        `,
        solution: sql`
          EXPLAIN QUERY PLAN SELECT id, topic FROM works WHERE id BETWEEN 3 AND 5;
          SELECT id, topic FROM works WHERE id BETWEEN 3 AND 5;
        `,
        check: py`
          ROWS == [(3, "fractions"), (4, "fractions"), (5, "fractions")]
          "SEARCH works USING INTEGER PRIMARY KEY" in OUTPUT
          "SCAN" not in OUTPUT
        `,
      },
    ],
    quiz: [0, 1, 1],
  },
  {
    id: "indexes",
    kind: "core",
    topic: 2,
    week: 8,
    minutes: 45,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          EXPLAIN QUERY PLAN SELECT * FROM works WHERE student_id = 2;
          CREATE INDEX works_student ON works(student_id);
          EXPLAIN QUERY PLAN SELECT * FROM works WHERE student_id = 2;
          SELECT id, topic FROM works WHERE student_id = 2;
        `,
      },
      {
        lang: "sql",
        code: sql`
          CREATE INDEX works_student_day ON works(student_id, submitted);
          EXPLAIN QUERY PLAN
          SELECT * FROM works WHERE student_id = 2 ORDER BY submitted;
          EXPLAIN QUERY PLAN
          SELECT * FROM works WHERE submitted = '2026-10-12';
        `,
      },
      {
        lang: "sql",
        code: sql`
          CREATE INDEX errors_work_kind ON errors(work_id, kind);
          EXPLAIN QUERY PLAN SELECT kind FROM errors WHERE work_id = 4;
          EXPLAIN QUERY PLAN SELECT kind, step FROM errors WHERE work_id = 4;
        `,
      },
    ],
    predict: {
      code: sql`
        CREATE UNIQUE INDEX one_work_per_topic ON works(student_id, topic);
        INSERT OR IGNORE INTO works (student_id, topic, submitted)
        VALUES (1, 'fractions', '2026-10-20');
        INSERT OR IGNORE INTO works (student_id, topic, submitted)
        VALUES (1, 'geometry', '2026-10-20');
        SELECT count(*) FROM works WHERE student_id = 1;
      `,
      output: "3",
    },
    parsons: [
      "CREATE INDEX errors_kind ON errors(kind);",
      "EXPLAIN QUERY PLAN",
      "SELECT count(*)",
      "FROM errors",
      "WHERE kind = 'sign';",
    ],
    practice: [
      {
        starter: sql`
          -- CREATE INDEX ...;
          EXPLAIN QUERY PLAN
          SELECT id, score FROM works WHERE topic = 'fractions' ORDER BY score;
        `,
        solution: sql`
          CREATE INDEX works_topic_score ON works(topic, score);
          EXPLAIN QUERY PLAN
          SELECT id, score FROM works WHERE topic = 'fractions' ORDER BY score;
        `,
        check: py`
          "USING" in plan("SELECT id, score FROM works WHERE topic = 'fractions' ORDER BY score")
          "TEMP B-TREE" not in plan("SELECT id, score FROM works WHERE topic = 'fractions' ORDER BY score")
        `,
      },
      {
        starter: sql`
          -- CREATE INDEX ...;
          SELECT kind, count(*) FROM errors WHERE confirmed = 1 GROUP BY kind ORDER BY kind;
        `,
        solution: sql`
          CREATE INDEX errors_confirmed_kind ON errors(confirmed, kind);
          SELECT kind, count(*) FROM errors WHERE confirmed = 1 GROUP BY kind ORDER BY kind;
        `,
        check: py`
          "COVERING INDEX" in plan("SELECT kind, count(*) FROM errors WHERE confirmed = 1 GROUP BY kind ORDER BY kind")
          ROWS == [("arithmetic", 3), ("fractions", 2), ("sign", 1), ("transfer", 2)]
        `,
      },
    ],
    quiz: [1, 0, 1],
  },
  {
    id: "plans",
    kind: "core",
    topic: 2,
    week: 9,
    minutes: 45,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          CREATE INDEX works_student ON works(student_id);
          EXPLAIN QUERY PLAN
          SELECT s.name, w.topic
          FROM students AS s
          JOIN works AS w ON w.student_id = s.id
          WHERE s.class_id = 1;
        `,
      },
      {
        lang: "sql",
        code: sql`
          CREATE INDEX works_day ON works(submitted);
          EXPLAIN QUERY PLAN
          SELECT id, score FROM works WHERE substr(submitted, 1, 7) = '2026-10';
          EXPLAIN QUERY PLAN
          SELECT id, score FROM works
          WHERE submitted >= '2026-10-01' AND submitted < '2026-11-01';
        `,
      },
      {
        lang: "text",
        run: false,
        code: py`
          EXPLAIN ANALYZE SELECT * FROM works WHERE student_id = 2;

          Index Scan using works_student on works  (cost=0.29..8.33 rows=2 width=44)
                                                  (actual time=0.018..0.021 rows=2 loops=1)
            Index Cond: (student_id = 2)
          Planning Time: 0.095 ms
          Execution Time: 0.040 ms
        `,
      },
    ],
    predict: {
      code: sql`
        ANALYZE;
        SELECT tbl, stat FROM sqlite_stat1 WHERE idx IS NULL ORDER BY tbl;
      `,
      output: "errors | 10\nsessions | 2\nstudents | 8\nteachers | 2\nworks | 10",
    },
    parsons: [
      "CREATE INDEX works_day ON works(submitted);",
      "SELECT id, score",
      "FROM works",
      "WHERE submitted >= '2026-10-12'",
      "  AND submitted < '2026-10-13';",
    ],
    practice: [
      {
        setup: `${SCHOOL}\nCREATE INDEX works_topic ON works(topic);`,
        starter: sql`
          EXPLAIN QUERY PLAN
          SELECT id, student_id FROM works WHERE lower(topic) = 'equations' ORDER BY id;
          SELECT id, student_id FROM works WHERE lower(topic) = 'equations' ORDER BY id;
        `,
        solution: sql`
          EXPLAIN QUERY PLAN
          SELECT id, student_id FROM works WHERE topic = 'equations' ORDER BY id;
          SELECT id, student_id FROM works WHERE topic = 'equations' ORDER BY id;
        `,
        check: py`
          ROWS == [(6, 1), (7, 2), (8, 4), (9, 6), (10, 7)]
          "USING INDEX works_topic" in OUTPUT
        `,
      },
      {
        starter: sql`
          -- CREATE INDEX ...;
          -- CREATE INDEX ...;
          SELECT e.kind
          FROM works AS w
          JOIN errors AS e ON e.work_id = w.id
          WHERE w.student_id = 2
          ORDER BY e.id;
        `,
        solution: sql`
          CREATE INDEX works_student ON works(student_id);
          CREATE INDEX errors_work ON errors(work_id);
          SELECT e.kind
          FROM works AS w
          JOIN errors AS e ON e.work_id = w.id
          WHERE w.student_id = 2
          ORDER BY e.id;
        `,
        check: py`
          "SCAN" not in plan("SELECT e.kind FROM works AS w JOIN errors AS e ON e.work_id = w.id WHERE w.student_id = 2")
          "AUTOMATIC" not in plan("SELECT e.kind FROM works AS w JOIN errors AS e ON e.work_id = w.id WHERE w.student_id = 2")
          ROWS == [("fractions",), ("arithmetic",), ("sign",), ("transfer",)]
        `,
      },
    ],
    quiz: [0, 1, 1],
  },

  // ── Topic 4: transactions and isolation ───────────────────────────────────────────────────
  {
    id: "transactions",
    kind: "core",
    topic: 3,
    week: 10,
    minutes: 40,
    ai: 2,
    sql: POINTS,
    examples: [
      {
        lang: "sql",
        code: sql`
          BEGIN;
          UPDATE points SET balance = balance - 5 WHERE student_id = 1;
          UPDATE points SET balance = balance + 5 WHERE student_id = 2;
          COMMIT;
          SELECT student_id, balance FROM points ORDER BY student_id;
        `,
      },
      {
        lang: "sql",
        fails: true,
        code: sql`
          BEGIN;
          UPDATE points SET balance = balance + 5 WHERE student_id = 3;
          UPDATE points SET balance = balance - 5 WHERE student_id = 2;   -- 3 - 5 < 0
          ROLLBACK;
          SELECT student_id, balance FROM points ORDER BY student_id;
        `,
      },
      {
        lang: "sql",
        code: sql`
          BEGIN;
          UPDATE points SET balance = balance + 1 WHERE student_id = 1;
          SAVEPOINT bonus;
          UPDATE points SET balance = balance + 100 WHERE student_id = 2;
          ROLLBACK TO bonus;
          COMMIT;
          SELECT student_id, balance FROM points ORDER BY student_id;
        `,
      },
    ],
    predict: {
      code: sql`
        BEGIN;
        UPDATE points SET balance = 0;
        SELECT sum(balance) FROM points;
        ROLLBACK;
        SELECT sum(balance) FROM points;
      `,
      output: "0\n20",
    },
    parsons: [
      "BEGIN;",
      "UPDATE points SET balance = balance - 2 WHERE student_id = 3;",
      "UPDATE points SET balance = balance + 2 WHERE student_id = 1;",
      "COMMIT;",
      "SELECT student_id, balance FROM points ORDER BY student_id;",
    ],
    practice: [
      {
        starter: sql`
          UPDATE points SET balance = balance - 6 WHERE student_id = 1;
          UPDATE points SET balance = balance + 6 WHERE student_id = 3;
        `,
        solution: sql`
          BEGIN;
          UPDATE points SET balance = balance - 6 WHERE student_id = 1;
          UPDATE points SET balance = balance + 6 WHERE student_id = 3;
          COMMIT;
        `,
        check: py`
          db.execute("SELECT balance FROM points ORDER BY student_id").fetchall() == [(4,), (3,), (13,)]
          "BEGIN" in SQL.upper() and "COMMIT" in SQL.upper()
          not db.in_transaction
        `,
      },
      {
        starter: sql`
          BEGIN;
          UPDATE points SET balance = balance + 5 WHERE student_id = 1;
          UPDATE points SET balance = balance - 5 WHERE student_id = 2;
          COMMIT;
        `,
        solution: sql`
          BEGIN;
          UPDATE points SET balance = balance + 5 WHERE student_id = 1;
          UPDATE points SET balance = balance - 5 WHERE student_id = 2;
          ROLLBACK;
        `,
        check: py`
          db.execute("SELECT balance FROM points ORDER BY student_id").fetchall() == [(10,), (3,), (7,)]
          SQL.upper().count("UPDATE") >= 2
          not db.in_transaction
        `,
      },
    ],
    quiz: [0, 1, 0],
  },
  {
    id: "isolation",
    kind: "core",
    topic: 3,
    week: 11,
    minutes: 45,
    ai: 2,
    sql: `${POINTS}\n${MARKS}\nINSERT INTO marks VALUES (7, 2, 1);`,
    examples: [
      {
        code: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.execute("CREATE TABLE points (student_id INTEGER PRIMARY KEY, balance INTEGER)")
          db.execute("INSERT INTO points VALUES (2, 3)")

          # Two teachers give bonus points to the same pupil at the same moment.
          a = db.execute("SELECT balance FROM points WHERE student_id = 2").fetchone()[0]  # A reads 3
          b = db.execute("SELECT balance FROM points WHERE student_id = 2").fetchone()[0]  # B reads 3
          db.execute("UPDATE points SET balance = ? WHERE student_id = 2", (a + 5,))      # A writes 8
          db.execute("UPDATE points SET balance = ? WHERE student_id = 2", (b + 2,))      # B writes 5
          print(db.execute("SELECT balance FROM points WHERE student_id = 2").fetchone()[0])
        `,
      },
      {
        lang: "text",
        run: false,
        code: py`
          -- session A                                  -- session B
          BEGIN ISOLATION LEVEL REPEATABLE READ;
          SELECT balance FROM points
          WHERE student_id = 2;          -- 3
                                                        UPDATE points SET balance = 8
                                                        WHERE student_id = 2;   -- commits
          SELECT balance FROM points
          WHERE student_id = 2;          -- still 3: A reads its snapshot
          UPDATE points SET balance = balance + 2
          WHERE student_id = 2;
          -- ERROR: could not serialize access due to concurrent update
          ROLLBACK;                      -- and the application retries
        `,
      },
      {
        lang: "sql",
        code: sql`
          -- Both teachers read work 7: score 2, version 1. Teacher A saves first.
          UPDATE marks SET score = 3, version = version + 1
          WHERE work_id = 7 AND version = 1;
          SELECT changes() AS saved_by_a;
          -- Teacher B still holds version 1.
          UPDATE marks SET score = 4, version = version + 1
          WHERE work_id = 7 AND version = 1;
          SELECT changes() AS saved_by_b;
          SELECT score, version FROM marks WHERE work_id = 7;
        `,
      },
    ],
    predict: {
      code: sql`
        UPDATE points SET balance = balance + 5 WHERE student_id = 2;
        UPDATE points SET balance = balance + 2 WHERE student_id = 2;
        SELECT balance FROM points WHERE student_id = 2;
      `,
      output: "10",
    },
    parsons: [
      "UPDATE marks",
      "SET score = 4, version = version + 1",
      "WHERE work_id = 7",
      "  AND version = 1;",
      "SELECT score, version FROM marks;",
    ],
    practice: [
      {
        starter: sql`
          -- Teacher A read balance 3 and saves 3 + 5; teacher B read 3 too and saves 3 + 2.
          UPDATE points SET balance = 8 WHERE student_id = 2;
          UPDATE points SET balance = 5 WHERE student_id = 2;
          SELECT balance FROM points WHERE student_id = 2;
        `,
        solution: sql`
          UPDATE points SET balance = balance + 5 WHERE student_id = 2;
          UPDATE points SET balance = balance + 2 WHERE student_id = 2;
          SELECT balance FROM points WHERE student_id = 2;
        `,
        check: py`
          ROWS == [(10,)]
          SQL.replace(" ", "").count("balance=balance+") >= 2
        `,
      },
      {
        setup: `${MARKS}\nINSERT INTO marks VALUES (7, 3, 2);`,
        starter: sql`
          -- You read work 7 when it had score 2 and version 1.
          UPDATE marks SET score = 5 WHERE work_id = 7;
          SELECT changes() AS saved;
        `,
        solution: sql`
          UPDATE marks SET score = 5, version = version + 1
          WHERE work_id = 7 AND version = 1;
          SELECT changes() AS saved;
        `,
        check: py`
          ROWS == [(0,)]
          db.execute("SELECT score, version FROM marks WHERE work_id = 7").fetchone() == (3, 2)
        `,
      },
    ],
    quiz: [1, 1, 0],
  },
  {
    id: "locks",
    kind: "core",
    topic: 3,
    week: 12,
    minutes: 45,
    ai: 2,
    sql: QUEUE,
    examples: [
      {
        lang: "text",
        run: false,
        code: py`
          -- session A                                  -- session B
          BEGIN;
          UPDATE points SET balance = balance - 5
          WHERE student_id = 1;          -- row 1 is locked
                                                        BEGIN;
                                                        UPDATE points SET balance = balance + 1
                                                        WHERE student_id = 1;
                                                        -- waits for A
          COMMIT;                        -- the lock is released
                                                        -- B goes on with A's new value
                                                        COMMIT;
        `,
      },
      {
        lang: "text",
        run: false,
        code: py`
          -- session A                                  -- session B
          BEGIN ISOLATION LEVEL REPEATABLE READ;
          SELECT count(*) FROM queue
          WHERE status = 'new';          -- 4
                                                        UPDATE queue SET status = 'done'
                                                        WHERE id = 1;           -- commits
          SELECT count(*) FROM queue
          WHERE status = 'new';          -- still 4: A reads its snapshot
          COMMIT;
          SELECT count(*) FROM queue
          WHERE status = 'new';          -- 3
        `,
      },
      {
        lang: "sql",
        code: sql`
          UPDATE queue SET status = 'checking', worker = 'agent-1'
          WHERE id = (SELECT id FROM queue WHERE status = 'new' ORDER BY id LIMIT 1)
          RETURNING id, work_id;
          UPDATE queue SET status = 'checking', worker = 'agent-2'
          WHERE id = (SELECT id FROM queue WHERE status = 'new' ORDER BY id LIMIT 1)
          RETURNING id, work_id;
          SELECT id, status, worker FROM queue;
        `,
      },
    ],
    predict: {
      code: sql`
        UPDATE queue SET status = 'done' WHERE id IN (1, 2);
        UPDATE queue SET status = 'checking', worker = 'agent-1'
        WHERE id = (SELECT id FROM queue WHERE status = 'new' ORDER BY id LIMIT 1)
        RETURNING id;
      `,
      output: "3",
    },
    parsons: [
      "UPDATE queue",
      "SET status = 'checking', worker = 'agent-1'",
      "WHERE id = (",
      "  SELECT id FROM queue",
      "  WHERE status = 'new'",
      "  ORDER BY id LIMIT 1",
      ")",
      "RETURNING id, work_id;",
    ],
    practice: [
      {
        setup: `${QUEUE}\nUPDATE queue SET status = 'checking', worker = 'agent-1' WHERE id IN (1, 2);`,
        starter: sql`
          -- agent-2 takes the next new work
          SELECT id FROM queue WHERE status = 'new' ORDER BY id LIMIT 1;
        `,
        solution: sql`
          UPDATE queue SET status = 'checking', worker = 'agent-2'
          WHERE id = (SELECT id FROM queue WHERE status = 'new' ORDER BY id LIMIT 1)
          RETURNING id;
        `,
        check: py`
          ROWS == [(3,)]
          db.execute("SELECT status, worker FROM queue WHERE id = 3").fetchone() == ("checking", "agent-2")
          db.execute("SELECT count(*) FROM queue WHERE status = 'new'").fetchone()[0] == 1
        `,
      },
      {
        setup: sql`
          CREATE TABLE points (
            student_id INTEGER PRIMARY KEY,
            balance INTEGER NOT NULL CHECK (balance >= 0)
          );
          INSERT INTO points VALUES (1, 10), (2, 3), (3, 7);
          CREATE TABLE touched (id INTEGER PRIMARY KEY, student_id INTEGER);
          CREATE TRIGGER log_update AFTER UPDATE ON points
          BEGIN
            INSERT INTO touched (student_id) VALUES (NEW.student_id);
          END;
        `,
        starter: sql`
          -- Transaction 1: 4 points from pupil 1 to pupil 3
          BEGIN;
          UPDATE points SET balance = balance - 4 WHERE student_id = 1;
          UPDATE points SET balance = balance + 4 WHERE student_id = 3;
          COMMIT;
          -- Transaction 2: 2 points from pupil 3 to pupil 1
          BEGIN;
          UPDATE points SET balance = balance - 2 WHERE student_id = 3;
          UPDATE points SET balance = balance + 2 WHERE student_id = 1;
          COMMIT;
        `,
        solution: sql`
          -- Transaction 1: 4 points from pupil 1 to pupil 3
          BEGIN;
          UPDATE points SET balance = balance - 4 WHERE student_id = 1;
          UPDATE points SET balance = balance + 4 WHERE student_id = 3;
          COMMIT;
          -- Transaction 2: 2 points from pupil 3 to pupil 1, rows in the same order
          BEGIN;
          UPDATE points SET balance = balance + 2 WHERE student_id = 1;
          UPDATE points SET balance = balance - 2 WHERE student_id = 3;
          COMMIT;
        `,
        check: py`
          [row[0] for row in db.execute("SELECT student_id FROM touched ORDER BY id")] == [1, 3, 1, 3]
          db.execute("SELECT balance FROM points ORDER BY student_id").fetchall() == [(8,), (3,), (9,)]
        `,
      },
    ],
    quiz: [0, 1, 0],
  },

  // ── Topic 5: migrations and backups ───────────────────────────────────────────────────────
  {
    id: "migrations",
    kind: "core",
    topic: 4,
    week: 13,
    minutes: 45,
    ai: 2,
    sql: SCHOOL,
    examples: [
      {
        lang: "sql",
        code: sql`
          PRAGMA user_version;
          BEGIN;
          ALTER TABLE errors ADD COLUMN comment TEXT;
          PRAGMA user_version = 2;
          COMMIT;
          PRAGMA user_version;
          SELECT id, kind, comment FROM errors WHERE id <= 2;
        `,
      },
      {
        lang: "sql",
        code: sql`
          ALTER TABLE works ADD COLUMN checked_by TEXT NOT NULL DEFAULT 'teacher';
          UPDATE works SET checked_by = 'agent' WHERE submitted >= '2026-10-12';
          SELECT checked_by, count(*) AS works
          FROM works
          GROUP BY checked_by
          ORDER BY checked_by;
        `,
      },
      {
        lang: "sql",
        fails: true,
        code: sql`
          PRAGMA foreign_keys = OFF;
          BEGIN;
          CREATE TABLE errors_new (
            id INTEGER PRIMARY KEY,
            work_id INTEGER NOT NULL REFERENCES works(id),
            step INTEGER NOT NULL CHECK (step > 0),
            kind TEXT NOT NULL CHECK (kind IN ('arithmetic', 'fractions', 'sign', 'transfer')),
            confirmed INTEGER NOT NULL DEFAULT 0
          );
          INSERT INTO errors_new SELECT id, work_id, step, kind, confirmed FROM errors;
          DROP TABLE errors;
          ALTER TABLE errors_new RENAME TO errors;
          COMMIT;
          PRAGMA foreign_keys = ON;
          SELECT count(*) AS errors FROM errors;
          INSERT INTO errors (work_id, step, kind) VALUES (1, 1, 'typo');
        `,
      },
    ],
    predict: {
      code: sql`
        ALTER TABLE students ADD COLUMN grade INTEGER DEFAULT 7;
        UPDATE students SET grade = 8 WHERE class_id = 3;
        SELECT grade, count(*) FROM students GROUP BY grade ORDER BY grade;
      `,
      output: "7 | 5\n8 | 3",
    },
    parsons: [
      "BEGIN;",
      "ALTER TABLE works ADD COLUMN minutes INTEGER;",
      "UPDATE works SET minutes = 3 WHERE topic = 'equations';",
      "PRAGMA user_version = 3;",
      "COMMIT;",
      "SELECT count(minutes) FROM works;",
    ],
    practice: [
      {
        starter: sql`
          ALTER TABLE errors ADD COLUMN comment TEXT;
          -- UPDATE errors ...;
          -- PRAGMA user_version = 2;
        `,
        solution: sql`
          BEGIN;
          ALTER TABLE errors ADD COLUMN comment TEXT;
          UPDATE errors SET comment = 'check the sign when moving terms' WHERE kind = 'sign';
          PRAGMA user_version = 2;
          COMMIT;
        `,
        check: py`
          db.execute("PRAGMA user_version").fetchone()[0] == 2
          db.execute("SELECT count(*) FROM errors WHERE comment IS NOT NULL").fetchone()[0] == 2
          db.execute("SELECT count(*) FROM errors").fetchone()[0] == 10
          "BEGIN" in SQL.upper() and not db.in_transaction
        `,
      },
      {
        starter: sql`
          -- Rebuild sessions so that minutes must be greater than 0
          CREATE TABLE sessions_new (
            id INTEGER PRIMARY KEY,
            teacher_id INTEGER NOT NULL REFERENCES teachers(id),
            day TEXT NOT NULL,
            works INTEGER NOT NULL,
            minutes INTEGER NOT NULL,
            calls INTEGER NOT NULL DEFAULT 0
          );
        `,
        solution: sql`
          BEGIN;
          CREATE TABLE sessions_new (
            id INTEGER PRIMARY KEY,
            teacher_id INTEGER NOT NULL REFERENCES teachers(id),
            day TEXT NOT NULL,
            works INTEGER NOT NULL,
            minutes INTEGER NOT NULL CHECK (minutes > 0),
            calls INTEGER NOT NULL DEFAULT 0
          );
          INSERT INTO sessions_new SELECT id, teacher_id, day, works, minutes, calls FROM sessions;
          DROP TABLE sessions;
          ALTER TABLE sessions_new RENAME TO sessions;
          COMMIT;
        `,
        check: py`
          db.execute("SELECT count(*) FROM sessions").fetchone()[0] == 2
          raises(sqlite3.IntegrityError, db.execute, "INSERT INTO sessions (teacher_id, day, works, minutes) VALUES (1, '2026-10-20', 10, 0)")
          "sessions_new" not in [row[0] for row in db.execute("SELECT name FROM sqlite_master")]
        `,
      },
    ],
    quiz: [0, 1, 0],
  },
  {
    id: "backup",
    kind: "core",
    topic: 4,
    week: 14,
    minutes: 40,
    ai: 2,
    examples: [
      {
        code: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.executescript("""
          CREATE TABLE works (id INTEGER PRIMARY KEY, topic TEXT, score INTEGER);
          INSERT INTO works (topic, score) VALUES ('fractions', 5), ('fractions', 3);
          """)

          copy = sqlite3.connect("school-backup.db")
          db.backup(copy)  # a consistent copy, page by page, even while the app works
          copy.close()

          restored = sqlite3.connect("school-backup.db")
          print(restored.execute("SELECT count(*) FROM works").fetchone()[0])
        `,
      },
      {
        code: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.execute("CREATE TABLE errors (id INTEGER PRIMARY KEY, kind TEXT)")
          db.executemany("INSERT INTO errors (kind) VALUES (?)", [("sign",), ("fractions",)])
          db.commit()

          dump = "\n".join(db.iterdump())  # a logical copy: SQL text
          print(dump)

          fresh = sqlite3.connect(":memory:")
          fresh.executescript(dump)
          print(fresh.execute("SELECT count(*) FROM errors").fetchone()[0])
        `,
      },
      {
        lang: "bash",
        run: false,
        code: py`
          # PostgreSQL: a nightly dump and a restore check into a separate database
          pg_dump --format=custom --file=school-2026-11-29.dump school
          createdb school_restore_check
          pg_restore --dbname=school_restore_check school-2026-11-29.dump
          psql school_restore_check -c "SELECT count(*) FROM works;"
        `,
      },
    ],
    predict: {
      code: py`
        import sqlite3

        db = sqlite3.connect(":memory:")
        db.execute("CREATE TABLE t (x INTEGER)")
        db.execute("INSERT INTO t VALUES (1)")
        db.commit()
        copy = sqlite3.connect(":memory:")
        db.backup(copy)
        db.execute("INSERT INTO t VALUES (2)")
        db.commit()
        print(db.execute("SELECT count(*) FROM t").fetchone()[0],
              copy.execute("SELECT count(*) FROM t").fetchone()[0])
      `,
      output: "2 1",
    },
    parsons: [
      "import sqlite3",
      'db = sqlite3.connect(":memory:")',
      'db.execute("CREATE TABLE t (x INTEGER)")',
      'db.execute("INSERT INTO t VALUES (42)")',
      "db.commit()",
      'copy = sqlite3.connect(":memory:")',
      "db.backup(copy)",
      'print(copy.execute("SELECT x FROM t").fetchone()[0])',
    ],
    practice: [
      {
        starter: py`
          import sqlite3


          def make_db():
              db = sqlite3.connect(":memory:")
              db.executescript("""
              CREATE TABLE works (id INTEGER PRIMARY KEY, topic TEXT, score INTEGER);
              INSERT INTO works (topic, score)
              VALUES ('fractions', 5), ('fractions', 3), ('equations', 4);
              """)
              return db


          def backup(db, path):
              # copy db into the file at path and return the number of works in the copy
              ...
        `,
        solution: py`
          import sqlite3


          def make_db():
              db = sqlite3.connect(":memory:")
              db.executescript("""
              CREATE TABLE works (id INTEGER PRIMARY KEY, topic TEXT, score INTEGER);
              INSERT INTO works (topic, score)
              VALUES ('fractions', 5), ('fractions', 3), ('equations', 4);
              """)
              return db


          def backup(db, path):
              copy = sqlite3.connect(path)
              db.backup(copy)
              count = copy.execute("SELECT count(*) FROM works").fetchone()[0]
              copy.close()
              return count
        `,
        check: py`
          backup(make_db(), "check-backup.db") == 3
          sqlite3.connect("check-backup.db").execute("SELECT count(*) FROM works").fetchone()[0] == 3
        `,
      },
      {
        starter: py`
          import sqlite3


          def make_db():
              db = sqlite3.connect(":memory:")
              db.executescript("""
              CREATE TABLE works (id INTEGER PRIMARY KEY, topic TEXT, score INTEGER);
              INSERT INTO works (topic, score)
              VALUES ('fractions', 5), ('fractions', 3), ('equations', 4);
              """)
              return db


          dump = "\n".join(make_db().iterdump())


          def restore(dump):
              # a new in-memory database with everything from the dump
              ...
        `,
        solution: py`
          import sqlite3


          def make_db():
              db = sqlite3.connect(":memory:")
              db.executescript("""
              CREATE TABLE works (id INTEGER PRIMARY KEY, topic TEXT, score INTEGER);
              INSERT INTO works (topic, score)
              VALUES ('fractions', 5), ('fractions', 3), ('equations', 4);
              """)
              return db


          dump = "\n".join(make_db().iterdump())


          def restore(dump):
              db = sqlite3.connect(":memory:")
              db.executescript(dump)
              return db
        `,
        check: py`
          restore(dump).execute("SELECT count(*) FROM works").fetchone()[0] == 3
          restore(dump).execute("SELECT sum(score) FROM works").fetchone()[0] == 12
          restore(dump).execute("PRAGMA integrity_check").fetchone()[0] == "ok"
        `,
      },
    ],
    quiz: [1, 0, 1],
  },
  {
    id: "app",
    kind: "core",
    topic: 4,
    week: 15,
    minutes: 45,
    ai: 2,
    examples: [
      {
        code: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.executescript("""
          CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);
          INSERT INTO students (name) VALUES ('Aruzhan'), ('Daniyar');
          """)

          name = "x' OR '1'='1"  # typed by someone into the search box
          unsafe = f"SELECT name FROM students WHERE name = '{name}'"
          print(db.execute(unsafe).fetchall())
          print(db.execute("SELECT name FROM students WHERE name = ?", (name,)).fetchall())
        `,
      },
      {
        code: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.row_factory = sqlite3.Row
          db.execute("CREATE TABLE errors (id INTEGER PRIMARY KEY, work_id INTEGER, kind TEXT)")


          def add_errors(db, work_id, kinds):
              with db:  # commit on success, roll back on an exception
                  db.executemany(
                      "INSERT INTO errors (work_id, kind) VALUES (?, ?)",
                      [(work_id, kind) for kind in kinds],
                  )


          add_errors(db, 4, ["fractions", "fractions", "arithmetic"])
          for row in db.execute("SELECT kind, count(*) AS n FROM errors GROUP BY kind ORDER BY kind"):
              print(row["kind"], row["n"])
        `,
      },
      {
        run: false,
        code: py`
          # pip install sqlalchemy
          from sqlalchemy import create_engine, select
          from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


          class Base(DeclarativeBase):
              pass


          class Student(Base):
              __tablename__ = "students"
              id: Mapped[int] = mapped_column(primary_key=True)
              name: Mapped[str]


          engine = create_engine("sqlite:///school.db")
          Base.metadata.create_all(engine)
          with Session(engine) as session:
              session.add(Student(name="Aruzhan"))
              session.commit()
              found = session.scalars(select(Student).where(Student.name == "Aruzhan")).first()
              print(found.id, found.name)
        `,
      },
    ],
    predict: {
      code: py`
        import sqlite3

        db = sqlite3.connect(":memory:")
        db.execute("CREATE TABLE t (name TEXT)")
        db.executemany("INSERT INTO t VALUES (?)", [("a",), ("b",), ("c",)])
        print(db.execute("SELECT count(*) FROM t WHERE name = ?", ("b' OR 'x'='x",)).fetchone()[0])
        print(db.execute("SELECT count(*) FROM t WHERE name IN (?, ?)", ("a", "c")).fetchone()[0])
      `,
      output: "0\n2",
    },
    parsons: [
      "import sqlite3",
      'db = sqlite3.connect(":memory:")',
      'db.execute("CREATE TABLE works (id INTEGER PRIMARY KEY, score INTEGER)")',
      "with db:",
      '    db.execute("INSERT INTO works (score) VALUES (?)", (5,))',
      'print(db.execute("SELECT score FROM works").fetchone()[0])',
    ],
    practice: [
      {
        starter: py`
          import sqlite3


          def make_db():
              db = sqlite3.connect(":memory:")
              db.executescript("""
              CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
              CREATE TABLE works (id INTEGER PRIMARY KEY, student_id INTEGER, topic TEXT,
                                  submitted TEXT, score INTEGER);
              INSERT INTO students VALUES (1, 'Aruzhan'), (2, 'Daniyar');
              INSERT INTO works VALUES (1, 1, 'fractions', '2026-10-05', 5),
                                       (2, 2, 'fractions', '2026-10-05', 3),
                                       (3, 2, 'equations', '2026-10-12', 2);
              """)
              return db


          def find_works(db, name):
              query = f"""
                  SELECT w.topic, w.score FROM works AS w
                  JOIN students AS s ON s.id = w.student_id
                  WHERE s.name = '{name}' ORDER BY w.submitted
              """
              return db.execute(query).fetchall()
        `,
        solution: py`
          import sqlite3


          def make_db():
              db = sqlite3.connect(":memory:")
              db.executescript("""
              CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
              CREATE TABLE works (id INTEGER PRIMARY KEY, student_id INTEGER, topic TEXT,
                                  submitted TEXT, score INTEGER);
              INSERT INTO students VALUES (1, 'Aruzhan'), (2, 'Daniyar');
              INSERT INTO works VALUES (1, 1, 'fractions', '2026-10-05', 5),
                                       (2, 2, 'fractions', '2026-10-05', 3),
                                       (3, 2, 'equations', '2026-10-12', 2);
              """)
              return db


          def find_works(db, name):
              query = """
                  SELECT w.topic, w.score FROM works AS w
                  JOIN students AS s ON s.id = w.student_id
                  WHERE s.name = ? ORDER BY w.submitted
              """
              return db.execute(query, (name,)).fetchall()
        `,
        check: py`
          find_works(make_db(), "Daniyar") == [("fractions", 3), ("equations", 2)]
          find_works(make_db(), "x' OR '1'='1") == []
          find_works(make_db(), "O'Brien") == []
        `,
      },
      {
        starter: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.execute("""
              CREATE TABLE errors (
                  id INTEGER PRIMARY KEY,
                  work_id INTEGER NOT NULL,
                  kind TEXT NOT NULL CHECK (kind IN ('arithmetic', 'fractions', 'sign', 'transfer'))
              )
          """)


          def record_check(db, work_id, kinds):
              # one row per kind in a single transaction; return how many were added.
              # An unknown kind must leave no rows of this work.
              for kind in kinds:
                  db.execute("INSERT INTO errors (work_id, kind) VALUES (?, ?)", (work_id, kind))
              db.commit()
              return len(kinds)
        `,
        solution: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.execute("""
              CREATE TABLE errors (
                  id INTEGER PRIMARY KEY,
                  work_id INTEGER NOT NULL,
                  kind TEXT NOT NULL CHECK (kind IN ('arithmetic', 'fractions', 'sign', 'transfer'))
              )
          """)


          def record_check(db, work_id, kinds):
              with db:
                  db.executemany(
                      "INSERT INTO errors (work_id, kind) VALUES (?, ?)",
                      [(work_id, kind) for kind in kinds],
                  )
              return len(kinds)
        `,
        check: py`
          raises(sqlite3.IntegrityError, record_check, db, 2, ["sign", "typo"])
          db.execute("SELECT count(*) FROM errors WHERE work_id = 2").fetchone()[0] == 0
          record_check(db, 3, ["sign", "fractions"]) == 2
          db.execute("SELECT count(*) FROM errors WHERE work_id = 3").fetchone()[0] == 2
        `,
      },
    ],
    quiz: [1, 1, 0],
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
          db/migrations/001_init.sql      teachers, classes, students, works, errors
          db/migrations/002_indexes.sql   works(student_id, submitted), errors(work_id, kind)
          db/migrate.py                   applies new migrations, keeps PRAGMA user_version
          db/reports.py                   errors by class and kind, parameterised queries
          scripts/backup.sh               a nightly copy and a weekly restore check
        `,
      },
      {
        code: py`
          import sqlite3

          MIGRATIONS = [
              """CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
                 CREATE TABLE works (id INTEGER PRIMARY KEY,
                                     student_id INTEGER NOT NULL REFERENCES students(id),
                                     topic TEXT NOT NULL, score INTEGER);""",
              "CREATE INDEX works_student ON works(student_id);",
              "ALTER TABLE works ADD COLUMN checked_by TEXT NOT NULL DEFAULT 'teacher';",
          ]


          def migrate(db):
              version = db.execute("PRAGMA user_version").fetchone()[0]
              for number, script in enumerate(MIGRATIONS[version:], start=version + 1):
                  db.executescript(f"BEGIN; {script} PRAGMA user_version = {number}; COMMIT;")
              return db.execute("PRAGMA user_version").fetchone()[0]


          db = sqlite3.connect(":memory:")
          print(migrate(db), migrate(db))
          print([row[1] for row in db.execute("PRAGMA table_info(works)")])
        `,
      },
      {
        lang: "sql",
        setup: SCHOOL,
        code: sql`
          SELECT c.name AS class, e.kind, count(*) AS errors
          FROM errors AS e
          JOIN works AS w ON w.id = e.work_id
          JOIN students AS s ON s.id = w.student_id
          JOIN classes AS c ON c.id = s.class_id
          WHERE e.confirmed = 1
          GROUP BY c.name, e.kind
          ORDER BY c.name, errors DESC, e.kind;
        `,
      },
    ],
    predict: {
      code: py`
        MIGRATIONS = ["CREATE TABLE a (x)", "CREATE TABLE b (y)"]


        def pending(version):
            return len(MIGRATIONS[version:])


        print(pending(0), pending(1), pending(2))
      `,
      output: "2 1 0",
    },
    practice: [
      {
        starter: py`
          import sqlite3

          MIGRATIONS = [
              """CREATE TABLE works (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL,
                                     topic TEXT NOT NULL, score INTEGER);""",
              """CREATE TABLE errors (id INTEGER PRIMARY KEY,
                                      work_id INTEGER NOT NULL REFERENCES works(id),
                                      kind TEXT NOT NULL);
                 CREATE INDEX errors_work ON errors(work_id);""",
          ]


          def migrate(db):
              # apply the migrations this database has not seen, then return PRAGMA user_version
              ...


          db = sqlite3.connect(":memory:")
          first = migrate(db)
          second = migrate(db)
        `,
        solution: py`
          import sqlite3

          MIGRATIONS = [
              """CREATE TABLE works (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL,
                                     topic TEXT NOT NULL, score INTEGER);""",
              """CREATE TABLE errors (id INTEGER PRIMARY KEY,
                                      work_id INTEGER NOT NULL REFERENCES works(id),
                                      kind TEXT NOT NULL);
                 CREATE INDEX errors_work ON errors(work_id);""",
          ]


          def migrate(db):
              version = db.execute("PRAGMA user_version").fetchone()[0]
              for number, script in enumerate(MIGRATIONS[version:], start=version + 1):
                  db.executescript(f"BEGIN; {script} PRAGMA user_version = {number}; COMMIT;")
              return db.execute("PRAGMA user_version").fetchone()[0]


          db = sqlite3.connect(":memory:")
          first = migrate(db)
          second = migrate(db)
        `,
        check: py`
          first == 2
          second == 2
          [row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")] == ["errors", "works"]
        `,
      },
      {
        starter: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.executescript("""
          CREATE TABLE classes (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
          CREATE TABLE students (id INTEGER PRIMARY KEY, class_id INTEGER NOT NULL);
          CREATE TABLE works (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL);
          CREATE TABLE errors (id INTEGER PRIMARY KEY, work_id INTEGER NOT NULL,
                               kind TEXT NOT NULL, confirmed INTEGER NOT NULL);
          INSERT INTO classes VALUES (1, '7A'), (2, '7B');
          INSERT INTO students VALUES (1, 1), (2, 2);
          INSERT INTO works VALUES (1, 1), (2, 2);
          INSERT INTO errors VALUES (1, 1, 'sign', 1), (2, 1, 'sign', 1),
                                    (3, 1, 'fractions', 0), (4, 2, 'fractions', 1);
          """)


          def errors_report(db, class_name):
              # [(kind, number of confirmed errors)] for the class, the most frequent first
              ...
        `,
        solution: py`
          import sqlite3

          db = sqlite3.connect(":memory:")
          db.executescript("""
          CREATE TABLE classes (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
          CREATE TABLE students (id INTEGER PRIMARY KEY, class_id INTEGER NOT NULL);
          CREATE TABLE works (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL);
          CREATE TABLE errors (id INTEGER PRIMARY KEY, work_id INTEGER NOT NULL,
                               kind TEXT NOT NULL, confirmed INTEGER NOT NULL);
          INSERT INTO classes VALUES (1, '7A'), (2, '7B');
          INSERT INTO students VALUES (1, 1), (2, 2);
          INSERT INTO works VALUES (1, 1), (2, 2);
          INSERT INTO errors VALUES (1, 1, 'sign', 1), (2, 1, 'sign', 1),
                                    (3, 1, 'fractions', 0), (4, 2, 'fractions', 1);
          """)


          def errors_report(db, class_name):
              return db.execute(
                  """
                  SELECT e.kind, count(*) AS errors
                  FROM errors AS e
                  JOIN works AS w ON w.id = e.work_id
                  JOIN students AS s ON s.id = w.student_id
                  JOIN classes AS c ON c.id = s.class_id
                  WHERE c.name = ? AND e.confirmed = 1
                  GROUP BY e.kind
                  ORDER BY errors DESC, e.kind
                  """,
                  (class_name,),
              ).fetchall()
        `,
        check: py`
          errors_report(db, "7A") == [("sign", 2)]
          errors_report(db, "7B") == [("fractions", 1)]
          errors_report(db, "7A' OR '1'='1") == []
        `,
      },
    ],
    quiz: [1, 1, 0],
  },

  // ── Track lessons: the project topic of each direction ────────────────────────────────────
  {
    id: "web",
    kind: "track",
    track: "web",
    minutes: 30,
    ai: 2,
    sql: TENANTS,
    examples: [
      {
        lang: "sql",
        code: sql`
          -- Every query of the product filters by the organisation of the signed-in user.
          SELECT topic, round(avg(score), 2) AS average
          FROM works
          WHERE org_id = 1
          GROUP BY topic
          ORDER BY topic;
          EXPLAIN QUERY PLAN
          SELECT topic, avg(score) FROM works WHERE org_id = 1 GROUP BY topic;
        `,
      },
      {
        lang: "sql",
        run: false,
        code: sql`
          -- PostgreSQL: the database itself hides other organisations' rows
          ALTER TABLE works ENABLE ROW LEVEL SECURITY;
          CREATE POLICY works_of_org ON works
            USING (org_id = current_setting('app.org_id')::int);
          SET app.org_id = '2';            -- once per request, from the user's session
          SELECT topic, score FROM works;  -- rows of organisation 2 only
        `,
      },
    ],
    practice: [
      {
        starter: sql`
          SELECT topic, count(*) AS works
          FROM works
          GROUP BY topic
          ORDER BY topic;
        `,
        solution: sql`
          SELECT topic, count(*) AS works
          FROM works
          WHERE org_id = 2
          GROUP BY topic
          ORDER BY topic;
        `,
        check: py`
          ROWS == [("equations", 2), ("fractions", 1)]
          "org_id" in SQL
        `,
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
    sql: CALLS,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT set_id,
                 count(*) AS calls,
                 count(DISTINCT work_id) AS works,
                 sum(tokens) AS tokens
          FROM calls
          GROUP BY set_id;
        `,
      },
      {
        lang: "sql",
        run: false,
        code: sql`
          -- PostgreSQL with pgvector: teaching notes found by meaning
          CREATE EXTENSION IF NOT EXISTS vector;
          CREATE TABLE notes (
            id bigserial PRIMARY KEY,
            text text NOT NULL,
            embedding vector(1536) NOT NULL
          );
          CREATE INDEX ON notes USING hnsw (embedding vector_cosine_ops);
          -- the five notes closest to the embedding of the pupil's mistake
          SELECT text FROM notes ORDER BY embedding <=> $1 LIMIT 5;
        `,
      },
    ],
    practice: [
      {
        starter: sql`
          SELECT count(*) AS calls, sum(tokens) AS tokens
          FROM calls
          WHERE set_id = 1;
        `,
        solution: sql`
          SELECT count(*) * 1.0 / count(DISTINCT work_id) AS calls_per_work,
                 sum(tokens) / count(DISTINCT work_id) AS tokens_per_work
          FROM calls
          WHERE set_id = 1;
        `,
        check: py`
          ROWS == [(2.0, 1200)]
        `,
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
    sql: DATASETS,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT d.name, d.version, m.accuracy
          FROM models AS m
          JOIN datasets AS d ON d.id = m.dataset_id
          ORDER BY m.accuracy DESC
          LIMIT 2;
        `,
      },
      {
        lang: "sql",
        fails: true,
        code: sql`
          INSERT INTO datasets (name, version, rows) VALUES ('error-photos', 2, 1300);
          SELECT name, max(version) AS latest
          FROM datasets
          GROUP BY name
          ORDER BY name;
        `,
      },
    ],
    practice: [
      {
        starter: sql`
          SELECT name, max(version) AS latest
          FROM datasets
          GROUP BY name
          ORDER BY name;
        `,
        solution: sql`
          SELECT d.name, d.version, d.rows
          FROM datasets AS d
          WHERE d.version = (SELECT max(version) FROM datasets WHERE name = d.name)
          ORDER BY d.name;
        `,
        check: py`
          ROWS == [("error-photos", 3, 1500), ("steps-text", 2, 6200)]
        `,
      },
    ],
    quiz: [1, 0],
  },
  {
    id: "mobile",
    kind: "track",
    track: "mobile",
    minutes: 30,
    ai: 2,
    sql: NOTES,
    examples: [
      {
        lang: "sql",
        code: sql`
          -- What the phone downloads after it last synced at version 2
          SELECT id, text, version, deleted
          FROM notes
          WHERE version > 2
          ORDER BY version;
        `,
      },
      {
        lang: "sql",
        code: sql`
          INSERT INTO notes (id, text, version) VALUES (1, 'Repeat fractions (done)', 4)
          ON CONFLICT(id) DO UPDATE SET text = excluded.text, version = excluded.version
          WHERE excluded.version > notes.version;
          INSERT INTO notes (id, text, version) VALUES (2, 'Stale edit from an old phone', 4)
          ON CONFLICT(id) DO UPDATE SET text = excluded.text, version = excluded.version
          WHERE excluded.version > notes.version;
          SELECT id, text, version FROM notes WHERE id IN (1, 2);
        `,
      },
    ],
    practice: [
      {
        starter: sql`
          INSERT INTO notes (id, text, version) VALUES (3, 'Reminder is back', 6);
          INSERT INTO notes (id, text, version) VALUES (4, 'New note from the phone', 6);
        `,
        solution: sql`
          INSERT INTO notes (id, text, version) VALUES (3, 'Reminder is back', 6)
          ON CONFLICT(id) DO UPDATE
          SET text = excluded.text, version = excluded.version, deleted = 0
          WHERE excluded.version > notes.version;
          INSERT INTO notes (id, text, version) VALUES (4, 'New note from the phone', 6)
          ON CONFLICT(id) DO UPDATE
          SET text = excluded.text, version = excluded.version, deleted = 0
          WHERE excluded.version > notes.version;
        `,
        check: py`
          db.execute("SELECT text, version, deleted FROM notes WHERE id = 3").fetchone() == ("Reminder is back", 6, 0)
          db.execute("SELECT count(*) FROM notes").fetchone()[0] == 4
        `,
      },
    ],
    quiz: [0, 1],
  },
  {
    id: "iot",
    kind: "track",
    track: "iot",
    minutes: 30,
    ai: 2,
    sql: READINGS,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT device,
                 strftime('%H:00', ts) AS hour,
                 round(avg(value), 1) AS average
          FROM readings
          GROUP BY device, hour
          ORDER BY device, hour;
        `,
      },
      {
        lang: "sql",
        code: sql`
          SELECT ts, value,
                 round(avg(value) OVER (
                   ORDER BY ts ROWS BETWEEN 1 PRECEDING AND CURRENT ROW
                 ), 2) AS smooth
          FROM readings
          WHERE device = 'class-7A'
          ORDER BY ts;
        `,
      },
    ],
    practice: [
      {
        starter: sql`
          SELECT device, strftime('%H:00', ts) AS hour, max(value) AS peak
          FROM readings
          GROUP BY device, hour
          ORDER BY device, hour;
        `,
        solution: sql`
          SELECT device, strftime('%H:00', ts) AS hour, max(value) AS peak
          FROM readings
          GROUP BY device, hour
          HAVING max(value) > 25
          ORDER BY device, hour;
        `,
        check: py`
          ROWS == [("class-7A", "10:00", 26.0)]
        `,
      },
    ],
    quiz: [1, 0],
  },
  {
    id: "fintech",
    kind: "track",
    track: "fintech",
    minutes: 30,
    ai: 2,
    sql: LEDGER,
    examples: [
      {
        lang: "sql",
        code: sql`
          SELECT account, sum(amount) / 100 AS tenge
          FROM entries
          WHERE txn IN (1, 2)
          GROUP BY account
          ORDER BY account;
        `,
      },
      {
        lang: "sql",
        fails: true,
        code: sql`
          UPDATE entries SET amount = 0 WHERE id = 1;
          -- A mistake is fixed by a new reversing transaction, not by editing history:
          INSERT INTO entries (txn, account, amount)
          VALUES (4, 'revenue', 2500000), (4, 'school-12', -2500000);
          SELECT count(*) AS entries, sum(amount) AS total
          FROM entries
          WHERE txn IN (1, 2, 4);
        `,
      },
    ],
    practice: [
      {
        starter: sql`
          SELECT txn, sum(amount) AS total
          FROM entries
          GROUP BY txn
          ORDER BY txn;
        `,
        solution: sql`
          SELECT txn, sum(amount) AS total
          FROM entries
          GROUP BY txn
          HAVING sum(amount) <> 0
          ORDER BY txn;
        `,
        check: py`
          ROWS == [(3, 500000)]
        `,
      },
    ],
    quiz: [0, 1],
  },
];
