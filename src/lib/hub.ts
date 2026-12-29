/** MoniMata's auth hub, which the forms on this site send to. */
const HUB: string =
  import.meta.env.PUBLIC_HUB_URL ?? "https://auth.monimata.ng";

/** The status the hub answers with, or 0 when it can't be reached. */
export async function sendToHub(
  path: string,
  body: object,
  signal?: AbortSignal,
): Promise<number> {
  try {
    const { status } = await fetch(`${HUB}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      body: JSON.stringify(body),
      signal,
    });
    return status;
  } catch {
    return 0;
  }
}
