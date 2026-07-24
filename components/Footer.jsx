import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <span className="text-lg font-bold tracking-[0.2em] text-white">
            JIBIL
          </span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
            Science-backed supplements to help you optimize your health,
            recovery, and performance.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">Our Story</Link></li>
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Launching soon
          </h4>
          <p className="mt-4 text-sm text-white/60">
            Be first to know when we go live.
          </p>
          <Link
            href="/#waitlist"
            className="mt-4 inline-block rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Join the waitlist
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/40 md:flex-row">
          <span>© {new Date().getFullYear()} JIBIL. All rights reserved.</span>
          <span>Placeholder content — pending final branding.</span>
        </div>
      </div>
    </footer>
  );
}
