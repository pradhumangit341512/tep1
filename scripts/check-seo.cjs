// Run after npm run build, or pass the production origin to check live responses.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const live = process.argv[2] && new URL(process.argv[2]).origin;
async function read(path) {
  if (!live)
    return fs.readFile(
      ".next/server/app" +
        (path === "/" ? "/index" : path) +
        (/\.(xml|txt)$/.test(path) ? ".body" : ".html"),
      "utf8",
    );
  const res = await fetch(live + path, { redirect: "manual" });
  assert.equal(res.status, 200, path);
  assert.doesNotMatch(res.headers.get("x-robots-tag") || "", /noindex/i);
  return res.text();
}
async function check() {
  const xml = await read("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1]),
  );
  assert.ok(urls.length, "Missing sitemap entries");
  const canonicalUrls = urls.map((url) => url.href);
  assert.equal(new Set(canonicalUrls).size, urls.length, "Duplicate URL");
  assert.deepEqual(
    (await read("/sitemap.txt")).trim().split(/\r?\n/),
    canonicalUrls,
    "Text and XML sitemaps must match",
  );
  const origin = live || urls[0].origin;
  assert.ok(
    (await read("/robots.txt")).includes("Sitemap: " + origin + "/sitemap.xml"),
  );
  if (live) {
    assert.equal(
      (await read("/googlecdb7007e5f32b99e.html")).trim(),
      "google-site-verification: googlecdb7007e5f32b99e.html",
    );
  }
  const pages = new Map();
  const titles = new Set(),
    descriptions = new Set();
  const home = await read("/");
  let count = 0;
  for (const url of urls) {
    const path = url.pathname;
    assert.equal(url.origin, origin);
    const html = path === "/" ? home : await read(path);
    const canonical = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)];
    assert.equal(canonical.length, 1, path);
    assert.equal(new URL(canonical[0][1]).href, url.href);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/i);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(
      title && desc && !titles.has(title) && !descriptions.has(desc),
      path,
    );
    titles.add(title);
    descriptions.add(desc);
    const data = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([^<]+)<\/script>/g,
      ),
    ].map((m) => JSON.parse(m[1]));
    assert.ok(
      data.some(
        (d) => d["@type"] === "Restaurant" && d.menu === origin + "/menu",
      ),
      path,
    );
    if (path === "/") {
      assert.ok(
        data.some(
          (d) =>
            d["@type"] === "WebSite" &&
            d.name === "The Egg Press" &&
            d.url === origin + "/",
        ),
      );
      assert.ok(
        data.some(
          (d) =>
            d["@type"] === "Restaurant" &&
            d.address.streetAddress &&
            d.address.postalCode,
        ),
      );
    }
    if (path.startsWith("/menu/")) {
      const parent =
        path.split("/").length === 4
          ? path.slice(0, path.lastIndexOf("/"))
          : "/";
      assert.ok(
        (parent === "/" ? home : pages.get(parent)).includes(
          'href="' + path + '"',
        ),
        path,
      );
      if (parent !== "/") {
        const dish = data.find((d) => d["@type"] === "MenuItem");
        assert.equal(dish.url, url.href);
        assert.ok(dish.offers.price > 0 && dish.offers.priceCurrency === "INR");
        assert.ok(
          html.includes("https://wa.me/") &&
            html.includes("destination_place_id="),
        );
      } else pages.set(path, html);
      assert.ok(
        data.some((d) => d["@type"] === "BreadcrumbList"),
        path,
      );
    }
    if (path === "/menu") {
      const menu = data.find((d) => d["@type"] === "Menu");
      for (const section of menu.hasMenuSection)
        for (const item of section.hasMenuItem) {
          assert.ok(
            item.offers.price > 0 && item.offers.priceCurrency === "INR",
          );
          count++;
        }
      assert.equal(count, (html.match(/class="menu-item"/g) || []).length);
    }
  }
  assert.ok(count > 0);
  console.log(
    "SEO checks passed for",
    origin,
    urls.length,
    "pages and",
    count,
    "priced items",
  );
}
check().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
