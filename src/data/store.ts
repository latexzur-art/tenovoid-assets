export type AssetCategory =
  | "All"
  | "Weapons"
  | "Tools"
  | "Mining & Props";

export type PricingFilter = "All" | "Free" | "Paid";

export type PackReleaseStatus =
  | "Published"
  | "In Review"
  | "Coming Soon";

export interface GallerySlide {
  id: string;
  label: string;
  caption: string;
  /** Path under /public/images/... or null to display the technical schematic preview */
  src: string | null;
}

export interface ModelVariant {
  id: string;
  tier: string;
  tierCode: string;
  name: string;
  path: string;
  accentColor: string;
}

export interface ModelCategoryGroup {
  id: string;
  label: string;
  models: ModelVariant[];
}

export interface ChangelogEntry {
  version: string;
  date: string;
  notes: string[];
}

export interface ModelShowcaseConfig {
  defaultGroupId: string;
  defaultModelId: string;
  groupSelectorLabel?: string;
  variantSelectorLabel?: string;
  previewSpecLabel?: string;
  totalAssets: number;
  style: string;
  formats: string[];
  pipelines: string[];
  unityVersions: string;
  materialTiers: string[];
  detailsSummary: string;
  specs: { label: string; value: string }[];
  groups: ModelCategoryGroup[];
}

export interface AssetPackItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<AssetCategory, "All">;
  status: PackReleaseStatus;
  pricingType: Exclude<PricingFilter, "All">;
  /**
   * Display price badge (e.g. "$19.99", "$4.99", "Free").
   * Update to match your live Unity Asset Store listing.
   */
  priceLabel: string;
  /**
   * Paste the live Unity Asset Store package URL once approved.
   * When null, buttons display a clean "Coming to Asset Store" state.
   */
  assetStoreUrl: string | null;
  polycountRange: string;
  modelCount: number;
  highlights: string[];
  tags: string[];
  gallery: GallerySlide[];
  changelog: ChangelogEntry[];
  modelShowcase: ModelShowcaseConfig;
}

export interface TierSpec {
  code: string;
  name: string;
  color: string;
  materialStyle: string;
  gameplayRole: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const MATERIAL_TIERS = [
  { code: "01", key: "Wood", color: "#B47B48" },
  { code: "02", key: "Stone", color: "#94A3B8" },
  { code: "03", key: "Bronze", color: "#CD7F32" },
  { code: "04", key: "Iron", color: "#CBD5E1" },
  { code: "05", key: "Titanium", color: "#7DD3FC" },
  { code: "06", key: "Mythril", color: "#38BDF8" },
  { code: "07", key: "Aetherium", color: "#818CF8" },
] as const;

const ORE_STAGES = [
  { code: "100%", key: "Full", label: "Full", color: "#34D399" },
  { code: "50%", key: "Medium", label: "Medium", color: "#FBBF24" },
  { code: "20%", key: "Low", label: "Low", color: "#F87171" },
] as const;

function buildTierModels(
  basePath: string,
  fileSuffix: string,
  displaySuffix: string
): ModelVariant[] {
  return MATERIAL_TIERS.map((tier) => ({
    id: `${fileSuffix.toLowerCase()}-${tier.key.toLowerCase()}`,
    tier: tier.key,
    tierCode: tier.code,
    name: `${tier.key} ${displaySuffix}`,
    path: `${basePath}/${tier.code}_${tier.key}_${fileSuffix}.glb`,
    accentColor: tier.color,
  }));
}

function buildOreStageModels(
  tierCode: string,
  oreKey: string,
  oreColor: string
): ModelVariant[] {
  return ORE_STAGES.map((stage) => ({
    id: `${oreKey.toLowerCase()}-${stage.key.toLowerCase()}`,
    tier: stage.label,
    tierCode: stage.code,
    name: `${oreKey} Ore Vein (${stage.label})`,
    path: `/models/ores/${oreKey}/${tierCode}_${oreKey}_${stage.key}.glb`,
    accentColor: oreColor,
  }));
}

export const STORE_DATA = {
  publisher: {
    name: "TenoVoid",
    nameUppercase: "TENOVOID",
    monogram: "TV",
    orgName: "TenoVoid AS Publisher",
    creator: "Exzur A. Lat",
    parentLabel: "Techtal Studios",
    headline: "Stylized Low-Poly, Game-Ready 3D Assets for Unity",
    tagline:
      "Cohesive flat-shaded low-poly weapons, survival tools, and mining resources engineered across a unified 7-tier RPG progression system.",
    statusLabel: "Unity Asset Store Publisher · Low-Poly 3D Game Assets",
    location: "Philippines",
    timezone: "PHT (UTC+8)",
    responseSla: "24–48 Hours",
    supportEmail:
      process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "gu697thk@gmail.com",
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
    unityPublisherUrl:
      process.env.NEXT_PUBLIC_UNITY_PUBLISHER_URL || "",
    discordUrl: process.env.NEXT_PUBLIC_DISCORD_URL || "",
    githubUrl:
      process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/latexzur-art",
    portfolioUrl: process.env.NEXT_PUBLIC_PORTFOLIO_URL || "",
    aboutSummary:
      "TenoVoid is an independent 3D game asset studio founded by Exzur A. Lat (Techtal Studios), focused on crafting stylized low-poly asset libraries with cohesive progression systems, clean topology, and zero-friction Unity integration.",
  },

  navigation: [
    { label: "Home", href: "/#home", sectionId: "home" },
    { label: "Catalog", href: "/#catalog", sectionId: "catalog" },
    { label: "Tier System", href: "/#standards", sectionId: "standards" },
    { label: "Docs", href: "/docs", sectionId: "docs" },
    { label: "Support", href: "/support", sectionId: "support" },
  ],

  pricingFilters: ["All", "Free", "Paid"] as PricingFilter[],

  developerPillars: [
    "Clean Low-Poly Topology",
    "Ready-to-Use Unity Prefabs",
    "URP · Built-in · HDRP Ready",
    "Unified 7-Tier RPG Progression",
    "Direct Publisher Support",
  ],

  categories: [
    "All",
    "Weapons",
    "Tools",
    "Mining & Props",
  ] as AssetCategory[],

  tierSystem: [
    {
      code: "T-01",
      name: "Wood",
      color: "#B47B48",
      materialStyle: "Whittled hardwood & twine lashing",
      gameplayRole: "Starter crafting gear",
    },
    {
      code: "T-02",
      name: "Stone",
      color: "#94A3B8",
      materialStyle: "Knapped grey flint, bark timber & leather straps",
      gameplayRole: "Early survival tier",
    },
    {
      code: "T-03",
      name: "Bronze",
      color: "#CD7F32",
      materialStyle: "Cast bronze with patina accents & dark oak",
      gameplayRole: "First smelted metal tier",
    },
    {
      code: "T-04",
      name: "Iron",
      color: "#CBD5E1",
      materialStyle: "Forged steel-grey iron & riveted bindings",
      gameplayRole: "Mid-game standard equipment",
    },
    {
      code: "T-05",
      name: "Titanium",
      color: "#7DD3FC",
      materialStyle: "Precision-machined alloy with sharp angular chamfers",
      gameplayRole: "High-grade industrial/elite tier",
    },
    {
      code: "T-06",
      name: "Mythril",
      color: "#38BDF8",
      materialStyle: "Luminous cobalt metal with etched runic glyphs",
      gameplayRole: "Arcane / late-game rare tier",
    },
    {
      code: "T-07",
      name: "Aetherium",
      color: "#818CF8",
      materialStyle: "Celestial obsidian, gold trim & animated floating energy cores",
      gameplayRole: "Endgame mythic tier",
    },
  ] as TierSpec[],

  packs: [
    {
      id: "weapon-pack",
      code: "AST // 01",
      title: "Low-Poly RPG Weapon Pack",
      subtitle: "49 Game-Ready 3D Weapons · 7 Classes × 7 Material Tiers",
      description:
        "A complete 7×7 stylized low-poly RPG arsenal crafted for survival, action-RPG, and crafting progression games. Every weapon class evolves in silhouette, ornament, and PBR finish from starter Wood up to animated Aetherium.",
      category: "Weapons",
      status: "Coming Soon",
      pricingType: "Paid",
      priceLabel: "$19.99",
      assetStoreUrl: null,
      polycountRange: "140 – 1,304 tris (avg ~446)",
      modelCount: 49,
      highlights: [
        "49 distinct flat-shaded low-poly weapons across 7 weapon classes",
        "True geometry progression per tier—not palette swaps",
        "Idle hover & rotation animations included on Tier 7 Aetherium cores",
        "Consistent grip-bottom origin pivots & real-world Unity scale",
      ],
      tags: ["URP", "Built-in RP", "49 Prefabs", "RPG Progression"],
      gallery: [
        {
          id: "wp-lineup",
          label: "7×7 Full Armory Lineup",
          caption: "All 49 weapons arranged across 7 classes and 7 progression tiers.",
          src: null,
        },
        {
          id: "wp-melee",
          label: "Melee Showcase (Swords, Daggers & Spears)",
          caption: "Close-up of flat-shaded facet detailing from Wood to Aetherium.",
          src: null,
        },
        {
          id: "wp-ranged",
          label: "Ranged & Defense (Bows, Crossbows & Shields)",
          caption: "Matching wooden, forged metal, and glowing Aetherium ranged gear.",
          src: null,
        },
      ],
      changelog: [
        {
          version: "1.0.0",
          date: "Initial Release",
          notes: [
            "49 models across Broadsword, Great Sword, Twin Daggers, Spear, Shield, Bow, and Crossbow.",
            "Full 7-tier progression (Wood, Stone, Bronze, Iron, Titanium, Mythril, Aetherium).",
            "Unity prefabs, showcase demo scene, and PBR materials prepared for URP & Built-in RP.",
          ],
        },
      ],
      modelShowcase: {
        defaultGroupId: "broadsword",
        defaultModelId: "broadsword-aetherium",
        groupSelectorLabel: "Weapon Class",
        variantSelectorLabel: "Material Tier",
        previewSpecLabel: "49 Models · 7 Classes × 7 Tiers",
        totalAssets: 49,
        style: "Stylized Flat-Shaded Low-Poly",
        formats: ["Unity Prefabs", "FBX", "GLB / glTF 2.0"],
        pipelines: ["Built-in RP", "URP", "HDRP"],
        unityVersions: "Unity 2021.3 LTS, 2022.3 LTS, Unity 6+",
        materialTiers: [
          "Wood",
          "Stone",
          "Bronze",
          "Iron",
          "Titanium",
          "Mythril",
          "Aetherium",
        ],
        detailsSummary:
          "Engineered for RPG and survival games that need unmistakable visual gear progression. Every class—from Twin Daggers to Great Swords and Crossbows—matches the exact shading, scale, and material palette of the TenoVoid Axe, Pickaxe, and Ore Vein packs.",
        specs: [
          { label: "Total Models", value: "49 Unique Assets (7×7 Grid)" },
          {
            label: "Weapon Classes",
            value: "Broadsword, Great Sword, Twin Daggers, Spear, Shield, Bow, Crossbow",
          },
          { label: "Triangle Count", value: "140 – 1,304 tris (avg ~446 tris)" },
          { label: "Animations", value: "Tier 7 Aetherium idle core hover/spin" },
          { label: "Shading & Pivots", value: "Flat-Shaded Low-Poly · Centered base pivot" },
          { label: "Render Pipelines", value: "Built-in RP, URP, HDRP" },
        ],
        groups: [
          {
            id: "broadsword",
            label: "Broadsword",
            models: buildTierModels("/models/weapons/Broadsword", "Broadsword", "Broadsword"),
          },
          {
            id: "great-sword",
            label: "Great Sword",
            models: buildTierModels("/models/weapons/Great_Sword", "Great_Sword", "Great Sword"),
          },
          {
            id: "twin-daggers",
            label: "Twin Daggers",
            models: buildTierModels("/models/weapons/Twin_Daggers", "Twin_Daggers", "Twin Daggers"),
          },
          {
            id: "spear",
            label: "Spear",
            models: buildTierModels("/models/weapons/Spear", "Spear", "Spear"),
          },
          {
            id: "shield",
            label: "Shield",
            models: buildTierModels("/models/weapons/Shield", "Shield", "Shield"),
          },
          {
            id: "bow",
            label: "Bow",
            models: buildTierModels("/models/weapons/Bow", "Bow", "Bow"),
          },
          {
            id: "crossbow",
            label: "Crossbow",
            models: buildTierModels("/models/weapons/Crossbow", "Crossbow", "Crossbow"),
          },
        ],
      },
    },
    {
      id: "axe-pack",
      code: "AST // 02",
      title: "Low-Poly Utility Axe Pack",
      subtitle: "7 Stylized Woodcutting & Forestry Axes · Wood to Aetherium",
      description:
        "Seven practical one-sided felling and forestry axes built for survival crafting and resource-gathering loops. Ergonomic curved handles, crisp cutting bits, and matching 7-tier PBR progression.",
      category: "Tools",
      status: "Coming Soon",
      pricingType: "Paid",
      priceLabel: "$4.99",
      assetStoreUrl: null,
      polycountRange: "232 – 1,176 tris (avg ~712)",
      modelCount: 7,
      highlights: [
        "7 unique one-sided utility axes (Wood through Aetherium)",
        "Proportioned as practical forestry/woodcutting tools, not battleaxes",
        "Cutting bit consistently oriented on +X for drop-in hand socket alignment",
        "Seamless visual match with the Pickaxe, Weapon, and Ore Vein packs",
      ],
      tags: ["URP", "Built-in RP", "7 Prefabs", "Survival Tools"],
      gallery: [
        {
          id: "ax-lineup",
          label: "7-Tier Utility Axe Lineup",
          caption: "Wood, Stone, Bronze, Iron, Titanium, Mythril, and Aetherium felling axes.",
          src: null,
        },
        {
          id: "ax-detail",
          label: "Head & Handle Detail",
          caption: "Ergonomic curved handles with +X aligned cutting bits.",
          src: null,
        },
      ],
      changelog: [
        {
          version: "1.0.0",
          date: "Initial Release",
          notes: [
            "7 tiered utility axes with ergonomic handles and progressive detailing.",
            "Clean Unity prefabs, demo scene, and multi-pipeline material support.",
          ],
        },
      ],
      modelShowcase: {
        defaultGroupId: "axes",
        defaultModelId: "axe-aetherium",
        variantSelectorLabel: "Material Tier",
        previewSpecLabel: "7 Models · 7 Material Tiers",
        totalAssets: 7,
        style: "Stylized Flat-Shaded Low-Poly",
        formats: ["Unity Prefabs", "FBX", "GLB / glTF 2.0"],
        pipelines: ["Built-in RP", "URP", "HDRP"],
        unityVersions: "Unity 2021.3 LTS, 2022.3 LTS, Unity 6+",
        materialTiers: [
          "Wood",
          "Stone",
          "Bronze",
          "Iron",
          "Titanium",
          "Mythril",
          "Aetherium",
        ],
        detailsSummary:
          "Built specifically for woodcutting and crafting progression systems. Every axe features a single working cutting edge on +X, a blunt poll on -X, and distinct silhouette upgrades from twine-lashed starter wood to glowing Aetherium.",
        specs: [
          { label: "Total Models", value: "7 Progressive Tier Assets" },
          { label: "Tool Archetype", value: "One-Sided Felling / Woodcutting Axes" },
          { label: "Triangle Count", value: "232 – 1,176 tris (avg ~712 tris)" },
          { label: "Orientation", value: "Cutting edge on +X · Handle origin at grip" },
          { label: "Render Pipelines", value: "Built-in RP, URP, HDRP" },
        ],
        groups: [
          {
            id: "axes",
            label: "Utility Axes",
            models: buildTierModels("/models/axes", "Axe", "Axe"),
          },
        ],
      },
    },
    {
      id: "pickaxe-pack",
      code: "AST // 03",
      title: "Low-Poly Pickaxe Pack",
      subtitle: "7 Stylized Mining & Gathering Pickaxes · Wood to Aetherium",
      description:
        "A cohesive 7-tier collection of stylized low-poly mining pickaxes crafted for indie RPGs and survival games. Crisp silhouettes and progressive head geometry built to pair directly with our Ore Vein Pack.",
      category: "Tools",
      status: "Coming Soon",
      pricingType: "Free",
      priceLabel: "Free / $4.99",
      assetStoreUrl: null,
      polycountRange: "260 – 1,432 tris (avg ~761)",
      modelCount: 7,
      highlights: [
        "7 progressive mining pickaxes from starter Wood to endgame Aetherium",
        "Distinct head shapes, bindings, runes, and crystal accents per tier",
        "Low-poly triangle counts ideal for PC, mobile, and VR games",
        "Designed to pair directly with the Low-Poly Ore Vein Pack",
      ],
      tags: ["URP", "Built-in RP", "7 Prefabs", "Mining Tools"],
      gallery: [
        {
          id: "pk-lineup",
          label: "7-Tier Mining Pickaxe Lineup",
          caption: "Complete progression from starter lashed Wood to endgame Aetherium.",
          src: null,
        },
        {
          id: "pk-detail",
          label: "High-Tier Mythril & Aetherium Close-Up",
          caption: "Runic engravings and crystalline accents built for Unity Bloom.",
          src: null,
        },
      ],
      changelog: [
        {
          version: "1.0.0",
          date: "Initial Release",
          notes: [
            "7 mining pickaxes across Wood, Stone, Bronze, Iron, Titanium, Mythril, and Aetherium.",
            "Configured Unity prefabs and demo showcase scene.",
          ],
        },
      ],
      modelShowcase: {
        defaultGroupId: "pickaxes",
        defaultModelId: "pickaxe-aetherium",
        variantSelectorLabel: "Material Tier",
        previewSpecLabel: "7 Models · 7 Material Tiers",
        totalAssets: 7,
        style: "Stylized Flat-Shaded Low-Poly",
        formats: ["Unity Prefabs", "FBX", "GLB / glTF 2.0"],
        pipelines: ["Built-in RP", "URP", "HDRP"],
        unityVersions: "Unity 2021.3 LTS, 2022.3 LTS, Unity 6+",
        materialTiers: [
          "Wood",
          "Stone",
          "Bronze",
          "Iron",
          "Titanium",
          "Mythril",
          "Aetherium",
        ],
        detailsSummary:
          "Built for mining and crafting progression loops where each tool upgrade feels immediately rewarding at gameplay camera distances. Matches the exact visual density and PBR material language of every TenoVoid pack.",
        specs: [
          { label: "Total Models", value: "7 Progressive Tier Assets" },
          { label: "Tool Archetype", value: "Mining & Ore-Gathering Pickaxes" },
          { label: "Triangle Count", value: "260 – 1,432 tris (avg ~761 tris)" },
          { label: "Shading & Pivots", value: "Flat-Shaded Low-Poly · Clean handle origin" },
          { label: "Render Pipelines", value: "Built-in RP, URP, HDRP" },
        ],
        groups: [
          {
            id: "pickaxes",
            label: "Mining Pickaxes",
            models: buildTierModels("/models/pickaxes", "Pickaxe", "Pickaxe"),
          },
        ],
      },
    },
    {
      id: "ore-vein-pack",
      code: "AST // 04",
      title: "Low-Poly Ore Vein Pack",
      subtitle: "21 Mining Resource Nodes · 7 Ore Types × 3 Depletion Stages",
      description:
        "Seven distinct mining ore veins (Stone, Coal, Bronze, Iron, Titanium, Mythril, Aetherium), each modeled across Full (100%), Medium (50%), and Low (20%) depletion meshes for real-time node swapping during gameplay.",
      category: "Mining & Props",
      status: "Coming Soon",
      pricingType: "Paid",
      priceLabel: "$9.99",
      assetStoreUrl: null,
      polycountRange: "Low-Poly Optimized Nodes",
      modelCount: 21,
      highlights: [
        "21 game-ready mining node prefabs (7 ore types × 3 health states)",
        "Drop-in Full, Medium, and Low meshes for interactive mining feedback",
        "Unified host-rock and crystal material palette matching our tool packs",
        "Grounded base pivots ready for terrain scattering and snap placement",
      ],
      tags: ["URP", "Built-in RP", "21 Prefabs", "3 Health Stages"],
      gallery: [
        {
          id: "ov-grid",
          label: "7×3 Ore Vein Matrix",
          caption: "All 7 ore types displayed across Full (100%), Medium (50%), and Low (20%) states.",
          src: null,
        },
        {
          id: "ov-stages",
          label: "Interactive Depletion Stages",
          caption: "Shared ground pivots allow instant node mesh swapping during mining.",
          src: null,
        },
      ],
      changelog: [
        {
          version: "1.0.0",
          date: "Initial Release",
          notes: [
            "21 ore vein meshes across Stone, Coal, Bronze, Iron, Titanium, Mythril, and Aetherium.",
            "3 depletion states per ore type (Full 100%, Medium 50%, Low 20%).",
          ],
        },
      ],
      modelShowcase: {
        defaultGroupId: "aetherium",
        defaultModelId: "aetherium-full",
        groupSelectorLabel: "Ore Type",
        variantSelectorLabel: "Depletion Stage",
        previewSpecLabel: "21 Models · 7 Ores × 3 Stages",
        totalAssets: 21,
        style: "Stylized Flat-Shaded Low-Poly",
        formats: ["Unity Prefabs", "FBX", "GLB / glTF 2.0"],
        pipelines: ["Built-in RP", "URP", "HDRP"],
        unityVersions: "Unity 2021.3 LTS, 2022.3 LTS, Unity 6+",
        materialTiers: [
          "Stone",
          "Coal",
          "Bronze",
          "Iron",
          "Titanium",
          "Mythril",
          "Aetherium",
        ],
        detailsSummary:
          "Engineered for survival and RPG mining loops where resource deposits visually deplete as players strike them. Inspect all 7 ore types and toggle between Full, Medium, and Low depletion states in the live 3D viewport.",
        specs: [
          { label: "Total Models", value: "21 Unique Assets (7×3 Grid)" },
          {
            label: "Ore Types",
            value: "Stone, Coal, Bronze, Iron, Titanium, Mythril, Aetherium",
          },
          {
            label: "Depletion Stages",
            value: "Full (100%) · Medium (50%) · Low (15–25%)",
          },
          { label: "Placement Pivot", value: "Grounded base origin for terrain snapping" },
          { label: "Render Pipelines", value: "Built-in RP, URP, HDRP" },
        ],
        groups: [
          {
            id: "stone",
            label: "Stone",
            models: buildOreStageModels("01", "Stone", "#94A3B8"),
          },
          {
            id: "coal",
            label: "Coal",
            models: buildOreStageModels("02", "Coal", "#64748B"),
          },
          {
            id: "bronze",
            label: "Bronze",
            models: buildOreStageModels("03", "Bronze", "#CD7F32"),
          },
          {
            id: "iron",
            label: "Iron",
            models: buildOreStageModels("04", "Iron", "#CBD5E1"),
          },
          {
            id: "titanium",
            label: "Titanium",
            models: buildOreStageModels("05", "Titanium", "#7DD3FC"),
          },
          {
            id: "mythril",
            label: "Mythril",
            models: buildOreStageModels("06", "Mythril", "#38BDF8"),
          },
          {
            id: "aetherium",
            label: "Aetherium",
            models: buildOreStageModels("07", "Aetherium", "#FBBF24"),
          },
        ],
      },
    },
  ] as AssetPackItem[],

  faq: [
    {
      id: "eula",
      question: "Can I use TenoVoid assets in commercial games?",
      answer:
        "Yes. All packs purchased or downloaded from the Unity Asset Store are governed by the Unity Asset Store Standard EULA (Single Entity or Multi-Entity license, depending on your purchase). You can use them in commercial indie or studio releases with no royalties.",
    },
    {
      id: "pipelines",
      question: "Do your packs work with URP, Built-in RP, and HDRP?",
      answer:
        "Yes. Every pack uses standard PBR material properties (Base Color, Metallic, Smoothness/Roughness, and Emission on glowing Mythril/Aetherium tiers). Packages include URP/Built-in support and convert cleanly with Unity's Render Pipeline Converter.",
    },
    {
      id: "performance",
      question: "Are these models optimized for mobile and VR games?",
      answer:
        "Yes. Models are built as crisp flat-shaded low-poly meshes (averaging ~446 tris for weapons and ~710–760 tris for detailed tools), making them lightweight enough for mobile, WebGL, and standalone VR headsets.",
    },
    {
      id: "refunds",
      question: "How do refunds work on the Unity Asset Store?",
      answer:
        "Purchases, invoicing, and refunds are handled through the Unity Asset Store refund policy. If you encounter an import issue, missing prefab, or material problem, contact TenoVoid support first—we respond within 24–48 hours and will fix technical issues promptly.",
    },
    {
      id: "custom",
      question: "Can I request additional weapon classes or matching props?",
      answer:
        "Yes! Use the Support & Dispatch section below with the 'Feature Request / Custom Pack' topic. High-demand weapon classes and survival props are prioritized for upcoming pack updates and companion releases.",
    },
  ] as FaqItem[],
};
