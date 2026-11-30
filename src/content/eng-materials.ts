// Language-neutral parts of the Proto AI Engineering courses (text: eng-courses.ts): which project
// topics a discipline offers — by product type or by industry — and its reading list. Books keep
// the title of the edition they cite; links go to official or publisher pages, or to pages of this
// platform (a path that starts with "/"). src/test/eng-courses.test.ts checks the shape.
import type { EngTrack } from "./engineering-plan";

export type EngProjectBasis = "track" | "domain";

// Technical disciplines, studios, practices and the diploma are built around the product type;
// the humanities, law, economics and the market follow the industry the product serves.
export const engProjectBasis: Readonly<Record<string, EngProjectBasis>> = {
  hist: "domain",
  lang: "domain",
  english: "domain",
  ict: "track",
  pe: "domain",
  python: "track",
  "proto-ai": "track",
  socio: "domain",
  discrete: "track",
  linalg: "track",
  "practice-1": "track",
  philosophy: "domain",
  algo: "track",
  db: "track",
  "web-1": "track",
  se: "track",
  "prof-english": "track",
  "studio-mvp": "track",
  politics: "domain",
  "web-2": "track",
  stats: "track",
  ux: "track",
  basics: "domain",
  "practice-2": "track",
  ml: "track",
  arch: "track",
  systems: "track",
  qa: "track",
  product: "track",
  "track-1": "track",
  "studio-beta": "track",
  dl: "track",
  security: "track",
  devops: "track",
  data: "track",
  marketing: "domain",
  "track-2": "track",
  "practice-3": "track",
  sre: "track",
  mlops: "track",
  law: "domain",
  finance: "domain",
  writing: "track",
  "track-3": "track",
  "studio-prod": "track",
  "practice-4": "track",
  leadership: "domain",
  commerce: "domain",
  diploma: "track",
};

export type EngMaterialKind = "book" | "course" | "docs" | "paper" | "portal" | "law";

export type EngMaterialPage = "course" | "templates" | "opportunities";

export type EngMaterial = {
  kind: EngMaterialKind;
  title: string;
  // Authors, or the organisation that publishes it.
  by?: string;
  // A page of this platform: its name comes from the interface strings of the reader's language.
  page?: EngMaterialPage;
  year?: number;
  url?: string;
};

const m = (material: EngMaterial) => material;

// Sources used by several disciplines.
const kleppmann = m({
  kind: "book",
  title: "Designing Data-Intensive Applications",
  by: "Martin Kleppmann",
  year: 2017,
});
const leanStartup = m({ kind: "book", title: "The Lean Startup", by: "Eric Ries", year: 2011 });
const momTest = m({ kind: "book", title: "The Mom Test", by: "Rob Fitzpatrick", year: 2013 });
const leanAnalytics = m({
  kind: "book",
  title: "Lean Analytics",
  by: "Alistair Croll, Benjamin Yoskovitz",
  year: 2013,
});
const agents = m({
  kind: "paper",
  title: "Building effective agents",
  by: "Anthropic",
  year: 2024,
  url: "https://www.anthropic.com/engineering/building-effective-agents",
});
const constitution = m({
  kind: "law",
  title: "Конституция Республики Казахстан",
  year: 2026,
  url: "https://adilet.zan.kz/rus/docs/K2600000000",
});
const personalData = m({
  kind: "law",
  title: "Закон РК «О персональных данных и их защите»",
  year: 2013,
  url: "https://adilet.zan.kz/rus/docs/Z1300000094",
});
const wcag = m({
  kind: "docs",
  title: "Web Content Accessibility Guidelines (WCAG) 2.2",
  by: "W3C",
  year: 2023,
  url: "https://www.w3.org/TR/WCAG22/",
});
const sreBook = m({
  kind: "book",
  title: "Site Reliability Engineering",
  by: "Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy",
  year: 2016,
  url: "https://sre.google/sre-book/table-of-contents/",
});
const sreWorkbook = m({
  kind: "book",
  title: "The Site Reliability Workbook",
  by: "Google",
  year: 2018,
  url: "https://sre.google/workbook/table-of-contents/",
});
const releaseIt = m({ kind: "book", title: "Release It!", by: "Michael T. Nygard", year: 2018 });
const accelerate = m({
  kind: "book",
  title: "Accelerate",
  by: "Nicole Forsgren, Jez Humble, Gene Kim",
  year: 2018,
});
const otel = m({
  kind: "docs",
  title: "OpenTelemetry Documentation",
  url: "https://opentelemetry.io/docs/",
});
const startupManual = m({
  kind: "book",
  title: "The Startup Owner's Manual",
  by: "Steve Blank, Bob Dorf",
  year: 2012,
});
const zobel = m({
  kind: "book",
  title: "Writing for Computer Science",
  by: "Justin Zobel",
  year: 2014,
});
const craftOfResearch = m({
  kind: "book",
  title: "The Craft of Research",
  by: "Wayne C. Booth, Gregory G. Colomb, Joseph M. Williams",
});
const astanaHub = m({ kind: "portal", title: "Astana Hub", url: "https://astanahub.com" });
const opportunities = m({
  kind: "portal",
  title: "Proto AI",
  page: "opportunities",
  url: "/opportunities",
});
const adr = m({
  kind: "docs",
  title: "Architectural Decision Records",
  url: "https://adr.github.io",
});
const huyenSystems = m({
  kind: "book",
  title: "Designing Machine Learning Systems",
  by: "Chip Huyen",
  year: 2022,
});

export const engMaterials: Readonly<Record<string, readonly EngMaterial[]>> = {
  hist: [
    m({
      kind: "book",
      title: "История Казахстана (с древнейших времён до наших дней). В 5 томах",
      by: "Алматы: Атамұра",
    }),
    m({ kind: "portal", title: "Портал «История Казахстана»", url: "https://e-history.kz" }),
    m({
      kind: "portal",
      title: "Казахстанская национальная электронная библиотека",
      url: "https://kazneb.kz",
    }),
    constitution,
  ],
  lang: [
    m({
      kind: "portal",
      title: "Сөздік қор — терминологический портал",
      url: "https://sozdikqor.kz",
    }),
    m({
      kind: "portal",
      title: "Национальный корпус казахского языка",
      url: "https://qazcorpus.kz",
    }),
    m({ kind: "portal", title: "Termincom.kz", url: "https://termincom.kz" }),
    m({ kind: "portal", title: "Грамота.ру", url: "https://gramota.ru" }),
    m({
      kind: "book",
      title: "Справочник по правописанию и литературной правке",
      by: "Д. Э. Розенталь",
    }),
  ],
  english: [
    m({
      kind: "law",
      title: "Типовая учебная программа общеобразовательной дисциплины «Иностранный язык»",
      by: "МОН РК",
      year: 2018,
      url: "https://adilet.zan.kz/rus/docs/V1800017651",
    }),
    m({
      kind: "docs",
      title: "Common European Framework of Reference for Languages: Companion Volume",
      by: "Council of Europe",
      year: 2020,
    }),
    m({ kind: "book", title: "Essential Grammar in Use", by: "Raymond Murphy" }),
    m({ kind: "book", title: "English Grammar in Use", by: "Raymond Murphy" }),
    m({
      kind: "book",
      title: "English Vocabulary in Use: Pre-intermediate and Intermediate",
      by: "Stuart Redman",
    }),
    m({
      kind: "course",
      title: "BBC Learning English",
      url: "https://www.bbc.co.uk/learningenglish",
    }),
  ],
  ict: [
    m({
      kind: "book",
      title: "Pro Git",
      by: "Scott Chacon, Ben Straub",
      year: 2014,
      url: "https://git-scm.com/book",
    }),
    m({
      kind: "book",
      title: "The Linux Command Line",
      by: "William Shotts",
      url: "https://linuxcommand.org/tlcl.php",
    }),
    m({
      kind: "course",
      title: "The Missing Semester of Your CS Education",
      by: "MIT",
      url: "https://missing.csail.mit.edu",
    }),
    m({ kind: "docs", title: "GitHub Docs", url: "https://docs.github.com" }),
    agents,
  ],
  pe: [
    m({
      kind: "docs",
      title: "WHO guidelines on physical activity and sedentary behaviour",
      by: "World Health Organization",
      year: 2020,
      url: "https://www.who.int/publications/i/item/9789240015128",
    }),
    m({
      kind: "law",
      title: "Закон РК «О физической культуре и спорте»",
      year: 2014,
      url: "https://adilet.zan.kz/rus/docs/Z1400000228",
    }),
    m({
      kind: "docs",
      title: "Computer Workstations eTool",
      by: "OSHA",
      url: "https://www.osha.gov/etools/computer-workstations",
    }),
  ],
  python: [
    m({
      kind: "docs",
      title: "The Python Tutorial",
      by: "Python Software Foundation",
      url: "https://docs.python.org/3/tutorial/",
    }),
    m({
      kind: "book",
      title: "Automate the Boring Stuff with Python",
      by: "Al Sweigart",
      url: "https://automatetheboringstuff.com",
    }),
    m({ kind: "book", title: "Fluent Python", by: "Luciano Ramalho", year: 2022 }),
    m({
      kind: "course",
      title: "CS50's Introduction to Programming with Python",
      by: "Harvard University",
      url: "https://cs50.harvard.edu/python/",
    }),
    m({ kind: "docs", title: "pytest documentation", url: "https://docs.pytest.org" }),
  ],
  "proto-ai": [
    m({ kind: "course", title: "Proto AI", page: "course", url: "/course" }),
    momTest,
    leanStartup,
    agents,
  ],
  socio: [
    m({ kind: "book", title: "Sociology", by: "Anthony Giddens, Philip W. Sutton" }),
    m({ kind: "book", title: "Psychology", by: "David G. Myers, C. Nathan DeWall" }),
    m({ kind: "book", title: "Thinking, Fast and Slow", by: "Daniel Kahneman", year: 2011 }),
    m({
      kind: "portal",
      title: "Бюро национальной статистики Республики Казахстан",
      url: "https://stat.gov.kz",
    }),
  ],
  discrete: [
    m({
      kind: "book",
      title: "Discrete Mathematics and Its Applications",
      by: "Kenneth H. Rosen",
    }),
    m({
      kind: "course",
      title: "Mathematics for Computer Science (6.042J)",
      by: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    }),
    m({
      kind: "book",
      title: "Book of Proof",
      by: "Richard Hammack",
    }),
  ],
  linalg: [
    m({ kind: "book", title: "Introduction to Linear Algebra", by: "Gilbert Strang" }),
    m({
      kind: "course",
      title: "Linear Algebra (18.06)",
      by: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    }),
    m({
      kind: "book",
      title: "Mathematics for Machine Learning",
      by: "Marc Peter Deisenroth, A. Aldo Faisal, Cheng Soon Ong",
      year: 2020,
      url: "https://mml-book.github.io",
    }),
    m({
      kind: "course",
      title: "Essence of linear algebra",
      by: "3Blue1Brown",
      url: "https://www.3blue1brown.com/topics/linear-algebra",
    }),
  ],
  "practice-1": [
    momTest,
    m({
      kind: "docs",
      title: "Usability Testing 101",
      by: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/usability-testing-101/",
    }),
    m({ kind: "docs", title: "Proto AI", page: "templates", url: "/templates" }),
  ],
  philosophy: [
    m({ kind: "book", title: "A New History of Western Philosophy", by: "Anthony Kenny" }),
    m({
      kind: "portal",
      title: "Stanford Encyclopedia of Philosophy",
      url: "https://plato.stanford.edu",
    }),
    m({
      kind: "docs",
      title: "Recommendation on the Ethics of Artificial Intelligence",
      by: "UNESCO",
      year: 2021,
      url: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics",
    }),
    m({ kind: "book", title: "Қара сөздер / Слова назидания", by: "Абай Құнанбайұлы" }),
  ],
  algo: [
    m({
      kind: "book",
      title: "Introduction to Algorithms",
      by: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
      year: 2022,
    }),
    m({
      kind: "course",
      title: "Introduction to Algorithms (6.006)",
      by: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    }),
    m({ kind: "book", title: "Grokking Algorithms", by: "Aditya Bhargava" }),
    m({ kind: "portal", title: "CSES Problem Set", url: "https://cses.fi/problemset/" }),
  ],
  db: [
    m({
      kind: "book",
      title: "Database System Concepts",
      by: "Abraham Silberschatz, Henry F. Korth, S. Sudarshan",
      year: 2019,
    }),
    m({
      kind: "docs",
      title: "PostgreSQL Documentation",
      url: "https://www.postgresql.org/docs/",
    }),
    kleppmann,
    m({
      kind: "docs",
      title: "Use The Index, Luke!",
      by: "Markus Winand",
      url: "https://use-the-index-luke.com",
    }),
    m({
      kind: "course",
      title: "CMU 15-445/645 Database Systems",
      by: "Carnegie Mellon University",
      url: "https://15445.courses.cs.cmu.edu",
    }),
  ],
  "web-1": [
    m({ kind: "docs", title: "MDN Web Docs", by: "Mozilla", url: "https://developer.mozilla.org" }),
    m({
      kind: "docs",
      title: "The TypeScript Handbook",
      url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    }),
    m({ kind: "docs", title: "React: Learn", url: "https://react.dev/learn" }),
    m({ kind: "course", title: "web.dev Learn", by: "Google", url: "https://web.dev/learn" }),
    wcag,
  ],
  se: [
    m({ kind: "book", title: "Software Engineering", by: "Ian Sommerville" }),
    m({
      kind: "docs",
      title: "The Scrum Guide",
      by: "Ken Schwaber, Jeff Sutherland",
      year: 2020,
      url: "https://scrumguides.org",
    }),
    m({ kind: "book", title: "User Story Mapping", by: "Jeff Patton", year: 2014 }),
    m({
      kind: "book",
      title: "The Pragmatic Programmer",
      by: "David Thomas, Andrew Hunt",
      year: 2019,
    }),
  ],
  "prof-english": [
    m({
      kind: "book",
      title: "Oxford English for Information Technology",
      by: "Eric H. Glendinning, John McEwan",
      year: 2006,
    }),
    m({
      kind: "book",
      title: "Infotech: English for Computer Users",
      by: "Santiago Remacha Esteras",
    }),
    m({
      kind: "book",
      title: "English Vocabulary in Use",
      by: "Michael McCarthy, Felicity O'Dell",
    }),
    m({
      kind: "docs",
      title: "Google developer documentation style guide",
      by: "Google",
      url: "https://developers.google.com/style",
    }),
  ],
  "studio-mvp": [
    leanStartup,
    m({
      kind: "book",
      title: "Shape Up",
      by: "Ryan Singer",
      url: "https://basecamp.com/shapeup",
    }),
    m({ kind: "book", title: "Sprint", by: "Jake Knapp", year: 2016 }),
    m({ kind: "docs", title: "Semantic Versioning 2.0.0", url: "https://semver.org" }),
  ],
  politics: [
    constitution,
    m({ kind: "book", title: "Politics", by: "Andrew Heywood" }),
    m({
      kind: "book",
      title: "Cultures and Organizations: Software of the Mind",
      by: "Geert Hofstede, Gert Jan Hofstede, Michael Minkov",
    }),
    m({ kind: "portal", title: "Открытые НПА", url: "https://legalacts.egov.kz" }),
    m({ kind: "portal", title: "Открытые данные", url: "https://data.egov.kz" }),
  ],
  "web-2": [
    m({ kind: "docs", title: "FastAPI", url: "https://fastapi.tiangolo.com" }),
    m({
      kind: "docs",
      title: "OpenAPI Specification",
      url: "https://spec.openapis.org/oas/latest.html",
    }),
    m({ kind: "docs", title: "The Twelve-Factor App", url: "https://12factor.net" }),
    m({
      kind: "docs",
      title: "OWASP API Security Top 10",
      by: "OWASP",
      url: "https://owasp.org/API-Security/",
    }),
    kleppmann,
  ],
  stats: [
    m({
      kind: "book",
      title: "Introduction to Probability",
      by: "Joseph K. Blitzstein, Jessica Hwang",
      year: 2019,
    }),
    m({
      kind: "course",
      title: "Introduction to Probability and Statistics (18.05)",
      by: "MIT OpenCourseWare",
      url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
    }),
    m({
      kind: "book",
      title: "OpenIntro Statistics",
      by: "David Diez, Mine Çetinkaya-Rundel, Christopher Barr",
      url: "https://www.openintro.org/book/os/",
    }),
    m({
      kind: "book",
      title: "Trustworthy Online Controlled Experiments",
      by: "Ron Kohavi, Diane Tang, Ya Xu",
      year: 2020,
    }),
  ],
  ux: [
    m({ kind: "book", title: "The Design of Everyday Things", by: "Don Norman", year: 2013 }),
    m({ kind: "book", title: "Don't Make Me Think, Revisited", by: "Steve Krug", year: 2014 }),
    m({
      kind: "docs",
      title: "Nielsen Norman Group: Articles",
      url: "https://www.nngroup.com/articles/",
    }),
    m({ kind: "book", title: "Just Enough Research", by: "Erika Hall" }),
    wcag,
  ],
  basics: [
    m({ kind: "book", title: "Principles of Economics", by: "N. Gregory Mankiw" }),
    m({
      kind: "law",
      title: "Гражданский кодекс Республики Казахстан (Общая часть)",
      year: 1994,
      url: "https://adilet.zan.kz/rus/docs/K940001000_",
    }),
    m({
      kind: "law",
      title: "Предпринимательский кодекс Республики Казахстан",
      year: 2015,
      url: "https://adilet.zan.kz/rus/docs/K1500000375",
    }),
    m({
      kind: "book",
      title: "Business Model Generation",
      by: "Alexander Osterwalder, Yves Pigneur",
      year: 2010,
    }),
    m({ kind: "portal", title: "eGov.kz", url: "https://egov.kz" }),
  ],
  "practice-2": [
    leanAnalytics,
    m({ kind: "book", title: "Running Lean", by: "Ash Maurya" }),
    personalData,
  ],
  ml: [
    m({
      kind: "book",
      title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
      by: "Aurélien Géron",
      year: 2022,
    }),
    m({
      kind: "docs",
      title: "scikit-learn User Guide",
      url: "https://scikit-learn.org/stable/user_guide.html",
    }),
    m({
      kind: "book",
      title: "An Introduction to Statistical Learning",
      by: "Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani",
      url: "https://www.statlearning.com",
    }),
    m({
      kind: "course",
      title: "Machine Learning Crash Course",
      by: "Google",
      url: "https://developers.google.com/machine-learning/crash-course",
    }),
  ],
  arch: [
    m({
      kind: "book",
      title: "Fundamentals of Software Architecture",
      by: "Mark Richards, Neal Ford",
      year: 2020,
    }),
    m({ kind: "book", title: "Clean Architecture", by: "Robert C. Martin", year: 2017 }),
    m({
      kind: "docs",
      title: "The C4 model for visualising software architecture",
      by: "Simon Brown",
      url: "https://c4model.com",
    }),
    adr,
    kleppmann,
  ],
  systems: [
    m({
      kind: "book",
      title: "Computer Systems: A Programmer's Perspective",
      by: "Randal E. Bryant, David R. O'Hallaron",
    }),
    m({
      kind: "book",
      title: "Computer Networking: A Top-Down Approach",
      by: "James F. Kurose, Keith W. Ross",
    }),
    m({
      kind: "book",
      title: "Operating Systems: Three Easy Pieces",
      by: "Remzi H. Arpaci-Dusseau, Andrea C. Arpaci-Dusseau",
      url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    }),
    m({
      kind: "book",
      title: "High Performance Browser Networking",
      by: "Ilya Grigorik",
      year: 2013,
      url: "https://hpbn.co",
    }),
  ],
  qa: [
    m({
      kind: "book",
      title: "Unit Testing: Principles, Practices, and Patterns",
      by: "Vladimir Khorikov",
      year: 2020,
    }),
    m({
      kind: "book",
      title: "The Art of Software Testing",
      by: "Glenford J. Myers, Corey Sandler, Tom Badgett",
    }),
    m({
      kind: "docs",
      title: "ISTQB Certified Tester Foundation Level",
      by: "ISTQB",
      url: "https://www.istqb.org",
    }),
    m({ kind: "docs", title: "Playwright", url: "https://playwright.dev" }),
  ],
  product: [
    m({ kind: "book", title: "Inspired", by: "Marty Cagan", year: 2017 }),
    m({ kind: "book", title: "Continuous Discovery Habits", by: "Teresa Torres", year: 2021 }),
    m({ kind: "book", title: "Escaping the Build Trap", by: "Melissa Perri", year: 2018 }),
    leanAnalytics,
  ],
  "track-1": [
    m({
      kind: "portal",
      title: "Technology Radar",
      by: "Thoughtworks",
      url: "https://www.thoughtworks.com/radar",
    }),
    m({
      kind: "paper",
      title: "Choose Boring Technology",
      by: "Dan McKinley",
      year: 2015,
      url: "https://boringtechnology.club",
    }),
    adr,
  ],
  "studio-beta": [
    m({
      kind: "book",
      title: "Continuous Delivery",
      by: "Jez Humble, David Farley",
      year: 2010,
    }),
    m({
      kind: "paper",
      title: "Feature Toggles (aka Feature Flags)",
      by: "Pete Hodgson",
      url: "https://martinfowler.com/articles/feature-toggles.html",
    }),
    otel,
    leanAnalytics,
  ],
  dl: [
    m({
      kind: "book",
      title: "Deep Learning",
      by: "Ian Goodfellow, Yoshua Bengio, Aaron Courville",
      year: 2016,
      url: "https://www.deeplearningbook.org",
    }),
    m({
      kind: "book",
      title: "Dive into Deep Learning",
      by: "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola",
      url: "https://d2l.ai",
    }),
    m({
      kind: "paper",
      title: "Attention Is All You Need",
      by: "Ashish Vaswani et al.",
      year: 2017,
      url: "https://arxiv.org/abs/1706.03762",
    }),
    m({
      kind: "course",
      title: "LLM Course",
      by: "Hugging Face",
      url: "https://huggingface.co/learn",
    }),
    m({
      kind: "course",
      title: "CS224N: Natural Language Processing with Deep Learning",
      by: "Stanford University",
      url: "https://web.stanford.edu/class/cs224n/",
    }),
  ],
  security: [
    m({
      kind: "docs",
      title: "OWASP Top 10",
      by: "OWASP",
      url: "https://owasp.org/www-project-top-ten/",
    }),
    m({
      kind: "docs",
      title: "OWASP Top 10 for LLM Applications",
      by: "OWASP",
      url: "https://genai.owasp.org/llm-top-10/",
    }),
    m({ kind: "book", title: "Security Engineering", by: "Ross Anderson", year: 2020 }),
    m({
      kind: "docs",
      title: "AI Risk Management Framework",
      by: "NIST",
      year: 2023,
      url: "https://www.nist.gov/itl/ai-risk-management-framework",
    }),
    m({
      kind: "law",
      title: "Закон РК «О кибербезопасности»",
      url: "https://adilet.zan.kz/rus/docs/Z1500000418",
    }),
  ],
  devops: [
    accelerate,
    m({ kind: "docs", title: "Docker Docs", url: "https://docs.docker.com" }),
    m({
      kind: "docs",
      title: "Kubernetes Documentation",
      url: "https://kubernetes.io/docs/home/",
    }),
    m({ kind: "book", title: "Infrastructure as Code", by: "Kief Morris" }),
    m({
      kind: "docs",
      title: "GitHub Actions documentation",
      url: "https://docs.github.com/en/actions",
    }),
  ],
  data: [
    m({
      kind: "book",
      title: "Fundamentals of Data Engineering",
      by: "Joe Reis, Matt Housley",
      year: 2022,
    }),
    kleppmann,
    m({ kind: "docs", title: "dbt Docs", url: "https://docs.getdbt.com" }),
    m({
      kind: "docs",
      title: "Apache Airflow Documentation",
      url: "https://airflow.apache.org/docs/",
    }),
    m({
      kind: "book",
      title: "Storytelling with Data",
      by: "Cole Nussbaumer Knaflic",
      year: 2015,
    }),
  ],
  marketing: [
    m({ kind: "book", title: "Marketing Management", by: "Philip Kotler, Kevin Lane Keller" }),
    m({ kind: "book", title: "Traction", by: "Gabriel Weinberg, Justin Mares", year: 2015 }),
    m({ kind: "book", title: "Obviously Awesome", by: "April Dunford", year: 2019 }),
    m({
      kind: "law",
      title: "Закон РК «О рекламе»",
      year: 2003,
      url: "https://adilet.zan.kz/rus/docs/Z030000508_",
    }),
  ],
  "track-2": [releaseIt, sreBook, otel],
  "practice-3": [
    startupManual,
    m({
      kind: "docs",
      title: "OWASP Web Security Testing Guide",
      by: "OWASP",
      url: "https://owasp.org/www-project-web-security-testing-guide/",
    }),
    m({ kind: "docs", title: "Grafana k6", url: "https://grafana.com/docs/k6/latest/" }),
  ],
  sre: [sreBook, sreWorkbook, releaseIt, otel],
  mlops: [
    huyenSystems,
    m({ kind: "book", title: "AI Engineering", by: "Chip Huyen", year: 2025 }),
    m({ kind: "docs", title: "MLflow", url: "https://mlflow.org/docs/latest/" }),
    m({ kind: "docs", title: "DVC", url: "https://dvc.org/doc" }),
    m({
      kind: "paper",
      title: "Hidden Technical Debt in Machine Learning Systems",
      by: "D. Sculley et al.",
      year: 2015,
    }),
  ],
  law: [
    personalData,
    m({
      kind: "law",
      title: "Закон РК «Об искусственном интеллекте»",
      url: "https://www.gov.kz/org/maidd/press/news/details/1143060?lang=ru",
    }),
    m({
      kind: "law",
      title: "Закон РК «Об авторском праве и смежных правах»",
      year: 1996,
    }),
    m({
      kind: "law",
      title: "Закон РК «О защите прав потребителей»",
      year: 2010,
      url: "https://adilet.zan.kz/rus/docs/Z100000274_",
    }),
    m({
      kind: "law",
      title: "Regulation (EU) 2024/1689 (Artificial Intelligence Act)",
      year: 2024,
      url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    }),
  ],
  finance: [
    m({ kind: "book", title: "Venture Deals", by: "Brad Feld, Jason Mendelson" }),
    m({
      kind: "book",
      title: "Principles of Corporate Finance",
      by: "Richard A. Brealey, Stewart C. Myers, Franklin Allen",
    }),
    m({
      kind: "paper",
      title: "SaaS Metrics 2.0",
      by: "David Skok",
      url: "https://www.forentrepreneurs.com/saas-metrics-2/",
    }),
    astanaHub,
    opportunities,
  ],
  writing: [
    m({
      kind: "course",
      title: "Technical Writing",
      by: "Google",
      url: "https://developers.google.com/tech-writing",
    }),
    m({ kind: "docs", title: "Diátaxis", by: "Daniele Procida", url: "https://diataxis.fr" }),
    m({ kind: "book", title: "Docs for Developers", by: "Jared Bhatti et al.", year: 2021 }),
    zobel,
    craftOfResearch,
  ],
  "track-3": [
    sreWorkbook,
    m({
      kind: "book",
      title: "Threat Modeling: Designing for Security",
      by: "Adam Shostack",
      year: 2014,
    }),
    m({ kind: "docs", title: "Diátaxis", by: "Daniele Procida", url: "https://diataxis.fr" }),
  ],
  "studio-prod": [
    releaseIt,
    accelerate,
    sreWorkbook,
    m({ kind: "docs", title: "Keep a Changelog", url: "https://keepachangelog.com" }),
  ],
  "practice-4": [
    m({ kind: "book", title: "The Effective Engineer", by: "Edmond Lau", year: 2015 }),
    sreWorkbook,
    leanAnalytics,
  ],
  leadership: [
    m({ kind: "book", title: "The Manager's Path", by: "Camille Fournier", year: 2017 }),
    m({ kind: "book", title: "Radical Candor", by: "Kim Scott", year: 2017 }),
    m({ kind: "book", title: "Team Topologies", by: "Matthew Skelton, Manuel Pais", year: 2019 }),
    m({
      kind: "book",
      title: "The Five Dysfunctions of a Team",
      by: "Patrick Lencioni",
      year: 2002,
    }),
  ],
  commerce: [
    m({ kind: "book", title: "Crossing the Chasm", by: "Geoffrey A. Moore" }),
    startupManual,
    astanaHub,
    m({ kind: "portal", title: "Казпатент (НИИС)", url: "https://kazpatent.kz" }),
    opportunities,
  ],
  diploma: [
    zobel,
    craftOfResearch,
    m({
      kind: "course",
      title: "Technical Writing",
      by: "Google",
      url: "https://developers.google.com/tech-writing",
    }),
  ],
};

// Extra reading for the elective blocks, by the student's product type.
export const engTrackMaterials: Readonly<Record<EngTrack, readonly EngMaterial[]>> = {
  web: [
    m({ kind: "docs", title: "Next.js Docs", url: "https://nextjs.org/docs" }),
    m({
      kind: "book",
      title: "Web Scalability for Startup Engineers",
      by: "Artur Ejsmont",
      year: 2015,
    }),
    m({ kind: "docs", title: "Stripe Docs: Billing", url: "https://docs.stripe.com/billing" }),
  ],
  ai: [
    agents,
    m({ kind: "docs", title: "Model Context Protocol", url: "https://modelcontextprotocol.io" }),
    m({ kind: "book", title: "AI Engineering", by: "Chip Huyen", year: 2025 }),
  ],
  ml: [
    huyenSystems,
    m({ kind: "course", title: "Hugging Face Learn", url: "https://huggingface.co/learn" }),
    m({ kind: "docs", title: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/" }),
  ],
  mobile: [
    m({ kind: "docs", title: "Android Developers", url: "https://developer.android.com" }),
    m({
      kind: "docs",
      title: "Human Interface Guidelines",
      by: "Apple",
      url: "https://developer.apple.com/design/human-interface-guidelines",
    }),
    m({ kind: "docs", title: "Flutter documentation", url: "https://docs.flutter.dev" }),
  ],
  iot: [
    m({ kind: "docs", title: "MicroPython documentation", url: "https://docs.micropython.org" }),
    m({
      kind: "docs",
      title: "ESP-IDF Programming Guide",
      by: "Espressif",
      url: "https://docs.espressif.com",
    }),
    m({ kind: "docs", title: "MQTT", url: "https://mqtt.org" }),
  ],
  fintech: [
    m({
      kind: "docs",
      title: "PCI DSS",
      by: "PCI Security Standards Council",
      url: "https://www.pcisecuritystandards.org",
    }),
    m({ kind: "portal", title: "Национальный Банк Казахстана", url: "https://nationalbank.kz" }),
    m({
      kind: "portal",
      title: "Агентство РК по регулированию и развитию финансового рынка",
      url: "https://www.gov.kz/memleket/entities/ardfm",
    }),
  ],
};
