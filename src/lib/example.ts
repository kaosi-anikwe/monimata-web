/**
 * One made-up month, for every picture on the site, so their figures agree.
 * The names aren't real shops, and no bank is named.
 */
export const month = [
  { emoji: "🛒", name: "Food & Groceries", given: 80_000, spent: 45_000 },
  { emoji: "🚌", name: "Transport", given: 30_000, spent: 18_000 },
  { emoji: "📱", name: "Airtime & Data", given: 10_000, spent: 13_000 },
  { emoji: "🏠", name: "Rent / Housing", given: 100_000, spent: 0 },
];

/** ₦5,000 in a sentence, ₦5,000.00 where the app shows the kobo. */
export const naira = (amount: number, kobo = false) =>
  `${amount < 0 ? "−" : ""}₦${Math.abs(amount).toLocaleString("en-NG", {
    minimumFractionDigits: kobo ? 2 : 0,
  })}`;
