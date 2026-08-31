import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { studio } from "@/data/studio";
import { cn } from "@/lib/utils";

const links = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Process", to: "/process" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navigation({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll + close on Escape while open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const light = overHero && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 transition-[background-color,backdrop-filter,border-color,padding] duration-700",
          open ? "z-[70]" : "z-50",
          scrolled && !open
            ? "border-b border-border/70 bg-background/85 py-4 backdrop-blur-md"
            : "border-b border-transparent py-7",
          open && "py-4",
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link
            to="/"
            className={cn(
              "font-display text-xl leading-none tracking-tight transition-colors duration-500 md:text-2xl",
              light || open ? "text-on-ink" : "text-foreground",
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
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="label rule-link transition-opacity hover:opacity-100"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              to="/contact"
              className={cn(
                "label hidden border px-5 py-3 transition-colors duration-500 lg:inline-block",
                light
                  ? "border-on-ink/40 text-on-ink hover:bg-on-ink hover:text-ink"
                  : "border-foreground/30 text-foreground hover:bg-foreground hover:text-background",
              )}
            >
              Start a Project
            </Link>

            {/* Hamburger — morphs into an X while the menu is open */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={cn(
                "label relative z-[70] -mr-3 flex min-h-11 min-w-11 items-center justify-end gap-3 p-3 lg:hidden",
                open ? "text-on-ink" : light ? "text-on-ink" : "text-foreground",
              )}
            >
              <span
                className={cn(
                  "transition-opacity duration-300",
                  open ? "opacity-0" : "opacity-100",
                )}
              >
                Menu
              </span>
              <span
                aria-hidden
                className="relative flex h-3 w-6 flex-col justify-between"
              >
                <span
                  className={cn(
                    "h-px w-full origin-center bg-current transition-transform duration-500",
                    open && "translate-y-[5.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "h-px w-full origin-center bg-current transition-transform duration-500",
                    open && "-translate-y-[5.5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial overlay menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-ink text-on-ink transition-[opacity,visibility] duration-500 lg:hidden",
          open
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 pb-12 pt-24">
          <nav aria-label="Mobile" className="mt-auto flex flex-col gap-1">
            {links.map((l, i) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "display border-b border-on-ink/15 py-4 text-5xl transition-all duration-700",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0",
                )}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              >
                <span className="label mr-4 align-super text-on-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {l.label}
              </Link>
            ))}
          </nav>

          <div
            className={cn(
              "mt-10 flex flex-col gap-2 text-on-ink-muted transition-all duration-700",
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            style={{ transitionDelay: open ? "520ms" : "0ms" }}
          >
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
