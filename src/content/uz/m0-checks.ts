import type { QuizItem } from "../types";

// Uzbek version of src/content/m0-checks.ts: one quick question for every step of lesson 0.
export const m0Checks: Record<string, QuizItem[]> = {
  "m0-l1": [
    {
      q: "Gipoteza uchun bazani (baseline) qayerdan olishadi?",
      options: [
        "Intervyudan: «taxminan 40 daqiqa»",
        "Oʻlchovdan: bir nechta bir xil topshiriqqa ketgan vaqtni oʻlchash",
        "Analoglar reklamasidan",
      ],
      correct: 1,
      why: "Intervyudagi raqam — odamning soʻziga asoslangan taxmin. Baza oʻlchov orqali olinadi: keysda 40 daqiqa oʻrniga 43 daqiqa chiqdi.",
    },
    {
      q: "Yordamchining qaysi harakati faqat inson tugmasi bilan bajariladi?",
      options: [
        "Yechimdagi xatoli qadamni topish",
        "Oʻquvchiga topshiriq yuborish",
        "Oʻqituvchiga tahlil jadvalini koʻrsatish",
      ],
      correct: 1,
      why: "Yuborishni qaytarib boʻlmaydi. Oʻqish va koʻrsatishni tizim oʻzi qila oladi, qaytarib boʻlmaydiganini esa faqat inson qiladi.",
    },
    {
      q: "Aprobatsiya protokolini nega birinchi ishtirokchidan oldin qayd etishadi?",
      options: [
        "Rejani unutib qoʻymaslik uchun",
        "Gipoteza va mezonlarni maʼlumotlarga moslashtirib boʻlmasligi uchun",
        "Buni shaxsiy maʼlumotlar toʻgʻrisidagi qonun talab qiladi",
      ],
      correct: 1,
      why: "Birinchi ishtirokchidan keyin hal qilingan hamma narsa — endi moslashtirish.",
    },
    {
      q: "Jumla mahsulot tavsifi emas, ilmiy hissa ekanini qanday tekshirish mumkin?",
      options: [
        "Unga prototip nomini qoʻshish",
        "Undan prototip nomini olib tashlash: maʼno saqlanib qolishi kerak",
        "Uni beshta soʻzgacha qisqartirish",
      ],
      correct: 1,
      why: "Mahsulot nomisiz maʼno saqlanib qolsa, bu tekshirish mumkin boʻlgan bilim.",
    },
    {
      q: "Oʻquv keysida xaridor kim?",
      options: [
        "Yechimlari tahlil qilinadigan oʻquvchi",
        "Yordamchidan foydalanadigan oʻqituvchi",
        "Obuna uchun pul toʻlaydigan xususiy maktab",
      ],
      correct: 2,
      why: "Foydalanuvchi va xaridor — turli rollar: oʻqituvchi foydalanadi, maktab esa toʻlaydi.",
    },
  ],
};
