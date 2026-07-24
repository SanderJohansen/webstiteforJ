import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Waitlist from "@/components/Waitlist";

const valueProps = [
  {
    title: "Science-backed",
    body: "Every product is chosen on the strength of the evidence — no hype, no filler, no proprietary blends.",
  },
  {
    title: "Quality over quantity",
    body: "We launch with a focused range of essentials, prioritising purity and dosage that actually works.",
  },
  {
    title: "For everyone",
    body: "Whether you train hard or just want to feel your best, our supplements support your daily health.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-block rounded-full bg-brand/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-dark">
              Launching soon
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-6xl">
              Optimise your health &amp; performance.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-muted">
              High-quality, science-backed nutritional supplements for anyone
              looking for that extra edge — in the gym, in daily life, and
              everywhere in between.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#waitlist"
                className="rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Join the waitlist
              </Link>
              <Link
                href="/products"
                className="rounded-full border border-ink/15 px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
              >
                See the range
              </Link>
            </div>
          </div>

          {/* Placeholder hero visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand/15 via-nature/10 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-7xl font-bold tracking-[0.3em] text-brand/40">
                JIBIL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="container-page py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {valueProps.map((v) => (
            <div key={v.title} className="rounded-2xl border border-ink/10 p-8">
              <div className="mb-4 h-1 w-10 rounded-full bg-brand" />
              <h3 className="text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Products preview */}
      <section className="container-page py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-ink md:text-4xl">
              The launch range
            </h2>
            <p className="mt-3 max-w-lg text-slate-muted">
              Four essentials with broad appeal and proven demand.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-semibold text-brand-dark hover:underline md:block"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <Waitlist />
    </>
  );
}
