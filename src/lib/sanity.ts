import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || "production";

export const sanityClient = projectId
  ? createClient({
    projectId,
    dataset,
    apiVersion: "2024-01-01",
    // Publishing starts a build at once, while the CDN may still answer with
    // the text from before it.
    useCdn: false,
  })
  : null;

// Image URL helper
const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: any) {
  if (!builder || !source) return null;
  return builder.image(source);
}

/**
 * What an <img> needs for a picture from Sanity: a few widths to pick from,
 * each in the lightest format the browser reads, and its size, so the page
 * doesn't jump when it comes. `shape` cuts it to that width over height.
 */
export function picture(source: any, shape?: number) {
  const image = urlFor(source)?.auto("format");
  if (!image) return null;

  // Sanity keeps the size in the reference: image-<id>-1680x1600-png.
  const [w, h] = source.asset._ref.split("-").at(-2).split("x").map(Number);
  const { top = 0, right = 0, bottom = 0, left = 0 } = source.crop ?? {};
  const own = { width: w * (1 - left - right), height: h * (1 - top - bottom) };

  const width = Math.round(Math.min(own.width, 1600));
  const ratio = shape ?? own.width / own.height;
  const at = (px: number) =>
    image
      .width(px)
      .height(Math.round(px / ratio))
      .url();
  const widths = [400, 800, 1200].filter((px) => px < width);
  return {
    src: at(Math.min(width, 800)),
    srcset: [...widths, width].map((px) => `${at(px)} ${px}w`).join(", "),
    width,
    height: Math.round(width / ratio),
  };
}

// Shared field projections
const authorProjection = `{
  name,
  "slug": slug.current,
  avatar,
  bio,
  role
}`;

const categoryProjection = `{
  name,
  "slug": slug.current,
  showInHeader,
}`;

const postListProjection = `{
  title,
  "slug": slug.current,
  "category": category->${categoryProjection},
  excerpt,
  publishedAt,
  mainImage,
  tags,
  "author": author->${authorProjection}
}`;

const postDetailProjection = `{
  title,
  "slug": slug.current,
  "category": category->${categoryProjection},
  excerpt,
  publishedAt,
  "updatedAt": _updatedAt,
  mainImage,
  tags,
  body,
  "author": author->${authorProjection},
  "headings": body[style in ["h2", "h3"]]{
    "key": _key,
    "text": children[0].text,
    "level": style
  }
}`;

// ─── Categories ───

export async function getCategories() {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "category"] | order(name asc) ${categoryProjection}`
  );
}

export async function getHeaderCategories() {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "category" && showInHeader == true] | order(name asc) ${categoryProjection}`
  );
}

// ─── Posts ───

export async function getPosts(categorySlug?: string) {
  if (!sanityClient) return [];
  const filter = categorySlug
    ? `_type == "post" && category->slug.current == "${categorySlug}"`
    : `_type == "post"`;
  return sanityClient.fetch(
    `*[${filter}] | order(publishedAt desc) ${postListProjection}`
  );
}

export async function getPost(slug: string) {
  if (!sanityClient) return null;
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] ${postDetailProjection}`,
    { slug }
  );
}

export async function getPostSlugs() {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "post"]{ "slug": slug.current, "categorySlug": category->slug.current }`
  );
}

// ─── Questions ───

// Some answers are only for people already using the app, in its Help. One
// that doesn't say is shown here too.
export async function getQuestions() {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "faq" && showOnWebsite != false] | order(order asc){
      question,
      answer,
      "text": pt::text(answer)
    }`
  );
}
