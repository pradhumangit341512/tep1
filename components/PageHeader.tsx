import { FriedEgg } from "./Egg";

export function PageHeader({
  eyebrow,
  title,
  children,
  compact,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="grain relative overflow-hidden border-b-2 bg-yolk">
      <div className={"wrap relative " + (compact ? "py-9" : "py-16")}>
        <FriedEgg
          size={compact ? 110 : 165}
          className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-12 lg:block"
        />
        <p className="kicker">{eyebrow}</p>
        <h1
          className={
            "mt-3 max-w-3xl display " +
            (compact ? "text-5xl" : "text-6xl sm:text-7xl")
          }
        >
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-xl font-medium leading-relaxed">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
