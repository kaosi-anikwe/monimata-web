import assert from "node:assert/strict";
import { test } from "node:test";

import { isEmail, likelyMeant, phoneFrom } from "./waitlist.ts";

const browsers: [what: string, phone: string | undefined, userAgent: string][] =
  [
    [
      "TikTok on Android",
      "android",
      "Mozilla/5.0 (Linux; Android 13; TECNO KI5k Build/TP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/126.0 Mobile Safari/537.36 musical_ly_2023",
    ],
    [
      "Instagram on an iPhone",
      "iphone",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83 Instagram 350.0",
    ],
    [
      "Windows",
      undefined,
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36",
    ],
    [
      "an iPad, which says it's a Mac",
      undefined,
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
    ],
  ];
for (const [what, phone, userAgent] of browsers) {
  test(`${what}: ${phone ?? "ask"}`, () => {
    assert.equal(phoneFrom(userAgent), phone);
  });
}

const slips: [typed: string, meant: string | undefined][] = [
  ["ada@gmial.com", "ada@gmail.com"],
  ["ada@gmai.com", "ada@gmail.com"],
  ["ada@gmaill.com", "ada@gmail.com"],
  ["ada@gmail.con", "ada@gmail.com"],
  ["ada@gmail,com", "ada@gmail.com"],
  ["ada@gmailcom", "ada@gmail.com"],
  ["ada@yahoo.co", "ada@yahoo.com"],
  ["ada@hotmial.com", "ada@hotmail.com"],
  ["Ada.Obi@Gmial.com", "Ada.Obi@gmail.com"],
  // Right as they are.
  ["ada@gmail.com", undefined],
  ["ada@GMAIL.com", undefined],
  ["ada@ymail.com", undefined],
  ["ada@mail.com", undefined],
  ["ada@yahoo.co.uk", undefined],
  ["ada@unilag.edu.ng", undefined],
  // Not an address yet, so there's nothing to guess from.
  ["ada", undefined],
  ["@gmial.com", undefined],
  ["", undefined],
];
for (const [typed, meant] of slips) {
  test(`${typed || "nothing"} is ${meant ? `likely ${meant}` : "left alone"}`, () => {
    assert.equal(likelyMeant(typed), meant);
  });
}

test("an address has a name, an @ and a dot after it", () => {
  assert.ok(isEmail("ada.obi+list@mail.example.ng"));
  for (const wrong of ["ada", "ada@", "ada@gmail", "a da@gmail.com", "@x.ng"]) {
    assert.ok(!isEmail(wrong), wrong);
  }
});
