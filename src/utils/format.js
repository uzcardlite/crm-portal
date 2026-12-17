import { isoDayOf, toIsoDate } from "./portalSchedule";

// Canonical display formatters for the whole app. Moved verbatim from
// crm-frontend's utils/format.js — add a new formatter HERE, never a second
// copy in a page.

export const MONTH_NAMES = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr",
];

// Every formatter renders the SAME placeholder when there is nothing to show:
// an em dash. Never a hyphen.
export const EMPTY_VALUE = "—";

// "HH:MM" from either a bare "HH:MM:SS" clock string (backend `time` field)
// or a full ISO datetime (`created_at`, `event_time`). A datetime is shown in
// the device's local time — slicing it would print "2026-" instead of a clock.
export function formatClock(value) {
  if (!value) return EMPTY_VALUE;
  const text = String(value);
  if (/^\d{4}-\d{2}-\d{2}T/.test(text)) {
    const date = new Date(text);
    if (Number.isNaN(date.getTime())) return EMPTY_VALUE;
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }
  return text.slice(0, 5);
}

// Group digits in threes with a dot, locale-independent: 1250000 -> "1.250.000".
export function groupThousands(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return String(value ?? "");
  const neg = n < 0;
  const [intPart, decPart] = Math.abs(n).toString().split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const body = decPart ? `${grouped},${decPart}` : grouped;
  return neg ? `-${body}` : body;
}

// 1250000 -> "1.250.000 so'm"
export function formatMoney(value) {
  if (value === null || value === undefined) return EMPTY_VALUE;
  return `${groupThousands(value)} so'm`;
}

// "2026-12-03T10:30:00Z" -> "3-dekabr"; another year keeps its number:
// "3-dekabr 2025".
export function formatDayMonth(value) {
  if (!value) return EMPTY_VALUE;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return EMPTY_VALUE;
  const year = date.getFullYear() === new Date().getFullYear() ? "" : ` ${date.getFullYear()}`;
  return `${date.getDate()}-${MONTH_NAMES[date.getMonth()].toLowerCase()}${year}`;
}

// The day something happened, as a heading: "Bugun", "Kecha", "15-dekabr".
export function formatDay(value) {
  if (!value) return EMPTY_VALUE;
  const day = isoDayOf(value);
  const now = new Date();
  if (day === toIsoDate(now)) return "Bugun";
  now.setDate(now.getDate() - 1);
  if (day === toIsoDate(now)) return "Kecha";
  return formatDayMonth(value);
}

// When it happened, for the corner of a row: today's clock time, then the day.
export function formatWhen(value) {
  const day = formatDay(value);
  return day === "Bugun" && String(value).includes("T") ? formatClock(value) : day;
}

// "2026-07" or "2026-07-01" -> "Iyul 2026"
export function formatMonth(value) {
  if (!value) return EMPTY_VALUE;
  const [year, month] = String(value).slice(0, 7).split("-");
  return `${MONTH_NAMES[Number(month) - 1]} ${year}`;
}
