import Link from "next/link";

export const metadata = {
  title: "Our Story — JIBIL",
  description:
    "The idea behind JIBIL: high-quality, science-backed supplements built on a foundation of proper nutrition, exercise, and a healthy lifestyle.",
};

const pillars = [
  {
    title: "Foundation first",
    body: "We firmly believe proper nutrition, regular exercise, and a healthy lifestyle are the foundation of long-term well-being. Supplements are the extra edge — not a shortcut.",
  },
  {
    title: "Evidence over hype",
    body: "We only launch products with broad appeal and proven demand, backed by real science. Quality over quantity, always.",
  },
  {
    title: "More than a supplement company",
    body: "As we grow, we'll add structured training programs and educational resources — building a trusted brand that empowers sustainable results.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-page py-20 md:py-28">
        <span className="text-sm font-semibold uppercase tracking-wider text-brand-dark">
          Our Story
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
          The idea behind JIBIL
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-muted">
          Our mission is to provide high-quality, science-backed nutritional
          supplements that help people optimise their health and performance.
          We recognise that many people are looking for that extra edge to
          support their goals — and we're here to provide it, honestly.
        </p>
      </section>

      <section className="bg-base-white py-20">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title}>
              <div className="mb-4 h-1 w-10 rounded-full bg-brand" />
              <h2 className="text-xl font-semibold text-ink">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-20">
        <div className="rounded-3xl bg-ink px-8 py-14 text-center text-white md:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold md:text-4xl">
            We want to build more than a supplement company.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            A trusted brand that empowers people to achieve better health and
            sustainable results — whether you're in the gym, living actively,
            or simply looking to feel your best.
          </p>
          <Link
            href="/#waitlist"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Join the waitlist
          </Link>
        </div>
      </section>
    </>
  );
}
