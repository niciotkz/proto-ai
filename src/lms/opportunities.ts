// Grants, accelerators and competitions the assistant can prepare an application for. Calls change
// every year, so each card links to the official page and the interface asks to check the terms
// there; the platform prepares documents and never submits on the user's behalf.
import type { Locale } from "@/lib/locale";

export type OpportunityKind = "grant" | "accelerator" | "competition";
export type Audience = "faculty" | "young" | "student";

export type Opportunity = {
  id: string;
  kind: OpportunityKind;
  audience: readonly Audience[];
  org: string;
  url: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  amount: Record<Locale, string> | null;
  // Sections of the application the assistant drafts.
  sections: Record<Locale, readonly string[]>;
};

const grantSections = {
  ru: [
    "Аннотация",
    "Актуальность и обоснование",
    "Научная новизна",
    "Цель и задачи",
    "Методология",
    "Ожидаемые результаты и публикации",
    "Календарный план",
    "Команда и квалификация",
    "Структура бюджета",
    "Риски и как их снизить",
  ],
  kk: [
    "Аңдатпа",
    "Өзектілігі мен негіздемесі",
    "Ғылыми жаңалығы",
    "Мақсаты мен міндеттері",
    "Әдістемесі",
    "Күтілетін нәтижелер мен жарияланымдар",
    "Күнтізбелік жоспар",
    "Команда және біліктілік",
    "Бюджет құрылымы",
    "Тәуекелдер және оларды азайту",
  ],
} as const;

const startupSections = {
  ru: [
    "Проблема и для кого она",
    "Решение и прототип",
    "Чем отличаемся от аналогов",
    "Рынок и первые клиенты",
    "Бизнес-модель",
    "Что уже сделано (трекшн)",
    "Команда",
    "Что просим у программы",
  ],
  kk: [
    "Мәселе және ол кімге қатысты",
    "Шешім және прототип",
    "Аналогтардан айырмашылығымыз",
    "Нарық және алғашқы клиенттер",
    "Бизнес-модель",
    "Не істеліп қойды (трекшн)",
    "Команда",
    "Бағдарламадан не сұраймыз",
  ],
} as const;

export const opportunities: readonly Opportunity[] = [
  {
    id: "science-grant",
    kind: "grant",
    audience: ["faculty", "young"],
    org: "Комитет науки МНВО РК",
    url: "https://www.gov.kz/memleket/entities/science",
    title: {
      ru: "Грантовое финансирование научных исследований",
      kk: "Ғылыми зерттеулерді гранттық қаржыландыру",
    },
    summary: {
      ru: "Ежегодные конкурсы на фундаментальные и прикладные исследования. Заявки проходят государственную научно-техническую экспертизу и ННС.",
      kk: "Іргелі және қолданбалы зерттеулерге жыл сайынғы конкурстар. Өтінімдер мемлекеттік ғылыми-техникалық сараптамадан және ҰҒК-тен өтеді.",
    },
    amount: null,
    sections: grantSections,
  },
  {
    id: "zhas-galym",
    kind: "grant",
    audience: ["young"],
    org: "Комитет науки МНВО РК",
    url: "https://www.gov.kz/memleket/entities/science",
    title: { ru: "«Жас ғалым» — гранты молодым учёным", kk: "«Жас ғалым» — жас ғалымдарға гранттар" },
    summary: {
      ru: "Фундаментальные и прикладные исследования молодых учёных-постдокторантов, проект до 36 месяцев.",
      kk: "Жас ғалым-постдокторанттардың іргелі және қолданбалы зерттеулері, жоба 36 айға дейін.",
    },
    amount: { ru: "до 30 млн ₸ на проект (цикл 2026–2028)", kk: "жобаға 30 млн ₸ дейін (2026–2028 цикл)" },
    sections: grantSections,
  },
  {
    id: "erasmus",
    kind: "grant",
    audience: ["faculty"],
    org: "Erasmus+ (European Commission)",
    url: "https://erasmus-plus.ec.europa.eu/",
    title: { ru: "Erasmus+: проекты вузов и мобильность", kk: "Erasmus+: ЖОО жобалары және академиялық ұтқырлық" },
    summary: {
      ru: "Проекты развития потенциала высшего образования, академическая мобильность преподавателей и студентов.",
      kk: "Жоғары білім әлеуетін дамыту жобалары, оқытушылар мен студенттердің академиялық ұтқырлығы.",
    },
    amount: null,
    sections: grantSections,
  },
  {
    id: "aeif",
    kind: "grant",
    audience: ["faculty", "young"],
    org: "U.S. Mission to Kazakhstan",
    url: "https://kz.usembassy.gov/",
    title: { ru: "AEIF: фонд инициатив выпускников программ США", kk: "AEIF: АҚШ бағдарламалары түлектерінің бастамалар қоры" },
    summary: {
      ru: "Гранты на общественные и образовательные проекты команд с участием выпускников программ обмена США.",
      kk: "АҚШ алмасу бағдарламалары түлектері бар командалардың қоғамдық және білім беру жобаларына гранттар.",
    },
    amount: null,
    sections: grantSections,
  },
  {
    id: "astana-hub",
    kind: "accelerator",
    audience: ["student", "young"],
    org: "Astana Hub",
    url: "https://astanahub.com/",
    title: { ru: "Акселераторы Astana Hub", kk: "Astana Hub акселераторлары" },
    summary: {
      ru: "Инкубация и акселерация IT-стартапов, статус участника технопарка, программы Seed Money и Techpreneurs.",
      kk: "IT-стартаптарды инкубациялау және акселерациялау, технопарк қатысушысы мәртебесі, Seed Money және Techpreneurs бағдарламалары.",
    },
    amount: null,
    sections: startupSections,
  },
  {
    id: "astana-hub-battle",
    kind: "competition",
    audience: ["student", "young"],
    org: "Astana Hub",
    url: "https://astanahub.com/",
    title: { ru: "Astana Hub Battle — стартап-битва", kk: "Astana Hub Battle — стартап-шайқас" },
    summary: {
      ru: "Международный питч-конкурс стартапов с призовым фондом. В 2026 году — $100 000.",
      kk: "Жүлде қоры бар стартаптардың халықаралық питч-конкурсы. 2026 жылы — $100 000.",
    },
    amount: { ru: "призовой фонд $100 000 (2026)", kk: "жүлде қоры $100 000 (2026)" },
    sections: startupSections,
  },
  {
    id: "nu-social-startup",
    kind: "grant",
    audience: ["student"],
    org: "NU Impact Foundation",
    url: "https://fund.nu.edu.kz/en/ecosystem/",
    title: { ru: "Social Startup — гранты социальным стартапам", kk: "Social Startup — әлеуметтік стартаптарға гранттар" },
    summary: {
      ru: "Финансирование студенческих и молодёжных стартапов с социальным эффектом.",
      kk: "Әлеуметтік әсері бар студенттік және жастар стартаптарын қаржыландыру.",
    },
    amount: { ru: "до 3 000 000 ₸", kk: "3 000 000 ₸ дейін" },
    sections: startupSections,
  },
  {
    id: "qazinnovations",
    kind: "grant",
    audience: ["young", "faculty"],
    org: "QazInnovations",
    url: "https://qazinn.kz/",
    title: { ru: "Инновационные гранты QazInnovations", kk: "QazInnovations инновациялық гранттары" },
    summary: {
      ru: "Государственная поддержка коммерциализации технологий и инновационных проектов.",
      kk: "Технологияларды коммерцияландыруға және инновациялық жобаларға мемлекеттік қолдау.",
    },
    amount: null,
    sections: startupSections,
  },
  {
    id: "y-combinator",
    kind: "accelerator",
    audience: ["student", "young"],
    org: "Y Combinator",
    url: "https://www.ycombinator.com/apply",
    title: { ru: "Y Combinator", kk: "Y Combinator" },
    summary: {
      ru: "Международный акселератор: инвестиции и трёхмесячная программа в обмен на долю.",
      kk: "Халықаралық акселератор: инвестиция және үлес үшін үш айлық бағдарлама.",
    },
    amount: null,
    sections: startupSections,
  },
];

export const opportunityById = (id: string) => opportunities.find((item) => item.id === id);
