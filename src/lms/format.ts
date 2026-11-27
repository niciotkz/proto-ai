import { TZ_OFFSET_MIN } from "./gamification";
import type { Locale } from "@/lib/locale";
import type { LmsStrings } from "./strings";

// Hand-made, not Intl: the server and every browser must print exactly the same text.
const months: Record<Locale, string[]> = {
  ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
  kk: ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  uz: ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"],
  ky: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
};

const local = (iso: string) => new Date(Date.parse(iso) + TZ_OFFSET_MIN * 60_000);
const pad = (n: number) => String(n).padStart(2, "0");

export function formatDay(iso: string, locale: Locale) {
  const date = local(iso);
  return `${date.getUTCDate()} ${months[locale][date.getUTCMonth()] ?? ""}`;
}

export function formatTime(iso: string) {
  const date = local(iso);
  return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
}

export const formatDateTime = (iso: string, locale: Locale) =>
  `${formatDay(iso, locale)}, ${formatTime(iso)}`;

export function formatFullDate(iso: string, locale: Locale) {
  const date = local(iso);
  return `${formatDay(iso, locale)} ${date.getUTCFullYear()}`;
}

export function formatRelative(iso: string, strings: LmsStrings, now = Date.now()) {
  const diff = Date.parse(iso) - now;
  const minutes = Math.round(Math.abs(diff) / 60_000);
  const t = strings.time;
  if (minutes < 1) return t.now;
  if (minutes < 60) return diff < 0 ? t.minutesAgo(minutes) : t.inMinutes(minutes);
  const hours = Math.round(minutes / 60);
  if (hours < 24) return diff < 0 ? t.hoursAgo(hours) : t.inHours(hours);
  const days = Math.round(hours / 24);
  return diff < 0 ? t.daysAgo(days) : t.inDays(days);
}

// Local calendar date (YYYY-MM-DD) and wall-clock time for form fields, and back to an instant.
export const toLocalParts = (iso: string) => {
  const date = local(iso).toISOString();
  return { day: date.slice(0, 10), time: date.slice(11, 16) };
};

export const fromLocalParts = (day: string, time: string) =>
  new Date(Date.parse(`${day}T${time}:00Z`) - TZ_OFFSET_MIN * 60_000).toISOString();

export function downloadCsv(name: string, rows: (string | number | null)[][]) {
  const text = rows
    .map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(";"))
    .join("\r\n");
  // A byte-order mark so Excel opens Cyrillic correctly.
  const blob = new Blob(["﻿", text], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}
