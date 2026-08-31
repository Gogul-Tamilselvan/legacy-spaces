import { Link } from "@tanstack/react-router";
import { studio } from "@/data/studio";

export function Footer() {
  return (
    <footer className="border-t border-on-ink/15 bg-ink px-6 py-14 text-on-ink md:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-3xl leading-none">{studio.name}</p>
          <p className="mt-4 text-sm leading-relaxed text-on-ink-muted">
            Interiors composed around light, material and the way people actually live.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/projects" className="label rule-link">
            Projects
          </Link>
          <Link to="/about" className="label rule-link">
            About
          </Link>
          <Link to="/services" className="label rule-link">
            Services
          </Link>
          <Link to="/process" className="label rule-link">
            Process
          </Link>
          <Link to="/contact" className="label rule-link">
            Contact
          </Link>
          <a
            href={studio.contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="label rule-link"
          >
            Instagram
          </a>
        </nav>

        <div className="text-sm text-on-ink-muted">
          <a href={`tel:${studio.contact.phone}`} className="block rule-link">
            {studio.contact.phone}
          </a>
          <a href={`mailto:${studio.contact.email}`} className="mt-1 block rule-link">
            {studio.contact.email}
          </a>
        </div>
      </div>

      <p className="label mx-auto mt-14 max-w-[1600px] text-on-ink-muted">
        © {new Date().getFullYear()} {studio.name}
      </p>
    </footer>
  );
}
