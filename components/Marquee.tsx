const items = [
  "Omelettes",
  "Egg rolls",
  "Tandoori specials",
  "Egg bhurji",
  "Half fry",
  "Egg pizza",
  "Pure veg",
  "Thali combos",
];

export function Marquee() {
  return (
    <div className="ticker overflow-hidden bg-ink text-cream" aria-hidden>
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((name, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <b className="mx-7 text-3xl text-yolk">✳</b>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
