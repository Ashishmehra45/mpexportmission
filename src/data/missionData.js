export const MISSION_META = {
  brandMain: "Mission Export",
  brandHighlight: "from Madhya Pradesh",
  subtitle: "10X goods exports by 2035-36",
  tagline:
    "Taking Madhya Pradesh's products to global markets through exporter development, market access, investment and strong export infrastructure.",
  heroHeadlineLine1: "Ten times the",
  heroHeadlineLine2: "exports in ten",
  heroHeadlineAccent: "years.",
  heroDescription:
    "Taking Madhya Pradesh's products to global markets through exporter development, market access, investment and strong export infrastructure.",
  primaryCta: "I want to export",
  secondaryCta: "See the eight pillars",
  contactCta: "Contact the Export Cell",
  baselineChartNote: "Base Year · Global Trade Trajectory",
  targetChartNote: "2035-36 · ₹7L Cr",
  email: "export.investment@mpidc.co.in",
  phone: "+91 755 000 0000",
  address: "Arera Hills, Bhopal, Madhya Pradesh",
};

export const HERO_STATS = [
  {
    value: "₹7 lakh\ncrore",
    label: "Goods exports by 2035-36",
  },
  {
    value: "10,000",
    label: "New exporters",
  },
  {
    value: "55",
    label: "Districts, each with an export target",
  },
];

export const START_HERE_PATHS = [
  {
    id: "new-exporter",
    iconKey: "rocket",
    title: "I have never exported",
    description:
      "Training, registration support, certification, e-commerce and buyer-seller meetings in your district.",
    links: [
      { label: "Export Accelerator", to: "/exporters" },
      { label: "She Exports MP and Startup to Export", to: "/exporters" },
    ],
  },
  {
    id: "existing-exporter",
    iconKey: "globe",
    title: "I already export",
    description:
      "Use India's trade agreements, access Central schemes and reach buyers abroad.",
    links: [
      { label: "FTA Accelerator and FTA Helpdesk", to: "/exporters" },
      { label: "Government of India scheme support", to: "/exporters" },
    ],
  },
  {
    id: "investor",
    iconKey: "factory",
    title: "I want to invest",
    description:
      "Set up an export-oriented unit in Madhya Pradesh.",
    links: [
      { label: "Export-oriented industrial parks", to: "/pillars/export-infrastructure" },
      { label: "Invest Madhya Pradesh", to: "/contact" },
    ],
  },
  {
    id: "departments-districts",
    iconKey: "landmark",
    title: "Departments and districts",
    description:
      "Export cells in departments. An export target and an Export Promotion Centre in every district.",
    links: [
      { label: "Departmental export cells", to: "/mission" },
      { label: "District Export Action Plans", to: "/documents" },
    ],
  },
];

export const PHASE_ONE_DATA = {
  heading: "Phase 1 runs to 31 March 2031",
  description:
    "The Action Plan names the office responsible and the date for every action. It is updated every year.",
  stats: [
    { value: "28", label: "Objectives" },
    { value: "59", label: "Time-bound actions" },
    { value: "3X", label: "Exports by 2030-31" },
  ],
  timelineSteps: [
    { year: "2026-27", note: "Launch & Export Cells", heightPct: 28 },
    { year: "2027-28", note: "District Targets Live", heightPct: 44 },
    { year: "2028-29", note: "Cluster & ICD Scale", heightPct: 62 },
    { year: "2029-30", note: "FTA Corridor Surge", heightPct: 80 },
    { year: "2030-31", note: "3X Phase 1 Target", heightPct: 100 },
  ],
};

export const LEADERSHIP_MESSAGES = [
  {
    id: "cm",
    photoLabel: "Chief Minister photo",
    photoUrl: "/mohan-yadav.png", // Swap real portrait path here when ready
    quote:
      "To our MSMEs, I say: the world is your market. To our farmers and farmer producer organisations: your produce can reach buyers abroad.",
    name: "Dr. Mohan Yadav",
    role: "Hon'ble Chief Minister, Madhya Pradesh",
    ctaLabel: "Read the message",
    to: "/mission",
  },
  {
    id: "acs",
    photoLabel: "ACS photo",
    photoUrl: "/neeraj.png", // Swap real portrait path here when ready
    quote:
      "Every department concerned with industry and production will have an export cell, while every district will have an export target and an Export Promotion Centre.",
    name: "Neeraj Mandloi",
    role: "Additional Chief Secretary, Department of Industrial Policy and Investment Promotion",
    ctaLabel: "Read the foreword",
    to: "/mission",
  },
];

export const FEATURED_DOCUMENT = {
  edition: "Edition 1, December 2026 · 21 pages",
  title: "Mission Export from Madhya Pradesh: Mission and Action Plan",
  ctaLabel: "Download PDF",
  to: "/documents",
  downloads: [
    {
      label: "Download PDF",
      href: "/docs/Mission_Export.pdf",
    },
  ],
};

export const POLICY_DOCUMENTS = [
  {
    id: "d1",
    title: "Export Promotion Policy 2025",
    description: "Freight, marketing, certification and credit assistance",
    actionLabel: "PDF",
    to: "/documents",
  },
  {
    id: "d2",
    title: "FTA Handbook for Exporters",
    description: "Preferential tariffs and rules of origin",
    actionLabel: "PDF",
    to: "/documents",
    downloads: [
      { label: "English", href: "/docs/fta-handbook-english.pdf" },
      { label: "हिन्दी", href: "/docs/fta-handbook-hindi.pdf" },
    ],
  },
  {
    id: "d3",
    title: "FTA Action Plan 2026-27",
    description: "State plan for using trade agreements",
    actionLabel: "PDF",
    to: "/documents",
    downloads: [
      { label: "English", href: "/docs/fta-action-plan-english.pdf" },
      { label: "हिन्दी", href: "/docs/fta-action-plan-hindi.pdf" },
    ],
  },
  {
    id: "d4",
    title: "District Export Action Plans",
    description: "Products, clusters and plans for each of the 55 districts",
    actionLabel: "55 plans",
    to: "/documents",
  },
];

export const PARTNER_LOGOS = [
  {
    id: "dipip",
    logoUrl: "", // Swap official logo URL/import here
    name: "Department of Industrial Policy and Investment Promotion",
  },
  {
    id: "mpidc",
    logoUrl: "/logos/mpidc.png",
    name: "M.P. Industrial Development Corporation",
  },
  {
    id: "invest-mp",
    logoUrl: "/logos/investmp.png",
    name: "Invest Madhya Pradesh",
  },
  {
    id: "msme",
    logoUrl: "/logos/msme.png",
    name: "Department of Micro, Small and Medium Enterprises",
  },
];

export const PILLARS = [
  {
    id: 1,
    number: "01",
    slug: "exporter-development",
    title: "Exporter Development",
    shortTitle: "Development",
    programmesCount: 3,
    accent: "#d4b46a",
    crownType: "icosa",
    heightFactor: 1.06,
    summary:
      "Handholding first-time exporters, MSMEs, and district producers from IEC readiness to confirmed global orders.",
    focusAreas: [
      "District-level export facilitation clinics and onboarding",
      "Hands-on training on Incoterms, documentation, and pricing",
      "Dedicated mentorship for women-led and first-time exporters",
    ],
  },
  {
    id: 2,
    number: "02",
    slug: "market-access",
    title: "Market Access & FTAs",
    shortTitle: "Market Access",
    programmesCount: 2,
    accent: "#b89443",
    crownType: "rings",
    heightFactor: 1.12,
    summary:
      "Expanding trade corridors, buyer-seller meets, and preferential tariff benefits under bilateral agreements.",
    focusAreas: [
      "FTA Rules of Origin and preferential duty guidance",
      "Curated global buyer-seller meets and delegations",
      "Diversified outreach across key international markets",
    ],
  },
  {
    id: 3,
    number: "03",
    slug: "investment-clusters",
    title: "Export Investment & Clusters",
    shortTitle: "Clusters",
    programmesCount: 2,
    accent: "#d4b46a",
    crownType: "dodeca",
    heightFactor: 1.02,
    summary:
      "Scaling district export hubs, ODOP champions, and sector-specific manufacturing parks for global demand.",
    focusAreas: [
      "Cohort acceleration for ODOP products and key sectors",
      "Shared cluster packaging, branding, and aggregation",
      "Export-linked industrial investment facilitation",
    ],
  },
  {
    id: 4,
    number: "04",
    slug: "export-infrastructure",
    title: "Export Infrastructure",
    shortTitle: "Infrastructure",
    programmesCount: 3,
    accent: "#981f2f",
    crownType: "cargo",
    heightFactor: 1.2,
    summary:
      "Strengthening ICDs, rail freight linkages, pack-houses, and cold-chain logistics across Madhya Pradesh.",
    focusAreas: [
      "Multi-modal rail-road connectivity across container depots",
      "Reefer corridors and temperature-controlled pack-houses",
      "Plug-and-play sector-specific export parks",
    ],
  },
  {
    id: 5,
    number: "05",
    slug: "trade-finance",
    title: "Trade Finance & Risk",
    shortTitle: "Finance",
    programmesCount: 2,
    accent: "#c6a352",
    crownType: "octa",
    heightFactor: 0.96,
    summary:
      "Improving access to pre-shipment credit, export insurance, and forex risk protection for scaling units.",
    focusAreas: [
      "Pre- and post-shipment working capital facilitation",
      "Credit risk shielding through export insurance guidance",
      "Foreign exchange risk awareness for growing exporters",
    ],
  },
  {
    id: 6,
    number: "06",
    slug: "quality-compliance",
    title: "Quality & Certification",
    shortTitle: "Quality",
    programmesCount: 2,
    accent: "#d4b46a",
    crownType: "crystal",
    heightFactor: 1.08,
    summary:
      "Building accredited testing labs, GI tagging, traceability, and global destination standard compliance.",
    focusAreas: [
      "Accredited NABL and residue testing near cluster hubs",
      "Co-funding guidance for ISO, HACCP, Organic, and CE marks",
      "GI tagging and export-grade traceability packaging",
    ],
  },
  {
    id: 7,
    number: "07",
    slug: "digital-trade",
    title: "Digital Trade Intelligence",
    shortTitle: "Digital",
    programmesCount: 2,
    accent: "#b89443",
    crownType: "torusKnot",
    heightFactor: 1.22,
    summary:
      "Unified HS code lookup, tariff tracking, and streamlined online export facilitation workflows.",
    focusAreas: [
      "Real-time HSN classification and duty intelligence",
      "Non-tariff compliance checklists by destination",
      "End-to-end digital filing and status tracking",
    ],
  },
  {
    id: 8,
    number: "08",
    slug: "policy-governance",
    title: "Policy & Single Window",
    shortTitle: "Policy",
    programmesCount: 1,
    accent: "#d4b46a",
    crownType: "compass",
    heightFactor: 1.0,
    summary:
      "Time-bound single-window approvals, transparent export incentives, and district-level progress reviews.",
    focusAreas: [
      "Digitised single-window clearances and NOCs",
      "Transparent export incentive tracking across schemes",
      "Quarterly district target reviews with industry bodies",
    ],
  },
];

export const PROGRAMMES = [
  {
    id: "p01",
    code: "PRG-01",
    pillarId: 1,
    title: "First-Time Exporter Bootcamp",
    mode: "Training",
    status: "Active",
    description:
      "Step-by-step cohort workshops covering costing, shipping documentation, Incoterms, and payment security.",
  },
  {
    id: "p02",
    code: "PRG-02",
    pillarId: 1,
    title: "Women & MSME Export Academy",
    mode: "Inclusion",
    status: "Active",
    description:
      "Mentorship and cross-border e-commerce onboarding focused on women-led and rural enterprises.",
  },
  {
    id: "p03",
    code: "PRG-03",
    pillarId: 1,
    title: "District Export Facilitation Clinics",
    mode: "Onboarding",
    status: "Active",
    description:
      "Hands-on IEC registration and readiness diagnostics across all 55 districts.",
  },
  {
    id: "p04",
    code: "PRG-04",
    pillarId: 2,
    title: "FTA Utilisation Desk",
    mode: "Advisory",
    status: "Active",
    description:
      "Helping exporters map Rules of Origin and preferential duty benefits under bilateral agreements.",
  },
  {
    id: "p05",
    code: "PRG-05",
    pillarId: 2,
    title: "Global Buyer-Seller Meets",
    mode: "Outreach",
    status: "Active",
    description:
      "Curated B2B trade fairs and reverse buyer delegations linking MP suppliers with overseas importers.",
  },
  {
    id: "p06",
    code: "PRG-06",
    pillarId: 3,
    title: "ODOP Global Accelerator",
    mode: "Accelerator",
    status: "Active",
    description:
      "Export readiness sprint for signature One District One Product crafts, textiles, and food items.",
  },
  {
    id: "p07",
    code: "PRG-07",
    pillarId: 3,
    title: "Pharma & Agri Export Clusters",
    mode: "Cluster",
    status: "Active",
    description:
      "Cluster expansion roadmap covering spices, soya derivatives, textiles, engineering, and pharma.",
  },
  {
    id: "p08",
    code: "PRG-08",
    pillarId: 4,
    title: "ICD & Rail Freight Grid",
    mode: "Logistics",
    status: "Active",
    description:
      "Optimising container movement and rail freight connectivity across Madhya Pradesh's container depots.",
  },
  {
    id: "p09",
    code: "PRG-09",
    pillarId: 4,
    title: "Cold-Chain & Agri Logistics",
    mode: "Infrastructure",
    status: "Active",
    description:
      "Developing reefer corridors and pack-houses to cut post-harvest loss for agri exports.",
  },
  {
    id: "p10",
    code: "PRG-10",
    pillarId: 4,
    title: "Dedicated Export Parks",
    mode: "Zone",
    status: "Upcoming",
    description:
      "Sector-focused zones offering shared warehousing, testing, and bonded customs facilities.",
  },
  {
    id: "p11",
    code: "PRG-11",
    pillarId: 5,
    title: "Pre-Shipment Credit Assist",
    mode: "Finance",
    status: "Active",
    description:
      "Facilitation with banking partners to unlock competitive working capital for confirmed export orders.",
  },
  {
    id: "p12",
    code: "PRG-12",
    pillarId: 5,
    title: "ECGC & Forex Advisory",
    mode: "Risk",
    status: "Active",
    description:
      "Guidance on buyer-default protection policies and prudent foreign exchange management.",
  },
  {
    id: "p13",
    code: "PRG-13",
    pillarId: 6,
    title: "International Testing Labs",
    mode: "Compliance",
    status: "Active",
    description:
      "Upgrading district-accessible NABL and globally recognised residue, material, and safety testing labs.",
  },
  {
    id: "p14",
    code: "PRG-14",
    pillarId: 6,
    title: "GI & Certification Drive",
    mode: "Branding",
    status: "Active",
    description:
      "Support for ISO, HACCP, Organic, CE, and Geographical Indication product credentials.",
  },
  {
    id: "p15",
    code: "PRG-15",
    pillarId: 7,
    title: "HS Code & Tariff Intelligence",
    mode: "Platform",
    status: "Active",
    description:
      "Interactive digital lookup for HSN classifications, duties, and non-tariff compliance checklists.",
  },
  {
    id: "p16",
    code: "PRG-16",
    pillarId: 7,
    title: "One-Stop Export Filing",
    mode: "Digital",
    status: "Scaling",
    description:
      "Unified portal workflow connecting IEC readiness, documentation, and application status tracking.",
  },
  {
    id: "p17",
    code: "PRG-17",
    pillarId: 8,
    title: "Single-Window Export Clearance",
    mode: "Governance",
    status: "Active",
    description:
      "Digitised multi-department clearance framework reducing turnaround times on export approvals.",
  },
];

export const EXPORTER_STEPS = [
  {
    step: "01",
    title: "Assess & Register",
    text: "Check product HS code, district export target, IEC onboarding, and scheme eligibility.",
  },
  {
    step: "02",
    title: "Certify & Finance",
    text: "Align packaging, testing, GI/ISO certifications, working capital, and logistics planning.",
  },
  {
    step: "03",
    title: "Access Global Buyers",
    text: "Leverage FTA duty benefits, trade delegations, and verified buyer-seller programmes.",
  },
];

export const DOCUMENTS_PREVIEW = [
  { code: "DOC-01", title: "Mission Export Strategic Framework", category: "Policy Brief" },
  { code: "DOC-02", title: "55-District Export Target Matrix", category: "District Data" },
  { code: "DOC-03", title: "First-Time Exporter Compliance Checklist", category: "Guide" },
];