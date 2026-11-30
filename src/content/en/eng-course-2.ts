// Proto AI Engineering courses of year 2 (semesters 3–4), English text. Shape: ../eng-course-build.ts.
import { course, type EngCoursesText } from "../eng-course-build";

export const year2: EngCoursesText = {
  philosophy: course(
    [
      [
        [
          "What philosophy is: questions, arguments, worldview",
          "Seminar: a philosophical question in an engineer's profession",
        ],
        [
          "Ancient philosophy: Socrates, Plato, Aristotle",
          "Seminar: a Socratic dialogue on “what is knowledge”",
        ],
        [
          "Philosophy of the East and the Great Steppe: al-Farabi, Yasawi, Abai",
          "Seminar: Abai's “Book of Words” and today",
        ],
        "Essay: which philosophical question lies behind your profession",
      ],
      [
        ["Ontology: matter and consciousness", "Seminar: can a program think — Turing and Searle"],
        [
          "Theory of knowledge: empiricism and rationalism",
          "Seminar: how we know that a product works",
        ],
        [
          "The scientific method and Popper's falsifiability",
          "Seminar: a falsifiable hypothesis for the project",
        ],
        "Notes: Searle's “Chinese room” and the replies to it",
      ],
      [
        [
          "Argument: premises, conclusion, soundness",
          "Practice: analysing the arguments in a news article",
        ],
        [
          "Logical fallacies: straw man, false dilemma, appeal to authority",
          "Practice: finding fallacies in advertising and debates",
        ],
        ["Critical thinking and checking sources", "Practice: checking a claim from social media"],
        "An argument map of a contested question from the project's industry",
      ],
      [
        [
          "Virtue ethics, Kant's deontology, utilitarianism",
          "Seminar: the trolley problem and self-driving cars",
        ],
        [
          "The professional ethics of an engineer: the ACM and IEEE codes",
          "Seminar: the team knows about a defect in the product — what to do",
        ],
        [
          "AI ethics: fairness, transparency, accountability",
          "Seminar: the UNESCO Recommendation on the Ethics of AI",
        ],
        "An ethical review of the product: who could be harmed and how to prevent it",
      ],
      [
        [
          "Philosophy of technology: does a tool change the person",
          "Seminar: technology as a way of seeing the world",
        ],
        ["Freedom, privacy and the digital society", "Seminar: privacy as a value"],
        [
          "The future of work: people alongside AI",
          "Seminar: which of a teacher's tasks must not be handed to a machine",
        ],
        "Essay: the place of the person in an AI product",
      ],
    ],
    {
      edu: "AI ethics at school: who is responsible for a grade given with the help of an agent",
      health: "Patient autonomy and AI decisions in diagnosis",
      agro: "The responsibility of technology towards the land, and sustainable development",
      fin: "The fairness of credit scoring: can a decision be entrusted to an algorithm",
      gov: "Algorithms in government: transparency and the right to an explanation",
      industry: "Automating work and responsibility for human safety",
    },
  ),

  algo: course(
    [
      [
        [
          "Algorithms and their correctness; the model of computation",
          "Lab: a function's running time for different n",
        ],
        ["Asymptotic bounds: O, Ω, Θ", "Lab: the complexity of code fragments"],
        [
          "Recursion, recurrence relations, amortised analysis",
          "Lab: recurrences and the master theorem",
        ],
        "Estimating the complexity of the project's key functions, with measurements",
      ],
      [
        ["Arrays and dynamic arrays", "Lab: your own dynamic array"],
        [
          "Linked lists, stacks and queues",
          "Lab: checking brackets with a stack, and a task queue",
        ],
        ["Hash tables: hash functions and collisions", "Lab: a hash table with open addressing"],
        "Choosing data structures for the project, with reasons",
      ],
      [
        [
          "Insertion sort, merge sort, quicksort",
          "Lab: comparing sorting algorithms on large data",
        ],
        [
          "The lower bound for comparison sorting; counting sort",
          "Lab: sorting marks with counting sort",
        ],
        ["Binary search and its variants", "Lab: binary search on the answer"],
        "10 sorting and searching problems on a problem-solving platform",
      ],
      [
        ["Binary search trees and balancing", "Lab: a binary search tree"],
        [
          "Breadth-first and depth-first graph traversal, topological sorting",
          "Lab: the order of studying topics by prerequisites",
        ],
        ["Shortest paths: Dijkstra, Bellman–Ford", "Lab: a route on a map of cities"],
        "The programme's prerequisite graph: topological order and the critical path",
      ],
      [
        [
          "Greedy algorithms and proving them correct",
          "Lab: scheduling tasks with a greedy method",
        ],
        [
          "Dynamic programming: subproblems and memoisation",
          "Lab: the knapsack problem and edit distance",
        ],
        ["Heaps and priority queues", "Lab: the top-k errors with a heap"],
        "The product's algorithmic layer with tests and measurements",
      ],
    ],
    {
      web: "Search with suggestions over a SaaS catalogue: a prefix tree and ranking",
      ai: "Edit distance for comparing a pupil's answer with the model answer",
      ml: "Nearest neighbour search: exact and approximate",
      mobile: "An on-device cache with LRU eviction",
      iot: "A sliding window and a priority queue for a stream of readings",
      fintech: "Cycles in the transfer graph to detect money-laundering schemes",
    },
  ),

  db: course(
    [
      [
        [
          "Data models; the relational model: relations and keys",
          "Lab: an ER diagram of the project's domain",
        ],
        [
          "Functional dependencies and the normal forms 1NF–3NF",
          "Lab: normalising a table of marks",
        ],
        [
          "Integrity constraints: primary and foreign keys, CHECK",
          "Lab: the project's database schema with constraints",
        ],
        "The project's database schema in 3NF, with reasons",
      ],
      [
        ["SELECT: filtering, sorting, NULL", "Lab: queries to a training database"],
        ["Joins: INNER, LEFT, self-join", "Lab: a report on pupils and errors with JOIN"],
        [
          "Aggregates, GROUP BY, HAVING, window functions",
          "Lab: ranking errors by class with a window function",
        ],
        "10 analytical queries over the project's data",
      ],
      [
        ["How data is stored: pages and B-trees", "Lab: EXPLAIN for a simple query"],
        [
          "Indexes: single-column, composite, covering",
          "Lab: speeding up a slow query with an index",
        ],
        [
          "The query plan and the optimiser",
          "Lab: reading EXPLAIN ANALYZE and rewriting the query",
        ],
        "Optimising three of the project's queries, with measurements",
      ],
      [
        [
          "Transactions and the ACID properties",
          "Lab: transferring points between pupils in a transaction",
        ],
        ["Concurrency anomalies and isolation levels", "Lab: a lost update and how to fix it"],
        ["Locks and multiversion concurrency control (MVCC)", "Lab: a deadlock and its analysis"],
        "A transactional operation of the project with a concurrent-access test",
      ],
      [
        ["Schema migrations and their versions", "Lab: a new field without losing data"],
        ["Backup and restore", "Lab: a backup, deleting the database and restoring it"],
        [
          "Database access from code: ORM and parameterised queries",
          "Lab: protection against SQL injection",
        ],
        "The product's data layer: migrations, indexes, a backup",
      ],
    ],
    {
      web: "A multi-tenant SaaS schema: isolating organisations' data, and migrations",
      ai: "Storage for the agent's dialogues and vector search in PostgreSQL (pgvector)",
      ml: "Storage for datasets and feature versions with a history of changes",
      mobile: "A local SQLite database on the device and sync with the server",
      iot: "Time series of readings and hourly aggregates",
      fintech: "A double-entry ledger with immutable records",
    },
  ),

  "web-1": course(
    [
      [
        ["How a browser shows a page: HTML, DOM, CSS", "Lab: semantic markup for the project page"],
        ["CSS: the cascade, the box model, flexbox and grid", "Lab: a page layout with grid"],
        ["Responsive layout and media queries", "Lab: a page for phone and computer"],
        "A responsive static page for the product",
      ],
      [
        [
          "JavaScript and TypeScript: types, functions, modules",
          "Lab: converting a script from JS to TS",
        ],
        ["Interfaces, unions and type narrowing", "Lab: types for the project's API data"],
        [
          "Generics and the compiler's strict mode",
          "Lab: a generic function and fixing strict errors",
        ],
        "A module of types for the project's domain",
      ],
      [
        ["React: components, props, JSX", "Lab: card and list components"],
        ["State and events", "Lab: filtering a list as you type"],
        ["Effects and loading data", "Lab: data from an API and a loading state"],
        "The product's main screen in React",
      ],
      [
        ["Forms: controlled fields and submission", "Lab: a sign-up form"],
        [
          "Validating input on the client and the server",
          "Lab: validation against a schema and messages next to the field",
        ],
        ["Error states and retrying", "Lab: handling a network error"],
        "A product form with validation and clear errors",
      ],
      [
        ["Accessibility: WCAG, roles, keyboard, contrast", "Lab: an accessibility audit and fixes"],
        ["Performance: Core Web Vitals", "Lab: Lighthouse before and after optimisation"],
        ["Building and publishing the front end", "Lab: a production build and deployment"],
        "The interface layer: an accessible and fast front end for the product",
      ],
    ],
    {
      web: "A SaaS account area: a data table, filters and roles",
      ai: "The agent's chat interface: a streamed answer, errors, dialogue history",
      ml: "An interface for labelling data and viewing the model's predictions",
      mobile: "A progressive web app (PWA) that works without a network",
      iot: "A sensor monitoring dashboard with real-time charts",
      fintech: "A payment form with amount validation, confirmation and a receipt",
    },
  ),

  se: course(
    [
      [
        ["Software engineering: why a process is needed", "Seminar: analysing a failed project"],
        [
          "Life-cycle models: waterfall, iterative, agile",
          "Practice: choosing a model for three projects",
        ],
        ["The Agile Manifesto and lean development", "Practice: Agile values in the team's work"],
        "A description of the project team's process",
      ],
      [
        ["Requirements: functional and non-functional", "Practice: requirements for the product"],
        ["User stories and the INVEST criteria", "Practice: 15 product stories"],
        ["Given–When–Then acceptance criteria", "Practice: acceptance criteria and examples"],
        "A product backlog with stories and acceptance criteria",
      ],
      [
        ["Scrum: roles, events, artefacts", "Practice: sprint planning"],
        ["Kanban: flow and work-in-progress limits", "Practice: the team's Kanban board"],
        [
          "The retrospective and continuous improvement",
          "Practice: a start–stop–continue retrospective",
        ],
        "A task board and a report on two iterations",
      ],
      [
        ["Estimating tasks: story points and planning poker", "Practice: estimating the backlog"],
        [
          "Team velocity and the release forecast",
          "Practice: forecasting the release from velocity",
        ],
        ["Project risks and managing them", "Practice: a risk register"],
        "A release plan with a forecast and risks",
      ],
      [
        [
          "Branching models: feature branches and trunk-based development",
          "Practice: the team's branching rules",
        ],
        [
          "Pull requests and code review",
          "Practice: reviewing someone else's code against a checklist",
        ],
        [
          "Continuous integration: checks before merging",
          "Practice: automated checks for the repository",
        ],
        "The process layer: backlog, board, review rules and CI in the repository",
      ],
    ],
    {
      web: "A SaaS backlog: user roles, stories, acceptance criteria",
      ai: "Requirements for the agent: acceptable answers, refusals, quality evaluation",
      ml: "Requirements for the model: metric, quality threshold and data",
      mobile: "Stories for offline work and sync",
      iot: "Requirements for the device: power consumption, connectivity, failures",
      fintech: "Requirements for a payment: idempotency, audit, limits",
    },
  ),

  "prof-english": course(
    [
      [
        [
          "Reading strategies: skimming, scanning, close reading",
          "Practice: finding an answer in the official Python documentation",
        ],
        [
          "Documentation genres: tutorial, how-to, reference, explanation",
          "Practice: identifying the genre of five documentation pages",
        ],
        [
          "Reading an API reference and code examples",
          "Practice: retelling a documentation section in English",
        ],
        "Notes and a glossary from the documentation of a library the project uses",
      ],
      [
        [
          "README: purpose, installation, a run example",
          "Practice: an English README for the project repository",
        ],
        [
          "Issues: steps to reproduce, expected and actual result",
          "Practice: three issues for bugs found",
        ],
        [
          "Pull requests and code review comments: polite and precise",
          "Practice: a pull request description and replies to comments",
        ],
        "README and CONTRIBUTING for the project repository in English",
      ],
      [
        [
          "The vocabulary of development: action verbs, modality, precision",
          "Practice: rewriting vague requirements precisely",
        ],
        [
          "Numbers, units, comparisons and conditions in technical texts",
          "Practice: describing a chart of project metrics",
        ],
        [
          "False friends and typical mistakes",
          "Practice: editing a machine translation of a technical text",
        ],
        "A bilingual project dictionary: 50 terms with examples from documentation",
      ],
      [
        ["The structure of a technical talk and a demo", "Practice: a 3-minute product demo"],
        [
          "Slides: assertion headlines and one idea per slide",
          "Practice: slides for an English demo",
        ],
        [
          "Questions and answers: clarify, answer, check understanding",
          "Practice: a Q&A session in pairs",
        ],
        "A recording of the product demo in English with subtitles",
      ],
      [
        [
          "Business correspondence: request, reply, reminder",
          "Practice: a letter offering a pilot to a partner abroad",
        ],
        ["Calls: stand-up, agenda, agreements", "Practice: the team's stand-up in English"],
        [
          "Intercultural communication in a distributed team",
          "Practice: call notes and a follow-up letter",
        ],
        "Correspondence with a user abroad: a letter, a call and a summary",
      ],
    ],
    {
      web: "English documentation and a landing page for a SaaS product",
      ai: "An English user guide for the agent: what it can and cannot do",
      ml: "An English model card: data, metrics, limitations",
      mobile: "The app's store listing and help pages in English",
      iot: "An English device manual: connection and safety",
      fintech: "English documentation of a payment API with request examples",
    },
  ),
  "studio-mvp": course(
    [
      [
        [
          "The value hypothesis and the minimum scope of the product",
          "Hand in: an “in / out” feature map",
        ],
        ["The user story map and the MVP slice", "Hand in: the MVP slice on the story map"],
        ["The MVP's readiness criteria", "Hand in: the Definition of Done"],
        "The MVP document: hypothesis, scope, criteria",
      ],
      [
        ["The sprint: goal and planning", "Hand in: the sprint goal and tasks"],
        ["The demo and feedback", "Hand in: the sprint demo"],
        ["The retrospective", "Hand in: actions from the retrospective"],
        "The team's sprint log",
      ],
      [
        ["Versions and semantic versioning", "Hand in: a CHANGELOG"],
        ["Preparing a release: branch, tag, build", "Hand in: release 0.1.0"],
        ["Rollback and fixes", "Hand in: the fix release 0.1.1"],
        "Release notes for users",
      ],
      [
        ["The API contract between front end and back end", "Hand in: an OpenAPI specification"],
        [
          "Integrating with the database",
          "Hand in: an end-to-end scenario from the interface to the database",
        ],
        ["Integration tests", "Hand in: a test of the end-to-end scenario"],
        "The product's integration diagram",
      ],
      [
        ["Roles and responsibilities in the team", "Hand in: a responsibility matrix"],
        ["Agreements: code style, review, meetings", "Hand in: a team agreement"],
        ["Defending the MVP before the panel", "Hand in: the MVP demo and report"],
        "Each member's self-assessment of their contribution",
      ],
    ],
    {
      web: "A SaaS MVP: sign-up, the organisation's workspace and the main scenario",
      ai: "The agent's MVP: the teacher's scenario from uploading works to the report",
      ml: "The model's MVP: uploading a photo, the prediction and a human check",
      mobile: "The app's MVP: the main scenario offline, and sync",
      iot: "The device's MVP: sensor, data transmission and dashboard",
      fintech: "A payment-tracking MVP: invoice, payment and statement",
    },
  ),

  politics: course(
    [
      [
        ["Politics and power: sources and legitimacy", "Seminar: kinds of power in everyday life"],
        [
          "The state and institutions: the separation of powers in Kazakhstan",
          "Seminar: the branches of power under the 2026 Constitution of Kazakhstan",
        ],
        [
          "Public policy: the cycle from problem to evaluation",
          "Practice: public policy in the project's industry",
        ],
        "A diagram of the institutions that shape the project's industry",
      ],
      [
        [
          "Civil society: NGOs, media, communities",
          "Seminar: the role of NGOs in the project's industry",
        ],
        [
          "Citizen participation: elections, petitions, public consultations",
          "Practice: a draft regulation on the “Open Legal Acts” portal",
        ],
        ["Digital democracy and open data", "Practice: finding data on the open data portal"],
        "Comments on a draft regulation related to the industry",
      ],
      [
        ["Interest groups and lobbying", "Seminar: who wins and who loses from a decision"],
        [
          "Stakeholder analysis: influence and interest",
          "Practice: the project's stakeholder matrix",
        ],
        ["Negotiation and coalitions", "Practice: a role play, “negotiating a pilot”"],
        "A stakeholder map of the product with a strategy for each stakeholder",
      ],
      [
        [
          "Culture: the concepts and theories of cultural studies",
          "Seminar: the culture of Kazakhstan as a dialogue of cultures",
        ],
        [
          "Values and norms; Hofstede's cultural dimensions",
          "Practice: comparing cultural profiles",
        ],
        ["Communication and media", "Practice: analysing a media message"],
        "Essay: users' values and how the product takes them into account",
      ],
      [
        [
          "Intercultural communication: high- and low-context cultures",
          "Seminar: misunderstandings in communication",
        ],
        [
          "Localising meanings: symbols, colours, gestures",
          "Practice: a cultural audit of the interface",
        ],
        [
          "Multilingualism and language policy in Kazakhstan",
          "Seminar: interface languages and users' expectations",
        ],
        "Recommendations for the product's cultural adaptation",
      ],
    ],
    {
      edu: "Education policy: who decides on digital tools at school",
      health: "Digital health policy: stakeholders and rules",
      agro: "State support for agriculture and digital subsidies",
      fin: "Fintech regulation: who makes decisions and how",
      gov: "Digital government: citizen participation and feedback",
      industry: "Industrial policy and the stakeholders of digitalisation",
    },
  ),

  "web-2": course(
    [
      [
        ["HTTP: methods, status codes, headers", "Lab: curl requests to a public API"],
        ["REST: resources, identifiers, representations", "Lab: designing the product's API"],
        ["The OpenAPI specification and API versions", "Lab: OpenAPI for three resources"],
        "The product's API specification",
      ],
      [
        ["Sessions and cookies", "Lab: session sign-in"],
        ["Tokens, OAuth 2.0 and OpenID Connect", "Lab: sign-in through an external provider"],
        ["Authorisation: roles and permissions", "Lab: checking permissions on a resource"],
        "The product's model of roles and permissions, with tests",
      ],
      [
        ["Layers: handler, service, repository", "Lab: moving logic from the handler to a service"],
        ["Data access and transactions", "Lab: a repository with a transaction"],
        ["Pagination, filters and sorting", "Lab: a list with cursor pagination"],
        "The product's business logic layer",
      ],
      [
        ["Validating input against a schema", "Lab: request validation"],
        ["API errors: status codes and the error body format", "Lab: a single error format"],
        ["Idempotency and repeated requests", "Lab: an idempotency key when creating a resource"],
        "API tests for invalid input",
      ],
      [
        ["Background jobs and queues", "Lab: sending e-mails in the background"],
        [
          "Webhooks and integrations with external services",
          "Lab: receiving a webhook and verifying its signature",
        ],
        ["Rate limits and retries with backoff", "Lab: limiting the request rate"],
        "The product's API layer with documentation and tests",
      ],
    ],
    {
      web: "A SaaS REST API: organisations, users, roles and pagination",
      ai: "The agent's API: a job queue, a streamed answer and a log of model calls",
      ml: "A prediction service: file upload, queue, result",
      mobile: "The app's sync API: changes since a version, and conflicts",
      iot: "Ingesting readings: device authentication and batch upload",
      fintech: "A payment API: idempotency, bank webhooks and statuses",
    },
  ),

  stats: course(
    [
      [
        [
          "Probability: events, axioms, conditional probability",
          "Practice: conditional probability and Bayes' theorem",
        ],
        [
          "Random variables, expected value, variance",
          "Practice: simulating random variables in Python",
        ],
        [
          "Distributions: binomial, Poisson, normal",
          "Practice: distributions in the project's data",
        ],
        "Probability problems checked by simulation",
      ],
      [
        ["Descriptive statistics: mean, median, spread", "Practice: a summary of the pilot data"],
        ["Visualisation: histogram, box plot, scatter plot", "Practice: charts of the pilot data"],
        ["Outliers and missing values", "Practice: cleaning data"],
        "A descriptive report on the project's data",
      ],
      [
        ["Samples and the sampling distribution", "Practice: simulating the sample mean"],
        ["The central limit theorem", "Practice: the CLT on non-normal data"],
        [
          "Confidence intervals and the bootstrap",
          "Practice: an interval for the time saved, 43 → 26 minutes",
        ],
        "Confidence intervals for the pilot's metrics",
      ],
      [
        [
          "Hypotheses, type I and type II errors, the p-value",
          "Practice: the project's hypotheses",
        ],
        ["The t-test and the chi-squared test", "Practice: the difference before and after"],
        [
          "Power, sample size and multiple testing",
          "Practice: how many participants the pilot needs",
        ],
        "Testing the project's hypothesis with a power calculation",
      ],
      [
        ["Correlation and causation", "Practice: correlations in the pilot data"],
        [
          "Linear regression and the meaning of its coefficients",
          "Practice: a regression of marking time",
        ],
        ["A/B tests: design, analysis, pitfalls", "Practice: an A/B test plan for a feature"],
        "A statistical report on the product's pilot",
      ],
    ],
    {
      web: "An A/B test of SaaS onboarding: conversion and a confidence interval",
      ai: "Evaluating the agent: the share of correct answers with a confidence interval",
      ml: "Comparing two models with a statistical test",
      mobile: "App user retention by cohort",
      iot: "Control limits and anomaly detection in readings",
      fintech: "The distribution of payment amounts and thresholds for suspicious transactions",
    },
  ),

  ux: course(
    [
      [
        [
          "UX and UI: what experience design studies",
          "Practice: analysing a good and a bad service",
        ],
        ["Interviews and observation without prompting", "Practice: two interviews with users"],
        [
          "The customer journey map (CJM) and personas",
          "Practice: a journey map for the product's user",
        ],
        "A research report with a journey map and insights",
      ],
      [
        ["Information architecture: structure and navigation", "Practice: card sorting"],
        ["User scenarios and flows", "Practice: the flow of the main scenario"],
        ["The screen map and screen states", "Practice: screens with empty and error states"],
        "The product's information architecture",
      ],
      [
        ["Sketches and wireframes", "Practice: wireframes of the main scenario"],
        ["Interactive prototypes in Figma", "Practice: a clickable prototype"],
        ["Design critique", "Practice: critiquing prototypes in the group"],
        "A clickable prototype of the main scenario",
      ],
      [
        ["Grid, spacing, visual hierarchy", "Practice: a layout on a modular grid"],
        ["Typography, colour and contrast", "Practice: a palette and a type scale"],
        ["Design systems: components and tokens", "Practice: the product's component library"],
        "Mock-ups of the key screens in the design system",
      ],
      [
        ["Usability testing: plan and tasks", "Practice: a test plan"],
        [
          "Running the test and its metrics: success rate, time, SUS",
          "Practice: a test with 5 users",
        ],
        [
          "Accessibility: WCAG and inclusive design",
          "Practice: an accessibility audit of the mock-ups",
        ],
        "A usability test report and the corrected prototype",
      ],
    ],
    {
      web: "SaaS onboarding: the user's first success within 5 minutes",
      ai: "The agent's answer: how to show confidence, the source and an error",
      ml: "An interface for people to check predictions",
      mobile: "A one-handed mobile scenario without a network",
      iot: "A clear alarm panel: what happened and what to do",
      fintech: "Confirming a payment: trust, errors and cancellation",
    },
  ),

  basics: course(
    [
      [
        [
          "Law and the legal system of Kazakhstan; the Constitution",
          "Seminar: the hierarchy of legal acts",
        ],
        [
          "The civil-law contract: parties, subject matter, liability",
          "Practice: analysing a software development contract",
        ],
        [
          "Anti-corruption culture and conflicts of interest",
          "Case: gifts and conflicts of interest",
        ],
        "A training services contract for the product's pilot",
      ],
      [
        [
          "Forms of business: IP (sole proprietor) and LLP",
          "Practice: choosing a form for the project",
        ],
        ["Tax regimes for small businesses", "Practice: calculating taxes in a training example"],
        ["Registering through eGov and bookkeeping", "Practice: the steps to register as an IP"],
        "Comparing an IP and an LLP for your project",
      ],
      [
        ["Supply, demand and equilibrium", "Practice: supply and demand curves"],
        ["Elasticity and pricing", "Practice: the price elasticity of a subscription"],
        [
          "Market structures: competition and monopoly",
          "Seminar: the market of the project's industry",
        ],
        "An analysis of the market of the project's industry",
      ],
      [
        ["Costs: fixed and variable", "Practice: the product's costs"],
        ["Revenue, profit and margin", "Practice: a revenue model"],
        ["The break-even point", "Practice: the project's break-even point"],
        "The project's figures: costs, revenue, break-even",
      ],
      [
        [
          "Sustainable development and the UN goals",
          "Seminar: the Sustainable Development Goals and the product",
        ],
        [
          "The digital footprint: the energy of data centres and AI computing",
          "Practice: estimating the product's computing",
        ],
        [
          "The Environmental Code of Kazakhstan",
          "Practice: measures to reduce the digital footprint",
        ],
        "A report on the product's digital footprint and measures to reduce it",
      ],
    ],
    {
      edu: "The legal form and economics of an education start-up: school subscriptions",
      health: "A contract with a clinic and the economics of a medical service",
      agro: "An agricultural service: seasonal revenue and the break-even point",
      fin: "A fintech start-up: requirements for the business form and capital",
      gov: "Selling to the state: public procurement and B2G economics",
      industry: "A service for an enterprise: contract, liability, payback",
    },
  ),

  "practice-2": course(
    [
      [
        [
          "Approaching an organisation and agreeing on a pilot",
          "Hand in: the organisation's letter of consent",
        ],
        ["A contract or memorandum on the pilot", "Hand in: the signed memorandum"],
        ["Users' consent and the processing of personal data", "Hand in: consent forms"],
        "The pilot's set of documents",
      ],
      [
        ["The pilot's goals and success metrics", "Hand in: the pilot's metric tree"],
        ["Dates, participants and the plan", "Hand in: the schedule"],
        ["The pilot's risks and the response plan", "Hand in: a risk register"],
        "The pilot plan",
      ],
      [
        ["Onboarding users", "Hand in: instructions and user training"],
        ["The support channel and requests", "Hand in: a log of requests"],
        ["Quick fixes", "Hand in: fixes in releases"],
        "A report on user support",
      ],
      [
        ["Collecting quantitative data", "Hand in: an export of the metrics"],
        ["Collecting feedback", "Hand in: interviews and a survey"],
        ["Analysis: effect and limitations", "Hand in: the data analysis"],
        "An analytical note on the pilot",
      ],
      [
        ["The practice report", "Hand in: the report"],
        ["The decision: continue, change or stop", "Hand in: the decision and the beta plan"],
        ["Defending the practice", "Hand in: the defence and the organisation's review"],
        "The practice diary",
      ],
    ],
    {
      web: "A SaaS pilot in one organisation: 20 users, 4 weeks",
      ai: "The agent's pilot at a school: marking time and the quality of the comments",
      ml: "A pilot of the model on a real data stream with a human check",
      mobile: "A pilot of the app with field staff",
      iot: "A pilot of a sensor network on site",
      fintech: "A pilot of the payment service with entrepreneurs in test mode",
    },
  ),
};
