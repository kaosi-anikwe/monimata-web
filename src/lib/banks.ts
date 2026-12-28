const LIST = "https://api.monimata.ng/accounts/supported-banks";

/**
 * The banks whose alert emails MoniMata reads, by name. The API keeps the
 * list, and the site takes it each time it's built. Without it there's no bank
 * search, because a wrong "not yet" would turn someone away.
 */
export async function supportedBanks(): Promise<string[]> {
  try {
    const response = await fetch(LIST, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`answered ${response.status}`);
    const banks: { name: string; channels: string[] }[] = await response.json();
    return banks
      .filter(({ channels }) => channels.includes("email"))
      .map(({ name }) => name);
  } catch (error) {
    console.warn(`No bank search on this build: ${LIST}`, error);
    return [];
  }
}
