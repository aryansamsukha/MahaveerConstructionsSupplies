import bridge from "@/assets/bridge.webp.asset.json";
import waterproofing from "@/assets/waterproofing.webp.asset.json";
import flooring from "@/assets/flooring.webp.asset.json";
import insulation from "@/assets/insulation.webp.asset.json";
import repair from "@/assets/repair.webp.asset.json";
import roads from "@/assets/roads.webp.asset.json";
import building from "@/assets/building.webp.asset.json";

const ASSET_CDN_BASE = "https://b197e798-7ef2-44e4-a675-cab091dbf8ba.lovableproject.com";

function resolveAssetUrl(url: string) {
  return url.startsWith("/") ? `${ASSET_CDN_BASE}${url}` : url;
}

export const images = {
  bridge: resolveAssetUrl(bridge.url),
  waterproofing: resolveAssetUrl(waterproofing.url),
  flooring: resolveAssetUrl(flooring.url),
  insulation: resolveAssetUrl(insulation.url),
  repair: resolveAssetUrl(repair.url),
  roads: resolveAssetUrl(roads.url),
  building: resolveAssetUrl(building.url),
};
export const contact = {
  owner: "Mayank Bhandari",
  company: "Mahaveer Constructions & Suppliers",
  phone: "+91 97824 99222",
  phoneHref: "tel:+919782499222",
  secondaryPhone: "+91 97841 98231",
  secondaryPhoneHref: "tel:+919784198231",
  whatsapp: "919782499222",
  email: "mahaveerconstructionssuppliers@gmail.com",
  address: "M.P. Enclave, Opp. Government School, Gadhmagri, Shobhagpura, Udaipur (Raj.) 313001",
};
export const categories = [
  "Waterproofing",
  "Flooring",
  "Insulation",
  "Concrete & Repair",
  "Road & Civil",
] as const;
export type Product = {
  slug: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
  applications: string[];
};
export const products: Product[] = [
  {
    slug: "waterproofing-membranes",
    name: "Waterproofing membranes",
    category: "Waterproofing",
    image: images.waterproofing,
    description:
      "Membrane systems for managing water ingress in roofs, foundations and below-ground structures.",
    features: [
      "Surface protection systems",
      "Sheet-based waterproofing options",
      "Selection tailored to the substrate",
    ],
    applications: ["Roof terraces", "Basements and foundations", "Retaining structures"],
  },
  {
    slug: "protective-floor-coatings",
    name: "Protective floor coatings",
    category: "Flooring",
    image: images.flooring,
    description:
      "Floor coating systems for functional, durable surfaces in commercial and industrial environments.",
    features: [
      "Industrial surface protection",
      "Finish options to suit the application",
      "Substrate preparation guidance",
    ],
    applications: ["Warehouses", "Manufacturing facilities", "Commercial interiors"],
  },
  {
    slug: "thermal-insulation-boards",
    name: "Thermal insulation boards",
    category: "Insulation",
    image: images.insulation,
    description:
      "Rigid insulation solutions for thermal management across building envelopes and roof systems.",
    features: [
      "Board-based insulation options",
      "Building-envelope applications",
      "Project-specific material selection",
    ],
    applications: ["Roof assemblies", "External walls", "Commercial buildings"],
  },
  {
    slug: "concrete-repair-mortars",
    name: "Concrete repair mortars",
    category: "Concrete & Repair",
    image: images.repair,
    description:
      "Repair materials for restoring concrete surfaces and addressing localised deterioration.",
    features: [
      "Concrete restoration systems",
      "Compatible surface preparation",
      "Application-specific selection",
    ],
    applications: ["Concrete buildings", "Bridge structures", "Industrial maintenance"],
  },
  {
    slug: "concrete-treatment-systems",
    name: "Concrete treatment systems",
    category: "Concrete & Repair",
    image: images.building,
    description:
      "Construction-stage and protective treatment options for concrete in civil engineering works.",
    features: [
      "Concrete surface treatments",
      "Construction-stage material options",
      "Selection guided by project requirements",
    ],
    applications: ["Civil structures", "Commercial developments", "Infrastructure works"],
  },
  {
    slug: "road-joint-sealants",
    name: "Road & joint sealants",
    category: "Road & Civil",
    image: images.roads,
    description:
      "Joint sealing and surface protection materials for road and civil infrastructure applications.",
    features: [
      "Joint-management solutions",
      "Civil infrastructure applications",
      "Project-specific compatibility review",
    ],
    applications: ["Roads and highways", "Concrete pavements", "Infrastructure joints"],
  },
];
export type Solution = {
  slug: string;
  title: string;
  image: string;
  description: string;
  problem: string;
  benefits: string[];
  categories: string[];
};
export const solutions: Solution[] = [
  {
    slug: "waterproofing",
    title: "Waterproofing",
    image: images.waterproofing,
    description:
      "Protecting structures from the ground up. Material systems for roofs, basements and water-exposed concrete.",
    problem:
      "Water ingress can compromise finishes, accelerate deterioration and disrupt the use of a building. A suitable system starts with understanding the substrate and exposure.",
    benefits: [
      "A coordinated approach to water protection",
      "Materials selected for the structure",
      "Attention to junctions and critical details",
    ],
    categories: ["Waterproofing"],
  },
  {
    slug: "flooring",
    title: "Industrial flooring",
    image: images.flooring,
    description: "Purpose-led flooring systems for demanding industrial and commercial spaces.",
    problem:
      "Floor surfaces need to respond to traffic, maintenance requirements and the working environment. Preparation and system compatibility are essential.",
    benefits: [
      "Surface systems for the intended use",
      "A considered approach to finish and maintenance",
      "Coordinated preparation and material selection",
    ],
    categories: ["Flooring"],
  },
  {
    slug: "insulation",
    title: "Thermal insulation",
    image: images.insulation,
    description: "Material solutions that support thermal performance in the building envelope.",
    problem:
      "Heat transfer through roofs and walls affects comfort and energy use. Insulation selection should reflect the assembly and design requirements.",
    benefits: [
      "Building-envelope material options",
      "Support for thermal design objectives",
      "System compatibility consideration",
    ],
    categories: ["Insulation"],
  },
  {
    slug: "structural-repair",
    title: "Concrete & structural repair",
    image: images.repair,
    description:
      "Repair and protection materials for concrete structures throughout their service life.",
    problem:
      "Cracking, surface damage and deterioration require an assessment before a repair system can be selected. Structural work should follow qualified engineering advice.",
    benefits: [
      "Materials aligned with the repair scope",
      "Preparation and protection considered together",
      "Support for maintenance planning",
    ],
    categories: ["Concrete & Repair"],
  },
  {
    slug: "road-solutions",
    title: "Road & civil solutions",
    image: images.roads,
    description:
      "Construction materials for roads, bridges and the infrastructure connecting communities.",
    problem:
      "Civil structures face movement, exposure and regular use. Appropriate joint management and protective systems should be selected around the project specification.",
    benefits: [
      "Infrastructure-focused material selection",
      "Consideration of site conditions",
      "Coordinated civil engineering applications",
    ],
    categories: ["Road & Civil", "Concrete & Repair"],
  },
  {
    slug: "concrete-treatment",
    title: "Concrete treatment",
    image: images.building,
    description:
      "Construction-stage treatments and protective materials for concrete applications.",
    problem:
      "Concrete performance depends on more than the pour. Appropriate construction-stage treatments and protection help support the intended design.",
    benefits: [
      "Construction-stage material guidance",
      "Surface treatment options",
      "Project-led system selection",
    ],
    categories: ["Concrete & Repair"],
  },
];
export const industries = [
  {
    title: "Roads & highways",
    image: images.roads,
    description: "Materials for pavements, joints and the networks that keep communities moving.",
  },
  {
    title: "Bridges & structures",
    image: images.bridge,
    description:
      "Protection and repair solutions for exposed concrete and structural applications.",
  },
  {
    title: "Buildings & commercial",
    image: images.building,
    description: "Waterproofing, insulation and surface systems across the building lifecycle.",
  },
  {
    title: "Industrial projects",
    image: images.flooring,
    description: "Purpose-led materials for working environments and industrial facilities.",
  },
  {
    title: "Civil engineering",
    image: images.repair,
    description: "Application-focused supply for construction and infrastructure maintenance.",
  },
];
export type Brand = {
  slug: string;
  name: string;
  logo: string;
  specialty: string;
  description: string;
  categories: string[];
};
export const brands: Brand[] = [
  {
    slug: "fosroc",
    name: "Fosroc",
    logo: "/brands/fosroc.svg",
    specialty: "Constructive Solutions & Admixtures",
    description:
      "Global specialist in construction chemicals including concrete admixtures, waterproofing membranes, structural repair mortars, and industrial flooring.",
    categories: ["Waterproofing", "Concrete & Repair", "Flooring"],
  },
  {
    slug: "sika",
    name: "Sika",
    logo: "/brands/sika.png",
    specialty: "Bonding, Sealing & Structural Systems",
    description:
      "Swiss specialty chemical systems engineered for waterproofing, concrete protection, joint sealing, structural strengthening, and roof assemblies.",
    categories: ["Waterproofing", "Concrete & Repair", "Road & Civil"],
  },
  {
    slug: "dr-fixit",
    name: "Dr. Fixit",
    logo: "/brands/dr-fixit.png",
    specialty: "Waterproofing & Damp Protection",
    description:
      "Comprehensive waterproofing coatings, integral liquid compounds, crack fillers, and terrace protection systems from Pidilite.",
    categories: ["Waterproofing", "Concrete & Repair"],
  },
  {
    slug: "myk-arment",
    name: "MYK Arment",
    logo: "/brands/myk-arment.png",
    specialty: "Concrete Chemicals & Industrial Flooring",
    description:
      "German-engineered construction chemical range covering high-performance grouts, repair systems, epoxy flooring, and waterproofing.",
    categories: ["Flooring", "Concrete & Repair", "Waterproofing"],
  },
  {
    slug: "jk-tylo",
    name: "JK Tylo",
    logo: "/brands/jk-tylo.png",
    specialty: "Tile Adhesives & Polymer Grouts",
    description:
      "Polymer-modified tile adhesives, stone fixing mortars, and waterproof grouts from JK Cement for interior and exterior surfaces.",
    categories: ["Flooring", "Concrete & Repair"],
  },
  {
    slug: "roff",
    name: "Roff",
    logo: "/brands/roff.png",
    specialty: "Tile & Stone Fixing Solutions",
    description:
      "Specialized tile adhesives, epoxy grouts, stone sealers, and surface preparation systems engineered for durable installations.",
    categories: ["Flooring", "Waterproofing"],
  },
];
export const projects = [
  {
    slug: "highway-infrastructure",
    title: "Highway infrastructure",
    sector: "Roads & highways",
    image: images.roads,
    description:
      "An illustrative application of joint sealing, concrete treatment and protection systems in highway infrastructure.",
  },
  {
    slug: "commercial-development",
    title: "Commercial development",
    sector: "Buildings & commercial",
    image: images.building,
    description:
      "An illustrative application of waterproofing, insulation and concrete materials in a commercial development.",
  },
  {
    slug: "industrial-facility",
    title: "Industrial facility",
    sector: "Industrial projects",
    image: images.flooring,
    description:
      "An illustrative application of protective flooring and surface systems in an industrial facility.",
  },
];
export const supplyProofs = [
  {
    metric: "06+",
    label: "LEADING BRANDS",
    title: "Multi-brand sourcing under one roof",
    description:
      "Authorised supply across Fosroc, Sika, Dr. Fixit, MYK Arment, JK Tylo, and Roff for unified procurement.",
    image: images.building,
    alt: "Commercial building construction site supplied with multi-brand materials",
  },
  {
    metric: "BULK",
    label: "COMMERCIAL & INFRASTRUCTURE SCALE",
    title: "Built for large project volumes",
    description:
      "Consistent availability for residential towers, commercial complexes, warehouses, and highway civil packages.",
    image: images.bridge,
    alt: "Large-scale concrete bridge infrastructure project",
  },
  {
    metric: "PHASED",
    label: "PAN-PROJECT SCHEDULED DISPATCH",
    title: "Timed to your site schedule",
    description:
      "Stage-wise material dispatches coordinated with your foundation, waterproofing, structural repair, and flooring milestones.",
    image: images.roads,
    alt: "Highway and civil road construction site",
  },
  {
    metric: "1-ON-1",
    label: "TECHNICAL & APPLICATION SUPPORT",
    title: "Guidance from BOQ to application",
    description:
      "Product grade matching, manufacturer technical data sheets (TDS), and system compatibility support before dispatch.",
    image: images.repair,
    alt: "Engineer inspecting concrete repair and application",
  },
];
export type WorkPhoto = {
  id: string;
  src: string;
  title: string;
  category:
    | "Liquid Membrane"
    | "Terrace Waterproofing"
    | "Wet Area & Basement"
    | "Ponding Test & Geotextile";
  application: string;
};
export const workGallery: WorkPhoto[] = [
  {
    id: "liquid-membrane-trowel",
    src: "/work/liquid-membrane-trowel-application.jpg",
    title: "Seamless Polyurethane Liquid Membrane",
    category: "Liquid Membrane",
    application: "Trowel-applied elastomeric waterproofing membrane on prepared terrace slab.",
  },
  {
    id: "terrace-brush-1",
    src: "/work/terrace-brush-coat-1.jpg",
    title: "Cementitious Brush Coat (First Pass)",
    category: "Terrace Waterproofing",
    application: "Two-component polymer-modified cementitious slurry brushed onto roof slab.",
  },
  {
    id: "terrace-brush-2",
    src: "/work/terrace-brush-coat-2.jpg",
    title: "Cross-Coat Slurry Application",
    category: "Terrace Waterproofing",
    application: "Uniform second-coat waterproofing application for pinhole-free coverage.",
  },
  {
    id: "terrace-completed",
    src: "/work/terrace-completed-coat.jpg",
    title: "Finished Terrace Waterproofing & Coving",
    category: "Terrace Waterproofing",
    application: "Cured seamless terrace membrane with reinforced parapet wall skirting.",
  },
  {
    id: "geotextile-layer",
    src: "/work/geotextile-protection-layer.jpg",
    title: "Non-Woven Geotextile Protection Layer",
    category: "Ponding Test & Geotextile",
    application: "Protective separation geotextile fleece laid over waterproofed roof membrane.",
  },
  {
    id: "wet-area-sunken",
    src: "/work/wet-area-sunken-waterproofing.jpg",
    title: "Wet Area & Sunken Slab Waterproofing",
    category: "Wet Area & Basement",
    application: "Sunken toilet slab and dado wall waterproofing prior to screed and tiling.",
  },
  {
    id: "corridor-basement",
    src: "/work/corridor-basement-waterproofing.jpg",
    title: "Internal Corridor & Floor Waterproofing",
    category: "Wet Area & Basement",
    application: "Floor-to-skirting damp-proof treatment across multi-room interior corridor.",
  },
  {
    id: "commercial-ponding-1",
    src: "/work/commercial-roof-ponding-1.jpg",
    title: "Commercial Roof Plinth & Pipe Ponding Test",
    category: "Ponding Test & Geotextile",
    application: "Standing-water leak verification around rooftop service pipework and plinths.",
  },
  {
    id: "commercial-ponding-2",
    src: "/work/commercial-roof-ponding-2.jpg",
    title: "Bunded Terrace Water-Retention Test",
    category: "Ponding Test & Geotextile",
    application: "Compartmentalized roof bays tested under standing water for zero seepage.",
  },
  {
    id: "multi-bay-ponding",
    src: "/work/multi-bay-ponding-test.jpg",
    title: "Multi-Zone Terrace Ponding Verification",
    category: "Ponding Test & Geotextile",
    application: "Full-terrace bunding check confirming watertightness across large spans.",
  },
  {
    id: "terrace-ponding-inspection",
    src: "/work/terrace-ponding-inspection.jpg",
    title: "On-Site Ponding Quality Inspection",
    category: "Ponding Test & Geotextile",
    application: "Site inspection of water-filled test bays across completed roof waterproofing.",
  },
  {
    id: "parapet-curing-ponding",
    src: "/work/parapet-curing-ponding-test.jpg",
    title: "Parapet Coving & Curing Ponding Check",
    category: "Ponding Test & Geotextile",
    application: "Standing-water check along parapet junction and chamfered fillet.",
  },
  {
    id: "slab-ponding-verification",
    src: "/work/slab-ponding-verification.jpg",
    title: "Roof Slab Watertightness Verification",
    category: "Ponding Test & Geotextile",
    application: "Post-application ponding test verifying uniform membrane integrity.",
  },
  {
    id: "junction-ponding-check",
    src: "/work/junction-ponding-check.jpg",
    title: "Column & Wall Junction Ponding Check",
    category: "Ponding Test & Geotextile",
    application: "Critical column-to-slab and parapet junction tested under standing water.",
  },
  {
    id: "app-bituminous-sheet",
    src: "/work/app-bituminous-membrane-sheet.jpg",
    title: "APP Bituminous Waterproofing Membrane",
    category: "Liquid Membrane",
    application: "APP modified bituminous roll sheet positioned over primed terrace slab.",
  },
  {
    id: "app-torch-roof",
    src: "/work/app-torch-membrane-roof.jpg",
    title: "Torch-On Membrane Roof Installation",
    category: "Liquid Membrane",
    application: "Full-roof torch-applied APP membrane system across multi-level terrace.",
  },
  {
    id: "terrace-parapet-fillet",
    src: "/work/terrace-parapet-fillet-prep.jpg",
    title: "Terrace Slab & Parapet Fillet Preparation",
    category: "Terrace Waterproofing",
    application: "Waterproofed roof deck with chamfered parapet coving and edge sealing.",
  },
  {
    id: "sunken-slab-chipping",
    src: "/work/sunken-slab-surface-chipping.jpg",
    title: "Sunken Slab Mechanical Surface Prep",
    category: "Wet Area & Basement",
    application: "Removing laitance and loose concrete with rotary breaker prior to priming.",
  },
  {
    id: "pipe-sleeve-grouting",
    src: "/work/pipe-sleeve-grout-sealing.jpg",
    title: "Pipe Penetration & Core-Cut Sealing",
    category: "Wet Area & Basement",
    application: "Non-shrink grout and waterproof sealing around plumbing sleeve penetrations.",
  },
  {
    id: "wall-floor-coving",
    src: "/work/wall-floor-coving-mortar.jpg",
    title: "Polymer Mortar Wall-Floor Coving",
    category: "Wet Area & Basement",
    application: "Hand-finished polymer-modified mortar fillet along wall-floor junction.",
  },
  {
    id: "corner-skirting-coat",
    src: "/work/corner-skirting-brush-coat.jpg",
    title: "Corner & Skirting Waterproof Brush Coat",
    category: "Wet Area & Basement",
    application: "Detailed brush-applied slurry coat along internal wet-area wall junctions.",
  },
  {
    id: "dual-team-sunken",
    src: "/work/dual-team-sunken-coating.jpg",
    title: "Dual-Team Sunken Slab & Dado Coating",
    category: "Wet Area & Basement",
    application: "Simultaneous floor and wall-skirting waterproofing in sunken wet area.",
  },
  {
    id: "wet-area-partition",
    src: "/work/wet-area-partition-coat.jpg",
    title: "Wet-Area Partition & Floor Membrane",
    category: "Wet Area & Basement",
    application: "Cured grey waterproof membrane across partition walls and floor bays.",
  },
  {
    id: "multi-room-bay",
    src: "/work/multi-room-bay-waterproofing.jpg",
    title: "Multi-Room Wet Area Waterproofing",
    category: "Wet Area & Basement",
    application: "Interior wet-zone bays coated with hacked dado key for tile adhesion.",
  },
  {
    id: "corridor-crew",
    src: "/work/corridor-waterproofing-crew.jpg",
    title: "Corridor Floor & Skirting Application Crew",
    category: "Wet Area & Basement",
    application: "On-site team executing continuous corridor floor and skirting treatment.",
  },
  {
    id: "fleece-unrolling",
    src: "/work/fleece-reinforcement-unrolling.jpg",
    title: "Reinforcing Fleece Mesh Embedding",
    category: "Ponding Test & Geotextile",
    application: "Unrolling reinforcing fiber fleece into wet waterproof base coat.",
  },
  {
    id: "corridor-fleece",
    src: "/work/corridor-fleece-installation.jpg",
    title: "Corridor Protective Fleece Installation",
    category: "Ponding Test & Geotextile",
    application: "Two-person crew laying continuous protective fleece over corridor membrane.",
  },
];
export const faqs = [
  {
    question: "Can you supply bulk materials for large commercial or infrastructure projects?",
    answer:
      "Yes. We handle both commercial building volumes and large-scale civil infrastructure requirements, coordinating bulk quantities and phased dispatches aligned with your project schedule.",
  },
  {
    question: "Do you provide technical guidance, product selection, and technical data sheets (TDS)?",
    answer:
      "Yes. We assist engineers, contractors, and procurement teams with substrate-appropriate product selection, system compatibility checks, and manufacturer technical data sheets (TDS) before you finalize your order.",
  },
  {
    question: "Can we source multiple brands (Fosroc, Sika, Dr. Fixit, MYK Arment, JK Tylo, Roff) in a single order?",
    answer:
      "Yes. You can consolidate waterproofing, admixtures, repair mortars, tile adhesives, and industrial flooring systems across all six partner brands through a single point of contact.",
  },
  {
    question: "How do you manage phased deliveries and ongoing site replenishment?",
    answer:
      "Through dedicated account coordination, we align material dispatches to your construction stages—from foundation waterproofing and concrete treatment to final tile fixing and protective floor coatings.",
  },
  {
    question: "How can we share a BOQ or project requirement for a quotation?",
    answer:
      "Use our Contact or Product Enquiry form to prepare a structured WhatsApp enquiry or downloadable summary, or call us directly at +91 97824 99222 to discuss your BOQ.",
  },
];
export function filterProducts(query: string, category: string) {
  const term = query.trim().toLowerCase();
  return products.filter(
    (p) =>
      (category === "All products" || p.category === category) &&
      `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(term),
  );
}
export function whatsappUrl(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
