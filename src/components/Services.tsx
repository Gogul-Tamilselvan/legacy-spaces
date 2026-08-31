import { useRef, useState } from "react";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { studio } from "@/data/studio";
import { projects } from "@/data/projects";

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const wrap = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const rect = wrap.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section id="services" className="scroll-mt-24 px-6 py-28 md:px-10 md:py-44">
      <div ref={wrap} onMouseMove={onMove} className="relative mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>What We Do</SectionLabel>
        </Reveal>

        <ul className="mt-14 border-t border-border">
          {studio.services.map((s, i) => (
            <li key={s} className="border-b border-border">
              <div
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="group flex items-baseline justify-between gap-6 py-6 transition-[padding] duration-700 hover:pl-4 md:py-8"
              >
                <span className="label w-10 shrink-0 text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="flex-1 font-display text-[clamp(1.5rem,3.4vw,3rem)] leading-none">
                  {s}
                </h3>
                <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block">
                  {descriptions[i % descriptions.length]!}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* cursor-following preview */}
        <div
          aria-hidden
          className="pointer-events-none absolute hidden lg:block"
          style={{
            left: pos.x,
            top: pos.y,
            transform: "translate(-50%, -50%)",
            opacity: active === null ? 0 : 1,
            transition: "opacity 500ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <img
            src={projects[(active ?? 0) % projects.length]!.heroImage}
            alt=""
            width={1600}
            height={1100}
            loading="lazy"
            className="h-[240px] w-[340px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

const descriptions = [
  "Whole-home interiors resolved from plan to final styling.",
  "Large private residences where architecture and interior are designed as one.",
  "Compact plans reworked for light, storage and calm.",
  "Environments that carry a brand without shouting it.",
  "Workplaces built around how a team actually works.",
  "Zoning, circulation and proportion, settled before finishes.",
  "Photoreal visualisation so decisions are made with confidence.",
  "Furniture, fabric, stone and hardware selected as one palette.",
  "One studio accountable from first drawing to handover.",
  "Site coordination, programme and quality control.",
];
