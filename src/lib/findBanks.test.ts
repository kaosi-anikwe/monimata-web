import assert from "node:assert/strict";
import { test } from "node:test";

import { findBanks } from "./findBanks.ts";

const banks = ["Access Bank", "First Bank", "GTBank", "OPay", "UBA"];

const typed: [string, string[]][] = [
  ["GTBank", ["GTBank"]],
  ["gtb", ["GTBank"]],
  ["GT Bank", ["GTBank"]],
  ["Guaranty Trust", ["GTBank"]],
  ["Guaranty Trust Bank Plc", ["GTBank"]],
  ["First Bank of Nigeria", ["First Bank"]],
  [" access", ["Access Bank"]],
  ["United Bank for Africa", ["UBA"]],
  ["o-pay", ["OPay"]],
  // Close to one on the list, and another bank.
  ["First City Monument Bank", []],
  ["FCMB", []],
  ["Union Bank", []],
  ["Unity Bank", []],
  // Not a name yet.
  ["", []],
  ["f", []],
  ["bank", []],
];

for (const [text, found] of typed) {
  test(`"${text}" finds ${found.join() || "nothing"}`, () => {
    assert.deepEqual(findBanks(banks, text), found);
  });
}
