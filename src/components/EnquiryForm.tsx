import { useState } from "react";

const fields = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "location", label: "Location", type: "text", required: false },
] as const;

const projectTypes = [
  "Private residence",
  "Villa",
  "Apartment",
  "Commercial",
  "Office",
  "Hospitality",
  "Custom interiors",
];

const budgets = ["Under ₹25L", "₹25L – ₹75L", "₹75L – ₹1.5Cr", "Above ₹1.5Cr", "To be discussed"];

/** Enquiry form on an ink (dark) surface — used by the /contact page. */
export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">
        Thank you — we'll be in touch within two working days.
      </p>
    );
  }

  const line =
    "mt-3 w-full border-0 border-b border-on-ink/25 bg-transparent pb-3 text-base text-on-ink outline-none transition-colors focus:border-bronze";

  return (
    <form
      className="grid gap-x-10 gap-y-9 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {fields.map((f) => (
        <label key={f.name} className="block">
          <span className="label text-on-ink-muted">{f.label}</span>
          <input name={f.name} type={f.type} required={f.required} className={line} />
        </label>
      ))}

      <label className="block">
        <span className="label text-on-ink-muted">Project type</span>
        <select name="projectType" required defaultValue="" className={line}>
          <option value="" disabled>
            Select
          </option>
          {projectTypes.map((t) => (
            <option key={t} className="text-ink">
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="label text-on-ink-muted">Budget range</span>
        <select name="budget" defaultValue="" className={line}>
          <option value="" disabled>
            Select
          </option>
          {budgets.map((b) => (
            <option key={b} className="text-ink">
              {b}
            </option>
          ))}
        </select>
      </label>

      <label className="block sm:col-span-2">
        <span className="label text-on-ink-muted">Tell us about the space</span>
        <textarea name="message" rows={3} className={`${line} resize-none`} />
      </label>

      <button
        type="submit"
        className="label mt-4 justify-self-start border border-on-ink/40 px-8 py-4 text-on-ink transition-colors duration-500 hover:bg-on-ink hover:text-ink sm:col-span-2"
      >
        Send enquiry
      </button>
    </form>
  );
}
