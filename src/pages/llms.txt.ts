import type { APIRoute } from "astro";
import { supportedBanks } from "../lib/banks";
import { GITHUB, INSTAGRAM, TIKTOK, X } from "../lib/links";
import { getCategories, getPosts } from "../lib/sanity";

const about = (banks: string[]) => `# MoniMata

> MoniMata is a budgeting app for Nigerians. It turns the bank alert emails you forward into one clear picture of where your money went and what's left. It's coming to Android and iPhone, and anyone can join a list to hear when it's out.

## What it does

- **Records transactions from bank alerts.** You set up a Gmail filter once, and it forwards your bank's alert emails. MoniMata turns each one into a transaction and suggests what it was for. You confirm it or change it.
- **Shows what's left for each thing.** You decide what your money is for: food, data, rent, family, savings and anything else. MoniMata keeps the count.
- **Works for any kind of income.** You plan with the money you have now. It doesn't have to be a salary, the same amount or the same day.
- **Takes transactions in other ways.** You can type one in, share a receipt from your bank's app, or upload a statement. Receipts and statements work for some banks so far.
- **Shares a plan.** One person pays, and can share their plan with three others.
- **Works partly without internet.** You can read your plan, accounts and transactions, and add a transaction that's sent later.

## Banks

${banks.length ? `MoniMata reads alert emails from these banks so far, and more are being added: ${banks.join(", ")}.` : "The homepage says which banks' alert emails MoniMata reads. More are being added."} You can add an account at any other bank and record its transactions yourself.

## What it doesn't do

- It isn't a bank, a wallet or a loan app. It never holds or moves money.
- It never asks for a bank password, PIN or card details, and it doesn't connect to bank accounts.
- It gets only the emails forwarded to it, not the rest of an inbox. It doesn't read SMS alerts.
- It doesn't tell anyone how to spend, save or invest.

## Price

Free for 30 days, then ₦1,000 a month or ₦10,000 a year.

## Who makes it

Desktop Technologies Limited, registered in Nigeria. The code of the app and its API is public, under the GNU AGPL v3: ${GITHUB}

## Pages

- Homepage: https://monimata.ng/
- Join the list: https://monimata.ng/#cta
- Blog: https://monimata.ng/blog
- Guides: https://monimata.ng/guides
- Privacy policy: https://monimata.ng/privacy-policy
- Terms of service: https://monimata.ng/terms-of-service
- Instagram: ${INSTAGRAM}
- TikTok: ${TIKTOK}
- X: ${X}`;

export const GET: APIRoute = async () => {
  const categories = await getCategories();
  const posts = await getPosts();

  const lines: string[] = [about(await supportedBanks())];

  if (categories.length > 0) {
    lines.push("", "## Categories", "");
    for (const cat of categories) {
      lines.push(`/${cat.slug}  ${cat.name} — articles and guides`);
    }
  }

  if (posts.length > 0) {
    lines.push("", "## Articles", "");
    for (const post of posts) {
      const catSlug = post.category?.slug || "blog";
      const excerpt = post.excerpt
        ? post.excerpt.replace(/\n/g, " ").slice(0, 120).trim()
        : post.title;
      lines.push(`/${catSlug}/${post.slug}  ${excerpt}`);
    }
  }

  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
