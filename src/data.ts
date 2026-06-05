/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Project, Testimonial, FAQItem } from "./types";

export const SERVICES: Service[] = [
  {
    id: "building-extensions",
    title: "Building & Home Extensions",
    description: "We handle structural brickwork, home expansions, boundary walls, and brand-new builds with structural precision and durability.",
    iconName: "Hammer",
    details: [
      "Double & single-story home extensions",
      "Structural brickwork & concrete foundation pouring",
      "Boundary wall construction & steel reinforcing",
      "Outbuildings, garages, and entertainment lapa designs",
      "Council approval drawing alignment & engineering sign-off support"
    ],
    basePricePerUnit: 10500, // ZAR per sqm
    unitLabel: "sqm"
  },
  {
    id: "plastering",
    title: "Professional Plastering",
    description: "Smooth, clean interior and exterior plaster finishes that prepare your home for a long-lasting, flawless paint job.",
    iconName: "Paintbrush", // Handled inside UI
    details: [
      "Interior wall skim plastering for ultra-smooth finish",
      "Exterior roughcast and smooth plaster rendersing",
      "Plaster patching, crack repair & surface leveling",
      "Screed flooring preparations",
      "Decorative cladding preparation"
    ],
    basePricePerUnit: 180, // ZAR per sqm
    unitLabel: "sqm"
  },
  {
    id: "plumbing",
    title: "Plumbing Services",
    description: "Reliable plumbing installations, high-pressure leak repairs, pipe replacements, and luxury bathroom upgrades.",
    iconName: "Droplet",
    details: [
      "Complete bathroom & kitchen plumbing installation",
      "Geyser installations, replacements & pressure valves",
      "Leak detection & emergency pipe repair",
      "Sewer and water mains connections",
      "Water storage tank (JoJo) and pump integrations"
    ],
    basePricePerUnit: 4500, // ZAR average per point
    unitLabel: "installation point"
  },
  {
    id: "waterproofing",
    title: "Waterproofing Solutions",
    description: "Advanced waterproofing for flat roofs, concrete slabs, balconies, ceilings, and foundations to prevent dampness and leaks.",
    iconName: "ShieldCheck",
    details: [
      "Torch-on membrane installations for flat roofs",
      "Acrylic waterproofing systems for corrugated iron",
      "Parapet wall waterproofing & sealing",
      "Rising damp treatments & subsoil foundation drainage",
      "Ceiling restoration post-water damage"
    ],
    basePricePerUnit: 220, // ZAR per sqm
    unitLabel: "sqm"
  },
  {
    id: "painting-finishing",
    title: "Painting & Finishing",
    description: "High-quality, eye-pleasing interior and exterior painting that enhances and protects your property from harsh South African weather.",
    iconName: "Sparkles", // Handled inside UI
    details: [
      "Premium weather-resistant exterior painting",
      "Frictionless interior wall & ceiling painting",
      "Structural wood varnishing and roof spray-painting",
      "Full wall prep, pressure washing & fungal wash treatment",
      "Precision trim, doors, and window frame detailing"
    ],
    basePricePerUnit: 120, // ZAR per sqm
    unitLabel: "sqm"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Modern Home Extension",
    category: "Building",
    description: "A 120sqm double-story brick extension including foundation, structural beams, and complete brickwork matching the original villa architecture flawlessly.",
    afterImage: "/src/assets/images/tyramo_brickwork_extension_1780600289719.png", // Generated extension image
    location: "Ruimsig, Roodepoort",
    year: "2025"
  },
  {
    id: "project-2",
    title: "Luxury Bathroom Transformation",
    category: "Renovations",
    description: "High-end modernization featuring marble tiles, walk-in double shower, matte black plumbing lines, and beautiful automated backlit mirrors.",
    afterImage: "/src/assets/images/tyramo_renovation_bathroom_1780600274296.png", // Generated bathroom image
    location: "Constantia Kloof, Roodepoort",
    year: "2025"
  },
  {
    id: "project-3",
    title: "Modern Boundary Wall Build",
    category: "Building",
    description: "Heavy-duty 2.4m security boundary wall with concrete columns and integrated modern anti-climb steel panel accents.",
    afterImage: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800", // Modern architectural concrete
    location: "Helderkruin, Roodepoort",
    year: "2024"
  },
  {
    id: "project-4",
    title: "Commercial Roof Waterproofing",
    category: "Waterproofing",
    description: "Full strip-off and application of premium torch-on membrane on a leaky multi-level flat concrete slab.",
    afterImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800", // Roofing work
    location: "Wilgeheuwel, Roodepoort",
    year: "2025"
  },
  {
    id: "project-5",
    title: "Exterior House Paint & Finish",
    category: "Painting",
    description: "Elite prep with pressure spray, damp sealing, crack filling, and high-build acrylic coatings designed to withstand severe Gauteng UV.",
    afterImage: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=800", // Painting / exterior house
    location: "Floracliffe, Roodepoort",
    year: "2024"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    author: "Hendrik van der Merwe",
    location: "Ruimsig, Roodepoort",
    rating: 5,
    quote: "Tyramo Projects built our double garage and home gym extension. Their communication was impeccable, the bricklaying was perfectly straight, and they finished exactly on schedule. A rare level of professionalism in SA construction.",
    projectType: "Home Extension & Brickwork"
  },
  {
    id: "t2",
    author: "Zanele Ndlovu",
    location: "Constantia Kloof, Roodepoort",
    rating: 5,
    quote: "We renovated our master bathroom and converted our kitchen to open-plan. The team managed everything: structural support beams, high-end tiling, and complex plumbing relocations. Highly recommended!",
    projectType: "Bathroom & Structural Renovation"
  },
  {
    id: "t3",
    author: "Sean Thompson",
    location: "Helderkruin, Roodepoort",
    rating: 5,
    quote: "Plagued by damp ceiling leaks for three winters. Tyramo Projects diagnosed the source, applied a permanent torch-on waterproofing membrane, and replastered and painted the damaged interior. Not a single leak since.",
    projectType: "Roof Waterproofing & Restoration"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you offer free on-site inspections for quotes?",
    answer: "Yes, we provide complementary on-site assessments for complete renovations and structural works in Roodepoort and neighboring Gauteng areas. We measure up, discuss material options, and deliver an detailed, obligation-free quote."
  },
  {
    question: "Is Tyramo Projects fully insured and registered?",
    answer: "Yes, Tyramo Projects is a registered building contractor. We carry comprehensive public liability insurance to shield your property during construction, giving you absolute peace of mind."
  },
  {
    question: "How do you manage construction timelines and weather delays?",
    answer: "Every project gets a dedicated Project Supervisor. We provide a detailed project schedule from day one. Though Gauteng summer afternoon downpours can occasionally disrupt outdoor work, our crews adjust shifts to ensure milestone deadlines are consistently met."
  },
  {
    question: "Can you assist with building drawing submissions and engineering sign-offs?",
    answer: "Absolutely. For structural expansions or extensions, we work closely with local structural engineers and architects to ensure all brickwork, concrete slab casting, and load-bearing columns are signed off in compliance with SANS 10400 building regulations."
  }
];
