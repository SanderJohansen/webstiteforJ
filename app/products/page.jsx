import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Products — JIBIL",
  description:
    "Our focused launch range: Magnesium, Creatine, Electrolytes, and Collagen — essentials with broad appeal and proven demand.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="container-page py-20 md:py-24">
        <span className="text-sm font-semibold uppercase tracking-wider text-brand-dark">
          The range
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
          Focused essentials, done properly
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-muted">
          We're launching with four essentials — chosen for broad appeal,
          proven demand, and real evidence behind them. More to come as the
          brand grows.
        </p>
      </section>

      <section className="container-page pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-muted">
          Full ingredients, dosages, and pricing coming at launch.
        </p>
      </section>
    </>
  );
}
