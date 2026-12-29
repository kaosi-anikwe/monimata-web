/**
 * Someone's answer to "Can we record where you tap and scroll?". It stays on
 * their device. No answer means no.
 */
import { track } from "./umami";

export type Answer = "yes" | "no";
const KEY = "recording";

/** A browser that keeps nothing would be asked on every page, so it's a no. */
export function savedAnswer(): Answer | null {
  try {
    return localStorage.getItem(KEY) as Answer | null;
  } catch {
    return "no";
  }
}

export function saveAnswer(answer: Answer) {
  localStorage.setItem(KEY, answer);
  track("Recording answer", { answer });
}
