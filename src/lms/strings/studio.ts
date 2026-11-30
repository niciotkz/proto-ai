// The course «Google AI Studio: от новичка до профи» (/ai-studio): the interface around its lessons,
// the catalog card and the menu item. The lessons' own text is in src/content/ai-studio-text.ts.
import { ruPlural } from "./plural";

const ru = {
  nav: { section: "Google AI Studio", course: "От новичка до профи" },
  title: "Google AI Studio: от новичка до профи",
  description:
    "Курс от первого запроса в Google AI Studio до агента учителя математики: промпты, модели, JSON, функции, поиск, Build, Gemini API, лимиты, безопасность и оценка качества.",
  eyebrow: "Курс платформы",
  catalog: "Курсы платформы",
  open: "Открыть курс",
  start: "Начать курс",
  continue: "Продолжить",
  finished: "Курс пройден",
  lessons: (n: number) => `${n} ${ruPlural(n, "урок", "урока", "уроков")}`,
  modules: (n: number) => `${n} ${ruPlural(n, "модуль", "модуля", "модулей")}`,
  hours: (n: number) => `${n} ч`,
  languages: "5 языков",
  done: (done: number, total: number) => `Пройдено ${done} из ${total}`,
  module: (n: number) => `Модуль ${n}`,
  levels: {
    beginner: "Новичок",
    basic: "Уверенный пользователь",
    advanced: "Продвинутый",
    pro: "Профи",
  },
  project: "Итоговый проект",
  tasks: (n: number) => `${n} ${ruPlural(n, "задача", "задачи", "задач")}`,
  practiceTitle: "Как устроена практика",
  practice: [
    "Промпты проверяются правилами прямо в браузере, код — в Python без установки.",
    "Ключ API не нужен: курс не просит и не хранит ключи.",
    "Прогресс гостя хранится в браузере, после входа — в аккаунте.",
  ],
  sources: "Источники",
  sourcesNote:
    "Проверено по официальной документации Google 30 ноября 2026 года. Модели и цены меняются каждые 1–2 месяца — перед проектом сверяйтесь с источниками.",
  layer: "В агента сегодня",
};

const kk: typeof ru = {
  nav: { section: "Google AI Studio", course: "Жаңадан бастаушыдан кәсіпқойға дейін" },
  title: "Google AI Studio: жаңадан бастаушыдан кәсіпқойға дейін",
  description:
    "Google AI Studio-дағы алғашқы сұраудан математика мұғалімінің агентіне дейінгі курс: промпттар, модельдер, JSON, функциялар, іздеу, Build, Gemini API, лимиттер, қауіпсіздік және сапаны бағалау.",
  eyebrow: "Платформа курсы",
  catalog: "Платформа курстары",
  open: "Курсты ашу",
  start: "Курсты бастау",
  continue: "Жалғастыру",
  finished: "Курс аяқталды",
  lessons: (n: number) => `${n} сабақ`,
  modules: (n: number) => `${n} модуль`,
  hours: (n: number) => `${n} сағ`,
  languages: "5 тіл",
  done: (done: number, total: number) => `${total} сабақтың ${done}-і өтілді`,
  module: (n: number) => `${n}-модуль`,
  levels: {
    beginner: "Жаңадан бастаушы",
    basic: "Сенімді пайдаланушы",
    advanced: "Озық деңгей",
    pro: "Кәсіпқой",
  },
  project: "Қорытынды жоба",
  tasks: (n: number) => `${n} тапсырма`,
  practiceTitle: "Практика қалай құрылған",
  practice: [
    "Промпттар браузердің өзінде ережелер бойынша, код Python-да орнатусыз тексеріледі.",
    "API кілті керек емес: курс кілт сұрамайды және сақтамайды.",
    "Қонақтың прогресі браузерде, кіргеннен кейін аккаунтта сақталады.",
  ],
  sources: "Дереккөздер",
  sourcesNote:
    "Google-дың ресми құжаттамасы бойынша 2026 жылғы 30 қарашада тексерілді. Модельдер мен бағалар әр 1–2 ай сайын өзгереді — жоба алдында дереккөздермен салыстырыңыз.",
  layer: "Бүгін агентке",
};

export const studio = { ru, kk };
