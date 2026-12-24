// Deterministic vector art for the printed-menu style cards. Never write into photos/.
const { categories, addOns } = require("../.test-build/menu.js");
const fs = require("node:fs");
const ink = "#321c17",
  white = "#fff9dd",
  yellow = "#ffd44b",
  gold = "#ed8723",
  red = "#ec4627",
  green = "#358149",
  bread = "#ffbc5b";
const colors = [
  "#ffb59f",
  "#bdddc0",
  "#ffdc72",
  "#afdcf3",
  "#dac4f7",
  "#ffc4d2",
];
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
function path(d, fill = "none", w = 3, stroke = ink) {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
}
function oval(x, y, rx, ry, fill, w = 3) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke-width="${w}"/>`;
}
function at(x, y, body, scale = 1, angle = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
}
function draw({ id, name }, category, veg) {
  let state = [...id].reduce((a, b) => (a * 31 + b.charCodeAt(0)) >>> 0, 7);
  const random = (n) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * n);
  };
  const has = (s) => id.includes(s);
  const spicy = /schezwan|tandoori|tehelka|chilly|makhani/.test(id);
  const accent = spicy ? red : veg ? green : gold;
  const bg = colors[random(colors.length)];
  const tilt = random(17) - 8;
  const flecks = (
    x,
    y,
    rx,
    ry,
    n,
    palette = [red, green, "#fcf4b8", "#953520"],
    size = 1,
  ) =>
    repeat(n, () => {
      const a = random(628) / 100,
        r = Math.sqrt(random(100) / 100);
      return at(
        Math.round(x + rx * r * Math.cos(a)),
        Math.round(y + ry * r * Math.sin(a)),
        path("M-3 -2L3 -2 4 2 -3 2Z", palette[random(palette.length)], 0.7),
        size,
        random(180),
      );
    });
  const egg = (x, y, s = 1, a = 0) =>
    at(
      x,
      y,
      oval(0, 0, 20, 25, white) +
        oval(1, 3, 12, 13, yellow, 2) +
        path("M-5 1q1-5 6-5", "none", 3, "white"),
      s,
      a,
    );
  const cheese = path(
    "M-56 0q6-10 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0",
    "none",
    5,
    "#fff3a4",
  );
  const plate =
    oval(0, 21, 90, 44, "#c57845") +
    oval(0, 16, 90, 44, white) +
    oval(0, 16, 77, 33, "#ffe4ad", 1.6);
  const flatbread =
    oval(0, 0, 68, 39, "#ffcb76") +
    flecks(0, 0, 64, 35, 30, ["#c47739", "#924224", green], 0.72);
  const toast =
    path("M-30-15Q-42-39 0-39T30-15V31H-30Z", bread) +
    path("M-24-17Q-33-33 0-33T24-17V25H-24Z", white, 1.3);
  const scrambled = () =>
    oval(0, -8, 65, 32, spicy ? "#ff832f" : "#ffd955") +
    flecks(0, -7, 62, 27, 50, [yellow, gold, "#fff2a1"], 1.5) +
    flecks(0, -10, 59, 26, 22, [green, red, "#a32a27"]);
  const rice = () =>
    oval(0, -12, 65, 33, white) +
    flecks(0, -12, 62, 30, 124, [yellow, white, "#ffa037"], 0.8) +
    flecks(0, -14, 62, 28, 22, [red, green]);
  const bowl = (contents) =>
    oval(0, 0, 78, 32, white) +
    contents +
    path("M-78 0Q-69 60 0 60T78 0Q0 53-78 0Z", veg ? green : "#dc3824") +
    path("M-67 21Q0 54 67 21", "none", 4, white) +
    path("M-36 43l6 2", "none", 4, white);
  const gravy = () =>
    oval(0, -7, 69, 31, "#e85923") +
    flecks(0, -7, 62, 24, 27, [red, green, gold]) +
    egg(-23, -13, 0.98, -27) +
    egg(23, -16, 1, 25);
  const sauce = has("cheese") || has("special") || has("afghani") ? cheese : "";
  let art = "";
  if (category === "omelettes") {
    const fold =
      path(
        "M-75 12Q-63-60 6-52Q64-46 75 16Q15 55-75 12Z",
        spicy ? "#ff953b" : yellow,
      ) +
      path("M-75 12Q-3-10 75 16Q14 57-75 12Z", gold) +
      path("M-59 11Q-6 7 57 16Q-2 38-59 11Z", white, 1.8) +
      flecks(0, 14, 50, 6, 12) +
      flecks(0, -21, 51, 20, has("single") ? 6 : 22) +
      sauce;
    const stack = /lasagna|double|jumbo/.test(id);
    art =
      plate +
      (stack ? at(0, 13, fold, 0.94, 5) : "") +
      at(0, stack ? -10 : 0, fold, has("single") ? 0.84 : 1, -5);
  } else if (category.endsWith("rolls")) {
    art = at(
      0,
      0,
      path("M-80-31H52V33H-80Q-101 0-80-31Z", bread) +
        flecks(-19, 0, 59, 27, 32, ["#bd6925"], 0.7) +
        path("M-85-35H-21L-7 36H-85Q-103 0-85-35Z", white) +
        path("M-72-33V34M-61-33V34", "none", 6, red) +
        oval(52, 1, 28, 33, white) +
        oval(54, 1, 21, 25, accent) +
        flecks(
          59,
          1,
          21,
          22,
          24,
          [green, red, veg ? "#a7d654" : yellow, "#fed4e4"],
          1.6,
        ) +
        (has("paneer")
          ? flecks(64, -4, 12, 18, 5, [white], 2)
          : veg
            ? ""
            : egg(61, 1, 0.52, 30)),
      1,
      -23,
    );
  } else if (category === "half-fry") {
    art =
      plate +
      path(
        "M-72 0Q-65-32-32-30Q-2-55 26-32Q71-40 69-2Q90 25 49 34Q19 57-9 38Q-55 48-61 19Q-82 13-72 0Z",
        white,
      ) +
      flecks(0, 0, 60, 29, has("single") ? 5 : 30, [accent, green, red]) +
      repeat(has("double") ? 2 : 1, (j) =>
        at(
          has("double") ? j * 52 - 26 : 0,
          0,
          oval(0, 0, 22, 21, "#ffaa13") +
            path("M-12-3q3-9 10-9", "none", 5, white),
        ),
      ) +
      at(0, 28, sauce);
  } else if (category === "boiled" || id === "extra-egg") {
    art =
      plate +
      egg(-24, -4, 1.55, 32) +
      egg(26, 8, 1.55, -27) +
      (has("plain") || id === "extra-egg"
        ? ""
        : flecks(0, 1, 56, 33, 28, [accent, green, red], 0.75)) +
      sauce;
  } else if (category === "pizza") {
    art =
      oval(0, 6, 79, 65, gold) +
      oval(0, 0, 79, 65, bread) +
      oval(0, 0, 70, 56, red) +
      oval(0, 0, 65, 51, yellow) +
      flecks(0, 0, 62, 47, 36, [red, green, accent, white], 1.3) +
      repeat(5, (i) => at(0, 0, egg(0, -32, 0.52, 20), 1, i * 72)) +
      path("M-69 0H69M0-56V56M-48-39L48 39M-48 39L48-39", "none", 1.4);
    if (has("baby")) art = at(0, 0, art, 0.79);
  } else if (category.endsWith("burgers")) {
    art =
      path("M-66 24Q-72 65 0 61T66 24Z", bread) +
      path("M-68 20q0-15 20-14H51q30 0 16 26H-56Z", veg ? "#9b5725" : gold) +
      path("M-68 4H68L31 28Z", yellow) +
      path("M-57-8H55q16 0 8 14H-63Q-74-6-57-8Z", red) +
      path(
        "M-69-15Q-80 8-52-3q14 15 27 0 17 13 28 1 23 15 34-2 40 17 32-11Z",
        "#78b942",
      ) +
      path("M-70-15Q-64-67 0-66T70-15Q0 1-70-15Z", bread) +
      flecks(0, -36, 53, 20, 20, [white], 0.65) +
      at(0, 15, sauce);
  } else if (/maggi|noodles/.test(id)) {
    const strand = "M-59 0q6-14 13-1t13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0";
    art = bowl(
      oval(0, -9, 66, 34, gold) +
        repeat(6, (i) =>
          at(
            0,
            -32 + 8 * i,
            path(strand, "none", 8, "#9c4a18") +
              path(strand, "none", 5, spicy ? "#ff9635" : yellow),
            0.9,
            random(10) - 5,
          ),
        ) +
        flecks(0, -12, 60, 23, 19, [red, green]) +
        (!veg ? egg(17, -30, 0.96, 25) : "") +
        sauce,
    );
  } else if (category === "thali") {
    art =
      at(0, 0, plate, 1.1) +
      at(-38, -13, bowl(gravy()), 0.51) +
      at(39, -15, has("biryani") ? rice() : flatbread, 0.56) +
      egg(14, 31, 0.68, 42) +
      oval(-32, 32, 16, 10, green) +
      flecks(49, 22, 18, 13, 10);
  } else if (has("paratha") || has("kulcha")) {
    art =
      plate +
      at(0, 0, flatbread, 1.08) +
      (has("paratha") ? egg(4, -4, 1, 25) : "");
  } else if (has("bread-2")) {
    art = plate + at(-18, -6, toast, 1.26, -20) + at(21, -3, toast, 1.22, 10);
  } else if (has("butter")) {
    art =
      plate +
      path("M-46-12L14-31 49-15V16L-16 35-46 18Z", yellow) +
      path("M-46-12L-16 5 49-15M-16 5V35");
  } else if (/rice|pulao|biryani/.test(id)) {
    art = bowl(rice() + (veg ? "" : egg(9, -33, 0.92, 20)));
  } else if (category === "bhurji" || /keema|ghotala/.test(id)) {
    art = bowl(
      scrambled() +
        (has("boiled")
          ? egg(0, -32, 0.85)
          : has("bread")
            ? at(30, -36, toast, 0.65, 17)
            : "") +
        sauce,
    );
  } else art = bowl(gravy());
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 208" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">
 <title>${name.replaceAll("&", "&amp;")}</title><path fill="${bg}" stroke="none" d="M0 0h240v208H0z"/>
 <path d="M31 31v20m-10-10h20m168 113v16m-8-8h16" stroke-width="4"/>
 <path d="M187 33l7-13m3 19 15-6" stroke-width="3"/>
 ${oval(120, 171, 74, 8, ink, 0)}${at(120, 105, art, 1, tilt)}</svg>`;
}
fs.mkdirSync("public/illustrations", { recursive: true });
for (const cat of [...categories, { id: "extras", items: addOns }]) {
  for (const item of cat.items) {
    if (!/^[a-z0-9-]+$/.test(item.id))
      throw new Error("Invalid illustration ID");
    fs.writeFileSync(
      "public/illustrations/" + item.id + ".svg",
      draw(item, cat.id, cat.veg),
    );
  }
}
