/** What the waitlist form works out for itself, so people have less to do. */

export type Phone = "android" | "iphone";

/** The phone someone is on, when their browser says so. A computer doesn't,
 * and neither does an iPad. */
export function phoneFrom(userAgent: string): Phone | undefined {
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipod/i.test(userAgent)) return "iphone";
}

export const isEmail = (address: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address);

const COMMON = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
];
/** Real ones that look like a slip in one of those. */
const ALSO_REAL = ["ymail.com", "mail.com", "email.com"];

/** Whether `typed` is `meant` with one letter added, dropped or changed, or
 * two swapped. */
function isSlip(typed: string, meant: string) {
  let start = 0;
  while (start < typed.length && typed[start] === meant[start]) start++;
  let end = 0;
  const most = Math.min(typed.length, meant.length) - start;
  while (end < most && typed.at(-1 - end) === meant.at(-1 - end)) end++;
  const wrong = typed.slice(start, typed.length - end);
  const right = meant.slice(start, meant.length - end);
  return (
    (wrong.length < 2 && right.length < 2 && wrong !== right) ||
    (wrong.length === 2 && wrong === `${right[1]}${right[0]}`)
  );
}

/** The address someone likely meant: ada@gmail.com for ada@gmial.com. */
export function likelyMeant(address: string): string | undefined {
  const [name, domain = ""] = address.toLowerCase().split("@");
  if (!name || ALSO_REAL.includes(domain)) return;
  const meant = COMMON.find((common) => isSlip(domain, common));
  return meant && `${address.split("@")[0]}@${meant}`;
}
