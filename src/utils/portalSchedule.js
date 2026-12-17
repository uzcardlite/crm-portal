import { DAY_KEYS } from "../constants/portal";

// Local-time ISO date ("2026-07-22"). `toISOString()` is deliberately avoided:
// it shifts to UTC and can report yesterday for a late-evening visit.
export function toIsoDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

// The local calendar day of either a bare date ("2026-07-22", already a day)
// or a timestamp, whose own text may be in another timezone.
export function isoDayOf(value) {
  const text = String(value ?? "");
  return text.includes("T") ? toIsoDate(new Date(text)) : text.slice(0, 10);
}

// JS getDay(): 0 = Sunday. DAY_KEYS is Monday-first, like the backend keys.
export function dayKeyFromDate(date) {
  return DAY_KEYS[(date.getDay() + 6) % 7];
}
