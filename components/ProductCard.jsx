export default function ProductCard({ product }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-ink/10 bg-base-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5">
      {/* Placeholder product visual — replace with real product photography */}
      <div
        className="mb-6 flex h-40 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${product.accent}14` }}
      >
        <span
          className="text-4xl font-bold tracking-tight"
          style={{ color: product.accent }}
        >
          {product.name.charAt(0)}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-ink">{product.name}</h3>
      <p className="mt-1 text-sm font-medium text-slate-muted">
        {product.tagline}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-muted">
        {product.blurb}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {product.benefits.map((b) => (
          <li
            key={b}
            className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink/70"
          >
            {b}
          </li>
        ))}
      </ul>

      <button
        className="mt-6 rounded-full border border-brand px-5 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
        type="button"
      >
        Notify me
      </button>
    </article>
  );
}
