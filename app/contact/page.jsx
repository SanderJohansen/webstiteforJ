export const metadata = {
  title: "Contact — JIBIL",
  description: "Get in touch with the JIBIL team.",
};

export default function ContactPage() {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-dark">
            Contact
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
            Let's talk
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-muted">
            Questions, partnerships, or just want to say hello? Drop us a line
            and we'll get back to you.
          </p>

          <div className="mt-10 space-y-4 text-sm">
            <p>
              <span className="font-semibold text-ink">Email</span>
              <br />
              <a href="mailto:hello@jibil.example" className="text-brand-dark hover:underline">
                hello@jibil.example
              </a>
              <span className="text-slate-muted"> (placeholder)</span>
            </p>
            <p>
              <span className="font-semibold text-ink">Social</span>
              <br />
              <span className="text-slate-muted">Instagram / TikTok — handles TBC</span>
            </p>
          </div>
        </div>

        {/* Simple contact form (not yet wired to a backend) */}
        <form className="rounded-2xl border border-ink/10 bg-base-white p-8">
          <div className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Name</label>
              <input
                type="text"
                className="w-full rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:border-brand focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:border-brand focus:outline-none"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Message</label>
              <textarea
                rows={5}
                className="w-full rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:border-brand focus:outline-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="button"
              className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Send message
            </button>
            <p className="text-center text-xs text-slate-muted">
              Form is a placeholder — wire up to email/CRM before launch.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
