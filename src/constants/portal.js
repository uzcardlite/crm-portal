// Backend weekday keys, Monday-first (matches crm-frontend's Groups/Schedule order).
export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

// Parent-facing booking status: label + Pill tone.
export const BOOKING_STATUS = {
  pending: { label: "Kutilmoqda", tone: "amber" },
  confirmed: { label: "Tasdiqlandi", tone: "teal" },
  cancelled: { label: "Bekor qilindi", tone: "rose" },
};
