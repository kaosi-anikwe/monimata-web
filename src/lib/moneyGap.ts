/**
 * The sums behind the quick check: of the money that went out, how much can
 * someone place? Whole naira. They run in the visitor's browser, and nothing
 * given to them is sent or saved.
 */
export interface Figures {
  cameIn: number;
  /** Other money that came in, or was there before. */
  other: number;
  left: number;
  remembered: number;
}

/** Under this share of what went out, the rest is too small to call a gap. */
const SMALL = 0.02;

export function moneyGap({ cameIn, other, left, remembered }: Figures) {
  const wentOut = cameIn + other - left;
  const cantPlace = wentOut - remembered;
  // What went out comes first: until it's right, the rest means nothing.
  const kind =
    wentOut < 0
      ? "moreLeft"
      : wentOut === 0
        ? "nothingOut"
        : cantPlace < 0
          ? "tooMuch"
          : cantPlace < wentOut * SMALL
            ? "placed"
            : "gap";
  return { kind, wentOut, cantPlace } as const;
}
