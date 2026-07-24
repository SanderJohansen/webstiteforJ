"use client";

import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: wire up to an email service (Mailchimp / ConvertKit / Resend).
    // For now this just simulates a successful signup.
    if (email) setDone(true);
  }

  return (
    <section id="waitlist" className="bg-ink text-white">
      <div className="container-page py-20 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">
          Be first through the door
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          We're launching soon. Join the waitlist for early access, launch
          offers, and science-backed health tips.
        </p>

        {done ? (
          <p className="mt-8 text-lg font-medium text-brand-light">
            You're on the list — thank you! We'll be in touch.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Join waitlist
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
