import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { icons } from "./icons";

/** Satori's own form of an element: a style, and what's inside. */
type Style = Record<string, string | number>;
const box = (style: Style, ...children: unknown[]) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});
const picture = (
  src: string,
  width: number,
  height: number,
  style: Style = {},
) => ({ type: "img", props: { src, width, height, style } });

const svg = (code: string | Buffer) =>
  `data:image/svg+xml;base64,${Buffer.from(code).toString("base64")}`;
const LOGO = svg(readFileSync("public/images/logo-full.svg"));
const MARK = svg(readFileSync("public/images/mark.svg"));
const BANK = svg(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#535862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons.Bank}</svg>`,
);

// Satori can't read the website's own font file, so these two weights of it
// are kept as TTF.
const font = (weight: 400 | 600, file: string) => ({
  name: "Manrope",
  data: readFileSync(`src/assets/fonts/Manrope-MoniMata-${file}.ttf`),
  weight,
  style: "normal" as const,
});
const fonts = [font(400, "Regular"), font(600, "SemiBold")];

/** A coin, centred on a point. */
const coin = (
  name: string,
  x: number,
  y: number,
  width: number,
  turn: number,
) =>
  picture(
    svg(readFileSync(`src/assets/coins/coin-${name}.svg`)),
    width,
    width,
    {
      position: "absolute",
      left: x - width / 2,
      top: y - width / 2,
      transform: `rotate(${turn}deg)`,
    },
  );

const card = (style: Style, ...children: unknown[]) =>
  box(
    {
      position: "absolute",
      padding: "22px 26px",
      border: "1.5px solid #e9eaeb",
      backgroundColor: "#ffffff",
      boxShadow: "0 18px 36px rgba(13, 38, 13, 0.13)",
      fontSize: 22,
      lineHeight: 1.45,
      ...style,
    },
    ...children,
  );
const row = (label: string, value: string) =>
  box({ justifyContent: "space-between" }, box({}, label), box({}, value));

/** The homepage's picture: a bank's alert, and what MoniMata says to it. */
const answer = [
  coin("far-1", 1120, 78, 74, -24),
  card(
    {
      left: 700,
      top: 62,
      width: 430,
      flexDirection: "column",
      borderRadius: 24,
      color: "#535862",
      transform: "rotate(-5deg)",
    },
    box(
      {
        alignItems: "center",
        paddingBottom: 16,
        marginBottom: 14,
        borderBottom: "1.5px solid #e9eaeb",
      },
      box(
        {
          width: 50,
          height: 50,
          marginRight: 16,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 25,
          backgroundColor: "#f4f4f4",
        },
        picture(BANK, 26, 26),
      ),
      box(
        { flexDirection: "column", flexGrow: 1 },
        box({ fontWeight: 600 }, "Your bank"),
        box({ fontSize: 20 }, "Debit alert"),
      ),
      box({ fontSize: 20 }, "2:14 PM"),
    ),
    row("Amount", "₦5,000.00"),
    row("Balance", "₦179,300.00"),
  ),
  card(
    {
      left: 640,
      top: 312,
      width: 516,
      borderRadius: 36,
      transform: "rotate(2.5deg)",
    },
    box(
      {
        width: 56,
        height: 56,
        marginRight: 18,
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 28,
        border: "1.5px solid #e9eaeb",
      },
      picture(MARK, 34, 33),
    ),
    box(
      { flexDirection: "column" },
      box({ fontWeight: 600 }, "₦5,000.00 at Mama Nkechi Stores"),
      box(
        { textWrap: "balance" },
        "Food & Groceries? ₦35,000.00 left this month.",
      ),
      box(
        { marginTop: 10, color: "#2d6a2d", fontWeight: 600 },
        box({ marginRight: 32 }, "Confirm"),
        "Change",
      ),
    ),
  ),
  coin("front-right", 1090, 566, 190, -20),
];

const coins = [
  coin("top-left", 905, 175, 190, 24),
  coin("far-1", 1105, 120, 84, -24),
  coin("hero", 1010, 355, 330, -10),
  coin("far-2", 850, 470, 84, 30),
  coin("front-right", 1090, 560, 210, -20),
];

/**
 * The picture a chat or a social app shows with a link: the page's title on
 * the glow every page opens with. It has to stay under 300 KB, or WhatsApp
 * leaves it out.
 */
export async function generateOgImage(
  title: string,
  home = false,
): Promise<Buffer> {
  const drawn = await satori(
    box(
      {
        width: 1200,
        height: 630,
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#ffffff",
        backgroundImage:
          "radial-gradient(circle at 1010px 330px, #d0ff95 0, rgba(208, 255, 149, 0) 520px), linear-gradient(200deg, #b3e477 0%, #ffffff 70%)",
        color: "#0d1f0d",
        fontFamily: "Manrope",
        fontSize: 30,
      },
      ...(home ? answer : coins),
      picture(LOGO, 239, 52),
      box(
        {
          maxWidth: home ? 540 : 720,
          fontSize: home ? 84 : title.length > 60 ? 56 : 68,
          fontWeight: 600,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
        },
        title,
      ),
      box({}, "monimata.ng"),
    ) as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts },
  );
  return sharp(new Resvg(drawn).render().asPng())
    .removeAlpha()
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
}
