import type { QuizItem } from "../types";

// Uzbek version of src/content/m0-checks.ts: one quick question for every step of lesson 0.
export const m0Checks: Record<string, QuizItem[]> = {
  "m0-l1": [
    {
      q: "Gipoteza bazasi (baseline) qayerdan olinadi?",
      options: [
        "Intervyudan: «taxminan 40 daqiqa»",
        "Oʻlchovdan: bir nechta bir xil topshiriqning vaqtini oʻlchash",
        "Analoglarning reklamasidan",
      ],
      correct: 1,
      why: "Intervyudagi raqam — ogʻzaki baho. Baza oʻlchov bilan olinadi: keysda 40 daqiqa oʻrniga 43 chiqdi.",
    },
    {
      q: "Yordamchi 20 ta joyni koʻrsatdi, ulardan 18 tasi toʻgʻri, toʻplamda esa jami 24 ta xato bor. Recall nechaga teng?",
      options: ["75%", "90%", "83%"],
      correct: 0,
      why: "Recall = toʻgʻri topilgan ÷ barcha xatolar = 18 ÷ 24 = 75%. 18 ÷ 20 = 90% — bu Precision.",
    },
    {
      q: "Topshiriq yordamchisiz 40 daqiqa, yordamchi bilan 30 daqiqa oldi. Samara nechaga teng?",
      options: ["10%", "25%", "33%"],
      correct: 1,
      why: "Samara = (40 − 30) ÷ 40 = 25%. «Oldin» qiymatiga boʻlinadi: 10 ÷ 30 ≈ 33% — baza xatosi.",
    },
    {
      q: "Jumla mahsulot tavsifi emas, ilmiy hissa ekanini qanday tekshiradilar?",
      options: [
        "Unga prototip nomini qoʻshish",
        "Undan prototip nomini olib tashlash: maʼno saqlanishi kerak",
        "Uni besh soʻzgacha qisqartirish",
      ],
      correct: 1,
      why: "Mahsulot nomisiz maʼno saqlansa, bu tekshirsa boʻladigan bilim.",
    },
    {
      q: "Tejash — bitta ishga 30 daqiqa, oyiga 20 ta ish, bir soat 3 000 ₸ turadi. Oylik foyda qancha?",
      options: ["30 000 ₸", "60 000 ₸", "1 800 000 ₸"],
      correct: 0,
      why: "30 × 20 = 600 daqiqa = 10 soat; 10 × 3 000 ₸ = 30 000 ₸. Daqiqalarni soatga aylantirishni unutsangiz, 1 800 000 ₸ chiqadi.",
    },
  ],
};
