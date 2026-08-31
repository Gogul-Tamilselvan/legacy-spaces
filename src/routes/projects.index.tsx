import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { categories, projects, type Category } from "@/data/projects";

const title = "Selected Work — Aadesh Interiors";
const description =
  "Residences, villas, apartments, offices and hospitality interiors by Aadesh Interiors. Each project is a chapter in material, light and proportion.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  const [filter, setFilter] = useState<Category>("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <Navigation />
      <main className="px-6 pb-28 pt-40 md:px-10 md:pb-44 md:pt-48">
        <div className="mx-auto max-w-[1600px]">
          <SectionLabel>Selected Work</SectionLabel>
          <h1 className="display mt-8 max-w-4xl text-[clamp(2.75rem,8vw,7rem)]">
            Spaces with a point of view.
          </h1>

          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-b border-border pb-6">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`label relative pb-1 transition-opacity duration-500 ${
                  filter === c ? "opacity-100" : "opacity-45 hover:opacity-80"
                }`}
              >
                {c}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-[25px] h-px origin-left bg-bronze transition-transform duration-500 ${
                    filter === c ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-12 gap-x-0 md:gap-x-10 gap-y-24">
            {shown.map((p, i) => (
              <Reveal
                key={p.slug}
                className={
                  i % 3 === 0
                    ? "col-span-12 lg:col-span-8"
                    : i % 3 === 1
                      ? "col-span-12 lg:col-span-5 lg:col-start-8 lg:mt-24"
                      : "col-span-12 lg:col-span-6 lg:col-start-3"
                }
              >
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="label text-bronze">{p.index}</span>
                    <span className="label text-muted-foreground">{p.year}</span>
                  </div>
                  <div className="mt-5 overflow-hidden">
                    <img
                      src={p.heroImage}
                      alt={`${p.title}, ${p.location}`}
                      width={1600}
                      height={1100}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <h2 className="mt-6 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none">
                    <span className="rule-link">{p.title}</span>
                  </h2>
                  <p className="label mt-3 text-muted-foreground">
                    {p.location} · {p.category}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          {shown.length === 0 && (
            <p className="mt-16 font-display text-3xl text-muted-foreground">
              No projects in this category yet.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
