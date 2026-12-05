// The outline of Proto AI Engineering in English (the Russian original is ../aie-outline.ts):
// modules, lesson titles and goals, the checklists of the product steps and the programme.
import type { AieOutline } from "../eng-lessons";

export const aieOutline: AieOutline = {
  modules: [
    {
      title: "From prototype to system",
      lead: "What changes when a prototype is used every day: requirements, a reliable model call, prompts and context as code.",
      gate: "Requirements are written down in numbers, every model call goes through a reliable client, prompts live in the repository with versions.",
    },
    {
      title: "Evaluating quality",
      lead: "How to know whether the agent works well: error analysis, metrics, an LLM judge and evaluations in CI.",
      gate: "Quality is measured: a failure taxonomy, a golden set with metrics and evaluations on every PR.",
    },
    {
      title: "Knowledge and action",
      lead: "RAG, agents and tools, choosing between a prompt, retrieval and fine-tuning.",
      gate: "Knowledge and tools are under control: an index with citations, the agent’s permissions and limits, a decision on adaptation.",
    },
    {
      title: "Trust",
      lead: "Security by OWASP, children’s data and Kazakh law, a human in the loop.",
      gate: "The product can be trusted: a threat model, a data map and anonymisation, a system card and teacher oversight.",
    },
    {
      title: "Production",
      lead: "Deployment, observability, money and speed, launch and operation.",
      gate: "The product is ready for operation: staging and rollback, traces and alerts, a launch plan and a passed PRR.",
    },
  ],
  lessons: {
    path: {
      title: "Path to production",
      goal: "Understand how a product differs from a prototype and write down the requirements for yours: users, load, SLO, budget and the gap with the prototype.",
      checklist: [
        "PRODUCTION.md: who uses the product, how many of them there are and what they do",
        "Load and budget for a month: requests, model calls, cost",
        "SLO: quality, p95 latency, error rate, price per unit of work",
        "A table of the prototype’s gaps with an owner and a priority for each item",
      ],
    },
    models: {
      title: "Models and APIs: a reliable call",
      goal: "Learn to count tokens and price, require the model to answer by a schema and survive its failures without losing data.",
      checklist: [
        "All model calls go through one client module",
        "A timeout and retries with a growing pause for 429, 5xx and timeouts",
        "The model’s answer is validated against a schema, a format error never reaches the teacher",
        "The model name and prices are in the config, the tokens of every call are recorded",
      ],
    },
    context: {
      title: "Prompts and context as code",
      goal: "Assemble the model’s context deliberately: versioned templates, a token budget and an order that is cheaper thanks to the cache.",
      checklist: [
        "Prompts live in the repository as separate files with the version in the name",
        "Prompts have a changelog: what was changed and why",
        "A test renders every prompt on an example and fails on a missing variable",
        "The constant part of the context comes first, the context budget is written down",
      ],
    },
    errors: {
      title: "Error analysis: looking at the data",
      goal: "Find out how your product really fails: collect traces, annotate them and build a failure taxonomy with priorities.",
      checklist: [
        "At least 50 traces collected: with the participants’ consent and without personal data",
        "Every trace has an open coding note",
        "ERRORS.md: failure categories and their frequency",
        "A decision for the three main failures: prompt, retrieval, check or “we accept it”",
      ],
    },
    metrics: {
      title: "Metrics and automated checks",
      goal: "Turn failures into measurable checks: by code, against a reference and by an LLM judge validated against a human.",
      checklist: [
        "Golden set: at least 50 works annotated by the teacher",
        "Code checks: answer format, step numbers, required fields",
        "Precision and recall of error detection computed with a margin of error",
        "An LLM judge for one criterion validated against a human: TPR and TNR recorded",
      ],
    },
    evals: {
      title: "Evaluation-driven development",
      goal: "Make sure that no change to a prompt, model or code goes to production without running the evaluations and comparing examples.",
      checklist: [
        "The evaluation set runs with one command",
        "CI runs the evaluations on every PR",
        "Metric thresholds are in the config, a regression on critical examples blocks the merge",
        "Every change of model or prompt comes with a “before — after” report",
      ],
    },
    rag: {
      title: "RAG: answers grounded in sources",
      goal: "Connect the agent to knowledge the model does not have and measure whether retrieval finds what is needed.",
      checklist: [
        "A list of knowledge sources with an owner and an update frequency",
        "The index is built, chunk size and overlap are written down",
        "The answer cites chunks, and without a source the agent honestly declines",
        "20+ queries with the correct chunks: hit rate and MRR computed",
      ],
    },
    agents: {
      title: "Agents and tools",
      goal: "Decide where an agent is needed and where a workflow is enough, and give tools schemas, permissions and limits.",
      checklist: [
        "Every tool has a name, a description and a parameter schema",
        "A permissions table: which actions wait for the teacher’s confirmation",
        "Limits on steps and budget, stopping conditions",
        "The trace of every agent run is saved",
      ],
    },
    adapt: {
      title: "Adapting the model: prompt, RAG or fine-tuning",
      goal: "Choose how to improve the model by the numbers and prepare the data so that the evaluation stays honest.",
      checklist: [
        "A decision memo: prompt, RAG, fine-tuning or a smaller model — with calculations",
        "A data register: source, consent, licence",
        "The evaluation set is separated from the training data, split by student",
        "If you fine-tune: a dataset card and a comparison with the base model on the same evaluations",
      ],
    },
    security: {
      title: "Security of LLM applications",
      goal: "Find out how your product can be attacked using the OWASP Top 10 for LLM and close the main holes.",
      checklist: [
        "Threat model: assets, entry points and OWASP risks with measures",
        "10+ prompt injection tests in the evaluation set, including through the text of a work",
        "The model’s answer is escaped and validated before display and tool calls",
        "Limits on requests, tokens and budget per user and per school",
      ],
    },
    privacy: {
      title: "Children’s data and Kazakh law",
      goal: "Work with students’ data lawfully: minimal data, consent, anonymisation, storage in Kazakhstan and AI labelling.",
      checklist: [
        "Data map: fields, purpose, storage location, access, retention period",
        "Consent of legal representatives and a notice that AI is at work",
        "Anonymisation before every model call, logs without personal data",
        "A legal memo on the AI law and the personal data law, checked by a lawyer",
      ],
    },
    oversight: {
      title: "Human in the loop",
      goal: "Design the product so that the decision stays with the teacher and quality is the same for every group of students.",
      checklist: [
        "The teacher confirms every recommendation before the student sees it",
        "Everything AI has created is labelled for the teacher, the student and the parents",
        "Quality by group (language, grade) is measured, there is a gap threshold and a plan",
        "System card: purpose, users, limitations, metrics, oversight",
      ],
    },
    deploy: {
      title: "Architecture and deployment",
      goal: "Turn the prototype into a service with staging, secrets outside the code, a backup model and a tested rollback.",
      checklist: [
        "Architecture diagram: components, data flows, where personal data lives",
        "Staging and production, secrets only in environment variables",
        "A backup model or a clear message, timeouts and a circuit breaker",
        "Deployment with evaluations as a gate and a tested rollback",
      ],
    },
    observe: {
      title: "Observability, cost and speed",
      goal: "See what is happening in production: traces, p95, the error budget and the price of every set.",
      checklist: [
        "Every model call is traced: model, tokens, time, price — without personal data",
        "Dashboard: p50 and p95, error rate, price per set, quality signals",
        "An SLO with an error budget and three alerts: latency, errors, a spending spike",
        "One optimisation measured before and after, together with the evaluations",
      ],
    },
    launch: {
      title: "Launch and operation",
      goal: "Release the product gradually, agree on how to respond to incidents and pass the Production Readiness Review.",
      checklist: [
        "Launch plan: canary release steps and rollback criteria",
        "Incident runbook: levels, contacts, switching to manual mode",
        "A feedback channel for teachers and a weekly review of the online metrics",
        "PRR passed: demo, metrics with a margin of error, risks and the defence",
      ],
    },
  },
  outcomes: [
    "Describe the requirements for an AI product in production: load, SLO, budget and the gap with the prototype.",
    "Call models reliably: answer schema, retries, choice of model, prompts and context as code.",
    "Measure quality: error analysis, metrics, an LLM judge validated against a human, and evaluations in CI.",
    "Build RAG and agents with tools, and choose between a prompt, retrieval and fine-tuning.",
    "Protect the product and the data: OWASP Top 10 for LLM, Kazakh law, a human in the loop.",
    "Deploy and operate: staging and rollback, traces, p95 and cost, a canary launch and the PRR.",
  ],
  checkpoints: {
    rk1: "Lessons 1–7: requirements and a reliable model client, prompts in the repository, a golden set, evaluations in CI and a RAG index.",
    rk2: "Lessons 8–15: agents and tools, security and data, a human in the loop, deployment, observability and launch.",
    exam: "Production Readiness Review defence: a product demo on a real scenario, metrics with a margin of error, risks and answers to the panel.",
  },
};
