// Proto AI Engineering courses of year 3 (semesters 5–6), English text. Shape: ../eng-course-build.ts.
import { course, type EngCoursesText } from "../eng-course-build";

export const year3: EngCoursesText = {
  ml: course(
    [
      [
        [
          "Machine learning: supervised and unsupervised learning",
          "Lab: the project's task as a machine learning problem",
        ],
        ["Classification, regression, clustering", "Lab: three tasks on one dataset"],
        ["The baseline and the experiment cycle", "Lab: a baseline without training"],
        "Framing the project's task: goal, data, metric, baseline",
      ],
      [
        [
          "Collecting and labelling data, inter-annotator agreement",
          "Lab: labelling and the agreement of two annotators",
        ],
        [
          "Cleaning, missing values, encoding categories, scaling",
          "Lab: a preparation pipeline in scikit-learn",
        ],
        ["Data leakage and a correct split", "Lab: finding a leak in the features"],
        "The project's dataset with a description and a preparation pipeline",
      ],
      [
        ["Linear and logistic regression, regularisation", "Lab: logistic regression"],
        ["Decision trees", "Lab: a tree and feature importance"],
        [
          "Ensembles: random forest and gradient boosting",
          "Lab: gradient boosting and comparing models",
        ],
        "Comparing three models on the project's data",
      ],
      [
        ["Bias and variance, overfitting", "Lab: learning curves"],
        ["Cross-validation and the hold-out set", "Lab: k-fold and stratification"],
        ["Hyperparameter tuning", "Lab: grid search and random search"],
        "An experiment protocol with validation and hyperparameter tuning",
      ],
      [
        [
          "Classification metrics: precision, recall, F1, ROC-AUC",
          "Lab: a threshold based on the cost of errors",
        ],
        ["Regression metrics and calibration", "Lab: MAE, RMSE and calibration"],
        ["Error analysis and model fairness", "Lab: errors by subgroup"],
        "The model layer: a trained model, a quality report and a model card",
      ],
    ],
    {
      web: "A SaaS customer churn model based on usage events",
      ai: "A classifier of pupils' error types for routing to the agent",
      ml: "Recognising an object in photos, with an error report",
      mobile: "A compact on-device classifier and a latency measurement",
      iot: "Predicting equipment failure from sensor readings",
      fintech: "Scoring fraudulent transactions and choosing the threshold",
    },
  ),

  arch: course(
    [
      [
        [
          "Software architecture: the decisions that are expensive to change",
          "Practice: the architectural decisions of a familiar product",
        ],
        ["Quality attributes and quality scenarios", "Practice: the product's quality scenarios"],
        ["Trade-offs and the ATAM method", "Practice: a table of trade-offs"],
        "The product's quality requirements as scenarios",
      ],
      [
        [
          "Modularity: cohesion and coupling",
          "Practice: the dependencies of the project's modules",
        ],
        ["Layered and hexagonal architecture", "Practice: ports and adapters in the project"],
        ["Domain-driven design: bounded contexts", "Practice: the product's context map"],
        "A diagram of the product's modules with dependency rules",
      ],
      [
        ["The modular monolith and microservices", "Practice: when to split services"],
        ["Event-driven architecture", "Practice: domain events"],
        [
          "Data consistency across services: sagas and the outbox",
          "Practice: an order checkout saga",
        ],
        "The “monolith or services” decision for the product, with reasons",
      ],
      [
        ["Queues and message brokers", "Practice: processing a task asynchronously"],
        ["Caching: strategies and invalidation", "Practice: a cache for a frequent query"],
        ["API gateway, rate limiting, retries", "Practice: a gateway in front of the services"],
        "The product's integration diagram with a queue and a cache",
      ],
      [
        ["The C4 model: context, containers, components", "Practice: C4 diagrams of the product"],
        ["Architecture decision records (ADR)", "Practice: three ADRs for the project"],
        [
          "Architecture review and the evolution of a system",
          "Practice: reviewing a neighbouring team's architecture",
        ],
        "The architecture layer: C4, ADRs and quality scenarios in the repository",
      ],
    ],
    {
      web: "The architecture of a multi-tenant SaaS: isolation, scale, billing",
      ai: "The agent's architecture: orchestrator, tools, memory and log",
      ml: "The architecture of training and inference: batch and online modes",
      mobile: "An offline-first architecture: local storage and sync",
      iot: "A “device — gateway — cloud” architecture with buffering",
      fintech: "The architecture of the payment flow: ledger, idempotency, reconciliation",
    },
  ),

  systems: course(
    [
      [
        [
          "The operating system: the kernel and system calls",
          "Lab: a program's system calls with strace",
        ],
        ["Processes and threads, scheduling", "Lab: processes and threads in Python"],
        ["Virtual memory and processor caches", "Lab: measuring memory access"],
        "How the product uses processes, threads and memory",
      ],
      [
        ["File systems: inodes, directories, journaling", "Lab: how files are organised in Linux"],
        ["Access rights and users", "Lab: permissions on the service's directories"],
        ["Input/output and buffering", "Lab: write speed with and without a buffer"],
        "A diagram of access rights on the product's server",
      ],
      [
        ["The OSI and TCP/IP models, IP addressing", "Lab: addresses and routes in a network"],
        ["DNS and routing", "Lab: the path of a DNS query"],
        ["HTTP and TLS", "Lab: the TLS handshake in Wireshark"],
        "A diagram of the network path of a request to the product",
      ],
      [
        ["TCP and UDP sockets", "Lab: a client and a server on sockets"],
        ["Latency and throughput", "Lab: measuring latency and speed"],
        ["A concurrent server: threads and asynchrony", "Lab: an asynchronous server"],
        "Measuring the performance of the product's network part",
      ],
      [
        ["System and application logs", "Lab: the cause of a failure from the logs"],
        [
          "Network utilities: ping, traceroute, ss, tcpdump",
          "Lab: diagnosing an unavailable service",
        ],
        ["Profiling the processor and memory", "Lab: profiling a slow function"],
        "A guide to diagnosing the product, for the team",
      ],
    ],
    {
      web: "The load profile of a web server: processes, connections, latency",
      ai: "Network latency of model calls, and timeouts",
      ml: "Loading data during training: input/output and bottlenecks",
      mobile: "Mobile networks: unstable connections, retries and saving data",
      iot: "Device connectivity: MQTT over TCP and power consumption",
      fintech: "A secure channel to the bank: TLS, certificates, timeouts",
    },
  ),

  qa: course(
    [
      [
        ["Software quality and the role of testing", "Practice: what can break in the product"],
        ["Kinds and levels of testing", "Practice: the product's test matrix"],
        ["The test pyramid and test design", "Practice: equivalence classes and boundary values"],
        "The product's testing strategy",
      ],
      [
        ["Unit tests: the AAA pattern and isolation", "Lab: unit tests for a service"],
        ["Test doubles: stubs and mocks", "Lab: a test that replaces an external API"],
        ["Integration tests with a database", "Lab: a repository test on a test database"],
        "Unit and integration tests for the key logic",
      ],
      [
        ["End-to-end tests with Playwright", "Lab: an end-to-end test of the main scenario"],
        ["Test data and fixtures", "Lab: generating test data"],
        ["Flaky tests and how to cure them", "Lab: the cause of a flaky test"],
        "End-to-end tests of the main scenarios",
      ],
      [
        ["Regression testing", "Lab: a regression suite"],
        ["Tests in CI", "Lab: tests on every pull request"],
        ["Performance and security testing", "Lab: a simple load test"],
        "A CI pipeline with tests and a report",
      ],
      [
        ["Quality metrics: coverage, defects, time to fix", "Practice: a quality dashboard"],
        ["The defect life cycle and the bug report", "Practice: bug reports to a template"],
        ["Exploratory testing", "Practice: an exploratory testing session"],
        "The quality layer: tests, CI and a release quality report",
      ],
    ],
    {
      web: "End-to-end tests of a SaaS by user role",
      ai: "An evaluation set for the agent: reference works and checking the answers",
      ml: "Tests of data and model: schema, distributions, quality regression",
      mobile: "Tests on different devices and without a network",
      iot: "Firmware tests on a test bench with a simulated sensor",
      fintech: "Tests of money operations: tiyn, rounding, double charging",
    },
  ),

  product: course(
    [
      [
        [
          "The role of the product manager",
          "Practice: the product through the eyes of the user and the business",
        ],
        ["Jobs to be done: the job a product is “hired” for", "Practice: a JTBD interview"],
        ["The value proposition", "Practice: the value proposition canvas"],
        "The jobs of the product's users, from the interviews",
      ],
      [
        ["The North Star metric", "Practice: the product's North Star"],
        ["The metric tree", "Practice: the product's metric tree"],
        ["Vanity metrics and counter-metrics", "Practice: counter-metrics for the North Star"],
        "The product's metric tree with formulas",
      ],
      [
        ["RICE prioritisation", "Practice: scoring the backlog with RICE"],
        ["MoSCoW and the Kano model", "Practice: classifying features"],
        ["Product hypotheses and experiments", "Practice: “if — then — because” hypotheses"],
        "A prioritised backlog of hypotheses",
      ],
      [
        ["Events and the tracking plan", "Practice: the product's event plan"],
        ["Funnels and conversion", "Practice: the funnel of the main scenario"],
        ["Cohorts and retention", "Practice: cohort analysis"],
        "Product analytics with a dashboard",
      ],
      [
        ["A roadmap by outcomes, not by features", "Practice: a roadmap for a quarter"],
        ["Stakeholders and communication", "Practice: a product update for stakeholders"],
        ["Data-informed decisions", "Practice: a decision based on the pilot data"],
        "The product layer: metrics, analytics and a roadmap",
      ],
    ],
    {
      web: "The SaaS activation funnel and the share of active organisations",
      ai: "The agent's value: time saved and suggestions accepted",
      ml: "The model's usefulness for the user's decision as a product metric",
      mobile: "App retention on days 1, 7 and 30",
      iot: "The device's value: incidents prevented on site",
      fintech: "Metrics of a payment product: successful payments and support requests",
    },
  ),

  "track-1": course(
    [
      [
        [
          "The track's technology landscape: what industry uses",
          "Practice: a map of the track's technologies",
        ],
        ["Criteria for choosing a stack: task, team, cost", "Practice: a criteria matrix"],
        ["Technology maturity and community", "Practice: assessing the maturity of three tools"],
        "A review of the track's technologies and the choice of a stack for the project",
      ],
      [
        [
          "How to read a specification and a standard",
          "Practice: notes on the track's key standard",
        ],
        [
          "Documentation, examples and library source code",
          "Practice: answering a question from the source code",
        ],
        ["Limitations and licences", "Practice: the licences of the project's dependencies"],
        "Notes on the specifications with questions for the team",
      ],
      [
        ["The technical spike: question, time box, success criterion", "Practice: a spike plan"],
        ["A solution on a small example", "Practice: a spike in a separate branch"],
        ["Measurements and conclusions", "Practice: measuring a key characteristic"],
        "A spike report: question, experiment, conclusion",
      ],
      [
        ["Alternatives and comparison criteria", "Practice: two alternatives on one task"],
        ["Total cost of ownership and risks", "Practice: a risk table"],
        ["The decision and recording it in an ADR", "Practice: an ADR on the choice of technology"],
        "A comparative analysis with a recommendation",
      ],
      [
        ["The structure of a technical report", "Practice: a draft report"],
        ["A demo for the team and the teacher", "Practice: the spike demo"],
        ["Defending the elective block", "Practice: the defence and answering questions"],
        "The elective block's technical report and demo",
      ],
    ],
    {
      web: "Choosing a framework and rendering approach for a SaaS: a spike and an ADR",
      ai: "Comparing agent frameworks and the MCP protocol on the project's task",
      ml: "Comparing training libraries and model formats",
      mobile: "Native or cross-platform development: a spike of one screen",
      iot: "Choosing a microcontroller and a communication protocol by power consumption",
      fintech: "Integrating with a payment gateway in test mode: a spike and risks",
    },
  ),

  "studio-beta": course(
    [
      [
        ["The beta: entry and exit criteria", "Hand in: the beta criteria"],
        ["Auditing the product before the beta", "Hand in: a list of blockers"],
        ["The beta plan", "Hand in: the beta plan"],
        "The beta document: criteria, participants, dates",
      ],
      [
        ["The release process and environments", "Hand in: a diagram of the environments"],
        ["Feature flags and gradual rollout", "Hand in: a feature behind a flag"],
        ["Rolling back a release", "Hand in: a tested rollback"],
        "The product's release procedure",
      ],
      [
        ["Logs: structure and levels", "Hand in: structured logs"],
        ["Metrics and dashboards", "Hand in: the product dashboard"],
        ["Request tracing", "Hand in: a trace of the main scenario"],
        "The product's observability: logs, metrics, traces",
      ],
      [
        ["Technical debt: kinds and tracking", "Hand in: a technical debt register"],
        ["Refactoring under the protection of tests", "Hand in: refactoring a module"],
        ["Time for debt in every iteration", "Hand in: a plan to pay off the debt"],
        "A report on technical debt",
      ],
      [
        ["Documentation for users", "Hand in: help pages for the main scenarios"],
        ["In-product onboarding", "Hand in: hints and empty states"],
        ["Defending the beta", "Hand in: the beta demo and report"],
        "A knowledge base for the beta's users",
      ],
    ],
    {
      web: "A SaaS beta for three organisations with feature flags",
      ai: "The agent's beta: a log of answers, quality evaluation and teachers' feedback",
      ml: "The model's beta: quality monitoring and manual review",
      mobile: "The app's beta through the stores' test channels",
      iot: "A beta of the device network and over-the-air firmware updates",
      fintech: "A beta of the payment service in the bank's test environment",
    },
  ),

  dl: course(
    [
      [
        ["The neuron, the layer, the activation function", "Lab: a perceptron in NumPy"],
        ["Backpropagation", "Lab: training a network in PyTorch"],
        ["Optimisers, regularisation, normalisation", "Lab: Adam, dropout and a comparison"],
        "A multilayer network for the project's task",
      ],
      [
        ["Convolutional networks", "Lab: a convolutional network for image classification"],
        ["Transfer learning", "Lab: fine-tuning a pretrained network"],
        ["Recurrent networks and sequences", "Lab: an LSTM for a time series"],
        "A transfer learning model on the project's data",
      ],
      [
        ["The attention mechanism", "Lab: attention by hand on a small example"],
        ["The transformer architecture", "Lab: a transformer block"],
        ["Tokenisation and positional encoding", "Lab: a tokeniser and the context length"],
        "A walk-through of the paper “Attention Is All You Need” with a diagram",
      ],
      [
        ["Pretraining large language models", "Lab: generation and temperature"],
        ["Fine-tuning and LoRA", "Lab: LoRA on a small model"],
        ["Prompts and tool calling", "Lab: an agent with tools through an API"],
        "Prompting or fine-tuning: a comparison on the project's task",
      ],
      [
        ["Embeddings and vector search", "Lab: a vector index"],
        ["RAG: retrieval and generation", "Lab: RAG over a knowledge base"],
        [
          "Evaluating generation: references, a judge model, people",
          "Lab: an evaluation set and metrics",
        ],
        "The AI layer: a model or RAG with an evaluation set",
      ],
    ],
    {
      web: "Search over an organisation's documents with RAG in a SaaS",
      ai: "The teacher's agent: RAG over teaching materials and answer evaluation",
      ml: "Fine-tuning a convolutional network on the project's data",
      mobile: "A quantised model on the device",
      iot: "Anomaly detection with an autoencoder on sensor readings",
      fintech: "A transaction sequence model for anti-fraud",
    },
  ),

  security: course(
    [
      [
        ["Confidentiality, integrity, availability", "Practice: the product's assets"],
        ["Threat modelling with STRIDE", "Practice: the product's threat model"],
        [
          "Least privilege and defence in depth",
          "Practice: protection principles in the project's architecture",
        ],
        "The product's threat model with protective measures",
      ],
      [
        ["Injection: SQL and OS commands", "Lab: an SQL injection and its fix"],
        ["XSS and CSRF", "Lab: XSS and a content security policy"],
        ["Broken access control", "Lab: reaching someone else's data by ID, and the protection"],
        "An audit of the product against the OWASP Top 10",
      ],
      [
        ["Hashing and storing passwords", "Lab: bcrypt or Argon2"],
        ["Symmetric and asymmetric encryption", "Lab: encrypting data at rest"],
        ["TLS and certificates", "Lab: setting up HTTPS"],
        "The product's cryptography diagram",
      ],
      [
        ["Secrets: storage and rotation", "Lab: secrets in a vault, not in the code"],
        ["Authentication: multi-factor protection and sessions", "Lab: two-factor authentication"],
        ["Audit logs and incident response", "Lab: a log of access to personal data"],
        "A procedure for access and secrets",
      ],
      [
        [
          "Prompt injection: direct and indirect",
          "Lab: an attack through the text of a pupil's work",
        ],
        ["Leaks through the model and its training data", "Lab: a personal data filter"],
        ["Risks from the OWASP Top 10 for LLM Applications", "Lab: protecting an agent with tools"],
        "The security layer: threat model, fixes and tests",
      ],
    ],
    {
      web: "Isolating SaaS tenants' data and testing for leaks",
      ai: "Protecting the agent from prompt injection in uploaded works",
      ml: "Attacks on the model: adversarial examples and data poisoning",
      mobile: "Secure storage of tokens and data on the device",
      iot: "Secure boot and firmware updates",
      fintech: "Protecting payments: request signing, 3-D Secure, anti-fraud",
    },
  ),

  devops: course(
    [
      [
        ["DevOps culture: flow, feedback, learning", "Practice: a value stream map"],
        ["The DORA metrics", "Practice: the team's delivery metrics"],
        ["Service ownership in the team", "Practice: an ownership agreement"],
        "Assessing the delivery process with the DORA metrics",
      ],
      [
        ["Containers and isolation", "Lab: the product's Dockerfile"],
        ["Images: layers, size, security", "Lab: a multi-stage build"],
        [
          "Docker Compose: several services together",
          "Lab: the application and the database in Compose",
        ],
        "Containerising the product",
      ],
      [
        ["Continuous integration", "Lab: a GitHub Actions pipeline"],
        ["Continuous delivery and deployment", "Lab: deploying on a tag"],
        ["Rollout strategies: blue-green and canary", "Lab: a canary rollout"],
        "A pipeline from commit to production",
      ],
      [
        ["Infrastructure as code: Terraform", "Lab: infrastructure as code"],
        ["Environments: development, staging, production", "Lab: configuration per environment"],
        ["Kubernetes: pods, services, deployments", "Lab: the product in Kubernetes"],
        "The product's infrastructure as code",
      ],
      [
        ["Cloud models: IaaS, PaaS, serverless", "Practice: choosing a model for the product"],
        ["Cloud costs and FinOps", "Practice: an infrastructure budget"],
        ["Keeping data in Kazakhstan", "Practice: where to store the product's personal data"],
        "The infrastructure layer: containers, pipeline, IaC and budget",
      ],
    ],
    {
      web: "Zero-downtime SaaS deployment with a canary rollout",
      ai: "The agent's infrastructure: a queue, workers and secrets for the model keys",
      ml: "A pipeline for training and shipping a model in a container",
      mobile: "CI/CD for a mobile app: build, signing, publishing",
      iot: "Over-the-air firmware updates for devices",
      fintech: "An isolated payment environment and an infrastructure audit",
    },
  ),

  data: course(
    [
      [
        [
          "Data sources: events, databases, files, APIs",
          "Lab: an inventory of the product's sources",
        ],
        ["Data quality: completeness, accuracy, timeliness", "Lab: quality checks"],
        ["Data contracts", "Lab: an event contract"],
        "A catalogue of sources with quality metrics",
      ],
      [
        ["ETL and ELT", "Lab: loading from an API into a warehouse"],
        ["Orchestration: Airflow and DAGs", "Lab: a DAG for a daily load"],
        ["Idempotency and reloading", "Lab: a rerun without duplicates"],
        "The product's data loading pipeline",
      ],
      [
        ["The warehouse and data marts: the star schema", "Lab: a star schema"],
        ["Columnar databases and the Parquet format", "Lab: querying Parquet in DuckDB"],
        ["Transformations in dbt", "Lab: dbt models with tests"],
        "A data mart for product analytics",
      ],
      [
        ["Batch and stream processing", "Lab: comparing the two approaches"],
        ["Event queues: Kafka", "Lab: an event stream"],
        ["Windows and lateness in streams", "Lab: a windowed aggregate"],
        "The product's event stream with aggregates",
      ],
      [
        ["The data catalogue and metadata", "Lab: describing datasets"],
        ["Data lineage", "Lab: a lineage graph"],
        ["Data access and anonymisation", "Lab: masking personal data"],
        "The data layer: pipelines, a data mart and access rules",
      ],
    ],
    {
      web: "An analytical warehouse for a SaaS: usage events by organisation",
      ai: "An anonymised dataset of the agent's dialogues for quality evaluation",
      ml: "A versioned pipeline for preparing training data",
      mobile: "Collecting app events with offline work taken into account",
      iot: "Stream processing of sensor readings, and alarms",
      fintech: "A transaction warehouse and daily reconciliation",
    },
  ),

  marketing: course(
    [
      [
        ["Marketing: from the product to the market", "Practice: the product's marketing task"],
        ["Market segmentation and target segments", "Practice: the industry's segments"],
        ["Market size: TAM, SAM, SOM", "Practice: a bottom-up market size calculation"],
        "A market analysis with TAM, SAM and SOM",
      ],
      [
        ["The value proposition", "Practice: a value proposition for a segment"],
        ["Positioning and competitors", "Practice: a positioning map"],
        ["The brand and the key message", "Practice: the product's messaging system"],
        "The product's positioning document",
      ],
      [
        ["Acquisition channels", "Practice: choosing channels with the Bullseye framework"],
        ["The AARRR funnel", "Practice: the product's funnel"],
        ["Sales and marketing in B2B and B2G", "Practice: the purchasing path in an organisation"],
        "A marketing plan for a quarter",
      ],
      [
        ["Content marketing", "Practice: a content plan"],
        ["Search engine optimisation and search advertising", "Practice: a keyword list"],
        ["Communities and word of mouth", "Practice: a plan for a user community"],
        "Launching one channel, with a report",
      ],
      [
        ["Growth experiments", "Practice: a backlog of experiments"],
        ["CAC, LTV and payback", "Practice: calculating CAC and LTV"],
        [
          "The Law of Kazakhstan “On Advertising” and marketing ethics",
          "Practice: checking an advert's compliance with the law",
        ],
        "The marketing layer: positioning, a channel and metrics",
      ],
    ],
    {
      edu: "Reaching schools: subject associations, teachers' councils, education departments",
      health: "Marketing a medical service: trust, doctors, advertising restrictions",
      agro: "Promoting an agricultural service: cooperatives, seasonality, field demonstrations",
      fin: "Fintech marketing: trust, the regulator's requirements, referrals",
      gov: "B2G promotion: pilots, public procurement and case studies for akimats",
      industry: "Marketing to enterprises: payback, pilot, deal cycle",
    },
  ),

  "track-2": course(
    [
      [
        [
          "Integrating the track's technology into the product's architecture",
          "Practice: integration points",
        ],
        ["Contracts and module boundaries", "Practice: the interface of the track's module"],
        ["Step-by-step rollout behind a feature flag", "Practice: a rollout behind a flag"],
        "An integration plan with boundaries and a contract",
      ],
      [
        ["The technology's limitations: what it cannot do", "Practice: a list of limitations"],
        ["Trade-offs: quality, speed, cost", "Practice: a trade-off matrix"],
        ["Degradation on failure", "Practice: the product's behaviour when the technology fails"],
        "A report on limitations and trade-offs",
      ],
      [
        ["The feature's load profile", "Practice: a load test"],
        ["Cost: computing, storage, external APIs", "Practice: a budget for 1000 users"],
        ["Cost optimisation", "Practice: cutting the cost by 20%"],
        "A model of load and cost",
      ],
      [
        ["The layer's logs", "Practice: logs of the track's module"],
        ["The layer's metrics and service level objectives", "Practice: the module's metrics"],
        ["Alerts", "Practice: an alerting rule"],
        "A dashboard and alerts for the track's module",
      ],
      [
        ["Preparing for review", "Practice: a description of the solution"],
        ["Peer review", "Practice: reviewing someone else's solution"],
        ["Fixes after review and the defence", "Practice: defending the block"],
        "The elective block's final report",
      ],
    ],
    {
      web: "SaaS billing and subscriptions: integration, payment system failure, cost",
      ai: "The agent's tools through MCP: integration, failures, token cost",
      ml: "The model in the product: latency, inference cost, degradation",
      mobile: "Push notifications and background sync within the OS's limits",
      iot: "A device gateway: buffering, load, connectivity cost",
      fintech: "Integrating with a bank: statements, reconciliation, channel failure",
    },
  ),

  "practice-3": course(
    [
      [
        ["Recruiting beta testers", "Hand in: a list of participants and consent forms"],
        ["Feedback channels", "Hand in: a feedback form and a log"],
        ["Analysing feedback", "Hand in: a summary of the feedback"],
        "A beta test report",
      ],
      [
        ["The load test plan", "Hand in: the load profile"],
        ["Running the load test", "Hand in: the test results"],
        ["Removing bottlenecks", "Hand in: a repeat test"],
        "A load testing report",
      ],
      [
        ["A security audit against a checklist", "Hand in: the vulnerabilities found"],
        ["Fixing vulnerabilities", "Hand in: fixes with tests"],
        ["Re-checking", "Hand in: the repeat audit report"],
        "A security audit report",
      ],
      [
        ["User support", "Hand in: a log of requests"],
        ["Incident response", "Hand in: an incident review"],
        ["The support knowledge base", "Hand in: knowledge base articles"],
        "A report on support and incidents",
      ],
      [
        ["Production readiness criteria", "Hand in: a readiness checklist"],
        ["The panel's decision", "Hand in: the decision and the launch plan"],
        ["Defending the practice", "Hand in: the report and the organisation's review"],
        "The practice diary",
      ],
    ],
    {
      web: "A SaaS beta: a load 10 times the pilot's and an audit of data isolation",
      ai: "The agent's beta: 20 calls per set of 10 works, quality and cost",
      ml: "The model's beta: data drift and manual review of a sample",
      mobile: "The app's beta on different devices and networks",
      iot: "A device beta: a month of continuous operation and a record of failures",
      fintech: "A payments beta: reconciliation, refunds and a security audit",
    },
  ),
};
