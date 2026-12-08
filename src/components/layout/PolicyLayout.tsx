import type { ReactNode } from "react";

export function PolicyLayout({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-ivory py-16 sm:py-24">
      <article className="mx-auto max-w-[780px] px-6 space-y-8">
        <header className="space-y-3 border-b border-border pb-8">
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-soft-black font-light">
            {title}
          </h1>
        </header>
        <div className="space-y-6 text-sm sm:text-base text-espresso/85 leading-relaxed">
          {children}
        </div>
      </article>
    </div>
  );
}
