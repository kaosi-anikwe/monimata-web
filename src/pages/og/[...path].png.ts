import type { APIRoute, GetStaticPaths } from "astro";
import { generateOgImage } from "../../lib/og";
import { getCategories, getPosts } from "../../lib/sanity";

export const getStaticPaths: GetStaticPaths = async () => {
    const categories = await getCategories();
    const posts = await getPosts();

    return [
        {
            params: { path: "home" },
            props: { title: "Give every kobo a job.", home: true },
        },
        {
            params: { path: "privacy-policy" },
            props: { title: "Privacy Policy" },
        },
        {
            params: { path: "terms-of-service" },
            props: { title: "Terms of Service" },
        },
        {
            params: { path: "join" },
            props: { title: "You're invited to plan money together" },
        },
        ...categories.map((cat: any) => ({
            params: { path: cat.slug },
            props: { title: cat.name },
        })),
        ...posts.map((post: any) => ({
            params: { path: `${post.category.slug}/${post.slug}` },
            props: { title: post.title },
        })),
    ];
};

export const GET: APIRoute = async ({ props }) => {
    const png = await generateOgImage(props.title, props.home);
    return new Response(new Uint8Array(png), {
        headers: { "Content-Type": "image/png" },
    });
};
