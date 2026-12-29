/**
 * Umami, on our own server, counts visits to the live site. Section 9 of the
 * privacy policy says what it may know, so never give it an amount, an email,
 * or anything else someone types.
 *
 * To count a press, name it on the button or link itself:
 * `data-umami-event="Waitlist pressed" data-umami-event-place="Footer"`.
 * `track` counts anything else.
 */
import { cleanAddress } from "./cleanAddress";

type Visit = { url: string; referrer: string };

declare global {
  interface Window {
    umami?: { track(name: string, about?: Record<string, string>): void };
    cleanVisit?: (type: string, visit: Visit) => Visit;
  }
}

const UMAMI = "https://a.desktop.ng";
const WEBSITE_ID = "c21c5316-f13f-4c50-b59b-5cdd177a17ad";

let counting = false;
const waiting: (() => void)[] = [];

/** Runs something once the visit is counted. With an ad blocker, that's never. */
function whenCounting(run: () => void) {
  if (counting) run();
  else waiting.push(run);
}

export function track(name: string, about?: Record<string, string>) {
  whenCounting(() => window.umami?.track(name, about));
}

/**
 * Umami's own tag would hold the page's other scripts back until our server
 * answers, and could send an address before we clean it.
 */
export function startCounting() {
  if (location.hostname !== "monimata.ng") return;

  // Umami calls this before it sends anything. Errors have only a path already.
  // Keep it synchronous, or a pressed link waits for it before it opens.
  window.cleanVisit = (type, visit) =>
    type === "error"
      ? visit
      : {
          ...visit,
          url: cleanAddress(visit.url),
          referrer: cleanAddress(visit.referrer),
        };

  const script = document.createElement("script");
  script.src = `${UMAMI}/script.js`;
  Object.assign(script.dataset, {
    websiteId: WEBSITE_ID,
    beforeSend: "cleanVisit",
    performance: "true",
    errors: "true",
  });
  // Umami counts the visit once the page has loaded, and the rest follows it.
  const start = () => {
    counting = true;
    waiting.splice(0).forEach((run) => run());
  };
  script.addEventListener("load", () => {
    if (document.readyState === "complete") start();
    else addEventListener("load", start);
  });
  document.head.append(script);
}

/**
 * Lets Umami play the rest of this visit back to us. Only call it after a yes.
 * It leaves out anything with the class `rr-block`, and what's typed anywhere.
 */
export function startRecording() {
  whenCounting(() => {
    const script = document.createElement("script");
    script.src = `${UMAMI}/recorder.js`;
    script.dataset.websiteId = WEBSITE_ID;
    document.head.append(script);
  });
}
