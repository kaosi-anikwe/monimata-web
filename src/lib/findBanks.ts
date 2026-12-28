/** Only the letters and figures of a name, without what people leave out. */
const short = (name: string) =>
  name
    .toLowerCase()
    .replace(/bank|\b(plc|limited|ltd|nigeria|of|for)\b|[^a-z0-9]/g, "");

const initials = (words: string[]) => words.map((word) => word[0]).join("");

/**
 * The banks someone could mean by what they've typed. A bank can be typed the
 * way the list has it, with "PLC" and the like, or by the long name its short
 * one comes from. A wrong yes promises what we don't do, and a wrong no turns
 * someone away.
 */
export function findBanks(banks: string[], typed: string): string[] {
  const text = typed.toLowerCase();
  const start = short(typed);
  const whole = text.replace(/[^a-z0-9]/g, "");
  const words =
    text
      .match(/[a-z0-9]+/g)
      ?.filter((word) => short(word) || word === "bank") ?? [];
  const long = [
    initials(words),
    initials(words.filter((word) => word !== "bank")),
  ];

  return banks.filter((bank) => {
    const name = bank.toLowerCase().replace(/[^a-z0-9]/g, "");
    return (
      (start.length > 1 &&
        (short(bank).startsWith(start) || name.startsWith(whole))) ||
      long[0] === name ||
      long[1] === short(bank)
    );
  });
}
