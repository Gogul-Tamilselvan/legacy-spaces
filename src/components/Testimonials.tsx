import { useEffect, useState } from "react";
import { SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";

export function Testimonials() {
  const [i, setI] = useState(0);
  const items = studio.testimonials;

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 8000);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <section className="bg-ink px-6 py-28 text-on-ink md:px-10 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel className="text-on-ink-muted">In their words</SectionLabel>

        <div className="relative mt-16 min-h-[42vh] md:min-h-[38vh]">
          {items.map((t, n) => (
            <blockquote
              key={t.quote}
              aria-hidden={n !== i}
              className={`absolute inset-0 transition-opacity duration-[1100ms] ${
                n === i ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <p className="display max-w-5xl text-[clamp(1.75rem,4.5vw,4rem)]">
                “{t.quote}”
              </p>
              <footer className="mt-10">
                <p className="label">{t.name}</p>
                <p className="label mt-2 text-on-ink-muted">{t.project}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 flex gap-4">
          {items.map((t, n) => (
            <button
              key={t.quote}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show testimonial ${n + 1}`}
              aria-current={n === i}
              className={`h-px w-14 transition-colors duration-500 ${
                n === i ? "bg-bronze" : "bg-on-ink/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
