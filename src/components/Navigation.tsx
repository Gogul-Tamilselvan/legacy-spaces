import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { studio } from "@/data/studio";
import { cn } from "@/lib/utils";

const links = [
  { label: "About", hash: "designer" },
  { label: "Legacy", hash: "legacy" },
  { label: "Projects", to: "/projects" },
  { label: "Services", hash: "services" },
  { label: "Process", hash: "process" },
  { label: "Contact", hash: "contact" },
] as const;

export function Navigation({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = overHero && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,padding] duration-700",
          scrolled
            ? "border-b border-border/70 bg-background/85 py-4 backdrop-blur-md"
            : "border-b border-transparent py-7",
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link
            to="/"
            className={cn(
              "font-display text-xl leading-none tracking-tight transition-colors duration-500 md:text-2xl",
              light ? "text-on-ink" : "text-foreground",
            )}
          >
            {studio.short}
            <span className="label ml-3 hidden align-middle opacity-60 sm:inline">
              Interiors
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className={cn(
              "hidden items-center gap-9 lg:flex",
              light ? "text-on-ink" : "text-foreground",
            )}
          >
            {links.map((l) =>
              "to" in l ? (
                <Link
                  key={l.label}
                  to={l.to}
                  className="label rule-link transition-opacity hover:opacity-100"
                >
                  {l.label}
                </Link>
              ) : (
                <Link
                  key={l.label}
                  to="/"
                  hash={l.hash}
                  className="label rule-link transition-opacity hover:opacity-100"
                >
                  {l.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              hash="contact"
              className={cn(
                "label hidden border px-5 py-3 transition-colors duration-500 lg:inline-block",
                light
                  ? "border-on-ink/40 text-on-ink hover:bg-on-ink hover:text-ink"
                  : "border-foreground/30 text-foreground hover:bg-foreground hover:text-background",
              )}
            >
              Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={cn(
                "label flex items-center gap-3 lg:hidden",
                light ? "text-on-ink" : "text-foreground",
              )}
            >
              Menu
              <span aria-hidden className="flex w-6 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial overlay menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-ink text-on-ink transition-opacity duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 pb-12 pt-7">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl">{studio.short}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="label"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-auto flex flex-col gap-1">
            {links.map((l, i) =>
              "to" in l ? (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="display border-b border-on-ink/15 py-4 text-5xl"
                >
                  <span className="label mr-4 align-super text-on-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.label}
                </Link>
              ) : (
                <Link
                  key={l.label}
                  to="/"
                  hash={l.hash}
                  onClick={() => setOpen(false)}
                  className="display border-b border-on-ink/15 py-4 text-5xl"
                >
                  <span className="label mr-4 align-super text-on-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.label}
                </Link>
              ),
            )}
          </nav>

          <div className="mt-10 flex flex-col gap-2 text-on-ink-muted">
            <a href={`tel:${studio.contact.phone}`} className="label">
              {studio.contact.phone}
            </a>
            <a href={`mailto:${studio.contact.email}`} className="label">
              {studio.contact.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
