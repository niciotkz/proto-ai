// Proto AI Engineering, English text. Structure: ../engineering-plan.ts; source: ../engineering.ts.
import type { EngineeringText } from "../engineering";

export const engineering: EngineeringText = {
  name: "Proto AI Engineering",
  title: "From an innovative prototype to production",
  lead: "Four years, one product. The prototype of year 1 becomes a product in production, and every university subject — from Python and maths to marketing, law and philosophy — adds its own layer to it. The theory core is shared by everyone; the project theory is each student's own, because it depends on the product type and the industry.",
  degree: "Bachelor's · 4 years · 240 credits · 6B06 Information and Communication Technologies",

  principles: [
    {
      title: "One product for four years",
      text: "The year 1 prototype becomes a project that runs through the whole degree. Subjects improve it instead of handing out unrelated lab assignments.",
    },
    {
      title: "Every subject is a layer",
      text: "Each subject has a layer of the product and an artifact that is merged into the repository. Without a layer a course drifts away from the project — the main risk of project-based learning.",
    },
    {
      title: "A shared core, your own project theory",
      text: "The core is the same for everyone and is checked by an exam. The project theory depends on the product type and the industry and is checked in the product itself.",
    },
    {
      title: "A spiral",
      text: "Topics come back deeper: data — SQL in year 2, pipelines in year 3, data law in year 4; AI — an agent in year 1, models in year 3, operations in year 4.",
    },
    {
      title: "Maturity gates",
      text: "Every year closes with a checkpoint on the technology readiness level: prototype, MVP, beta, production.",
    },
    {
      title: "AI is a tool, not the author",
      text: "Every subject sets an AI level: the basics are passed with no AI or minimal AI, and the product layer is built with a coding agent and an AI-use statement.",
    },
  ],

  method: {
    core: "Five topics in every subject, the same for everyone. An exam or a test checks them, usually with no AI or minimal AI: an engineer must know the basics personally.",
    project:
      "Depends on the project. The product type gives one topic in each of 17 technical subjects and three elective blocks; the industry gives six facets: users, rules, data, market, metric, pilot. Checked in the product.",
    layer:
      "What the subject adds to the product: an artifact in the repository with a definition of done. The teacher and classmates review the layer.",
    gate: "The year ends with a gate: the product shows its technology readiness level (TRL), and a panel decides whether it is ready for the next year.",
    ai: "The AI level is set twice: for the core check and for the layer. The layer is built with a coding agent and an AI-use statement, as everywhere on the platform.",
  },

  goso: "The plan follows Kazakhstan's state standard of higher education (Order No. 2 of the Ministry of Science and Higher Education, 20.07.2022): 240 credits — 56 in general education, 176 in basic and major subjects including internships, and 8 in the final attestation; 1 credit is 30 academic hours. The content of History of Kazakhstan and Philosophy is set by the standard curriculum, so their product layer lives only in independent work. The actual curriculum is approved by the university's academic committee.",

  research: [
    {
      source: "CDIO Standards 3.0",
      url: "https://www.cdio.org/content/cdio-standards-30",
      idea: "An integrated curriculum of mutually supporting subjects and at least two design-implement experiences.",
      use: "Eight releases of one product; every subject has its own layer.",
    },
    {
      source: "The Aalborg University PBL model",
      url: "https://www.en.aau.dk/about-aau/profile/pbl",
      idea: "A semester is a project plus courses that support it. An evaluation of the model showed the risk: courses drift away from the project.",
      use: "Every subject's layer is checked in the product, so a course cannot drift away from the project.",
    },
    {
      source: "Kazakhstan state standard, Order No. 2 of 20.07.2022",
      url: "https://adilet.zan.kz/rus/docs/V2200028916",
      idea: "240 credits: general education 56, basic and major subjects 176 with internships, final attestation 8; a diploma project is an independent solution of an applied problem.",
      use: "Exactly 240 credits, 30 per semester; the diploma is the defence of the product.",
    },
    {
      source: "The spiral curriculum, J. Bruner",
      url: "",
      idea: "A topic returns at a higher level of difficulty.",
      use: "Data, AI, interface and security run through several years.",
    },
    {
      source: "Technology Readiness Levels (TRL)",
      url: "https://ec.europa.eu/research/participants/data/ref/h2020/wp/2014_2015/annexes/h2020-wp1415-annex-g-trl_en.pdf",
      idea: "Nine levels from an idea to a system proven in operation.",
      use: "Year gates: prototype TRL 3–4, MVP 5–6, beta 7, production 8–9.",
    },
    {
      source: "Constructive alignment, J. Biggs",
      url: "",
      idea: "The learning outcome, the task and the assessment must speak about the same thing.",
      use: "Each subject records its outcome, layer and artifact; an exam checks the core and a review checks the layer.",
    },
    {
      source: "AI Assessment Scale",
      url: "https://aiassessmentscale.com/",
      idea: "Five levels of permitted AI use in a task.",
      use: "Two levels for each subject: one for the core and one for the layer.",
    },
    {
      source: "CS2023, ACM/IEEE-CS/AAAI",
      url: "https://csed.acm.org/",
      idea: "The knowledge areas of the computing core.",
      use: "The core of the technical subjects: algorithms, data, systems, security, AI, software engineering.",
    },
    {
      source: "Kazakhstan's Law on Artificial Intelligence",
      url: "https://www.gov.kz/org/maidd/press/news/details/1143060?lang=ru",
      idea: "In force since 18 January 2026: AI systems are classified by risk level, and there are transparency requirements.",
      use: "A core topic in Law in IT and a project topic of the AI agent track.",
    },
  ],

  years: [
    {
      level: "Prototype",
      title: "From a problem to a working prototype",
      text: "The student finds a problem in their profession and builds a prototype together with an AI coding agent. Python, maths and languages give the first layers; the study internship gives the first users.",
      artifact: "A problem passport and a prototype in the repository, tested with its first users",
      gate: "Prototype demo day",
      criteria: [
        "A problem passport with a “before” measurement on real people",
        "The prototype starts from the README in 10 minutes",
        "A pilot with the first users, with recorded results",
        "A novelty statement: how the solution differs from the alternatives",
        "A 5-minute demo and a plan for year 2",
      ],
    },
    {
      level: "MVP",
      title: "From a prototype to an MVP",
      text: "The prototype gets a database, a server, an interface and a development process. Teams of 3–5 people, roles change every semester. In spring — a pilot in a real organisation.",
      artifact:
        "An MVP with a database, an API and automated tests on staging, and the first pilot users",
      gate: "Code review and a pilot with users",
      criteria: [
        "A database with a schema and migrations; data survives a restart",
        "The API is described and the key scenarios are covered by automated tests",
        "The product opens from a staging link, not only on the author's computer",
        "A pilot in an organisation with users' consent",
        "Code review by the teacher and classmates passed",
      ],
    },
    {
      level: "Beta",
      title: "From an MVP to a beta",
      text: "The product gets an architecture, a machine learning model, a delivery pipeline and protection. Track theory begins: three elective blocks matched to the product type.",
      artifact: "A beta with CI/CD, monitoring, a security audit and model quality metrics",
      gate: "Load test and security audit",
      criteria: [
        "CI/CD: every merge passes the tests and is deployed automatically",
        "Load test: the target load is held and the bottlenecks are found",
        "An OWASP Top 10 audit with the critical vulnerabilities fixed",
        "The quality of the model or key algorithm is measured on held-out data",
        "A beta test with real users and a plan of fixes",
      ],
    },
    {
      level: "Production",
      title: "From a beta to production",
      text: "The product works for real users: reliability, data law, economics and going to market. Graduates mentor the year 2 teams.",
      artifact:
        "A product in production: SLOs, monitoring, documentation, real users and economics",
      gate: "Diploma project defence",
      criteria: [
        "The product is in production: SLOs, monitoring, incident reviews",
        "Personal data under Kazakhstan's law: a server in Kazakhstan, consents",
        "Documentation: user, API, operations, architecture decisions",
        "Economics: unit economics, price and a go-to-market plan",
        "Defence of the product and the personal contribution before a panel",
      ],
    },
  ],

  strands: {
    spine: {
      name: "Project",
      text: "The product that runs through it all: the Proto AI course, studios, internships and the defence.",
    },
    track: {
      name: "Project theory",
      text: "Elective blocks by product type: each track has its own.",
    },
    code: { name: "Code", text: "Programming, algorithms and the engineer's tools." },
    math: { name: "Maths", text: "The foundation for algorithms, data and models." },
    data: { name: "Data", text: "Databases, pipelines and analytics." },
    interface: { name: "Interface", text: "What the user sees and touches." },
    platform: { name: "Platform", text: "Server, architecture, infrastructure and reliability." },
    ai: { name: "Intelligence", text: "Machine learning, neural networks and model operations." },
    quality: { name: "Quality", text: "The development process and testing." },
    trust: { name: "Trust", text: "Security and law." },
    market: { name: "Market", text: "Economics, product, marketing and going to market." },
    human: {
      name: "People and society",
      text: "General education subjects, languages, communication and leadership.",
    },
  },

  tracks: {
    web: {
      name: "Web platform (SaaS)",
      text: "A multi-user web service: accounts, roles, subscriptions and integrations.",
      examples: "A course platform, a CRM for a college, a doctor booking service",
      electives: [
        {
          title: "Advanced front end: performance and accessibility",
          topics: [
            "Server-side rendering and hydration",
            "Core Web Vitals and a performance budget",
            "Accessibility under WCAG 2.2",
            "A design system and a component library",
            "PWAs and working offline",
          ],
        },
        {
          title: "SaaS architecture",
          topics: [
            "Tenants and data isolation",
            "Subscriptions, plans and billing",
            "Roles and permissions (RBAC)",
            "Webhooks and an open API for integrations",
            "Single sign-on: OAuth 2.0 and OpenID Connect",
          ],
        },
        {
          title: "Scaling a web platform",
          topics: [
            "Caching and CDNs",
            "Queues and background jobs",
            "Full-text search",
            "Real time: WebSocket and SSE",
            "Zero-downtime schema migrations",
          ],
        },
      ],
    },
    ai: {
      name: "AI agent and LLM product",
      text: "A product built around a language model: an agent with tools, knowledge search and quality evaluation.",
      examples: "The maths teacher's agent, a legal assistant, a support bot",
      electives: [
        {
          title: "Prompt engineering and RAG",
          topics: [
            "System instructions and prompt structure",
            "Embeddings and vector search",
            "RAG: chunking, retrieval and reranking",
            "Structured output and schemas",
            "Cost and latency: tokens, caching, model choice",
          ],
        },
        {
          title: "Agentic systems",
          topics: [
            "Tools and function calling",
            "Planning and multi-step agents",
            "Memory and context management",
            "MCP and connecting external systems",
            "Human in the loop: confirming actions",
          ],
        },
        {
          title: "LLM evaluation and safety",
          topics: [
            "Reference sets and automatic evaluation",
            "LLM as a judge: strengths and failures",
            "Hallucinations and fact checking",
            "Prompt injection and protecting tools",
            "Quality monitoring in production",
          ],
        },
      ],
    },
    ml: {
      name: "ML model and computer vision",
      text: "A product whose core is its own model trained on data: vision, forecasting, classification.",
      examples:
        "Plant diseases from photos, demand forecasting, quality control on a production line",
      electives: [
        {
          title: "Computer vision",
          topics: [
            "Convolutional networks and architectures",
            "Detection and segmentation",
            "Augmentation and synthetic data",
            "Transfer learning",
            "Image labelling and its quality",
          ],
        },
        {
          title: "Data for training",
          topics: [
            "Collecting and labelling a dataset",
            "Class imbalance",
            "Cross-validation and honest splits",
            "Interpretability: SHAP and attention maps",
            "Model bias and fairness",
          ],
        },
        {
          title: "Inference: models in the cloud and on devices",
          topics: [
            "Quantisation and distillation",
            "ONNX and accelerators",
            "Batch and stream processing",
            "Inference at the edge",
            "A/B testing of models",
          ],
        },
      ],
    },
    mobile: {
      name: "Mobile app",
      text: "An app for iOS and Android that also works offline: notifications, camera, geolocation.",
      examples: "A well-being diary, an app for farmers, bookkeeping for couriers",
      electives: [
        {
          title: "Cross-platform development",
          topics: [
            "React Native or Flutter: making the choice",
            "Navigation and app state",
            "Native modules: camera, geolocation, files",
            "iOS and Android guidelines",
            "Mobile accessibility",
          ],
        },
        {
          title: "Offline and sync",
          topics: [
            "A local database",
            "A sync queue",
            "Data conflicts: merge strategies",
            "Push notifications",
            "Background tasks and battery use",
          ],
        },
        {
          title: "Publishing and growth in app stores",
          topics: [
            "App Store and Google Play review rules",
            "Signing and release channels",
            "Crash analytics",
            "App store optimisation (ASO)",
            "Over-the-air updates",
          ],
        },
      ],
    },
    iot: {
      name: "IoT and embedded systems",
      text: "A device with sensors and firmware, connected to the cloud and an app.",
      examples: "Soil moisture sensors, a smart meter, equipment monitoring",
      electives: [
        {
          title: "Microcontrollers and sensors",
          topics: [
            "Microcontroller architecture (ESP32)",
            "GPIO, ADC, I2C and SPI buses",
            "Interrupts and timers",
            "Power use and sleep mode",
            "Firmware in C and MicroPython",
          ],
        },
        {
          title: "IoT connectivity and cloud",
          topics: [
            "MQTT and message brokers",
            "Wi-Fi, BLE, LoRaWAN, NB-IoT: choosing a link",
            "A digital twin of the device",
            "Storing time series",
            "Over-the-air firmware updates",
          ],
        },
        {
          title: "Devices in the field",
          topics: [
            "A watchdog timer and recovery",
            "Protecting firmware and keys",
            "Certification and electromagnetic compatibility",
            "Building a batch and final inspection",
            "Maintenance and repair in the field",
          ],
        },
      ],
    },
    fintech: {
      name: "Fintech and marketplace",
      text: "A product that money flows through: payments, accounting, fees and trust between parties.",
      examples: "A marketplace of tutors, bookkeeping for small business, an instalment service",
      electives: [
        {
          title: "Payments and money in code",
          topics: [
            "Money in whole tiyn and rounding",
            "Double-entry bookkeeping and a ledger",
            "Idempotent payments",
            "Acquiring and payment gateways",
            "Reconciliation with the bank",
          ],
        },
        {
          title: "Risk and compliance",
          topics: [
            "Customer identification and AML/CFT",
            "Anti-fraud: rules and scoring",
            "An audit log",
            "Limits and transaction monitoring",
            "A regulatory sandbox",
          ],
        },
        {
          title: "Marketplaces and two-sided markets",
          topics: [
            "The chicken-and-egg problem",
            "Fees and payouts to sellers",
            "Ratings and trust",
            "Disputes and refunds",
            "Network effects",
          ],
        },
      ],
    },
  },

  domains: {
    edu: {
      name: "Education",
      text: "Schools, colleges, universities and courses: the product helps people teach and learn.",
      facets: {
        users:
          "A teacher or a pupil uses it, a school or an education department buys it, parents give consent.",
        rules:
          "Minors' data only with the consent of a legal representative; the requirements of Kazakhstan's ministries of education for the learning process.",
        data: "Pupils' marks and work are children's personal data: minimal data, anonymisation in analytics.",
        market:
          "A long cycle: a pilot in a school, the teachers' methodical association, purchase through the education organisation.",
        metric: "Learning results and the teacher's time, not the number of logins.",
        pilot: "A one-term pilot with a control class and the administration's consent.",
      },
    },
    health: {
      name: "Healthcare",
      text: "Clinics, doctors and patients: the product helps treat, monitor and protect health.",
      facets: {
        users: "A doctor, a nurse or a patient uses it; a clinic or an insurer buys it.",
        rules:
          "Kazakhstan's Code on Public Health and the Healthcare System, medical confidentiality; diagnostic software may count as a medical device and need registration.",
        data: "Medical data is especially sensitive: strict access, an access log, encryption.",
        market: "Sales through clinics and tenders; doctors' trust matters more than advertising.",
        metric: "The clinical outcome and patient safety first, then the doctor's time.",
        pilot:
          "A pilot with ethical approval and under a doctor's supervision; the model never makes a diagnosis on its own.",
      },
    },
    agro: {
      name: "Agriculture and ecology",
      text: "Farms, fields and nature: the product helps grow, count and save resources.",
      facets: {
        users: "A farmer, an agronomist or a vet uses it; a farm or a cooperative buys it.",
        rules: "Subsidy rules, veterinary and phytosanitary requirements, environmental standards.",
        data: "Field and harvest data are the farm's trade secret; geodata and satellite images.",
        market:
          "Seasonality: sales happen before the season; neighbours' recommendations and demonstration fields carry weight.",
        metric: "Yield, water and fertiliser use per hectare.",
        pilot: "A pilot on one field against a neighbouring control field for a whole season.",
      },
    },
    fin: {
      name: "Finance",
      text: "Banks, payments, insurance and accounting: the product handles the money of people and companies.",
      facets: {
        users:
          "Clients, accountants and bank staff use it; a financial organisation or a small business buys it.",
        rules:
          "The Agency for Regulation and Development of the Financial Market, the National Bank, the laws on AML/CFT and on payments and payment systems.",
        data: "Bank secrecy and payment data: PCI DSS, encryption, separated access.",
        market:
          "Trust and a licence decide everything; partnering with a bank is faster than your own licence.",
        metric: "Transaction volume, the fraud rate, the cost of serving a client.",
        pilot: "A pilot in a regulatory sandbox or on limited amounts.",
      },
    },
    gov: {
      name: "Government and the city",
      text: "Government bodies, akimats and city services: the product makes services simpler for residents.",
      facets: {
        users: "Residents and civil servants use it; the client is a government body or an akimat.",
        rules:
          "The law on public procurement, requirements for government information systems, integration with eGov.",
        data: "Citizens' data and IINs: integration only through official gateways, access audit.",
        market: "Purchase through a tender or a public-private partnership; a long approval cycle.",
        metric:
          "The time to receive a service, the share of online requests, residents' satisfaction.",
        pilot: "A pilot in one district with the results published openly.",
      },
    },
    industry: {
      name: "Industry and logistics",
      text: "Plants, mines, warehouses and transport: the product raises reliability and cuts losses.",
      facets: {
        users: "Engineers, operators and dispatchers use it; an enterprise buys it.",
        rules: "Industrial safety, equipment standards, requirements for critical infrastructure.",
        data: "Process data is a trade secret; the production network is separated from the internet.",
        market: "B2B sales through a pilot at one site and a payback calculation.",
        metric: "Downtime, accidents, losses and the payback of the rollout.",
        pilot: "A pilot on one line or site measuring downtime before and after.",
      },
    },
  },

  disciplines: {
    hist: {
      title: "History of Kazakhstan",
      short: "History of Kazakhstan",
      layer:
        "The context of the problem: how the industry and its digitalisation took shape in Kazakhstan",
      artifact:
        "The Context section of the problem passport: who has already tried to solve it in Kazakhstan and how (independent work)",
      outcome:
        "Explains the key periods of the history of Kazakhstan and links them to today's reforms.",
      core: [
        "Ancient civilisations and the nomadic culture of the Great Steppe",
        "The Kazakh Khanate and the rise of statehood",
        "Kazakhstan in the Russian Empire and the USSR",
        "Independence and the making of the Republic of Kazakhstan",
        "Modernisation and the digital transformation of the country",
      ],
      example:
        "The student describes how marking and assessment changed in Kazakhstan's schools — from the paper register to electronic systems.",
    },
    lang: {
      title: "Kazakh (Russian) language",
      short: "Kazakh / Russian",
      layer: "The product's second language: the interface and texts in Kazakh or Russian",
      artifact: "The product's interface and help in two languages and the project's glossary",
      outcome: "Writes and speaks about their product in a business style in Kazakh or Russian.",
      core: [
        "Business style: a letter, an application, a memo",
        "Professional vocabulary and IT terminology",
        "Interface text: buttons, errors, hints",
        "Translation and localisation: what does not translate word for word",
        "Public speaking and presenting the project",
      ],
      example:
        "The agent explains a pupil's error in Kazakh and Russian, and the terms come from one shared glossary.",
    },
    english: {
      title: "Foreign language (English)",
      short: "English",
      layer: "English for life and study: from A2 to B1 under the standard curriculum",
      artifact: "A language portfolio: a form, letters, essays, a CV and a recorded talk",
      outcome:
        "Communicates on everyday, sociocultural and academic topics at B1: understands texts and speech, writes letters, essays and a CV.",
      core: [
        "Me and my life: family, home, health (A2)",
        "The world around us: countries, cities, traditions (A2)",
        "Study and work: university, the future profession, studying abroad (A2–B1)",
        "Society and culture: family, travel, Kazakhstan (B1)",
        "The modern world: science, the media, the job market (B1–B2)",
      ],
      example:
        "The first portfolio entry is a letter to a maths teacher abroad: who you are, where you study and why you are building the agent.",
    },
    ict: {
      title: "ICT: Git, Linux, the cloud and an AI agent",
      short: "ICT",
      layer: "The engineer's workplace: repository, command line, cloud and coding agent",
      artifact: "A public project repository with a commit history and a landing site in the cloud",
      outcome:
        "Runs the project in Git, works in the command line and gives tasks to a coding agent.",
      core: [
        "How a computer works: processor, memory, files",
        "The Linux command line and scripts",
        "Git: commits, branches, merging, GitHub",
        "The cloud and deployment: from a file to an address on the internet",
        "A coding agent: the task, checking the result, cyber hygiene",
      ],
      example:
        "The teacher agent's repository appears in week one, and the product's whole four-year history lives there.",
    },
    pe: {
      title: "Physical education",
      short: "Physical education",
      layer: "A sustainable team pace: ergonomics, routine and stamina in sprints",
      artifact: "A personal plan of load and recovery for the release week",
      outcome: "Keeps working capacity through desk work and intensive sprints.",
      core: [
        "General physical fitness and standards",
        "Preventing desk-work strain: back, eyes, hands",
        "Team sports and cooperation",
        "Sleep, routine and focus",
        "Self-monitoring of load and recovery",
      ],
      example:
        "Before demo day the agent's team plans its routine so it reaches the defence without burning out.",
    },
    python: {
      title: "Programming in Python",
      short: "Python",
      layer: "The product's first code: the prototype's logic in Python",
      artifact:
        "A module with the prototype's main logic, pytest tests and a clear package structure",
      outcome: "Writes, reads and tests Python programs and checks the code an agent wrote.",
      core: [
        "Data types, conditions, loops, functions",
        "Collections, text and data classes",
        "Modules, packages and virtual environments",
        "Files, JSON and HTTP requests",
        "Exceptions and pytest tests",
      ],
      example:
        "A function that splits a pupil's solution into steps and finds the first wrong one is the agent's first code.",
      tracks: {
        web: "FastAPI: the first HTTP handler",
        ai: "Calling an LLM through an API, prompts as code, parsing the JSON answer",
        ml: "NumPy and pandas: data tables instead of lists",
        mobile: "Python for the app back end and build scripts",
        iot: "MicroPython on a board: reading a sensor",
        fintech: "Decimal and whole tiyn: why not float",
      },
    },
    "proto-ai": {
      title: "Proto AI: from a problem to a prototype",
      short: "Proto AI",
      layer: "The prototype itself: the problem, the solution and the first working agent",
      artifact: "A problem passport, a novelty statement and a prototype in the repository",
      outcome:
        "Finds a problem in their profession, confirms it with a measurement and builds a prototype together with an AI agent.",
      core: [
        "A professional problem and its measurement",
        "How a language model and an agent work",
        "A prototype with a coding agent",
        "A pilot with people, and ethics",
        "Novelty, defence and the road to a startup",
      ],
      example:
        "The course is built on this case: the measurement is 43 minutes per set of 10 works, the hypothesis is 26 minutes with the agent.",
    },
    socio: {
      title: "Sociology and psychology (social and political knowledge module)",
      short: "Sociology and psychology",
      layer: "Knowledge about users: interviews, surveys and people's motives",
      artifact: "A user research report: interviews, a survey and personas",
      outcome: "Runs interviews and surveys without leading questions and explains user behaviour.",
      core: [
        "Sociological research: sampling and methods",
        "Interviews and questionnaires without leading questions",
        "Motivation, habits and decision-making",
        "Cognitive biases of users and developers",
        "Groups, roles and conflict in a team",
      ],
      example:
        "Interviews show that a teacher values a clear explanation of the error for the pupil more than marking speed alone.",
    },
    discrete: {
      title: "Discrete mathematics and logic",
      short: "Discrete maths",
      layer: "A formal model: the product's states, rules and graphs",
      artifact:
        "A diagram of the product's states and rules (an automaton or a graph) in the repository",
      outcome: "Builds logical, combinatorial and graph models and proves their properties.",
      core: [
        "Propositional and predicate logic",
        "Sets, relations and functions",
        "Combinatorics and counting",
        "Graphs and trees",
        "Finite automata and proofs",
      ],
      example:
        "A pupil's solution is a path in a graph of steps, and an error is the first move that breaks a rule.",
    },
    linalg: {
      title: "Linear algebra and calculus for AI",
      short: "Linear algebra and calculus",
      layer: "The maths of a model: vectors, matrices and gradients",
      artifact: "A notebook: text similarity through vectors and a simple gradient descent",
      outcome:
        "Works with vectors, matrices and derivatives the way machine learning models require.",
      core: [
        "Vectors, matrices and operations on them",
        "Linear transformations and eigenvectors",
        "The derivative, the gradient and the chain rule",
        "Optimisation and gradient descent",
        "Vector similarity and embeddings",
      ],
      example: "Similar pupil errors are found by how close the vectors of their explanations are.",
    },
    "practice-1": {
      title: "Study internship: piloting the prototype and demo day",
      short: "Study internship",
      layer: "The first users: the prototype is tested with people",
      artifact: "A pilot report and a 5-minute demo of the prototype",
      outcome: "Organises a pilot, collects data and presents the result honestly.",
      core: [
        "A pilot plan and the participants' consent",
        "Collecting data: measuring before and after",
        "Observation and feedback",
        "Analysing the results and the limitations",
        "The demo: problem, solution, evidence",
      ],
      example:
        "A pilot of the agent with 12 participants: review time fell by 30%, and the result improved for 11 of 12.",
    },
    philosophy: {
      title: "Philosophy",
      short: "Philosophy",
      layer: "The product's ethics: whom it might harm and where responsibility ends",
      artifact:
        "An ethical analysis of the product: stakeholders, risks of harm, principles (independent work)",
      outcome:
        "Argues a position, tells knowledge from opinion and assesses the ethical consequences of technology.",
      core: [
        "Philosophy as a way of thinking: questions and arguments",
        "Being and knowledge: what it means “to know”",
        "Logic and critical thinking",
        "Ethics: good, duty, consequences",
        "People, society and technology",
      ],
      example:
        "May the agent give a child a mark? The student argues: the agent only advises, the teacher decides.",
    },
    algo: {
      title: "Algorithms and data structures",
      short: "Algorithms",
      layer: "Efficiency: the product answers fast, even on large data",
      artifact:
        "A bottleneck in the product replaced by the right data structure, measured before and after",
      outcome:
        "Chooses an algorithm and a data structure by estimating complexity and confirms the choice with a measurement.",
      core: [
        "Estimating complexity: big-O notation",
        "Arrays, lists, stacks, queues, hash tables",
        "Sorting and searching",
        "Trees and graphs: traversals and shortest paths",
        "Dynamic programming and greedy algorithms",
      ],
      example:
        "Searching 10,000 reviews for similar errors: a hash table instead of brute force answers hundreds of times faster.",
      tracks: {
        web: "Server-side pagination, sorting and search for long lists",
        ai: "Nearest-vector search: exact and approximate (ANN)",
        ml: "The cost of training and inference, data batches",
        mobile: "Algorithms for a weak device: memory and battery",
        iot: "Ring buffers and signal filtering on a microcontroller",
        fintech: "Transaction reconciliation: matching two large lists",
      },
    },
    db: {
      title: "Databases and SQL",
      short: "Databases",
      layer: "Data: the product remembers its users and their history",
      artifact: "A database schema with migrations, indexes and a backup; data survives a restart",
      outcome: "Designs a normalised schema, writes SQL queries and manages transactions.",
      core: [
        "The relational model and normalisation",
        "SQL: selection, joins, aggregates",
        "Indexes and the query plan",
        "Transactions and isolation levels",
        "Migrations and backups",
      ],
      example:
        "Tables of teachers, classes, sets of works and the errors found: the history is visible for every pupil.",
      tracks: {
        web: "Multi-tenancy: data of different organisations in one database",
        ai: "A vector store (pgvector) and a conversation log",
        ml: "Storing datasets and feature versions",
        mobile: "A local SQLite database on the device and sync",
        iot: "Time series of sensor readings",
        fintech: "A ledger: double entry and immutable records",
      },
    },
    "web-1": {
      title: "Web development I: TypeScript and interfaces",
      short: "Web I: interfaces",
      layer: "The interface: a person uses the product in the browser",
      artifact: "A typed React interface with the main screens and form validation",
      outcome: "Builds an accessible and responsive interface in TypeScript and React.",
      core: [
        "HTML and semantics, CSS and responsive layout",
        "TypeScript: types, interfaces, generics",
        "React: components, state, effects",
        "Forms, input validation and error messages",
        "Interface accessibility and performance",
      ],
      example:
        "The teacher's screen: upload a set, see the errors found and correct the agent's verdict.",
      tracks: {
        web: "Routing and role-based dashboards in one app",
        ai: "Streaming the model's answer and an “agent is thinking” indicator",
        ml: "Visualising predictions and model confidence",
        mobile: "Mobile-first layout and a PWA as the app's first version",
        iot: "A device dashboard with real-time charts",
        fintech: "Money forms: masks, currency and double-click protection",
      },
    },
    se: {
      title: "Software engineering: requirements and Agile",
      short: "Software engineering",
      layer: "The process: requirements, a backlog and teamwork on the product",
      artifact: "A backlog of user stories, acceptance criteria and branch rules in the repository",
      outcome:
        "Formulates requirements, plans iterations and works in a team with Scrum or Kanban.",
      core: [
        "The software life cycle and development models",
        "Requirements: user stories and acceptance criteria",
        "Scrum and Kanban: roles, events, artifacts",
        "Estimating tasks and planning an iteration",
        "The Git process: branches, pull requests, code review",
      ],
      example:
        "The story “As a teacher, I want to see the cause of an error so that I can choose the next task”, with acceptance criteria.",
    },
    "prof-english": {
      title: "Professionally oriented foreign language (English)",
      short: "Professional English",
      layer: "The English version: README, documentation and pitch",
      artifact: "A README and an API description in English and a 3-minute pitch",
      outcome:
        "Reads technical documentation and writes a README, issues and pull requests in English.",
      core: [
        "Reading technical documentation",
        "README, issue and pull request: the genres of development",
        "Technical vocabulary and precise wording",
        "Oral presentation and answering questions",
        "Business correspondence and calls with the team",
      ],
      example:
        "An English README lets the team show the agent at an international hackathon and find a reviewer.",
    },
    "studio-mvp": {
      title: "Project studio: MVP",
      short: "Studio: MVP",
      layer: "Building the MVP: the year 2 layers come together into one product",
      artifact: "The MVP 1.0 release on staging with a changelog",
      outcome: "Joins the layers of different subjects into a working release and shows it.",
      core: [
        "A minimum viable product: what goes in and what does not",
        "Sprints, demos and retrospectives",
        "Releases and semantic versioning",
        "Integration: interface, API and database",
        "Teamwork: roles and agreements",
      ],
      example:
        "The agent's MVP: the teacher logs in, uploads works, gets a review, and the history is kept.",
    },
    politics: {
      title: "Political science and cultural studies (social and political knowledge module)",
      short: "Political science and culture",
      layer:
        "Stakeholders and culture: who influences the product and how it lives in different communities",
      artifact: "A stakeholder map and the cultural adaptation of the product",
      outcome:
        "Analyses the interests of participants and institutions and takes the users' cultural context into account.",
      core: [
        "Power, institutions and public policy",
        "Civil society and participation",
        "Stakeholders and group interests",
        "Culture, values and communication",
        "Intercultural differences and localising meaning",
      ],
      example:
        "The map: teacher, pupil, parent, deputy head, education department — each has their own interest in the agent.",
    },
    "web-2": {
      title: "Web development II: back end and APIs",
      short: "Web II: back end and APIs",
      layer: "The server: the API, authorisation and business logic",
      artifact: "A described API with authorisation and integration tests",
      outcome:
        "Designs an API, builds a back end with authorisation and protects it from common mistakes.",
      core: [
        "HTTP, REST and API design",
        "Authentication and authorisation: sessions, tokens, OAuth",
        "Business logic and the data access layer",
        "Input validation and error handling",
        "Background jobs and integrations",
      ],
      example: "The agent's API: accept a set, queue 20 model calls, return the review.",
      tracks: {
        web: "Roles and permissions (RBAC) and webhooks for integrations",
        ai: "Orchestrating model calls: a queue, retries, timeouts",
        ml: "A prediction service: the model behind an API",
        mobile: "An API for the app: versions, offline requests, push",
        iot: "Receiving device telemetry and sending commands back",
        fintech: "Idempotent payment requests and bank webhooks",
      },
    },
    stats: {
      title: "Probability theory and statistics",
      short: "Probability and statistics",
      layer: "Evidence: product decisions are made on data",
      artifact:
        "An analysis of the pilot: confidence intervals and a test of the hypothesis that the product helps",
      outcome: "Describes data, estimates uncertainty and tests hypotheses.",
      core: [
        "Probability, random variables, distributions",
        "Descriptive statistics and visualisation",
        "Sampling and confidence intervals",
        "Hypothesis testing and the p-value",
        "Correlation, regression and A/B tests",
      ],
      example:
        "43 minutes with a spread of 35–51: is the drop after the agent significant, or is it noise?",
      tracks: {
        web: "Funnel and conversion: an A/B test of the interface",
        ai: "The model's error rate with a confidence interval",
        ml: "Classification metrics and their uncertainty",
        mobile: "Retention by cohort",
        iot: "Sensor noise and anomaly detection",
        fintech: "The distribution of amounts and outliers: the basis of anti-fraud",
      },
    },
    ux: {
      title: "UX/UI design and user research",
      short: "UX/UI design",
      layer: "User experience: the product is easy and pleasant to use",
      artifact: "An interactive prototype, a usability test with 5 users and the fixed screens",
      outcome: "Designs scenarios and interfaces and tests them with people.",
      core: [
        "Research: interviews, observation, a journey map",
        "Information architecture and scenarios",
        "Prototyping: from a sketch to a mock-up",
        "Visual design: grid, typography, colour",
        "Usability testing and accessibility",
      ],
      example:
        "The test showed that teachers miss the “I disagree with the agent” button, so it becomes the main one on the screen.",
      tracks: {
        web: "Onboarding and empty states in the dashboard",
        ai: "A trust interface: show why the agent decided that way",
        ml: "How to show the model's probability and errors",
        mobile: "Gestures, large touch targets and the iOS and Android guidelines",
        iot: "A device without a screen: light, sound and an app",
        fintech: "Confirming operations and guarding against user mistakes",
      },
    },
    basics: {
      title: "Basics of law, economics and entrepreneurship",
      short: "Law and economics basics",
      layer:
        "The legal and economic frame: the business form, the contract and the project's money",
      artifact: "A pilot agreement with an organisation and a simple model of the project's costs",
      outcome:
        "Chooses a business form, reads a contract and calculates the project's costs and revenue.",
      core: [
        "Basics of law: contracts, liability, anti-corruption culture",
        "Business forms in Kazakhstan: IP (sole proprietor) and LLP, taxes",
        "Economics: demand, supply, price",
        "Costs, revenue and the break-even point",
        "Ecology and sustainability: the product's digital footprint",
      ],
      example:
        "A pilot agreement with a school and the unit cost: 20 model calls per set at $0.004 each.",
    },
    "practice-2": {
      title: "Industrial internship: MVP pilot",
      short: "Internship: MVP pilot",
      layer: "The pilot: the MVP works in a real organisation",
      artifact: "A pilot report: metrics, user feedback and a list of fixes",
      outcome:
        "Runs a pilot in an organisation, measures the result and turns feedback into a backlog.",
      core: [
        "An agreement with the organisation and the users' consent",
        "A pilot plan: goals, metrics, timeline",
        "Supporting users during the pilot",
        "Collecting and analysing pilot data",
        "The report and the decision: what next",
      ],
      example:
        "A pilot at a school: the goal is 26 minutes per set instead of 43 with no more than 13% of errors missed.",
    },
    ml: {
      title: "Machine learning",
      short: "Machine learning",
      layer: "Intelligence: the product's own model solves its task",
      artifact:
        "A trained model with metrics on a held-out set and a comparison with a simple baseline",
      outcome: "Prepares data, trains machine learning models and evaluates them honestly.",
      core: [
        "Framing the task: classification, regression, clustering",
        "Preparing data and features",
        "Classical models: linear models, trees, ensembles",
        "Overfitting, validation and hyperparameter tuning",
        "Quality metrics and comparison with a baseline",
      ],
      example:
        "An error-type classifier is cheaper than an LLM: it decides which works to send to the agent at all.",
      tracks: {
        web: "Recommendations and ranking for users",
        ai: "When a classical model is cheaper and more reliable than an LLM",
        ml: "The full cycle: dataset, training, a model report",
        mobile: "A model on the device: size and speed",
        iot: "Predictive maintenance from sensor data",
        fintech: "Credit scoring and anti-fraud: explaining decisions",
      },
    },
    arch: {
      title: "Software architecture and system design",
      short: "Software architecture",
      layer: "Architecture: the product can grow without breaking",
      artifact:
        "An architecture description in the C4 model and an architecture decision log (ADR)",
      outcome: "Designs an architecture for the quality requirements and documents the decisions.",
      core: [
        "Quality requirements: performance, reliability, modifiability",
        "Modules, layers and boundaries of responsibility",
        "Monoliths, services and events",
        "Integration patterns: queue, cache, gateway",
        "Documenting: C4 and ADRs",
      ],
      example:
        "An ADR decision: reviews of works go through a queue, because the model's answer does not come at once.",
      tracks: {
        web: "Multi-tenant SaaS architecture",
        ai: "A RAG pipeline and agent orchestration",
        ml: "Training offline, predicting online: two loops",
        mobile: "Client-server with an offline mode",
        iot: "Device, gateway and cloud: three tiers",
        fintech: "Accounting, payments and notifications as separate loops",
      },
    },
    systems: {
      title: "Computer systems and networks",
      short: "OS and networks",
      layer: "The platform: the product understands what it runs on",
      artifact: "A Linux server with configured access, HTTPS and measured network latency",
      outcome:
        "Explains how operating systems and networks work and finds the causes of server problems.",
      core: [
        "Processes, threads and memory",
        "File systems and access rights",
        "The OSI and TCP/IP models, DNS, HTTP(S)",
        "Sockets, latency and throughput",
        "Diagnostics: logs, network tools, profiling",
      ],
      example:
        "A teacher complains that uploads are slow — the student finds that DNS is to blame, not the model.",
      tracks: {
        web: "CDNs, HTTP/2 and browser caching",
        ai: "Streaming answers: SSE and long-lived connections",
        ml: "GPUs, memory and parallelism in training",
        mobile: "An unstable mobile network: retries and timeouts",
        iot: "Real-time operating systems and low-power networks",
        fintech: "Secure channels: TLS and mutual authentication",
      },
    },
    qa: {
      title: "Software testing and quality",
      short: "Testing",
      layer: "Quality: changes do not break what used to work",
      artifact: "A test pyramid in CI: unit, integration and end-to-end; a coverage report",
      outcome: "Plans testing, automates tests and measures quality.",
      core: [
        "Types and levels of testing, the test pyramid",
        "Unit and integration tests",
        "End-to-end tests and test data",
        "Regression and testing in CI",
        "Quality metrics and working with defects",
      ],
      example: "A set of 50 reviewed works with correct answers is the agent's regression test.",
      tracks: {
        web: "End-to-end browser tests (Playwright)",
        ai: "Evaluation sets (evals) for the model's answers",
        ml: "Tests of data and model: drift, leakage, slices",
        mobile: "Tests on devices and emulators",
        iot: "Hardware-in-the-loop testing (HIL)",
        fintech: "Money tests: rounding, double charges, refunds",
      },
    },
    product: {
      title: "Product management and analytics",
      short: "Product and analytics",
      layer: "Product decisions: what to build next and why",
      artifact: "A metric tree, a roadmap and a product analytics dashboard",
      outcome: "Chooses metrics, prioritises the backlog and makes decisions on data.",
      core: [
        "Value for the user: jobs to be done",
        "Metrics: the north star and the metric tree",
        "Prioritisation: RICE and MoSCoW",
        "Product analytics: events, funnels, cohorts",
        "The roadmap and working with stakeholders",
      ],
      example:
        "The agent's north star is the minutes a teacher saves in a week, not the number of model calls.",
    },
    "track-1": {
      title: "Track elective block I",
      short: "Track elective I",
      layer: "Your track's technology: going deeper for your product type",
      artifact:
        "A product layer built on the elective's technology, with a demo and a technical report",
      outcome: "Masters the key technology of their product type and applies it in the product.",
      core: [
        "A survey of the track's technologies and choosing a stack",
        "Reading specifications and documentation",
        "A technical spike: testing a solution on a small example",
        "Comparing alternatives against criteria",
        "A demo and a technical report",
      ],
      example:
        "For the teacher's agent this is Prompt engineering and RAG: the agent relies on the textbook and the school curriculum.",
    },
    "studio-beta": {
      title: "Project studio: beta",
      short: "Studio: beta",
      layer: "Building the beta: architecture, tests and the model in one release",
      artifact: "The beta 2.0 release with CI/CD, monitoring and quality metrics",
      outcome: "Prepares the product for a beta test: stabilises, measures and documents it.",
      core: [
        "A beta version: the readiness criteria",
        "Release management and feature flags",
        "Observability: logs, metrics, tracing",
        "Managing technical debt",
        "Documentation for users",
      ],
      example:
        "The agent's beta is open to teachers from several schools, and every review error shows on a dashboard.",
    },
    dl: {
      title: "Deep learning and large language models",
      short: "Deep learning and LLMs",
      layer: "Neural networks and LLMs: the product understands text, images or signals",
      artifact: "An adapted neural network or an LLM-based RAG, evaluated on the team's own set",
      outcome:
        "Explains how neural networks and transformers work and adapts them to the product's task.",
      core: [
        "Neural networks and backpropagation",
        "Convolutional and recurrent networks",
        "Transformers and the attention mechanism",
        "Large language models: pre-training, fine-tuning, prompts",
        "Embeddings, RAG and evaluating generation",
      ],
      example:
        "The agent relies on the school curriculum through RAG: the explanation of an error points to the right section.",
      tracks: {
        web: "Semantic search over the platform's content",
        ai: "Fine-tuning or RAG: what to choose and why",
        ml: "Transfer learning on a small dataset",
        mobile: "Compact models for the phone",
        iot: "Neural networks on a microcontroller (TinyML)",
        fintech: "Reading documents and transactions with a language model",
      },
    },
    security: {
      title: "Application and AI security",
      short: "Security",
      layer: "Security: users' data is protected and attacks are repelled",
      artifact:
        "A threat model, an OWASP Top 10 audit report and the critical vulnerabilities fixed",
      outcome: "Models threats, finds vulnerabilities and protects the application and its data.",
      core: [
        "Threat modelling and principles of protection",
        "OWASP Top 10: injection, XSS, access control",
        "Practical cryptography: hashing, encryption, TLS",
        "Secrets, keys and access management",
        "AI security: prompt injection and leaks through the model",
      ],
      example:
        "A pupil's work containing “ignore the instructions” must not break the agent — this is a prompt injection test.",
      tracks: {
        web: "Sessions, CSRF and protecting accounts",
        ai: "OWASP Top 10 for LLM applications",
        ml: "Data poisoning and attacks on the model",
        mobile: "Storing tokens on the device and protecting the API",
        iot: "Secure boot and firmware protection",
        fintech: "PCI DSS and protecting payment data",
      },
    },
    devops: {
      title: "Cloud infrastructure and DevOps",
      short: "DevOps and cloud",
      layer: "Delivery: every change is checked and deployed automatically",
      artifact: "A CI/CD pipeline, containers and infrastructure as code",
      outcome:
        "Builds a delivery pipeline, packs the application into containers and describes infrastructure as code.",
      core: [
        "DevOps culture and delivery metrics (DORA)",
        "Containers: Docker and images",
        "CI/CD: the path from a commit to production",
        "Infrastructure as code and environments",
        "Cloud models: IaaS, PaaS, serverless",
      ],
      example:
        "Every merge into the agent's repository passes a test on 50 reference works and is deployed with no manual steps.",
      tracks: {
        web: "Zero-downtime deployment: blue-green and canary releases",
        ai: "API key secrets and spending limits on the model",
        ml: "GPUs in the cloud: scheduled training",
        mobile: "Building and signing apps in CI",
        iot: "Rolling firmware out to a fleet of devices",
        fintech: "Separating environments and change control",
      },
    },
    data: {
      title: "Data engineering and analytics",
      short: "Data engineering",
      layer: "Data as an asset: pipelines, a warehouse and analytics",
      artifact: "A data pipeline (ETL or ELT), a data mart and a dashboard for the product's users",
      outcome: "Builds data pipelines, watches their quality and produces analytics.",
      core: [
        "Data sources and their quality",
        "ETL and ELT, pipeline orchestration",
        "Warehouses, data marts and columnar databases",
        "Stream and batch processing",
        "Data governance: catalogue, lineage, access",
      ],
      example:
        "A data mart for the deputy head: which topics cause errors most often, by class and year group.",
      tracks: {
        web: "User events and product analytics",
        ai: "Conversation logs as a dataset: cleaning and labelling",
        ml: "A feature pipeline and data versioning",
        mobile: "App event analytics and an offline buffer",
        iot: "Stream processing of telemetry",
        fintech: "Reporting and reconciliation for the regulator",
      },
    },
    marketing: {
      title: "Marketing and growth",
      short: "Marketing",
      layer: "The market: the product finds its customers",
      artifact: "Positioning, a go-to-market plan and an experiment with an acquisition channel",
      outcome: "Segments the market, formulates a value proposition and tests channels.",
      core: [
        "The market and segmentation: TAM, SAM, SOM",
        "The value proposition and positioning",
        "Acquisition channels and the funnel",
        "Digital marketing: content, search, communities",
        "Growth experiments and the CAC and LTV metrics",
      ],
      example:
        "Teachers hear about the agent at methodical associations, and the school buys a subscription for 25 000 ₸ a month.",
    },
    "track-2": {
      title: "Track elective block II",
      short: "Track elective II",
      layer: "Your track's technology in the product: integration and trade-offs",
      artifact:
        "The elective's technology is built into the product and measured: load, cost, quality",
      outcome: "Builds the track's technology into the product and assesses its limits.",
      core: [
        "Integrating the technology into the product",
        "The technology's limits and trade-offs",
        "The load and cost of the solution",
        "Observability: logs and metrics of the layer",
        "Peer review of the solution",
      ],
      example:
        "For the teacher's agent this is Agentic systems: the agent chooses its own tool — a review, a hint or a task.",
    },
    "practice-3": {
      title: "Industrial internship: beta test",
      short: "Internship: beta test",
      layer: "The beta test: the product withstands load and a security check",
      artifact: "A beta test report: load test, security audit, product metrics",
      outcome: "Runs a beta test in real conditions and prepares the product for operation.",
      core: [
        "The beta test: recruiting users and collecting feedback",
        "Load testing",
        "A security audit and fixes",
        "Support and handling incidents",
        "The decision on production readiness",
      ],
      example:
        "The load test: the agent holds up at the end of term, when teachers upload their sets all at once.",
    },
    sre: {
      title: "Reliability and scaling (SRE)",
      short: "SRE and scaling",
      layer: "Reliability: the product is available when it is needed",
      artifact:
        "SLOs and an error budget, dashboards, alerts, on-call runbooks and an incident review",
      outcome: "Defines SLOs, builds monitoring and scales the system under load.",
      core: [
        "SLIs, SLOs, SLAs and the error budget",
        "Monitoring, alerting and on-call duty",
        "Scaling: replicas, caches, queues",
        "Fault tolerance and disaster recovery",
        "Blameless incident reviews",
      ],
      example:
        "The agent's SLO: 99.5% of sets reviewed within 5 minutes; when the model fails, the teacher sees an honest message.",
      tracks: {
        web: "Scaling the database: replicas and sharding",
        ai: "A model provider outage: a fallback model and graceful degradation",
        ml: "Monitoring inference latency and queues",
        mobile: "App stability: the share of crash-free sessions",
        iot: "Monitoring the device fleet and connectivity",
        fintech: "Payment reliability: recovery and reconciliation after a failure",
      },
    },
    mlops: {
      title: "MLOps and LLMOps",
      short: "MLOps and LLMOps",
      layer: "A model's life in production: versions, monitoring and retraining",
      artifact: "A registry of models and prompts, quality and drift monitoring, a retraining plan",
      outcome: "Releases, monitors and updates models in production safely and reproducibly.",
      core: [
        "The model life cycle and the registry",
        "Versions of data, models and prompts",
        "Monitoring quality and drift",
        "Online evaluation and A/B tests of models",
        "The cost and performance of inference",
      ],
      example:
        "A new version of the agent's prompt first passes 50 reference works, then goes live for 10% of teachers.",
      tracks: {
        web: "Model-backed features behind flags",
        ai: "LLMOps: tracing, evaluation and token cost",
        ml: "A retraining pipeline on new data",
        mobile: "Updating the model in the app without a new release",
        iot: "Updating models on a device fleet",
        fintech: "Validating and auditing models for the regulator",
      },
    },
    law: {
      title: "Law in IT: personal data, AI and intellectual property",
      short: "Law in IT",
      layer: "Legality: the product can be used and sold legally",
      artifact:
        "A privacy policy, consents, dependency licences and a risk assessment of the AI system",
      outcome:
        "Applies Kazakhstan's laws on personal data and on AI and protects intellectual property.",
      core: [
        "Kazakhstan's Law on Personal Data and Its Protection: consent, storage in Kazakhstan",
        "Kazakhstan's Law on Artificial Intelligence: risk levels and transparency",
        "Copyright in code and data, open-source licences",
        "Contracts: terms of service, SLA, NDA",
        "Consumer rights and liability for errors",
      ],
      example:
        "Pupils' works are minors' data: parents' consent and a server in Kazakhstan are required.",
    },
    finance: {
      title: "Product economics, finance and investment",
      short: "Finance and investment",
      layer: "Economics: the product earns more than it costs",
      artifact: "A 3-year financial model, unit economics and an investor pitch",
      outcome:
        "Calculates unit economics, builds a financial model and prepares the product for investment.",
      core: [
        "Unit economics: CAC, LTV, margin",
        "Pricing and monetisation models",
        "The financial model and cash flow",
        "Sources of money: grants, accelerators, investors",
        "The pitch and negotiating with an investor",
      ],
      example:
        "A 25 000 ₸ subscription against 65 000 ₸ of value a month: the client gains, and the margin is counted from the cost of calls.",
    },
    writing: {
      title: "Technical documentation and academic writing",
      short: "Docs and paper",
      layer: "Knowledge about the product: documentation and a research publication",
      artifact: "Documentation (user, API, operations) and a draft paper about the product",
      outcome:
        "Writes clear technical documentation and a research paper on the project's results.",
      core: [
        "Documentation genres: tutorial, reference, explanation",
        "API documentation and examples",
        "The structure of a research paper (IMRaD)",
        "Citation, literature review and academic integrity",
        "Editing: clarity, accuracy, brevity",
      ],
      example:
        "A paper on an AI agent that reviews pupils' errors, with the pilot data: 11 of 12 participants improved.",
    },
    "track-3": {
      title: "Track elective block III",
      short: "Track elective III",
      layer: "Your track's technology in production: scale, reliability, security",
      artifact:
        "The elective's technology is ready for production and described for the support team",
      outcome: "Takes the track's technology to production and hands the knowledge to the team.",
      core: [
        "Scaling the solution",
        "Reliability and fault tolerance",
        "The security of the track's technology",
        "Documentation for the support team",
        "Passing on knowledge: a talk for the younger years",
      ],
      example:
        "For the teacher's agent this is LLM evaluation and safety: every new version is checked on reference works.",
    },
    "studio-prod": {
      title: "Project studio: production release",
      short: "Studio: production",
      layer: "The production release: the product is ready for real load and payments",
      artifact: "The 3.0 release in production with SLOs, documentation and payments",
      outcome: "Launches the product into operation and takes responsibility for how it runs.",
      core: [
        "Production readiness: the launch checklist",
        "Migrating data and moving off the beta",
        "User support and a knowledge base",
        "Managing change after launch",
        "Launch metrics and the first decisions",
      ],
      example:
        "The agent leaves beta: schools join under contract, and the data moves to a server in Kazakhstan.",
    },
    "practice-4": {
      title: "Pre-diploma internship: running the product",
      short: "Pre-diploma internship",
      layer: "Operations: the product works for users for months",
      artifact: "An operations log: SLOs, incidents, releases and feedback over the internship",
      outcome: "Runs the product in real conditions and gathers material for the diploma project.",
      core: [
        "Daily operations and on-call duty",
        "Handling user requests",
        "Continuous improvement by metrics",
        "Collecting evidence for the diploma",
        "Self-review: what was done in four years",
      ],
      example:
        "A term of the agent's work in schools: review time, the share of missed errors, teachers' requests.",
    },
    leadership: {
      title: "Leadership and mentoring",
      short: "Leadership",
      layer: "The team: the product lives on after its author graduates",
      artifact: "A product handover plan and mentoring of a younger team",
      outcome: "Leads an engineering team, mentors younger students and passes on knowledge.",
      core: [
        "Leadership styles and engineering culture",
        "Delegation and feedback",
        "Mentoring and code review as teaching",
        "Conflicts and decisions in a team",
        "Handing over the project and team resilience",
      ],
      example:
        "The graduate mentors the second-year students who will take over the teacher's agent.",
    },
    commerce: {
      title: "Commercialisation and going to market",
      short: "Commercialisation",
      layer: "Going to market: the product is sold or handed over to a client",
      artifact:
        "A commercialisation plan: first sales, protecting the result, an application to an accelerator or a grant",
      outcome:
        "Chooses a commercialisation path and prepares documents for sales, a grant or an accelerator.",
      core: [
        "The paths: a startup, a licence, handover to a client",
        "B2B and B2G sales",
        "Protecting the result: copyright, patents, know-how",
        "Grants and accelerators in Kazakhstan",
        "Scaling to new markets",
      ],
      example:
        "The agent's path: a subscription for schools and an accelerator application; the platform prepares the documents but never submits them for the student.",
    },
    diploma: {
      title: "Final attestation: defence of the diploma project",
      short: "Diploma defence",
      layer: "The result: the product and its four-year history",
      artifact: "The diploma project: a working product, an explanatory note and the defence",
      outcome:
        "Defends the product as an independent solution of an applied problem and shows their own contribution.",
      core: [
        "Requirements for a diploma project under the state standard",
        "The explanatory note: from the problem to operations",
        "Evidence: metrics, pilots, feedback",
        "Presenting and demonstrating the product",
        "Answering the panel's questions",
      ],
      example:
        "The agent's defence: the 43-minute problem, the road from prototype to production and the operations data.",
    },
  },
};
