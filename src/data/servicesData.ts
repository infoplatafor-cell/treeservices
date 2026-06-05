import { ServiceItem, TreeSizeOption, ProximityRiskOption } from "../types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "tala",
    title: "Controlled Tree Removal & Rigging",
    shortDescription: "Complete and safe removal of trees of any size by section cutting or heavy crane assistance.",
    longDescription: "Our flagship service. Specially designed for trees in critical positions: near roofs, active power lines, or suffering from internal structural decay. We use advanced high-altitude climbing, state-of-the-art rigging techniques, and section-by-section lowering to ensure zero impact on your property. Includes ground-level cutting and optional branch chipping.",
    iconName: "Trees",
    basePrice: 180,
    priceUnit: "tree",
    duration: "4 - 8 hours",
    benefits: [
      "Certified arborist crew backed by comprehensive liability insurance.",
      "Professional high-friction rigging line setups for congested suburbs.",
      "Guaranteed structural safety for adjacent buildings and gardens.",
      "Complete site cleanup and leaf blowing included."
    ]
  },
  {
    id: "poda",
    title: "Precision Crown Reduction & Pruning",
    shortDescription: "Shedding of dead wood, light thinning, and structural crown reduction to prevent branch failures.",
    longDescription: "Preserve the long-term health of your trees and protect your property. Sanitation pruning gets rid of dead or diseased wood hosting local pests. Crown reduction decreases structural load and leverages wind resistance during severe storms. Performed according to strict biological guidelines to ensure optimal wound healing.",
    iconName: "Scissors",
    basePrice: 110,
    priceUnit: "tree",
    duration: "2 - 5 hours",
    benefits: [
      "Promotes balanced and vigorous growth in upcoming seasons.",
      "Improves sunlight penetration for understory lawns and shrubs.",
      "Minimizes liability risks of falling branches onto cars or paths.",
      "Organic wound sealers applied on large-caliber cuts."
    ]
  },
  {
    id: "destoconado",
    title: "Stump Grinding & Root Clean-Out",
    shortDescription: "Mechanical removal of stumps and main roots below grade to reclaim your landscape.",
    longDescription: "A tree removal project isn't truly done if the stump is left behind. Our heavy-duty stump grinder mulches the woody base and underground roots up to 12 inches below ground level. This prevents termite infestations, stops annoying root sprout regrowth, and leaves you with fertile, level ground ready for new sod or planting.",
    iconName: "Activity",
    basePrice: 95,
    priceUnit: "stump",
    duration: "1 - 3 hours",
    benefits: [
      "Compact tracked grinders that fit through standard garden gates.",
      "Absolute termination of future root shoots and sprouts.",
      "Prevents colonies of carpenter ants and subterranean wood pests.",
      "The generated wood chips make excellent organic garden mulch."
    ]
  },
  {
    id: "emergencia",
    title: "Emergency Storm Response (24/7)",
    shortDescription: "Rapid response dispatch for fallen trees or fractured limbs hanging over high-risk areas.",
    longDescription: "Severe windstorms and sudden gusts can easily dismantle even healthy-looking trees. We maintain a dedicated, fully equipped emergency crew ready to secure your premises, outline hazard boundaries, and cleanly clear heavy trunks blocking driveway pathways or touching structural roofs.",
    iconName: "ShieldAlert",
    basePrice: 250,
    priceUnit: "dispatch",
    duration: "Immediate",
    benefits: [
      "Top priority response with our specialized 24/7 storm team.",
      "Technical assistance and itemized photo reports for home insurance.",
      "Emergency high-altitude safety cuts and temporary tree bracing.",
      "Heavy winch machinery to reopen driveways and roadways quickly."
    ]
  },
  {
    id: "fitosanitario",
    title: "Eco-Phytosanitary Assessment & Plant Care",
    shortDescription: "Professional arborist evaluations for pest control, fungi outbreaks, and growth deficiencies.",
    longDescription: "Is your tree losing leaves early, leaking pitch/sap, or showing weird fungal brackets on the trunk? An in-person consultation by our specialists will diagnose issues such as bark beetles, oak wilt, or blight. We formulate custom soil nutrition, tree micro-injections (trunk endoterapy), and biological control programs.",
    iconName: "HeartPulse",
    basePrice: 85,
    priceUnit: "consultation",
    duration: "1 - 2 hours",
    benefits: [
      "Detailed written health and structural hazard assessment reports.",
      "Zero-overspray trunk micro-injections (safe for pets and kids).",
      "Arboricultural compliance reports for city permit requests.",
      "Early detection of deadly decay and vascular wilt diseases."
    ]
  }
];

export const TREE_SIZE_OPTIONS: TreeSizeOption[] = [
  {
    id: "small",
    label: "Shrub / Small Tree",
    heightRange: "Under 15 feet tall (e.g., lemon tree, young maple, dwarf palms)",
    multiplier: 1.0,
    baseCost: 150
  },
  {
    id: "medium",
    label: "Medium Tree",
    heightRange: "15 to 40 feet tall (e.g., mature crepe myrtle, olive, young oak)",
    multiplier: 2.2,
    baseCost: 150
  },
  {
    id: "large",
    label: "Large Tree",
    heightRange: "40 to 75 feet tall (e.g., cedar, pine, mature oak, hickory)",
    multiplier: 4.5,
    baseCost: 150
  },
  {
    id: "colossal",
    label: "Heritage / Monumental Tree",
    heightRange: "Over 75 feet tall (e.g., colossal redwood, historic live oak)",
    multiplier: 8.0,
    baseCost: 150
  }
];

export const PROXIMITY_RISK_OPTIONS: ProximityRiskOption[] = [
  {
    id: "none",
    label: "Open & Clear Layout",
    description: "Tree situated in an open field or spacious lawn with absolutely no adjacent hazards.",
    flatFee: 0
  },
  {
    id: "low",
    label: "Near Fence, Deck or Shed",
    description: "Minor difficulty. Requires basic single directional rope-guiding for caution.",
    flatFee: 85
  },
  {
    id: "medium",
    label: "Adjacent to Houses, Roofs or Pool",
    description: "High hazard. Demands step-by-step branch lowering (rigging) to eliminate ground impacts.",
    flatFee: 195
  },
  {
    id: "high",
    label: "Overhead Active Power Lines",
    description: "Critical hazard. Demands safety line coordinates, insulated equipment, and absolute precision.",
    flatFee: 350
  }
];
