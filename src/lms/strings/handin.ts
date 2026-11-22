// The РК2 project hand-in: the student's page /handin and the column in the teacher's group view.
import type { HandinItem } from "../handin";

type Item = { title: string; hint: string; placeholder: string };

const ru = {
  nav: "Проект к РК2",
  eyebrow: "Курс «Проект с ИИ-агентом»",
  title: "Сдача проекта к Рейтингу 2",
  subtitle:
    "Пять ссылок в одном месте. Вставьте ссылку и нажмите «Сохранить»: каждый пункт сохраняется отдельно, менять можно до проверки.",
  progress: "Собрано",
  of: (done: number, total: number) => `${done} из ${total}`,
  left: (n: number) => `Осталось пунктов: ${n}`,
  ready: "Всё собрано к Рейтингу 2",
  readyText: "Преподаватель видит ваши ссылки во вкладке «Проекты» группы.",
  deadline: "Срок: до Рейтинга 2",
  items: {
    github: {
      title: "Ссылка на GitHub",
      hint: "Репозиторий с кодом прототипа, открытый для преподавателя.",
      placeholder: "https://github.com/имя/проект",
    },
    deploy: {
      title: "Ссылка на Cloudflare",
      hint: "Рабочий прототип, который открывается в браузере: …workers.dev или …pages.dev.",
      placeholder: "https://проект.имя.workers.dev",
    },
    slides: {
      title: "Презентация прототипа",
      hint: "Google Slides, Canva или PDF на Google Диске с доступом по ссылке.",
      placeholder: "https://docs.google.com/presentation/…",
    },
    video: {
      title: "Видео апробации",
      hint: "YouTube (доступ по ссылке) или Google Диск: человек работает с прототипом.",
      placeholder: "https://youtu.be/…",
    },
    report: {
      title: "Отчёт об апробации",
      hint: "Документ или PDF: кто пробовал, что получилось, что исправили.",
      placeholder: "https://docs.google.com/document/…",
    },
  } satisfies Record<HandinItem, Item>,
  save: "Сохранить",
  saved: "Сохранено",
  open: "Открыть",
  edit: "Изменить",
  clear: "Убрать",
  cancel: "Отмена",
  done: "Сдано",
  todo: "Не сдано",
  badGithub: "Нужна ссылка на репозиторий: https://github.com/имя/проект",
  badLink: "Нужна полная ссылка, начинается с https://",
  updated: (date: string) => `Обновлено ${date}`,
  column: "РК2",
  none: "Ничего не сдано",
};

const kk: typeof ru = {
  nav: "АБ2 жобасы",
  eyebrow: "«ЖИ-агентпен жоба» курсы",
  title: "Жобаны 2-рейтингке тапсыру",
  subtitle:
    "Бір жерде бес сілтеме. Сілтемені қойып, «Сақтау» батырмасын басыңыз: әр тармақ бөлек сақталады, тексерілгенге дейін өзгертуге болады.",
  progress: "Жиналды",
  of: (done, total) => `${total}-тен ${done}`,
  left: (n) => `Қалған тармақтар: ${n}`,
  ready: "2-рейтингке бәрі жиналды",
  readyText: "Оқытушы сілтемелеріңізді топтың «Жобалар» қойындысында көреді.",
  deadline: "Мерзімі: 2-рейтингке дейін",
  items: {
    github: {
      title: "GitHub сілтемесі",
      hint: "Прототип коды бар, оқытушыға ашық репозиторий.",
      placeholder: "https://github.com/аты/жоба",
    },
    deploy: {
      title: "Cloudflare сілтемесі",
      hint: "Браузерде ашылатын жұмыс істейтін прототип: …workers.dev немесе …pages.dev.",
      placeholder: "https://жоба.аты.workers.dev",
    },
    slides: {
      title: "Прототип презентациясы",
      hint: "Google Slides, Canva немесе сілтеме арқылы ашылатын Google Дисктегі PDF.",
      placeholder: "https://docs.google.com/presentation/…",
    },
    video: {
      title: "Апробация бейнесі",
      hint: "YouTube (сілтеме арқылы) немесе Google Диск: адам прототиппен жұмыс істейді.",
      placeholder: "https://youtu.be/…",
    },
    report: {
      title: "Апробация есебі",
      hint: "Құжат немесе PDF: кім сынады, не шықты, не түзетілді.",
      placeholder: "https://docs.google.com/document/…",
    },
  },
  save: "Сақтау",
  saved: "Сақталды",
  open: "Ашу",
  edit: "Өзгерту",
  clear: "Алып тастау",
  cancel: "Болдырмау",
  done: "Тапсырылды",
  todo: "Тапсырылмады",
  badGithub: "Репозиторий сілтемесі керек: https://github.com/аты/жоба",
  badLink: "Толық сілтеме керек, https:// деп басталады",
  updated: (date) => `Жаңартылды: ${date}`,
  column: "АБ2",
  none: "Ештеңе тапсырылмаған",
};

export const handin = { ru, kk };
