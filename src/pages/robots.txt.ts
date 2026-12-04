import type { APIRoute } from "astro";
import { SITE } from "../lib/site";

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *
Allow: /
Disallow: /panel
Disallow: /api/
Disallow: /login
Disallow: /registro

Sitemap: ${new URL("/sitemap-index.xml", SITE.url)}
`,
    { headers: { "content-type": "text/plain; charset=utf-8" } }
  );
