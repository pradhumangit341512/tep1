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
  const origin = live || urls[0].origin;
  assert.ok(
    (await read("/robots.txt")).includes("Sitemap: " + origin + "/sitemap.xml"),
  );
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
    if (path.startsWith("/menu/")) {
      assert.ok(home.includes('href="' + path + '"'), path);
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
