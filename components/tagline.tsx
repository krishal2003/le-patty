export function Tagline() {
  return (
    <section
      id="story"
      className="w-full py-24 px-4 bg-secondary border-t-4 border-primary"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-6xl sm:text-8xl font-black text-primary tracking-tighter leading-[1.1]"
          style={{ letterSpacing: "-0.03em" }}
        >
          SIMPLE INGREDIENTS, BOLD FLAVORS EVERY TIME.{" "}
        </h2>
        <p className="mt-10 text-base sm:text-lg text-foreground/75 max-w-3xl leading-relaxed font-medium">
          LE Patty isn&apos;t just a burger restaurant. It&apos;s a destination.
          It&apos;s where bold flavors meet bold personalities. Where every
          burger tells a story of craftsmanship and passion. Come hungry. Leave
          happy.
        </p>
      </div>
    </section>
  );
}
