import assert from "node:assert/strict";
import { test } from "node:test";

import { cleanAddress } from "./cleanAddress.ts";

const addresses: [string, string][] = [
  ["https://monimata.ng/join/?code=k3Y-x9", "https://monimata.ng/join/"],
  [
    "https://monimata.ng/?utm_source=tiktok&utm_campaign=launch&fbclid=IwAR0#faqs",
    "https://monimata.ng/?utm_source=tiktok&utm_campaign=launch",
  ],
  ["https://monimata.ng/?ttclid=E.C.P&ttclid=again", "https://monimata.ng/"],
  // Where someone came from: another of our pages, another site, or nowhere.
  ["/join/?code=k3Y-x9", "https://monimata.ng/join/"],
  ["https://l.instagram.com/?u=monimata.ng&e=AT0", "https://l.instagram.com/"],
  ["", ""],
  ["https://", ""],
];

for (const [address, clean] of addresses) {
  test(`${address || "no address"} is counted as ${clean || "nothing"}`, () =>
    assert.equal(cleanAddress(address), clean));
}
