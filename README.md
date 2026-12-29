# monimata-web

Public marketing site, blog, and resource hub for **MoniMata** at
[monimata.ng](https://monimata.ng).

Built with [Astro](https://astro.build/) + [Sanity.io](https://www.sanity.io/),
styled with [Tailwind CSS v4](https://tailwindcss.com/), and edge-cached
globally via [Cloudflare Pages](https://pages.cloudflare.com/).

---

## What This Site Serves

| Section          | Description                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------ |
| **Landing page** | The quick check, what the app does, and the waitlist.                                      |
| **For posts**    | `/where-did-my-money-go`, a shorter landing page for links on social media.                |
| **Blog**         | Product updates, personal finance tips, engineering deep-dives. Authored in Sanity Studio. |
| **Guides**       | Step-by-step bank email forwarding setup, budgeting workflows. Authored in Sanity Studio.  |
| **Legal**        | Privacy Policy, Terms of Service.                                                          |
| **Invites**      | `/join`, for someone invited to a plan who doesn't have the app yet.                       |
| **SEO / AEO**    | Build-time OG images, `llms.txt` for AI crawlers, sitemap, structured data (JSON-LD).      |

All content pages are statically generated at build time for maximum performance
and zero runtime data-layer vulnerabilities.

---

## Tech Stack

| Layer           | Technology                                                               |
| --------------- | ------------------------------------------------------------------------ |
| Framework       | [Astro](https://astro.build/) (Static Site Generation)                   |
| CMS             | [Sanity.io](https://www.sanity.io/) (headless, structured content)       |
| Styling         | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` plugin) |
| OG Images       | [satori](https://github.com/vercel/satori) + @resvg/resvg-js + sharp     |
| Hosting         | Cloudflare Pages (global edge CDN)                                       |
| Rebuild Trigger | Sanity webhook → Cloudflare deploy hook on content publish               |

---

## Architecture

```
  ┌─────────────────┐      publish         ┌────────────────────┐
  │  Sanity Studio  │ ──── webhook ──────► │  Cloudflare Pages  │
  │  (CMS authors)  │                      │ (rebuild & deploy) │
  └─────────────────┘                      └─────────┬──────────┘
                                                     │
                                                     ▼
                                            monimata.ng (edge CDN)
```

1. Content authors create or update posts and guides in **Sanity Studio**.
2. On publish, a Sanity webhook hits the **Cloudflare Pages deploy hook**.
3. Cloudflare triggers a fresh Astro build that fetches content via the Sanity
   SDK (`@sanity/client`) at build time — producing static HTML.
4. The new build is deployed globally to Cloudflare's edge network.

No runtime API calls. No server. Every page is pre-rendered HTML.

---

## Project Structure

```
monimata-web/
├── public/
│   ├── fonts/                      # Manrope, with the ₦ it lacks
│   ├── images/                     # The logo and the browser's icons
│   ├── _redirects                  # Cloudflare redirect rules
│   └── robots.txt                  # Crawl directives + AI bot rules
├── src/
│   ├── assets/
│   │   ├── coins/                  # The app's coins
│   │   ├── fonts/                  # Manrope again, as og.ts needs it
│   │   └── images/app/             # Real screens of the app
│   ├── components/
│   │   ├── art/                    # What the app shows, drawn in HTML
│   │   ├── Button.astro
│   │   ├── Icon.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── MoneyGap.astro          # The quick check
│   │   ├── WhereItWent.astro
│   │   ├── CantTouch.astro
│   │   ├── HowItWorks.astro
│   │   ├── BankSearch.astro
│   │   ├── Questions.astro
│   │   ├── FinalAsk.astro
│   │   ├── Umami.astro             # Counts visits
│   │   ├── AskToRecord.astro       # May we record this visit?
│   │   ├── Footer.astro
│   │   └── PortableTextRenderer.astro
│   ├── layouts/
│   │   ├── BaseLayout.astro        # HTML shell, meta tags, fonts, JSON-LD
│   │   └── PostLayout.astro        # Blog/guide post layout
│   ├── lib/
│   │   ├── sanity.ts               # Sanity client + GROQ query helpers
│   │   ├── og.ts                   # Build-time OG image generation (satori)
│   │   ├── icons.ts                # The app's icons
│   │   ├── example.ts              # The made-up month in every picture
│   │   ├── moneyGap.ts             # The quick check's sums
│   │   ├── banks.ts                # The banks we read, from our API
│   │   ├── findBanks.ts            # What the bank search finds
│   │   ├── umami.ts                # What we count, and how
│   │   ├── recording.ts            # Someone's answer about recordings
│   │   ├── cleanAddress.ts         # An address without private parts
│   │   ├── links.ts                # The waitlist and our other addresses
│   │   └── stores.ts               # Where to get the app
│   ├── pages/
│   │   ├── index.astro             # Landing page
│   │   ├── where-did-my-money-go.astro # The same in short, for posts
│   │   ├── [category]/
│   │   │   ├── index.astro         # Category listing (blog, guides)
│   │   │   └── [slug].astro        # Individual post
│   │   ├── og/
│   │   │   └── [...path].png.ts    # Dynamic OG image endpoint
│   │   ├── join.astro              # An invite to a plan, without the app
│   │   ├── privacy-policy.astro
│   │   ├── terms-of-service.astro
│   │   ├── llms.txt.ts             # AI crawler context (AEO)
│   │   └── 404.astro
│   └── styles/
│       └── global.css              # Colours, type sizes and shared styles
├── umami/
│   └── delete-old-visits.sql       # Keeps the privacy policy's promise
├── public/
│   ├── .well-known/                # Lets links to articles open the mobile app
│   └── _headers                    # Cloudflare Pages response headers
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── LICENSE
```

### Links that open the app

`/guides/<article>`, `/blog/<article>` and invites to a plan (`/join?code=…`)
open in the MoniMata app when it's installed. Android checks
`public/.well-known/assetlinks.json`, which lists the certificates the app is
signed with, and iOS checks `public/.well-known/apple-app-site-association`. An
app signed with another certificate needs its SHA-256 fingerprint added to the
first: Google Play signs with its own, shown in the Play Console under App
integrity.

### The look

The website and the app should feel made by the same team, without the website
looking like a phone screen. They share the font, the colours, the button and
card shapes, the icons, the coins and the way we write. The layout and the
navigation are the website's own.

- **Colours and type sizes** are in `src/styles/global.css`. Tailwind's own
  palette is off, so a class such as `bg-red-600` does nothing.
- **The font** is one file, `public/fonts/Manrope-MoniMata.woff2`: Manrope with
  the ₦ it doesn't have. Our emails load it from that address, so keep it there.
- **Pictures of the app** are components in `src/components/art/`, copied from
  the app's intro. The real screens are in `src/assets/images/app/`. All their
  figures come from one made-up month in `src/lib/example.ts`, so they agree
  with each other.
- **The quick check** promises that a visitor's figures stay on the page. Never
  send one anywhere, save it, or give it to an event or a recording.
- **Sharing pictures** are drawn at build time by `src/lib/og.ts`. Each has to
  stay under 300 KB, or WhatsApp leaves it out.

### Counting visits

[Umami](https://umami.is/docs), on our own server at `https://a.desktop.ng`,
counts visits to the live site, not to previews or your own computer. Section 9
of the privacy policy says what it knows, so change both together.

- **A press** is counted when its button or link has a name:
  `data-umami-event="Waitlist pressed" data-umami-event-place="Footer"`.
- **A section** with a name in `data-seen` counts the people who got that far.
- **Anything else** goes through `track` in `src/lib/umami.ts`. Never give it an
  amount, an email, or anything else someone types.
- **Our links** in posts and messages need tags to show which one brought
  people: `?utm_source=tiktok&utm_campaign=launch`. The rest of an address after
  the "?" is never sent, because it can hold an invite's code.
- **Your own visits** stop counting once you run
  `localStorage.setItem("umami.disabled", 1)` in the browser's console on
  monimata.ng.

### Recording visits

A page with `recorded` on its `BaseLayout` asks "Can we record where you tap and
scroll?" After a yes, Umami can play that person's visits back to us. Nigeria's
data protection rules shaped the question: nothing is recorded before a yes, it
shows without scrolling, No is as easy as Yes, and section 9 of the privacy
policy is where someone changes their answer.

- **Never ask on a page with something private,** in it or in its address.
  Invites, deleting an account and the policies don't ask.
- **`rr-block`** on an element leaves it out of recordings. The quick check and
  the bank search have it. Umami hides what's typed, but not what the page
  answers.

The settings are under "Replays & Heatmaps" on
[the website's page in Umami](https://a.desktop.ng/websites/c21c5316-f13f-4c50-b59b-5cdd177a17ad/settings):

| Setting                                 | Value     | Why                                                                    |
| --------------------------------------- | --------- | ---------------------------------------------------------------------- |
| Replays, Heatmaps                       | On        |                                                                        |
| Heatmap sample rate, Replay sample rate | 1         | Only people who said yes are recorded                                  |
| Mask level                              | moderate  | Hides what's typed, and still shows the page                           |
| Max duration                            | 5 minutes | The shortest there is. A minute uploads about 500 KB of someone's data |

### Deleting old visits

The privacy policy promises that recordings go after 30 days and the rest within
two years. Umami keeps everything, so its database has to do it every day:

1. **Once,** run `umami/delete-old-visits.sql` in Umami's database. In Coolify,
   open the Terminal of Umami's `postgresql` container, run
   `psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"` and paste the file. It answers
   `CREATE FUNCTION`.
2. **Then** add a Scheduled Task to Umami in Coolify, with the container
   `postgresql` and the frequency `daily`:

   ```bash
   psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Atc "SELECT delete_old_visits()"
   ```

   Execute it once by hand. Its output says how much it deleted.

If Umami shares a database server with something else, put the name of its own
database in place of `"$POSTGRES_DB"`.

---

## Getting Started

### Prerequisites

- Node.js 22+
- npm
- A [Sanity.io](https://www.sanity.io/) project with a dataset

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

| Variable            | Description                                                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SANITY_PROJECT_ID` | Sanity project ID                                                                                                                                                           |
| `SANITY_DATASET`    | Dataset name (e.g. `production`)                                                                                                                                            |
| `PUBLIC_HUB_URL`    | Optional: the auth hub the delete-account page calls. Defaults to production; for a local one, `http://localhost:8001` (it must allow the site: `SITE_URL` in its settings) |

### 3. Start dev server

```bash
npm run dev
```

Site available at `http://localhost:4321`.

### 4. Build for production

```bash
npm run build
npm run preview       # preview the production build locally
```

The build asks our API which banks it reads alerts from. If the API doesn't
answer, the site is built without the bank search.

### 5. Run the tests

```bash
npm test
```

They cover the quick check's sums and the bank search, and need Node.js 22.18 or
later.

---

## Deployment

### Cloudflare Pages

1. Connect the repo to Cloudflare Pages.
2. Set build command: `npm run build`, output directory: `dist/`.
3. Set environment variable: `NODE_VERSION` = `22`.
4. Add Sanity environment variables in the Cloudflare dashboard.

### Sanity Rebuild Webhook

1. In Sanity → Settings → API → Webhooks, create a new webhook.
2. Set the URL to the **Cloudflare Pages deploy hook** (found in Pages →
   Settings → Builds & deployments → Deploy hooks).
3. Filter: `_type in ["post", "category"]`.
4. Trigger on: **Create**, **Update**, **Delete**.

Every content publish now triggers a fresh static build automatically.

---

## Content Authoring

Posts and guides are managed in **Sanity Studio** — no code changes needed for
new ones. The Astro build fetches them via GROQ queries at build time. The FAQs
there are for the app's Help. The homepage's own questions are in
`src/components/Questions.astro`.

To add a **new content type**:

1. Define the schema in Sanity Studio.
2. Add a GROQ query in `src/lib/sanity.ts`.
3. Create the corresponding Astro page(s) in `src/pages/`.
4. Push — the next build picks it up.

---

## License

This repository is **proprietary**. See [LICENSE](LICENSE) for details.
