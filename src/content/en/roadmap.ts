import type { RoadmapContent } from "@/lib/roadmap-plan";

export const roadmap: RoadmapContent = {
  example: {
    name: "Teacher’s AI agent",
    description:
      "An agent for a maths teacher: it finds the error in a student’s reasoning, explains its cause and suggests the next learning step. The teacher checks the recommendation and makes the decision. After Proto AI there is a working prototype and a pilot with 12 participants.",
    audience: "Maths teachers and students in grades 7–9",
    sector: "education",
    disciplines: "",
  },
  semesters: [
    {
      title: "Foundation",
      outcome: "The prototype has become a clear Python project with measurable value",
      disciplines: [
        {
          category: "engineering",
          discipline: "Python and algorithms",
          topic: "Variables, functions, collections, exceptions, tests, Git",
          application:
            "Move the prototype’s main scenario into Python. Separate input, processing and output, and add error handling.",
          artifact: "A repository with a Python package and tests",
          checks: [
            "A newcomer runs the project from the README",
            "Tests cover normal, empty and invalid input",
            "No secrets or personal data in Git",
          ],
        },
        {
          category: "engineering",
          discipline: "Mathematics and statistics",
          topic: "Vectors, probability, sampling, confidence intervals",
          application:
            "Turn the prototype’s value into a measurable hypothesis. Compare the work with and without the product on the same tasks.",
          artifact: "A baseline metric and a measurement protocol",
          checks: [
            "The metric and its unit are defined",
            "Sample size and uncertainty are shown",
            "Correlation is not presented as causation",
          ],
        },
        {
          category: "product",
          discipline: "Design and user research",
          topic: "CustDev, user journey, accessibility, UX",
          application:
            "Interview members of the audience. Trace the path from the problem to the product’s checked result.",
          artifact: "A scenario map and an interactive mock-up",
          checks: [
            "Interviews separate the problem from the proposed solution",
            "The main scenario works from the keyboard",
            "The user can correct the agent’s result",
          ],
        },
        {
          category: "responsibility",
          discipline: "Ethics and critical thinking",
          topic: "Limits of automation, consent, bias",
          application:
            "Describe what the product must not decide on its own. Keep a person in control and the option to opt out of AI.",
          artifact: "A risk map and rules of participation",
          checks: [
            "Participants know that AI is used",
            "An error can be challenged and corrected",
            "There is a scenario without an automatic recommendation",
          ],
        },
      ],
    },
    {
      title: "Working MVP",
      outcome: "The product stores data, has an API and is ready for research",
      disciplines: [
        {
          category: "engineering",
          discipline: "Databases and SQL",
          topic: "Data schema, SQL, migrations, access rights",
          application:
            "Design how the product stores inputs, results and corrections. Keep the user’s identity apart from the material for analysis.",
          artifact: "A database with migrations and a data dictionary",
          checks: [
            "A user’s rights are limited to their own data",
            "Data deletion is tested",
            "There is a backup and a restore test",
          ],
        },
        {
          category: "engineering",
          discipline: "Web development and APIs",
          topic: "HTTP, FastAPI, validation, interface, authorisation",
          application:
            "Connect the Python logic to the prototype’s interface through an API. Show the waiting, failure and correction states.",
          artifact: "An MVP with an interface and a documented API",
          checks: [
            "Invalid input never reaches processing",
            "Other people’s results are not accessible",
            "A service error does not lose the user’s work",
          ],
        },
        {
          category: "research",
          discipline: "Research methodology",
          topic: "Hypotheses, literature review, experiment design",
          application:
            "Find analogues of the product and research papers. Record exactly what the pilot will test and how your solution differs.",
          artifact: "A review of analogues and a research plan",
          checks: [
            "Every source has a verifiable link",
            "Success criteria are written down before the experiment",
            "Limitations and an alternative explanation are stated",
          ],
        },
        {
          category: "responsibility",
          discipline: "Law and data protection",
          topic: "Consent, data minimisation, licences, storage",
          application:
            "Check the rights to materials and dependencies. Define the legal basis for processing personal data and where it is stored.",
          artifact: "A data register and a licence audit",
          checks: [
            "Data is collected only for the stated purpose",
            "The retention period and deletion are defined",
            "Kazakhstan’s requirements for storing personal data are met",
          ],
        },
      ],
    },
    {
      title: "Intelligence",
      outcome: "The model is tested on data; the audience and the value are found",
      disciplines: [
        {
          category: "engineering",
          discipline: "Machine learning",
          topic: "Data splits, baseline, classification, evaluation",
          application:
            "Build a simple model for one of the product’s tasks. Compare it with rules and the current agent on a held-out set.",
          artifact: "An ML model and a reproducible report",
          checks: [
            "No leakage between training and evaluation",
            "A baseline, metrics and an error analysis are included",
            "The data and the model version are recorded",
          ],
        },
        {
          category: "engineering",
          discipline: "Neural networks and LLMs",
          topic: "Attention, tokenisation, prompts, structured output",
          application:
            "Compare several approaches to the prototype’s AI part. Choose by quality, latency and cost, not by how famous the model is.",
          artifact: "A model comparison and a response contract",
          checks: [
            "The response passes a structure check",
            "The cost and time of one scenario are shown",
            "Uncertainty is not hidden behind confident text",
          ],
        },
        {
          category: "product",
          discipline: "Marketing and positioning",
          topic: "Segments, value proposition, channels, CustDev",
          application:
            "Choose a first narrow segment of the audience. Test which result people are ready to use the product for and to pay for.",
          artifact: "Positioning and an acquisition experiment",
          checks: [
            "There is a specific segment, problem and alternative",
            "Promises are backed by measurements",
            "Acquisition cost and conversion are recorded",
          ],
        },
        {
          category: "research",
          discipline: "Applied subject discipline",
          topic: "Expert criteria, validity, professional context",
          application:
            "Ask an expert in the field to review the product’s recommendations. Turn their criteria into an assessment rubric.",
          artifact: "An expert rubric and a set of reference answers",
          checks: [
            "The rubric is tested on several examples",
            "Disputed cases and expert disagreement are included",
            "Subject correctness is kept apart from the style of the answer",
          ],
          domain: true,
        },
      ],
    },
    {
      title: "Proven quality",
      outcome: "A reliable agent, a reproducible pilot and protection against threats",
      disciplines: [
        {
          category: "engineering",
          discipline: "RAG and intelligent agents",
          topic: "Search, embeddings, citation, tools",
          application:
            "Connect a verified knowledge base to the product. The agent uses only permitted tools and shows its sources.",
          artifact: "A RAG pipeline and a controlled agent",
          checks: [
            "Sources can be opened and checked",
            "Without evidence the agent declines to answer",
            "Injections in documents do not change access rules",
          ],
        },
        {
          category: "engineering",
          discipline: "Quality engineering",
          topic: "Golden set, regressions, load, observability",
          application:
            "Collect a set of real and difficult cases. Every change to the prototype passes automatic checks first.",
          artifact: "An evaluation set and CI checks",
          checks: [
            "The golden set is not used to tune the model",
            "A regression blocks the release",
            "Quality, latency and cost are tracked together",
          ],
        },
        {
          category: "research",
          discipline: "Science communication",
          topic: "Pilot, reproducibility, paper, visualisation",
          application:
            "Run the product’s pilot by a protocol written in advance. Prepare a report that another researcher can repeat.",
          artifact: "A pilot report and a draft paper",
          checks: [
            "The data is anonymised and consent is obtained",
            "Negative results and limitations are shown",
            "The conclusions go no further than the evidence collected",
          ],
        },
        {
          category: "responsibility",
          discipline: "AI safety",
          topic: "Threat model, prompt injection, abuse cases, audit",
          application:
            "Check how the product behaves with harmful input and when the model fails. Limit the tools’ rights and the agent’s actions.",
          artifact: "A threat model and a red-team protocol",
          checks: [
            "No dangerous actions happen automatically",
            "Sensitive data does not get into the logs",
            "Every critical risk has a safeguard and an owner",
          ],
        },
      ],
    },
    {
      title: "Real deployment",
      outcome: "The product works at a partner organisation; its economics and releases are tested",
      disciplines: [
        {
          category: "engineering",
          discipline: "DevOps and cloud infrastructure",
          topic: "Containers, CI/CD, staging, monitoring, rollback",
          application:
            "Deploy the product to a test environment and automate the release. Check recovery after a failed update.",
          artifact: "Staging, a pipeline and rollback instructions",
          checks: [
            "Test and production environments are separate",
            "Rollback is tested in practice",
            "Logs have a retention period and access limits",
          ],
        },
        {
          category: "product",
          discipline: "Economics and entrepreneurship",
          topic: "Unit economics, pricing plans, budget, contracts",
          application:
            "Calculate the cost of the product’s full scenario, including AI, infrastructure and support. Compare the price with the value for the audience.",
          artifact: "A financial model and a trial sales plan",
          checks: [
            "The calculation includes variable and fixed costs",
            "Sensitivity to growing load is shown",
            "The price rests on a demand test, not an assumption",
          ],
        },
        {
          category: "product",
          discipline: "Product management",
          topic: "Priorities, roadmap, analytics, team",
          application:
            "Choose the one improvement that brings the user the most value. Organise feedback, support and the team’s work.",
          artifact: "A release plan and product analytics",
          checks: [
            "Every feature has a testable hypothesis",
            "Metrics do not reward harm to the user",
            "Someone is responsible for support and errors",
          ],
        },
        {
          category: "responsibility",
          discipline: "Professional practice",
          topic: "Trial rollout, training, changing processes",
          application:
            "Build the product into the audience’s real work. Agree on the rules of use, support and the criteria for stopping the trial.",
          artifact: "A trial at a partner organisation and a feedback log",
          checks: [
            "The partner knows the product’s limitations",
            "Participants received instructions and support",
            "The conditions for stopping were agreed in advance",
          ],
        },
      ],
    },
    {
      title: "Production",
      outcome: "The PRR defence, the diploma and a controlled product launch",
      disciplines: [
        {
          category: "engineering",
          discipline: "Production engineering",
          topic: "SLOs, load, incidents, backups, operations",
          application:
            "Run load and failure tests on the product. Record the availability and latency targets, the budget and the response procedure.",
          artifact: "Production Readiness Review",
          checks: [
            "The load matches the plan for real users",
            "Recovery and emergency rollback are tested",
            "Every failure signal has an owner and instructions",
          ],
        },
        {
          category: "product",
          discipline: "Bringing the product to market",
          topic: "Launch, sales, onboarding, retention, support",
          application:
            "Run a controlled launch for the chosen audience. Track usefulness, repeat use and support requests.",
          artifact: "A launch plan and a first-release report",
          checks: [
            "There is a channel for support and feedback",
            "The price and terms are clear to the user",
            "Growth does not degrade quality or safety",
          ],
        },
        {
          category: "research",
          discipline: "Diploma project and product defence",
          topic: "Scientific novelty, evidence, demonstration",
          application:
            "Bring the engineering and research results together around one product. Show the path from prototype to working system.",
          artifact: "Diploma thesis, demo and portfolio",
          checks: [
            "Every claim is backed by an artifact",
            "The demo includes a failure and a recovery, not only success",
            "Personal contribution and the use of AI are disclosed",
          ],
        },
        {
          category: "responsibility",
          discipline: "Responsible scaling",
          topic: "Audit, accessibility, risks, sustainable development",
          application:
            "Reassess the product’s risks with a new audience. Check accessibility, complaints, cost and the consequences of automation.",
          artifact: "A product audit and a plan for the next year",
          checks: [
            "Vulnerable groups are included in the review",
            "Users can opt out of AI and delete their data",
            "Known risks and limits of use are published",
          ],
        },
      ],
    },
  ],
  sectors: {
    education: {
      object: "students’ work and recommendations",
      example:
        "error analysis → cause → next learning step; the final decision stays with the teacher",
      subject: "Pedagogy and the psychology of learning",
    },
    business: {
      object: "customer requests and work operations",
      example:
        "request → checked proposal → confirmation by an employee; compare processing time and quality",
      subject: "Management and business processes",
    },
    health: {
      object: "anonymised requests and reference materials",
      example:
        "request → verified source → referral to a specialist; the product does not diagnose or prescribe treatment",
      subject: "Evidence-based practice and professional ethics",
    },
    general: {
      object: "the inputs and results of your scenario",
      example:
        "input → checkable result → specialist’s decision; measure time, quality and error rate",
      subject: "The subject area of your specialty",
    },
  },
  invalid: "Fill in the prototype’s name, audience and description (at least 30 characters).",
  forProduct: (name, text) => `For “${name}”: ${text}`,
  objects: (objects) => `What it works with: ${objects}.`,
  checkExample: (example) => `Example check: ${example}.`,
  audience: (audience) => `Audience: ${audience}.`,
  briefCheck: (description) => `The main scenario matches the description: ${description}`,
  extra: {
    topic: "Applying the discipline to your own product",
    application: (discipline, name, audience) =>
      `Choose a method from “${discipline}” and apply it to the task of “${name}”. Check what changed for the audience: ${audience}. Agree on the result with your teacher.`,
    artifact: (discipline, name) => `Practical report: ${discipline} × ${name}`,
    checks: [
      "The method is named and justified",
      "There is a result before and after applying it",
      "Limitations are discussed with the teacher",
    ],
  },
  markdown: {
    title: (name) => `${name} — a 3-year roadmap`,
    audience: (audience) => `Audience: ${audience}`,
    note: "A plan built from universal disciplines; agree it with your university’s curriculum.",
    semester: (year, id, title) => `Year ${year} · Semester ${id}: ${title}`,
    learn: (topic) => `Study: ${topic}`,
    artifact: (artifact) => `Artifact: ${artifact}`,
    marked: "Marked results",
  },
};
