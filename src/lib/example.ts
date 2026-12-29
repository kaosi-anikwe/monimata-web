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

/**
 * That month's alerts, as a bank sends them. Some have no name, because some
 * banks don't say who was paid.
 */
export const alerts: { day: number; amount: number; name?: string }[] = [
  { day: 1, amount: 250_000, name: "Transfer from a client" },
  { day: 2, amount: -18_500, name: "Mama Nkechi Stores" },
  { day: 3, amount: -6_500 },
  { day: 4, amount: -10_000, name: "Bayo Phones" },
  { day: 7, amount: -12_000, name: "Iya Basira Foods" },
  { day: 9, amount: -4_500, name: "Danjuma Filling Station" },
  { day: 12, amount: -9_500, name: "Mama Nkechi Stores" },
  { day: 14, amount: -4_000 },
  { day: 16, amount: -2_000, name: "Bayo Phones" },
  { day: 18, amount: -3_000 },
  { day: 19, amount: -5_000, name: "Mama Nkechi Stores" },
  { day: 20, amount: -1_000, name: "Bayo Phones" },
];

/** ₦5,000 in a sentence, ₦5,000.00 where the app shows the kobo. */
export const naira = (amount: number, kobo = false) =>
  `${amount < 0 ? "−" : ""}₦${Math.abs(amount).toLocaleString("en-NG", {
    minimumFractionDigits: kobo ? 2 : 0,
  })}`;
