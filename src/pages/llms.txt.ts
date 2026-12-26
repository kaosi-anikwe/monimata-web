import type { APIRoute } from "astro";
import { getCategories, getPosts } from "../lib/sanity";

const STATIC_CONTENT = `# MoniMata

> MoniMata is a zero-based budgeting app purpose-built for Nigerians. It captures transactions automatically from bank alert emails, categorises them with AI, and delivers nudges in Pidgin English.

## What MoniMata Does

MoniMata helps users practise zero-based budgeting — assigning every naira of income to a specific category (rent, transport, food, savings, etc.) so that the unassigned balance is always ₦0. Unlike spreadsheet-based approaches, MoniMata automates transaction entry by reading bank alert emails forwarded by the user, reads bank statement PDFs and receipts from some banks, and suggests a category for each transaction for the user to confirm.

## Core Features

1. **Zero-Based Budgeting** — every naira gets a job; unassigned balance targets ₦0.
2. **Email-Based Transaction Capture** — users forward bank alert emails; debits and credits from supported banks are parsed automatically. No bank credentials are shared.
3. **Statement PDF Import** — upload a bank statement PDF; transactions are extracted and deduplicated. Some banks so far.
4. **Receipts** — share or upload a receipt from a bank app; MoniMata fills in the transaction for the user to check. Some banks so far.
5. **Manual Transaction Entry** — quick-add for cash payments and anything else, with or without internet.
6. **Transaction Categorisation** — MoniMata learns from the user's own choices and suggests a category; the user confirms it. An optional Gemini, OpenAI or Claude key of the user's own covers what it can't place.
7. **Pidgin-Language Nudges** — culturally relevant alerts like "Oga, your food budget don finish o! 3 days remain."
8. **Targets** — give a category an amount and a date (e.g. "New Phone", "Emergency Fund"), see the progress, and fill targets in one tap.
9. **Repeating Transactions** — set up rent, subscriptions and other repeats once; MoniMata adds each one and shows what's next.
10. **Partly Offline** — the plan, accounts and transactions can be read without internet, and a transaction added offline is sent later. Other changes need a connection.
11. **Reports** — spending by category and merchant, income and spending, net worth, and age of money.
12. **Knowledge Hub** — articles and guides on saving, budgeting, and personal finance in Nigeria.
13. **App Lock** — optional; opens with the phone's fingerprint, face or PIN.

## Supported Banks (Email Alert Parsing)

MoniMata reads alert emails from Access Bank, First Bank, GTBank, OPay, UBA and Zenith Bank so far, and more are being added. The app always shows the current list. Accounts at other banks can be added, with their transactions entered by hand.

## Target Audience

- Young Nigerian professionals (22–35) budgeting their first salary.
- University students managing allowances.
- Small-business owners tracking personal vs business spending.
- Anyone in Nigeria who wants a simple budget tool that never asks for a bank login.

## Technology

- Mobile: React Native (Expo). Open-source: https://github.com/kaosi-anikwe/monimata
- AI: suggestions learned from the user's own categories + optional BYOK for Gemini, OpenAI or Claude.
- Website: Astro static site hosted on Cloudflare Pages.
- CMS: Sanity (blog, guides, FAQ).
- The mobile app and API are fully open-source under an open licence.

## Key URLs

- Homepage: https://monimata.ng/
- Blog: https://monimata.ng/blog
- Guides: https://monimata.ng/guides
- GitHub: https://github.com/kaosi-anikwe/monimata
- Waitlist signup: https://monimata.ng/#cta
- Privacy Policy: https://monimata.ng/privacy-policy
- Terms of Service: https://monimata.ng/terms-of-service

## Competitive Positioning

MoniMata differs from Cowrywise, PiggyVest, and Carbon because it is a **budgeting-first** app, not an investment or lending product. It differs from global tools like YNAB because it is naira-native, supports Pidgin, and captures transactions from Nigerian bank alerts. Unlike most fintech apps, MoniMata's mobile app and API are fully open-source.

## FAQ Summary

- **Is my data safe?** MoniMata never asks for bank credentials. It reads only forwarded copies of bank alert emails. The plan is stored on MoniMata's servers so it's there on a new phone; account numbers are encrypted, and so is the copy on the phone. An app lock is available.
- **Does it work offline?** Partly. The plan, accounts and transactions can be read, and a transaction can be added and is sent later. Other changes, such as assigning money, need a connection.
- **Is MoniMata free?** It starts with a free trial, then a monthly or yearly subscription. The optional AI suggestions use the user's own API key, which the provider may charge for.
- **What is zero-based budgeting?** A method where every unit of income is assigned to a category so nothing is left unplanned.

## Content the AI Should NOT Generate

- MoniMata does NOT offer loans, investments, or savings interest.
- MoniMata does NOT connect directly to bank APIs or request bank login credentials.
- MoniMata does NOT process payments (no Interswitch, no bill payments inside the app).
- MoniMata is NOT a replacement for a bank account.

## Entity Attribution

MoniMata — Built for Nigerians, by Nigerians.
Official website: https://monimata.ng
GitHub: https://github.com/kaosi-anikwe/monimata
Twitter: https://twitter.com/monimata_ng
Focus: Zero-based budgeting, email-based transaction capture, AI categorisation, Pidgin nudges.`;

export const GET: APIRoute = async () => {
    const categories = await getCategories();
    const posts = await getPosts();

    const lines: string[] = [STATIC_CONTENT];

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
