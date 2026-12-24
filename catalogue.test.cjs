const test = require("node:test");
const assert = require("node:assert/strict");
const {
  catalogue,
  byId,
  signatures,
  tandoori,
} = require("./.test-build/menu.js");
const { restoreCart, LIMIT } = require("./.test-build/cartData.js");

test("all products have unique photo-safe IDs and positive prices", () => {
  assert.equal(byId.size, catalogue.length);
  for (const product of catalogue) {
    assert.match(product.id, /^[a-z0-9-]+$/);
    assert.ok(Number.isFinite(product.price) && product.price > 0);
  }
});
test("featured and tandoori prices agree with the menu", () => {
  for (const dish of [...signatures, ...tandoori.items])
    assert.equal(byId.get(dish.id).price, dish.price);
});
test("legacy saved carts use the current price", () => {
  const { name, price } = catalogue[0];
  const [item] = restoreCart([{ name, price: price - 1, qty: 2 }]);
  assert.equal(item.price, price);
  assert.equal(item.qty, 2);
});
test("corrupt rows and unavailable items are removed", () => {
  const { id } = catalogue[0];
  assert.deepEqual(
    restoreCart([
      null,
      { id: "unknown", qty: 1 },
      { id, qty: 0 },
      { id, qty: -1 },
      { id, qty: 1.5 },
      { id, qty: "1" },
    ]),
    [],
  );
  assert.deepEqual(restoreCart({}), []);
});
test("duplicate lines merge within the quantity limit", () => {
  const { id } = catalogue[0];
  const rows = restoreCart([
    { id, qty: 3 },
    { id, qty: LIMIT },
  ]);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].qty, LIMIT);
});
test("each launch appears once in the correct category with the configured promotion", () => {
  const { launches } = require("./.test-build/launches.js");
  const { categories, newDishes } = require("./.test-build/menu.js");
  assert.deepEqual(
    newDishes.map((i) => i.id),
    launches.filter((i) => i.promote).map((i) => i.id),
  );
  for (const dish of launches) {
    const category = categories.find((c) => c.id === dish.category);
    assert.equal(
      category.items.filter((item) => item.id === dish.id).length,
      1,
    );
    assert.equal(restoreCart([{ id: dish.id, qty: 1 }])[0].price, dish.price);
  }
});
test("every menu item has a renderable illustration", async () => {
  const sharp = require("sharp");
  for (const { id } of catalogue) {
    const image = await sharp("public/illustrations/" + id + ".svg")
      .resize(100)
      .png()
      .toBuffer();
    assert.ok(image.length > 100, id);
  }
});
