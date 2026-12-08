"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-20 sm:py-28 bg-cream/80 border-t border-border">
      <div className="mx-auto max-w-[680px] px-6 text-center space-y-5">
        <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
          Private Preview
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
          A little beauty in your inbox.
        </h2>
        <p className="text-sm sm:text-base text-espresso/75 leading-relaxed">
          Discover new arrivals, thoughtful edits, and everything EELA.
        </p>

        <form
          onSubmit={handleSubmit}
          className="pt-4 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            placeholder="Your email address"
            aria-label="Email address"
            className="flex-1 bg-ivory border border-border px-4 py-3.5 text-sm text-soft-black placeholder:text-muted-foreground focus:outline-none focus:border-gold"
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors cursor-pointer"
          >
            Subscribe
          </button>
        </form>

        {status === "success" && (
          <p className="text-xs text-espresso pt-1">
            Welcome to EELA. Use privilege code{" "}
            <span className="font-medium">EELA10</span> at checkout.
          </p>
        )}
        {status === "error" && (
          <p className="text-xs text-destructive pt-1">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </section>
  );
}
