import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { getProject, nextProject, projects } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project unavailable — Aadesh Interiors" }, { name: "robots", content: "noindex" }],
      };
    }
    const { project } = loaderData;
    const title = `${project.title} — ${project.location} | Aadesh Interiors`;
    const description = project.concept.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: CaseStudy,
});

function ProjectNotFound() {
  return (
    <>
      <Navigation />
      <main className="mx-auto max-w-[1600px] px-6 pb-40 pt-48 md:px-10">
        <h1 className="display text-6xl">Project not found</h1>
        <Link to="/projects" className="label rule-link mt-8 inline-block">
          Back to selected work
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Chapter({
  no,
  title,
  children,
}: {
  no: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-12 gap-x-0 md:gap-x-10 gap-y-6 border-t border-border py-16 md:py-24">
      <div className="col-span-12 md:col-span-3">
        <span className="label text-bronze">{no}</span>
        <h2 className="label mt-3 text-muted-foreground">{title}</h2>
      </div>
      <div className="col-span-12 md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

function CaseStudy() {
  const { project } = Route.useLoaderData();
  const next = nextProject(project.slug);

  return (
    <>
      <Navigation overHero />
      <main>
        {/* 01 — Introduction */}
        <header className="relative flex min-h-[92svh] items-end overflow-hidden bg-ink text-on-ink">
          <img
            src={project.heroImage}
            alt={`${project.title}, ${project.location}`}
            width={1600}
            height={1100}
            className="absolute inset-0 h-full w-full object-cover opacity-65"
          />
          <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
            <SectionLabel className="text-on-ink-muted">
              {project.index} — {project.category}
            </SectionLabel>
            <h1 className="display mt-8 max-w-4xl text-[clamp(2.5rem,7.5vw,6.5rem)]">
              {project.title}
            </h1>
            <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-6">
              {[
                ["Location", project.location],
                ["Type", project.category],
                ["Year", project.year],
                ["Area", project.area],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-on-ink-muted">{k}</dt>
                  <dd className="mt-2 font-display text-2xl">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Chapter no="02" title="The Idea">
            <Reveal>
              <p className="font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-tight">
                {project.idea}
              </p>
            </Reveal>
          </Chapter>

          <Chapter no="03" title="Concept">
            <Reveal>
              <p className="max-w-2xl text-base leading-relaxed text-foreground/80">
                {project.concept}
              </p>
            </Reveal>
          </Chapter>

          <Chapter no="04" title="Planning">
            <Reveal>
              <p className="max-w-2xl text-base leading-relaxed text-foreground/80">
                {project.planning}
              </p>
            </Reveal>
          </Chapter>

          <Chapter no="05" title="Materials">
            <ul className="grid gap-y-4 sm:grid-cols-2">
              {project.materials.map((m, i) => (
                <Reveal as="li" key={m} delay={i * 0.05}>
                  <span className="font-display text-3xl">{m}</span>
                </Reveal>
              ))}
            </ul>
          </Chapter>

          <Chapter no="06" title="Visualization">
            <div className="grid gap-6 sm:grid-cols-2">
              {project.gallery.map((g, i) => (
                <Reveal key={g.src + i}>
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                </Reveal>
              ))}
            </div>
          </Chapter>

          <Chapter no="07" title="Execution">
            <Reveal>
              <p className="max-w-2xl text-base leading-relaxed text-foreground/80">
                {project.execution}
              </p>
            </Reveal>
          </Chapter>
        </div>

        {/* 08 — Final result */}
        <section className="mt-8">
          <Reveal y={40}>
            <img
              src={project.heroImage}
              alt={`${project.title}, completed interior`}
              width={1600}
              height={1100}
              loading="lazy"
              className="h-[80vh] w-full object-cover"
            />
          </Reveal>
        </section>

        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Chapter no="09" title="Project Details">
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {[
                ["Location", project.location],
                ["Area", project.area],
                ["Scope", project.scope],
                ["Completion", project.year],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-muted-foreground">{k}</dt>
                  <dd className="mt-2 text-base">{v}</dd>
                </div>
              ))}
              <div className="sm:col-span-2">
                <dt className="label text-muted-foreground">Services</dt>
                <dd className="mt-2 text-base">{project.services.join(" · ")}</dd>
              </div>
            </dl>
          </Chapter>
        </div>

        <section className="border-t border-border px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1600px]">
            <SectionLabel>Explore another project</SectionLabel>
            <Link
              to="/projects/$slug"
              params={{ slug: next.slug }}
              className="group mt-8 block"
            >
              <h2 className="display text-[clamp(2.25rem,6vw,5rem)]">
                <span className="rule-link">{next.title}</span>
              </h2>
              <p className="label mt-4 text-muted-foreground">
                {next.location} · {next.category} · {next.year}
              </p>
            </Link>
            <p className="label mt-12 text-muted-foreground">
              {projects.length} projects in the archive
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
