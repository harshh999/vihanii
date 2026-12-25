export type BagSelectionType =
  | "Type A / Type B"
  | "Type C"
  | "Container Bag"
  | "Ventilated Bag"
  | "Platen Bag";

export type BagConstruction =
  | "Circular Bag"
  | "U-Panel Bag"
  | "4-Panel Bag"
  | "Baffle Bag";

export type LiftingOption =
  | "Corner Loops"
  | "Cross Corner Loops"
  | "Bottom Running Loop"
  | "One Loop"
  | "Two Loop"
  | "Tunnel Loops (Sleeve Lift)";

export type FillingOption =
  | "Open Top"
  | "Duffle Top (Skirt Top)"
  | "Flap Top"
  | "Filling Spout"
  | "Filling Spout with Conical Top";

export type DischargeOption =
  | "Flat Bottom"
  | "Duffle Bottom"
  | "Discharge Spout"
  | "Discharge Spout with Flap Bottom"
  | "Discharge Spout with Conical Bottom";

export type SpecialFeature =
  | "Ventilated Bags"
  | "Conductive Bags"
  | "Container Bag"
  | "Platen Bags";

export type PrintingOption =
  | "One Side Logo"
  | "Two Side Logo"
  | "Unprinted";

export interface FibcSpecs {
  safeWorkingLoad: "500 kg" | "1000 kg" | "1250 kg" | "1500 kg" | "2000 kg" | "Custom";
  safetyFactor: "5:1" | "6:1" | "Custom";
  lengthCm: string;
  widthCm: string;
  heightCm: string;
  fabricGsm: string;
  fabricColour: "White" | "Blue" | "Black" | "Custom";
  customColourHex: string;
  lamination: "Laminated" | "Unlaminated";
  innerLiner: "Required" | "Not Required";
  printing: PrintingOption | null;
  uvStabilisation: "Required" | "Not Required";
  quantity: string;
  additionalInstructions: string;
}

export interface FibcConfiguration {
  bagSelection?: BagSelectionType | null;
  construction: BagConstruction | null;
  lifting: LiftingOption | null;
  filling: FillingOption | null;
  discharge: DischargeOption | null;
  specialFeature: SpecialFeature | null;
  containerSpouts: 1 | 2;
  specs: FibcSpecs;
}

export const DEFAULT_FIBC_CONFIG: FibcConfiguration = {
  bagSelection: null,
  construction: null,
  lifting: null,
  filling: null,
  discharge: null,
  specialFeature: null,
  containerSpouts: 2,
  specs: {
    safeWorkingLoad: "1000 kg",
    safetyFactor: "5:1",
    lengthCm: "90",
    widthCm: "90",
    heightCm: "110",
    fabricGsm: "160",
    fabricColour: "White",
    customColourHex: "#DCE4EA",
    lamination: "Unlaminated",
    innerLiner: "Not Required",
    printing: null,
    uvStabilisation: "Required",
    quantity: "1000",
    additionalInstructions: "",
  },
};

export const BAG_SELECTION_OPTIONS: {
  id: string;
  value: BagSelectionType;
  desc: string;
}[] = [
  {
    id: "type_a_type_b",
    value: "Type A / Type B",
    desc: "Normal FIBC Bag and Anti-Static Bag with all standard construction and customization options.",
  },
  {
    id: "type_c",
    value: "Type C",
    desc: "Conductive FIBC Bag with interwoven conductive surface and full customization options.",
  },
  {
    id: "container_bag",
    value: "Container Bag",
    desc: "Standard container bag with full right-side flap opening. Proceeds directly to Final Specifications.",
  },
  {
    id: "ventilated",
    value: "Ventilated Bag",
    desc: "FIBC bag with breathable vertical ventilation lines visible by default.",
  },
  {
    id: "platen",
    value: "Platen Bag",
    desc: "FIBC bag with length-oriented lifting straps for compressed industrial cargo.",
  },
];

export const STAGE_METADATA = [
  { id: 1, title: "Bag Selection", short: "Selection" },
  { id: 2, title: "Bag Construction", short: "Construction" },
  { id: 3, title: "Lifting Options", short: "Lifting" },
  { id: 4, title: "Filling Options", short: "Filling" },
  { id: 5, title: "Discharge Options", short: "Discharge" },
  { id: 6, title: "Technical Specifications", short: "Specs" },
] as const;

export const CONSTRUCTION_OPTIONS: { value: BagConstruction; desc: string }[] = [
  {
    value: "Circular Bag",
    desc: "Seamless tubular woven cylindrical body with no vertical side seams, ideal for fine powders.",
  },
  {
    value: "U-Panel Bag",
    desc: "One continuous U-shaped fabric sheet forming the bottom and two opposing walls, joined by two separate side panels.",
  },
  {
    value: "4-Panel Bag",
    desc: "Four separate vertical fabric panels joined at all four corner seams with a separate bottom panel.",
  },
  {
    value: "Baffle Bag",
    desc: "Four-sided exterior body with internal perforated corner baffles sewn into inner walls to maintain a square shape.",
  },
];

export const ALL_LIFTING_OPTIONS: { value: LiftingOption; desc: string }[] = [
  {
    value: "Corner Loops",
    desc: "Four upper-corner lifting loops with supporting webbing stitched down the exterior vertical corner seams.",
  },
  {
    value: "Cross Corner Loops",
    desc: "Upright loops spanning across each corner with supporting webbing stitched down adjoining wall areas.",
  },
  {
    value: "Bottom Running Loop",
    desc: "Continuous lifting webbing running beneath the bag base and extending up all four sides.",
  },
  {
    value: "One Loop",
    desc: "Single centrally arranged gathered lifting loop construction for Circular bags.",
  },
  {
    value: "Two Loop",
    desc: "Two separate gathered lifting loops positioned symmetrically for Circular bags.",
  },
  {
    value: "Tunnel Loops (Sleeve Lift)",
    desc: "Full-length fabric sleeve tunnels integrated into the bag sides for twin-tine forklift insertion.",
  },
];

const ALLOWED_BY_CONSTRUCTION: Record<BagConstruction, LiftingOption[]> = {
  "Circular Bag": ["Cross Corner Loops", "One Loop", "Two Loop"],
  "U-Panel Bag": [
    "Corner Loops",
    "Cross Corner Loops",
    "Bottom Running Loop",
    "Tunnel Loops (Sleeve Lift)",
  ],
  "4-Panel Bag": [
    "Corner Loops",
    "Cross Corner Loops",
    "Bottom Running Loop",
    "Tunnel Loops (Sleeve Lift)",
  ],
  "Baffle Bag": [
    "Corner Loops",
    "Cross Corner Loops",
  ],
};

export function getAllowedLiftingOptions(
  construction: BagConstruction | null
): { value: LiftingOption; desc: string }[] {
  if (!construction) {
    return ALL_LIFTING_OPTIONS.filter(
      (o) =>
        o.value !== "One Loop" &&
        o.value !== "Two Loop" &&
        o.value !== "Tunnel Loops (Sleeve Lift)"
    );
  }

  const allowed = ALLOWED_BY_CONSTRUCTION[construction];
  return ALL_LIFTING_OPTIONS.filter((o) => allowed.includes(o.value));
}

export const FILLING_OPTIONS: { value: FillingOption; desc: string }[] = [
  {
    value: "Open Top",
    desc: "Full open upper mouth for fast top-loading of coarse, lumpy, or free-flowing bulk materials.",
  },
  {
    value: "Duffle Top (Skirt Top)",
    desc: "Extended wrap-around skirt with drawstring-style tie closure to protect contents from dust and moisture.",
  },
  {
    value: "Flap Top",
    desc: "Attached top cover flap sewn along one edge to shield open-top contents during transit.",
  },
  {
    value: "Filling Spout",
    desc: "Cylindrical top inlet sleeve integrated into the top panel for dust-tight hopper connection.",
  },
  {
    value: "Filling Spout with Conical Top",
    desc: "Pitched conical top deck with central spout to shed water and maximise usable fill volume.",
  },
];

export const DISCHARGE_OPTIONS: { value: DischargeOption; desc: string }[] = [
  {
    value: "Flat Bottom",
    desc: "Solid closed base for single-trip bags emptied by slitting or tipping.",
  },
  {
    value: "Duffle Bottom",
    desc: "Full-width bottom skirt opening for rapid, unobstructed bulk release.",
  },
  {
    value: "Discharge Spout",
    desc: "Cylindrical bottom outlet sleeve with tie-off cord for controlled, dust-free emptying.",
  },
  {
    value: "Discharge Spout with Flap Bottom",
    desc: "30–40° angled bottom discharge spout covered by a full-width protective fabric flap across the underside.",
  },
  {
    value: "Discharge Spout with Conical Bottom",
    desc: "Funnelled conical base feeding a central spout to eliminate product retention.",
  },
];

export const SPECIAL_FEATURE_OPTIONS: { value: SpecialFeature; desc: string }[] = [
  {
    value: "Ventilated Bags",
    desc: "Breathable striped woven fabric with airflow channels for agricultural produce and firewood.",
  },
  {
    value: "Conductive Bags",
    desc: "Type C / conductive interwoven carbon-thread grid with earthing tabs for flammable dust zones.",
  },
  {
    value: "Container Bag",
    desc: "Wide rectangular cuboid container with a full right-side opening covered by a large sideways-opening fabric flap.",
  },
  {
    value: "Platen Bags",
    desc: "Reinforced platen-press panel divisions and load-bearing seams for compressed industrial cargo.",
  },
];

export const PRINTING_OPTIONS: {
  id: string;
  value: PrintingOption;
  desc: string;
}[] = [
  {
    id: "one_side_logo",
    value: "One Side Logo",
    desc: "Show the official Vihani Transoceanic logo on one exterior side of the bag.",
  },
  {
    id: "two_side_logo",
    value: "Two Side Logo",
    desc: "Show the official Vihani Transoceanic logo on two exterior sides of the bag.",
  },
  {
    id: "unprinted",
    value: "Unprinted",
    desc: "Completely unprinted fabric without any branding.",
  },
];

export const SWL_OPTIONS = ["500 kg", "1000 kg", "1250 kg", "1500 kg", "2000 kg", "Custom"] as const;
export const SF_OPTIONS = ["5:1", "6:1", "Custom"] as const;
export const COLOUR_OPTIONS = ["White", "Blue", "Black", "Custom"] as const;
export const LAMINATION_OPTIONS = ["Laminated", "Unlaminated"] as const;
export const LINER_OPTIONS = ["Required", "Not Required"] as const;
export const UV_OPTIONS = ["Required", "Not Required"] as const;

export function isLiftingAllowedForFeature(
  specialFeature: SpecialFeature | null
): boolean {
  return specialFeature !== "Platen Bags";
}

export function isFillingAllowedForFeature(
  specialFeature: SpecialFeature | null
): boolean {
  return specialFeature !== "Container Bag" && specialFeature !== "Platen Bags";
}

export function isDischargeAllowedForFeature(
  specialFeature: SpecialFeature | null
): boolean {
  return specialFeature !== "Container Bag" && specialFeature !== "Platen Bags";
}

export function mapBagSelectionToSpecialFeature(
  bagSelection: BagSelectionType | null | undefined
): SpecialFeature | null {
  switch (bagSelection) {
    case "Type C":
      return "Conductive Bags";
    case "Container Bag":
      return "Container Bag";
    case "Ventilated Bag":
      return "Ventilated Bags";
    case "Platen Bag":
      return "Platen Bags";
    default:
      return null;
  }
}

export function sanitizeConfigForSpecialFeature(
  config: FibcConfiguration
): FibcConfiguration {
  const feature =
    config.bagSelection !== undefined
      ? mapBagSelectionToSpecialFeature(config.bagSelection)
      : config.specialFeature;

  if (feature === "Container Bag") {
    return {
      ...config,
      specialFeature: feature,
      construction: null,
      lifting: null,
      filling: null,
      discharge: null,
    };
  }
  if (feature === "Platen Bags") {
    return {
      ...config,
      specialFeature: feature,
      lifting: null,
      filling: null,
      discharge: null,
    };
  }
  return {
    ...config,
    specialFeature: feature,
  };
}

export const CONFIGURATOR_CONTACT = {
  phone: "07945958624",
  email: "dhrutika@vihanitransoceanic.com",
  subject: "New FIBC Bag Configuration - Vihani Transoceanic",
} as const;
