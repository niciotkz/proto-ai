// Proto AI Engineering courses of year 4 (semesters 7–8), English text. Shape: ../eng-course-build.ts.
import { course, type EngCoursesText } from "../eng-course-build";

export const year4: EngCoursesText = {
  sre: course(
    [
      [
        [
          "Reliability as a property of the product; the principles of SRE",
          "Practice: what “the product works” means for the user",
        ],
        ["SLI, SLO and SLA", "Practice: the SLI and SLO of the main scenario"],
        ["The error budget and release decisions", "Practice: an error budget policy"],
        "The product's SLO document",
      ],
      [
        ["Monitoring: the four golden signals", "Lab: a dashboard of the four signals"],
        ["Alerting on symptoms, not causes", "Lab: alerts on error budget burn"],
        ["On-call duty and runbooks", "Lab: a runbook for a frequent failure"],
        "The product's monitoring and alerts",
      ],
      [
        ["Horizontal and vertical scaling", "Lab: replicas behind a load balancer"],
        ["Caches and CDNs", "Lab: a cache and measuring the load on the database"],
        ["Queues and smoothing peaks", "Lab: a queue for a heavy operation"],
        "A plan for scaling to 10 times more users",
      ],
      [
        ["Timeouts, retries and the circuit breaker", "Lab: a circuit breaker for an external API"],
        [
          "Replication and disaster recovery: RPO and RTO",
          "Lab: point-in-time recovery of the database",
        ],
        ["Chaos engineering", "Lab: a drill that switches off a dependency"],
        "A disaster recovery plan, tested",
      ],
      [
        ["The incident: roles and communication", "Practice: a training incident"],
        ["Blameless incident review", "Practice: a postmortem of the training incident"],
        ["Acting on the reviews", "Practice: a tracker of postmortem actions"],
        "The reliability layer: SLOs, monitoring, a recovery plan and a postmortem",
      ],
    ],
    {
      web: "SaaS SLOs per organisation and scaling at peak hours",
      ai: "The agent's reliability: model timeouts, a fallback model and a queue",
      ml: "Inference reliability: switching to a simple model on failure",
      mobile: "Sync reliability: retries, conflicts, client monitoring",
      iot: "Device network reliability: lost connections and an on-device buffer",
      fintech: "Payment reliability: reconciliation, reprocessing, zero data loss",
    },
  ),

  mlops: course(
    [
      [
        [
          "The model life cycle: from experiment to operation",
          "Lab: the path of the project's model",
        ],
        ["Tracking experiments in MLflow", "Lab: experiments in MLflow"],
        ["The model registry and stages", "Lab: registering and promoting a model"],
        "A diagram of the life cycle of the project's model",
      ],
      [
        ["Data versions and DVC", "Lab: dataset versions"],
        ["Model versions and reproducibility", "Lab: reproducing training from a version"],
        [
          "Prompt versions and testing them",
          "Lab: a prompt under version control with an evaluation set",
        ],
        "A reproducible training or prompt pipeline",
      ],
      [
        ["Monitoring quality in operation", "Lab: a model quality dashboard"],
        ["Data drift and concept drift", "Lab: detecting drift"],
        ["User ratings as labels", "Lab: collecting user ratings"],
        "Monitoring of the model or agent, with alerts",
      ],
      [
        ["Online evaluation and shadow mode", "Lab: a shadow launch of a new model"],
        ["A/B testing models", "Lab: an A/B test of two prompts"],
        [
          "Evaluating LLM applications: test sets and a judge model",
          "Lab: a regression evaluation of the agent",
        ],
        "A protocol for comparing versions of a model or prompt",
      ],
      [
        ["Inference cost: tokens, GPUs, caching", "Lab: the cost of checking one set of works"],
        ["Latency and throughput: batching, quantisation", "Lab: quantisation and measurement"],
        ["Routing requests between models", "Lab: a cheap model for simple tasks"],
        "The MLOps layer: registry, monitoring, evaluation and an inference budget",
      ],
    ],
    {
      web: "Models in a SaaS: versions for each organisation, and rollback",
      ai: "The agent's LLMOps: prompt versions, evaluating 20 calls per set, cost",
      ml: "The model's full cycle: registry, drift monitoring, retraining",
      mobile: "Updating the model on devices and version control",
      iot: "A model on edge devices: updates and monitoring",
      fintech: "An anti-fraud model: decision audit, explainability, monitoring",
    },
  ),

  law: course(
    [
      [
        [
          "The Law of Kazakhstan “On Personal Data and Their Protection”: key concepts",
          "Practice: which personal data the product collects",
        ],
        [
          "Consent to collection and processing, purposes and retention periods",
          "Practice: the product's consent form",
        ],
        [
          "Storing data in Kazakhstan and cross-border transfer",
          "Practice: a diagram of where the product stores data",
        ],
        "The product's privacy policy",
      ],
      [
        [
          "Regulating AI: the approaches of the EU and Kazakhstan",
          "Seminar: risk levels of AI systems",
        ],
        [
          "Transparency: the user knows that AI is at work",
          "Practice: an AI notice in the product",
        ],
        [
          "Responsibility for AI decisions and human oversight",
          "Practice: where in the product a person decides",
        ],
        "Assessing the product against the requirements for AI systems",
      ],
      [
        [
          "Copyright in programs and databases",
          "Practice: who owns the code of a student and of a team",
        ],
        ["Open-source licences: MIT, Apache, GPL", "Practice: an audit of dependency licences"],
        [
          "Training data and generated output",
          "Seminar: rights to data and to texts created by AI",
        ],
        "A report on the product's intellectual property",
      ],
      [
        ["The user agreement", "Practice: the product's user agreement"],
        ["The SLA and the contract with an organisation", "Practice: an SLA for the pilot client"],
        ["NDAs and agreements within the team", "Practice: an agreement between team members"],
        "The product's set of contracts",
      ],
      [
        [
          "The Law of Kazakhstan “On Consumer Protection” and digital services",
          "Practice: the rights of the product's user",
        ],
        ["Liability for errors and outages", "Case: an AI error caused damage"],
        ["Resolving disputes", "Practice: the complaints procedure in the product"],
        "The legal layer: policy, agreements and a register of legal risks",
      ],
    ],
    {
      edu: "Minors' data: parental consent and the school's access",
      health: "Medical confidentiality and processing health data",
      agro: "Rights to field data: the farmer, the cooperative, the service",
      fin: "Fintech: the regulator's requirements, anti-money laundering, bank secrecy",
      gov: "Requirements for state information systems and citizens' data",
      industry: "Industrial data, trade secrets and occupational safety",
    },
  ),

  finance: course(
    [
      [
        ["Unit economics: the unit and the margin", "Practice: the product's unit economics"],
        ["CAC and LTV", "Practice: CAC and LTV from the pilot data"],
        ["Customer payback and the model's sensitivity", "Practice: a sensitivity analysis"],
        "The product's unit economics with assumptions",
      ],
      [
        [
          "Monetisation models: subscription, transactions, licences",
          "Practice: choosing a monetisation model",
        ],
        ["Pricing: value, costs, competitors", "Practice: a pricing table"],
        ["Price tests", "Practice: a price test plan"],
        "The monetisation model and pricing plans",
      ],
      [
        ["The financial model: revenue, costs, hiring", "Practice: a financial model for 3 years"],
        ["Cash flow and runway", "Practice: a cash flow forecast"],
        ["Scenarios and risks", "Practice: base, pessimistic and optimistic scenarios"],
        "The product's financial model",
      ],
      [
        ["Grants and state support", "Practice: suitable grants"],
        ["Accelerators and business angels", "Practice: an application to an accelerator"],
        ["Venture investment: rounds, equity, valuation", "Practice: a cap table"],
        "A fundraising plan",
      ],
      [
        ["The pitch to an investor", "Practice: a pitch deck"],
        ["The term sheet and the terms of a deal", "Practice: analysing a term sheet"],
        ["Negotiation", "Practice: a training negotiation"],
        "The finance layer: model, pricing and pitch",
      ],
    ],
    {
      edu: "Selling to schools: a subscription per teacher or per school",
      health: "A medical service: the clinic pays or the insurer does",
      agro: "An agricultural service: seasonality and payment after the harvest",
      fin: "Fintech: fees, risks and capital requirements",
      gov: "B2G: public procurement, the budget cycle and ongoing support",
      industry: "A solution for a factory: payback through less downtime",
    },
  ),

  writing: course(
    [
      [
        [
          "Documentation genres in the Diátaxis framework",
          "Practice: the genres of the product's documentation",
        ],
        ["User guides and instructions", "Practice: step-by-step instructions"],
        ["Explanation and reference", "Practice: a page explaining the architecture"],
        "The product's documentation plan",
      ],
      [
        [
          "API documentation: reference and examples",
          "Practice: documentation for three API methods",
        ],
        ["Code examples and the quick start", "Practice: a quick start in 5 minutes"],
        ["Docs as code", "Practice: a documentation site built from the repository"],
        "The product's API documentation",
      ],
      [
        ["The research paper: the IMRaD structure", "Practice: analysing a paper by IMRaD"],
        ["Abstract, introduction and methods", "Practice: an abstract on the pilot's results"],
        ["Results and discussion", "Practice: tables and charts of the results"],
        "A draft paper on the pilot's results",
      ],
      [
        ["The literature review", "Practice: finding sources in research databases"],
        ["Citation and referencing styles", "Practice: a reference list in one style"],
        ["Academic integrity and AI", "Practice: an AI-use statement for the paper"],
        "A literature review on the project's topic",
      ],
      [
        ["Clarity: one sentence, one idea", "Practice: editing a paragraph"],
        ["Precision and terminology", "Practice: checking terms"],
        ["Concision and peer review", "Practice: peer review in pairs"],
        "The documentation layer: guide, API and paper",
      ],
    ],
    {
      web: "SaaS documentation: quick start, help, API",
      ai: "A paper on the pilot of the teacher's agent: 43 → 26 minutes, and its limitations",
      ml: "A model report in the form of a research paper with a model card",
      mobile: "The app's help pages and release notes",
      iot: "A technical description of the device and an installation guide",
      fintech: "Payment API documentation and a security policy",
    },
  ),

  "track-3": course(
    [
      [
        ["Bottlenecks of the track's technology as it grows", "Practice: a load growth profile"],
        ["Scaling strategies", "Practice: a scaling plan for the track's module"],
        ["Verifying the scaling", "Practice: a load test after the changes"],
        "A report on scaling the solution",
      ],
      [
        [
          "Failures of the track's technology and their consequences",
          "Practice: failure mode and effects analysis (FMEA)",
        ],
        ["Redundancy and degradation", "Practice: a fallback path"],
        ["Failure drills", "Practice: a failure drill"],
        "The module's fault tolerance plan",
      ],
      [
        ["Threats to the track's technology", "Practice: the module's threat model"],
        ["Protective measures", "Practice: fixes based on the threat model"],
        ["Verifying the protection", "Practice: the module's security tests"],
        "A security report on the track's module",
      ],
      [
        ["Documentation for support: the runbook", "Practice: the module's runbook"],
        ["Common problems and solutions", "Practice: a known issues database"],
        ["Handing the module over to support", "Practice: support accepts the module"],
        "A documentation package for support",
      ],
      [
        ["A talk for junior students: structure", "Practice: a talk plan"],
        ["A workshop and its materials", "Practice: workshop materials"],
        ["The talk and feedback", "Practice: the talk and the audience's feedback"],
        "The elective block's final report and a recording of the talk",
      ],
    ],
    {
      web: "A SaaS for thousands of organisations: sharding and caching",
      ai: "The agent under load: model limits, a queue, a fallback model",
      ml: "Scaling inference and protecting the model",
      mobile: "An app for thousands of users: sync and security",
      iot: "A fleet of hundreds of devices: updates, monitoring, protection",
      fintech: "A payment flow under load: fault tolerance and protection",
    },
  ),

  "studio-prod": course(
    [
      [
        ["The launch readiness checklist", "Hand in: the completed checklist"],
        ["Readiness review: security, reliability, law", "Hand in: decisions on the blockers"],
        ["The launch plan", "Hand in: a launch plan with owners"],
        "The production readiness document",
      ],
      [
        ["A plan for migrating data from the beta", "Hand in: the migration plan"],
        ["A trial migration", "Hand in: a report on the trial migration"],
        ["Switching users over", "Hand in: the move to production"],
        "A migration report",
      ],
      [
        ["Support: channels and response times", "Hand in: the support procedure"],
        ["The knowledge base", "Hand in: 10 knowledge base articles"],
        ["Training users", "Hand in: a webinar or a video guide"],
        "The product's support system",
      ],
      [
        ["Change management: requests and priorities", "Hand in: a change request process"],
        ["Releases after launch", "Hand in: the first releases with release notes"],
        ["Telling users about changes", "Hand in: an e-mail about the changes"],
        "A change log after launch",
      ],
      [
        ["Launch metrics", "Hand in: a launch dashboard"],
        ["First decisions from data", "Hand in: decisions and a plan for the quarter"],
        ["Defending the production release", "Hand in: the demo and the report"],
        "A report on the product launch",
      ],
    ],
    {
      web: "A production launch of a SaaS: pricing plans, support, monitoring",
      ai: "Launching the agent for teachers: a school subscription of 25 000 ₸ a month, and support",
      ml: "A model in production: monitoring, retraining, support",
      mobile: "Publishing the app in the stores and supporting users",
      iot: "Installing devices in series and servicing them",
      fintech: "Launching the payment service: a contract with the bank and support",
    },
  ),

  "practice-4": course(
    [
      [
        ["The operations and on-call procedure", "Hand in: the on-call schedule"],
        ["A daily check of the product's health", "Hand in: a log of the checks"],
        ["Incidents during the practice", "Hand in: incident reviews"],
        "A report on a month of operations",
      ],
      [
        ["Receiving and classifying requests", "Hand in: a log of requests"],
        ["Response and resolution times", "Hand in: support metrics"],
        ["Requests as a source of improvements", "Hand in: improvements based on requests"],
        "A report on work with users",
      ],
      [
        ["The product's metrics in operation", "Hand in: a weekly metrics report"],
        ["The improvement cycle", "Hand in: improvements with a measured effect"],
        ["Reducing costs", "Hand in: a plan for reducing costs and its result"],
        "A report on continuous improvement",
      ],
      [
        ["What evidence the diploma needs", "Hand in: an evidence plan"],
        [
          "Collecting metrics, feedback and implementation certificates",
          "Hand in: an implementation certificate or a review",
        ],
        ["Presenting the evidence", "Hand in: appendices to the diploma"],
        "An evidence portfolio",
      ],
      [
        ["A retrospective of four years", "Hand in: a map of the product's layers"],
        [
          "Self-analysis of competences",
          "Hand in: a self-assessment against the learning outcomes",
        ],
        ["Defending the practice", "Hand in: the report and the organisation's review"],
        "The practice diary and reflection",
      ],
    ],
    {
      web: "Operating a SaaS: SLOs, supporting organisations, growth",
      ai: "Operating the agent in schools: quality, cost, requests",
      ml: "Operating a model: drift, retraining, feedback",
      mobile: "Operating an app: releases, crashes, store reviews",
      iot: "Operating a fleet of devices: failures and site visits",
      fintech: "Operating a payment service: reconciliation and disputes",
    },
  ),

  leadership: course(
    [
      [
        [
          "Leadership and management: what the difference is",
          "Seminar: a leader in a team without a title",
        ],
        ["Leadership styles and situational leadership", "Practice: a style for the situation"],
        ["Engineering culture: quality, learning, trust", "Practice: the team's values"],
        "Essay: what kind of leader I am — strengths and areas for growth",
      ],
      [
        ["Delegation: what and to whom", "Practice: a delegation matrix"],
        ["Feedback with the SBI model", "Practice: feedback in pairs"],
        ["One-to-one meetings", "Practice: a training one-to-one"],
        "A month's feedback log",
      ],
      [
        ["Mentoring: roles and agreements", "Practice: a plan for mentoring a junior student"],
        ["Code review as teaching", "Practice: a review with explanations"],
        ["Onboarding a newcomer", "Practice: an onboarding plan"],
        "Mentoring a junior student: plan and results",
      ],
      [
        ["Conflicts in the team", "Practice: analysing a conflict"],
        [
          "Decision-making: consensus, consultation, voting",
          "Practice: assigning roles in a decision with the DACI model",
        ],
        ["Psychological safety", "Practice: a retrospective about trust"],
        "A report on resolving a difficult situation in the team",
      ],
      [
        ["Handing over a project: knowledge and access", "Practice: a handover plan"],
        ["Team resilience and the “bus factor”", "Practice: the team's knowledge map"],
        ["The team after graduation", "Practice: a plan for continuing the product"],
        "The leadership layer: a plan for handover and team resilience",
      ],
    ],
    {
      edu: "A pilot with a school: teachers as co-authors of the product",
      health: "Working with doctors and nurses: trust and responsibility",
      agro: "The team and the farmers: training and seasonal workloads",
      fin: "A culture of control and responsibility for money in a fintech team",
      gov: "Working with government bodies: roles, approvals, deadlines",
      industry: "Leadership in production: safety matters more than speed",
    },
  ),

  commerce: course(
    [
      [
        [
          "Paths to commercialisation: start-up, licence, transfer to a customer",
          "Practice: choosing a path for the product",
        ],
        ["The business model canvas", "Practice: the product's business model canvas"],
        [
          "Market readiness and the technology readiness level (TRL)",
          "Practice: assessing the product's readiness",
        ],
        "The product's commercialisation strategy",
      ],
      [
        ["B2B sales: the deal cycle", "Practice: a sales funnel"],
        ["B2G: public procurement and pilots", "Practice: the path into public procurement"],
        ["The commercial proposal and negotiation", "Practice: a commercial proposal"],
        "A sales plan for six months",
      ],
      [
        [
          "Copyright and registering rights to a program",
          "Practice: an application to enter the program in the state register of rights",
        ],
        ["Patents and utility models", "Practice: a patent search"],
        ["Know-how and trade secrets", "Practice: a trade secret regime"],
        "A plan for protecting intellectual property",
      ],
      [
        ["Kazakhstan's grants for start-ups", "Practice: choosing a grant"],
        ["Accelerators and technology parks", "Practice: an application to an accelerator"],
        ["Preparing an application", "Practice: an application with a budget"],
        "A finished application for a grant or an accelerator",
      ],
      [
        ["Entering the markets of Central Asia", "Practice: the market of a neighbouring country"],
        ["Localising the product and the business", "Practice: a localisation plan"],
        ["Partnerships and channels", "Practice: a partner programme"],
        "The commercialisation layer: strategy, sales, IP and an application",
      ],
    ],
    {
      edu: "Selling to schools and education departments: from pilot to procurement",
      health: "Commercialising a medical service: clinics and insurers",
      agro: "Reaching farmers through cooperatives and distributors",
      fin: "A partnership with a bank or a fintech platform",
      gov: "Commercialisation through government contracts and akimats",
      industry: "Selling to enterprises: a pilot at a factory and scaling up",
    },
  ),

  diploma: course(
    [
      [
        [
          "The requirements of the state standard and the university for the diploma project",
          "Hand in: the diploma project assignment",
        ],
        ["Topic, aim and objectives", "Hand in: the approved topic"],
        ["The work plan and consultations", "Hand in: a calendar plan"],
        "The diploma project's assignment and plan",
      ],
      [
        ["The problem and a review of solutions", "Hand in: Chapter 1"],
        ["Architecture and implementation", "Hand in: Chapter 2"],
        ["Operation and results", "Hand in: Chapter 3"],
        "A draft of the explanatory note",
      ],
      [
        ["Metrics and collecting them", "Hand in: a table of metrics"],
        ["Pilots and implementation certificates", "Hand in: certificates and reviews"],
        ["Limitations and threats to validity", "Hand in: the limitations section"],
        "Appendices with evidence",
      ],
      [
        ["The structure of the defence: problem, solution, evidence", "Hand in: the presentation"],
        ["The live demo and a backup plan", "Hand in: the demo and a video"],
        ["The pre-defence", "Hand in: fixes after the pre-defence"],
        "The final presentation and demo",
      ],
      [
        ["The panel's questions and a strategy for answering", "Hand in: a bank of questions"],
        ["The external review and the supervisor's report", "Hand in: responses to the comments"],
        ["The defence", "Hand in: the defence before the attestation panel"],
        "Preparing for the defence",
      ],
    ],
    {
      web: "A SaaS in operation with organisations' metrics",
      ai: "The teacher's agent in schools: 43 → 26 minutes per set and the quality of the comments",
      ml: "A model in production with a quality report",
      mobile: "An app in the stores with retention metrics",
      iot: "A device network on site with operating data",
      fintech: "A payment service with a pilot and a security audit",
    },
  ),
};
