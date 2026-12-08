const DEMO_TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "The Solène Hoops feel completely weightless all day, yet they still make a crisp white shirt feel dressed up.",
    author: "Sample Guest Note — Mumbai",
    piece: "The Solène Hoops",
  },
  {
    id: "t2",
    quote:
      "Warm, understated gold without looking brassy. The Aurora Pendant layers effortlessly with everything I own.",
    author: "Sample Guest Note — Bengaluru",
    piece: "Aurora Pendant",
  },
  {
    id: "t3",
    quote:
      "The linen keepsake box made gifting feel genuinely thoughtful. My sister hasn’t taken off the Elara cuff.",
    author: "Sample Guest Note — New Delhi",
    piece: "Elara Bracelet",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-cream/60 border-y border-border/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
              Guest Notes · Demonstration Content
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-soft-black font-light">
              Worn and remembered.
            </h2>
          </div>
          <p className="text-xs text-muted-foreground max-w-xs">
            Illustrative sample notes; verified customer reviews will appear
            here once live orders are collected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {DEMO_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="border-t border-espresso/20 pt-6 flex flex-col justify-between space-y-6"
            >
              <p className="font-serif text-xl sm:text-2xl text-soft-black leading-relaxed font-light italic">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="text-xs space-y-0.5">
                <p className="text-espresso font-medium">{item.author}</p>
                <p className="text-muted-foreground">On {item.piece}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
