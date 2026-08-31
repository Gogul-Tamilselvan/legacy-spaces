import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { projects } from "@/data/projects";
import detailMaterials from "@/assets/detail-materials.jpg";
import detailStair from "@/assets/detail-stair.jpg";
import detailBath from "@/assets/detail-bath.jpg";
import detailSite from "@/assets/detail-site.jpg";
import together from "@/assets/portrait-legacy.jpg";
import philosophy from "@/assets/philosophy-light.jpg";

type Shot = { src: string; alt: string; caption: string; span: string };

const shots: Shot[] = [
  {
    src: projects[0]!.heroImage,
    alt: "Oak-panelled living room in diffused daylight",
    caption: "The House of Quiet Light — living volume",
    span: "md:col-span-7 md:row-span-2",
  },
  {
    src: detailStair,
    alt: "Plaster staircase in raking sunlight",
    caption: "Stair detail",
    span: "md:col-span-5",
  },
  {
    src: detailMaterials,
    alt: "Material samples: oak, stone, bronze, linen",
    caption: "Material study",
    span: "md:col-span-5",
  },
  {
    src: together,
    alt: "Founder and designer on site",
    caption: "Two generations, on site",
    span: "md:col-span-6",
  },
  {
    src: detailBath,
    alt: "Stone basin with bronze tap",
    caption: "Bathroom detail",
    span: "md:col-span-6",
  },
  {
    src: detailSite,
    alt: "Interior under execution",
    caption: "Execution",
    span: "md:col-span-4",
  },
  {
    src: philosophy,
    alt: "Light across a plaster wall",
    caption: "Light study",
    span: "md:col-span-8",
  },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef(0);

  const move = useCallback(
    (dir: number) => setOpen((n) => (n === null ? n : (n + dir + shots.length) % shots.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, move]);

  return (
    <section className="px-6 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel>Gallery</SectionLabel>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12">
          {shots.map((s, i) => (
            <Reveal key={s.caption} className={s.span} delay={(i % 3) * 0.05}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full overflow-hidden text-left"
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full max-h-[70vh] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span className="label mt-3 block text-muted-foreground">{s.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[70] flex flex-col bg-ink/97 text-on-ink"
          onTouchStart={(e) => (touchX.current = e.touches[0]!.clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0]!.clientX - touchX.current;
            if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-6 py-6 md:px-10">
            <span className="label text-on-ink-muted">
              {String(open + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
            </span>
            <button ref={closeRef} type="button" onClick={() => setOpen(null)} className="label">
              Close
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center px-6 pb-6 md:px-10">
            <img
              src={shots[open]!.src}
              alt={shots[open]!.alt}
              className="max-h-[74vh] w-auto max-w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between border-t border-on-ink/15 px-6 py-6 md:px-10">
            <button type="button" onClick={() => move(-1)} className="label rule-link">
              Previous
            </button>
            <p className="label text-on-ink-muted">{shots[open]!.caption}</p>
            <button type="button" onClick={() => move(1)} className="label rule-link">
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
