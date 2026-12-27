import sitemap from "../sitemap";

export const dynamic = "force-static";

// Use the same canonical URLs for both Search Console submission formats.
export function GET() {
  const urls = sitemap().map(({ url }) => url);
  return new Response(urls.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
