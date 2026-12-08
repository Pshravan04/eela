"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Styling & Sizing Enquiry",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ||
      !form.message.trim()
    ) {
      setStatus("error");
      return;
    }
    setStatus("sent");
    setForm({
      name: "",
      email: "",
      subject: "Styling & Sizing Enquiry",
      message: "",
    });
  };

  return (
    <div className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
            Client Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
            We are here to assist.
          </h1>
          <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
            Whether you need guidance on ring sizing, gifting recommendations,
            or care advice, our concierge team responds within one business day.
          </p>

          <div className="space-y-4 pt-4 border-t border-border text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-gold mt-1" />
              <div>
                <p className="font-medium text-soft-black">Concierge Email</p>
                <p className="text-muted-foreground">
                  concierge@eela-jewellery.example (Demo)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold mt-1" />
              <div>
                <p className="font-medium text-soft-black">Studio Location</p>
                <p className="text-muted-foreground">
                  Demonstration Address · Bandra West, Mumbai, India
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gold mt-1" />
              <div>
                <p className="font-medium text-soft-black">Concierge Hours</p>
                <p className="text-muted-foreground">
                  Monday – Saturday, 10:00 AM – 6:30 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-cream/50 border border-border p-6 sm:p-10">
          {status === "sent" ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-8 h-8 text-gold mx-auto stroke-[1.5]" />
              <h2 className="font-serif text-3xl text-soft-black font-light">
                Message received.
              </h2>
              <p className="text-sm text-espresso/80 max-w-md mx-auto">
                Thank you for writing to EELA. (Note: this demonstration form
                validates your message locally; live email delivery connects to
                your backend or form provider.)
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-xs uppercase tracking-[0.18em] underline underline-offset-4 cursor-pointer"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-1.5">
                  Topic
                </label>
                <select
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold"
                >
                  <option>Styling &amp; Sizing Enquiry</option>
                  <option>Order &amp; Shipping</option>
                  <option>Gifting &amp; Custom Notes</option>
                  <option>Press &amp; Collaborations</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-ivory border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-destructive">
                  Please fill in your name, a valid email address, and a
                  message.
                </p>
              )}

              <button
                type="submit"
                className="px-8 py-3.5 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
