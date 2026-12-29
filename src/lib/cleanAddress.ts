/** What we put in our own links, to know which post or message brought someone. */
const tags = /^utm_(source|medium|campaign|content|term)$/;

/**
 * A page's address, fit to count. Anything else after the "?" can point to one
 * person, such as an invite's code or the number a social network adds to each
 * press.
 */
export function cleanAddress(address: string) {
  if (!address) return "";
  try {
    const url = new URL(address, "https://monimata.ng");
    for (const name of [...url.searchParams.keys()]) {
      if (!tags.test(name)) url.searchParams.delete(name);
    }
    url.hash = "";
    return url.href;
  } catch {
    return "";
  }
}
