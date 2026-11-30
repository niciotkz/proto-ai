import { studio as source } from "../studio";

export const studio: (typeof source)["ru"] = {
  nav: { section: "Google AI Studio", course: "Boshlovchidan professionalgacha" },
  title: "Google AI Studio: boshlovchidan professionalgacha",
  description:
    "Google AI Studiodagi birinchi soʻrovdan matematika oʻqituvchisining agentigacha boʻlgan kurs: promptlar, modellar, JSON, funksiyalar, qidiruv, Build, Gemini API, limitlar, xavfsizlik va sifatni baholash.",
  eyebrow: "Platforma kursi",
  catalog: "Platforma kurslari",
  open: "Kursni ochish",
  start: "Kursni boshlash",
  continue: "Davom etish",
  finished: "Kurs tugallandi",
  lessons: (n: number) => `${n} ta dars`,
  modules: (n: number) => `${n} ta modul`,
  hours: (n: number) => `${n} soat`,
  languages: "5 ta til",
  done: (done: number, total: number) => `${total} tadan ${done} tasi oʻtildi`,
  module: (n: number) => `${n}-modul`,
  levels: {
    beginner: "Boshlovchi",
    basic: "Ishonchli foydalanuvchi",
    advanced: "Ilgʻor",
    pro: "Professional",
  },
  project: "Yakuniy loyiha",
  tasks: (n: number) => `${n} ta topshiriq`,
  practiceTitle: "Amaliyot qanday tuzilgan",
  practice: [
    "Promptlar brauzerning oʻzida qoidalar boʻyicha, kod esa Pythonda oʻrnatishsiz tekshiriladi.",
    "API kaliti kerak emas: kurs kalit soʻramaydi va saqlamaydi.",
    "Mehmonning yutuqlari brauzerda, kirgandan keyin esa akkauntda saqlanadi.",
  ],
  sources: "Manbalar",
  sourcesNote:
    "Googlening rasmiy hujjatlari boʻyicha 2026-yil 30-noyabrda tekshirildi. Modellar va narxlar har 1–2 oyda oʻzgaradi — loyihadan oldin manbalar bilan solishtiring.",
  layer: "Bugun agentga",
};
