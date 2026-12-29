import assert from "node:assert/strict";
import { test } from "node:test";

import { moneyGap } from "./moneyGap.ts";

type Row = [
  cameIn: number,
  other: number,
  left: number,
  remembered: number,
  wentOut: number,
  cantPlace: number,
  kind: ReturnType<typeof moneyGap>["kind"],
];

const rows: Row[] = [
  [200_000, 0, 12_000, 125_000, 188_000, 63_000, "gap"],
  [200_000, 30_000, 12_000, 125_000, 218_000, 93_000, "gap"],
  [200_000, 0, 12_000, 188_000, 188_000, 0, "placed"],
  [200_000, 0, 12_000, 187_500, 188_000, 500, "placed"],
  [200_000, 0, 12_000, 195_000, 188_000, -7_000, "tooMuch"],
  [200_000, 0, 200_000, 5_000, 0, -5_000, "nothingOut"],
  [200_000, 0, 210_000, 5_000, -10_000, -15_000, "moreLeft"],
  // 2% of what went out is where a gap starts.
  [100_000, 0, 0, 98_001, 100_000, 1_999, "placed"],
  [100_000, 0, 0, 98_000, 100_000, 2_000, "gap"],
  // Someone who remembers none of it.
  [50_000, 0, 0, 0, 50_000, 50_000, "gap"],
];

for (const [
  cameIn,
  other,
  left,
  remembered,
  wentOut,
  cantPlace,
  kind,
] of rows) {
  test(`${cameIn} + ${other} in, ${left} left, ${remembered} remembered: ${kind}`, () => {
    assert.deepEqual(moneyGap({ cameIn, other, left, remembered }), {
      kind,
      wentOut,
      cantPlace,
    });
  });
}
