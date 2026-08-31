import quietLight from "@/assets/project-quiet-light.jpg";
import stoneCourt from "@/assets/project-stone-court.jpg";
import cityApartment from "@/assets/project-city-apartment.jpg";
import atelier from "@/assets/project-atelier.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import craftKitchen from "@/assets/project-craft-kitchen.jpg";
import detailMaterials from "@/assets/detail-materials.jpg";
import detailStair from "@/assets/detail-stair.jpg";
import detailBath from "@/assets/detail-bath.jpg";
import detailSite from "@/assets/detail-site.jpg";
import philosophyLight from "@/assets/philosophy-light.jpg";

export const categories = [
  "All",
  "Residential",
  "Villas",
  "Apartments",
  "Commercial",
  "Offices",
  "Hospitality",
  "Custom Interiors",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  index: string;
  title: string;
  location: string;
  category: Exclude<Category, "All">;
  year: string;
  area: string;
  scope: string;
  concept: string;
  idea: string;
  planning: string;
  execution: string;
  services: string[];
  materials: string[];
  heroImage: string;
  gallery: { src: string; alt: string }[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "the-house-of-quiet-light",
    index: "01",
    title: "The House of Quiet Light",
    location: "Chennai, India",
    category: "Residential",
    year: "2024",
    area: "4,200 sq ft",
    scope: "Full interior design and turnkey execution",
    concept:
      "A house organised around the movement of daylight. Oak panelling absorbs the morning; limestone returns it in the evening. Nothing is decorated — everything is composed.",
    idea: "A family of four wanted a home that felt calm without feeling empty, in a plot that received harsh west light for half the day.",
    planning:
      "Living volumes were pulled to the north edge and layered behind sheer linen, so circulation always runs along light rather than across it.",
    execution:
      "Joinery was made off-site in a single oak batch to keep grain continuous across eleven metres of wall.",
    services: ["Space planning", "Joinery design", "Material selection", "Turnkey execution"],
    materials: ["Smoked oak", "Honed limestone", "Lime plaster", "Natural linen"],
    heroImage: quietLight,
    gallery: [
      { src: detailStair, alt: "Plaster staircase detail in raking daylight" },
      { src: detailMaterials, alt: "Material palette of oak, stone, bronze and linen" },
      { src: philosophyLight, alt: "Light falling across a plaster wall and timber bench" },
    ],
    featured: true,
  },
  {
    slug: "stone-court-villa",
    index: "02",
    title: "Stone Court Villa",
    location: "Coimbatore, India",
    category: "Villas",
    year: "2023",
    area: "7,800 sq ft",
    scope: "Interior architecture and landscape interface",
    concept:
      "A double-height courtyard cut through the plan, its walls left in rough local stone so the house registers weather, shadow and season.",
    idea: "The clients asked for a villa that felt cool and shaded without relying on mechanical cooling for most of the year.",
    planning:
      "Rooms wrap a central court; every threshold crosses from shade into light, giving the plan a rhythm you feel before you read it.",
    execution:
      "Stone was dressed on site by a single team of masons over four months to keep the coursing consistent.",
    services: ["Interior architecture", "Stone detailing", "Lighting design", "Project management"],
    materials: ["Local dressed stone", "Board-formed concrete", "Teak", "Cotton"],
    heroImage: stoneCourt,
    gallery: [
      { src: detailBath, alt: "Stone basin and bronze tap detail" },
      { src: detailSite, alt: "Villa interior during execution" },
    ],
    featured: true,
  },
  {
    slug: "the-vertical-calm",
    index: "03",
    title: "The Vertical Calm",
    location: "Bengaluru, India",
    category: "Apartments",
    year: "2024",
    area: "2,400 sq ft",
    scope: "Full interior design",
    concept:
      "A high-floor apartment reduced to two materials — walnut and warm plaster — so the city outside becomes the only pattern in the room.",
    idea: "A compact plan with a spectacular outlook that the original layout turned its back on.",
    planning:
      "Service functions were pushed into a single walnut spine, releasing the entire window edge for living.",
    execution: "Joinery was installed as pre-finished modules to keep site work to eleven days.",
    services: ["Space planning", "Joinery design", "Styling"],
    materials: ["Walnut", "Warm plaster", "Blackened steel", "Wool"],
    heroImage: cityApartment,
    gallery: [{ src: detailMaterials, alt: "Walnut, plaster and bronze samples" }],
    featured: false,
  },
  {
    slug: "the-atelier-offices",
    index: "04",
    title: "The Atelier Offices",
    location: "Chennai, India",
    category: "Offices",
    year: "2023",
    area: "3,100 sq ft",
    scope: "Workplace interior design",
    concept:
      "One long solid table as the centre of gravity of an entire practice — everything else is shelf, wall and light.",
    idea: "A studio of eighteen people that needed to feel like a workshop, not a floorplate.",
    planning: "A single open volume with acoustic pockets rather than cellular rooms.",
    execution: "The table was fabricated in three sections and joined in place.",
    services: ["Workplace planning", "Custom furniture", "Lighting design"],
    materials: ["Solid oak", "Blackened steel", "Polished concrete"],
    heroImage: atelier,
    gallery: [{ src: detailSite, alt: "Workplace fit-out in progress" }],
    featured: false,
  },
  {
    slug: "the-long-veranda",
    index: "05",
    title: "The Long Veranda",
    location: "Pondicherry, India",
    category: "Hospitality",
    year: "2022",
    area: "11,000 sq ft",
    scope: "Public areas and guest rooms",
    concept:
      "Dark plaster walls hold pooled, low light so a stone reception monolith reads as the single bright object in the room.",
    idea: "A boutique property that wanted arrival to feel like entering a private house.",
    planning: "The lobby was re-planned as a sequence of three rooms rather than one hall.",
    execution: "All lighting was mocked up on site at night before final fixing.",
    services: ["Hospitality interiors", "FF&E", "Lighting design", "Turnkey execution"],
    materials: ["Travertine", "Charcoal plaster", "Antique bronze", "Raw silk"],
    heroImage: hospitality,
    gallery: [{ src: detailBath, alt: "Guest bathroom stone detail" }],
    featured: true,
  },
  {
    slug: "the-craft-kitchen",
    index: "06",
    title: "The Craft Kitchen",
    location: "Chennai, India",
    category: "Custom Interiors",
    year: "2025",
    area: "620 sq ft",
    scope: "Bespoke joinery and material design",
    concept:
      "Fluted oak, a honed stone island and brushed bronze hardware — a room built entirely out of things you want to touch.",
    idea: "A serious home cook wanted a kitchen with no visible appliances and no wasted reach.",
    planning: "Work triangle tightened to under three metres; every tall unit within one step.",
    execution: "Fluting was cut from a single log to keep tone consistent across all doors.",
    services: ["Bespoke joinery", "Material selection", "Detailing"],
    materials: ["Fluted oak", "Honed stone", "Brushed bronze"],
    heroImage: craftKitchen,
    gallery: [{ src: detailMaterials, alt: "Kitchen material samples" }],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length]!;
}
