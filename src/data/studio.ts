export const studio = {
  name: "Aadesh Interiors",
  short: "Aadesh",
  designer: {
    name: "Aadesh",
    role: "Interior Designer",
    line: "Designing spaces with intention.",
  },
  founder: {
    // PLACEHOLDER — replace with the founder's real name.
    name: "R. Kumaravel",
    role: "Founder · Principal",
    years: "30+ years in practice",
  },
  contact: {
    // PLACEHOLDER contact details — replace with the studio's real details.
    phone: "+91 00000 00000",
    email: "studio@aadeshinteriors.com",
    address: "Studio address, Chennai, India",
    instagram: "@aadeshinteriors",
    instagramUrl: "https://instagram.com/",
    whatsapp: "https://wa.me/910000000000",
    maps: "https://maps.google.com/",
  },
  /** PLACEHOLDER figures — replace with verified numbers before publishing. */
  figures: [
    { value: 30, suffix: "+", label: "Years of practice" },
    { value: 180, suffix: "+", label: "Completed spaces" },
    { value: 120, suffix: "", label: "Residential projects" },
    { value: 40, suffix: "", label: "Commercial projects" },
  ],
  services: [
    "Residential Interior Design",
    "Luxury Homes & Villas",
    "Apartments",
    "Commercial Interiors",
    "Office Design",
    "Space Planning",
    "3D Visualization",
    "Furniture & Material Selection",
    "Turnkey Solutions",
    "Project Management",
  ],
  process: [
    {
      no: "01",
      title: "Consultation",
      body: "Understanding the client, the site and the way the space must work.",
    },
    {
      no: "02",
      title: "Concept",
      body: "Defining a design direction — material, light, proportion, mood.",
    },
    {
      no: "03",
      title: "Design Development",
      body: "Layouts, materials, colour, furniture and every joinery detail.",
    },
    {
      no: "04",
      title: "3D Visualization",
      body: "Experiencing the space fully before a single wall is built.",
    },
    {
      no: "05",
      title: "Execution",
      body: "Site coordination, craftsmanship and uncompromising supervision.",
    },
    {
      no: "06",
      title: "Final Reveal",
      body: "Handing over a completed environment, styled and ready to live in.",
    },
  ],
  testimonials: [
    {
      quote:
        "The space feels completely personal to us. Every detail was considered long before we knew to ask for it.",
      name: "Private client",
      project: "The House of Quiet Light",
    },
    {
      quote:
        "They read the site before they drew anything. The result is a home that belongs exactly where it stands.",
      name: "Private client",
      project: "Stone Court Villa",
    },
    {
      quote:
        "Two generations in one room — the experience of one and the eye of the other. That is rare.",
      name: "Commercial client",
      project: "The Atelier Offices",
    },
  ],
} as const;
