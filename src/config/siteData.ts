import type { AcademyModule, CourseItem, SiteConfig } from "@/types";

// ── Site Configuration ───────────────────────────────────────────────
export const siteConfig: SiteConfig = {
  /**
   * Toggle to "checkout" when payment integration is live.
   * Currently in pre-launch waitlist mode.
   */
  launchMode: "waitlist",

  /**
   * Set to true once pricing is finalized and confirmed by leadership.
   * Working estimates shown below.
   */
  showPricing: false,

  /** Working estimate — Full Academy bundle */
  academyPrice: 1497,

  /** Working estimate — Single course */
  singleCoursePrice: 97,
};

// ── Verified Social Proof Statistics ────────────────────────────────
export const VERIFIED_STATS = [
  {
    value: "$643M+",
    label: "Total Sales Volume",
    description: "Proven production across residential & commercial markets",
  },
  {
    value: "3,572+",
    label: "Transactions Since 1995",
    description: "Three decades of closed deals and satisfied clients",
  },
  {
    value: "28+ Yrs",
    label: "Real Estate Leadership",
    description: "Executive-level expertise guiding agents to excellence",
  },
  {
    value: "2024",
    label: "BBB Torch Award Winner",
    description: "Better Business Bureau Ethics in Business recognition",
  },
] as const;

// ── Academy Core Modules ─────────────────────────────────────────────
export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 1,
    title: "Founder's Message & Vision",
    subtitle: "The Blueprint for Real Estate Mastery",
    description:
      "An intimate executive welcome from the founder establishing the mindset, mission, and transformational philosophy behind Realty Vision Mastery Academy. Understand why this curriculum exists and how to extract maximum value.",
    lessons: [
      "Personal journey from agent to executive leader",
      "The philosophy of vision-driven real estate",
      "How to maximize your Academy experience",
      "Setting your 90-day transformation milestones",
    ],
    icon: "🎯",
    hidePricing: false,
  },
  {
    id: 2,
    title: "Business Vision & Profit Model",
    subtitle: "Engineering Your Real Estate Enterprise",
    description:
      "Build the financial architecture of a scalable real estate business. From profit margin modeling to expense optimization, this module delivers the CFO-level thinking every serious agent must master.",
    lessons: [
      "Profit-first business model design",
      "GCI targets and reverse engineering your income",
      "Expense audit and overhead reduction",
      "Building multiple revenue streams",
      "Team structure and profitability scaling",
    ],
    icon: "📊",
    hidePricing: false,
  },
  {
    id: 3,
    title: "Market Position & Brand Messaging",
    subtitle: "Becoming the Recognized Authority",
    description:
      "Craft an unmistakable market identity that commands premium fees and attracts elite clientele. Learn the brand architecture strategies used by top-producing agents generating $5M+ GCI annually.",
    lessons: [
      "Niche identification and domination strategy",
      "Personal brand architecture framework",
      "Authority positioning and thought leadership",
      "Luxury market messaging and language",
      "Content strategy for organic authority building",
    ],
    icon: "👑",
    hidePricing: false,
  },
  {
    id: 4,
    title: "Lead Generation & Conversion Engine",
    subtitle: "Building Your Perpetual Client Pipeline",
    description:
      "Implement a systematic, predictable lead generation machine that runs with or without you. Master multi-channel prospecting, database cultivation, and the conversion psychology that turns contacts into contracts.",
    lessons: [
      "Database segmentation and CRM mastery",
      "Sphere of influence activation campaign",
      "Digital lead generation and paid traffic",
      "Conversion scripts and objection handling",
      "Follow-up systems and pipeline management",
      "Referral partner network construction",
    ],
    icon: "⚡",
    hidePricing: false,
  },
  {
    id: 5,
    title: "Real Estate Technology & AI Stack",
    subtitle: "The Future-Proof Agent's Toolkit",
    description:
      "Gain a competitive advantage with the exact technology stack used by elite producing agents. From AI-powered CRMs to automated marketing systems, this module reveals the tools that eliminate busywork and amplify results.",
    lessons: [
      "AI tools for listing descriptions and marketing",
      "CRM automation and lead scoring",
      "Virtual tour and 3D presentation technology",
      "Social media automation and scheduling",
      "Market analysis tools and data intelligence",
      "Transaction management and e-signature workflows",
    ],
    icon: "🤖",
    hidePricing: true,
    comingSoon: false,
  },
];

// ── Individual Courses ───────────────────────────────────────────────
export const COURSES: CourseItem[] = [
  {
    id: "c-001",
    slug: "founders-vision-blueprint",
    title: "Founder's Vision Blueprint",
    description:
      "The executive mindset and mission framework that separates 7-figure producers from the rest.",
    duration: "2.5 hours",
    level: "Beginner",
    topics: ["Mindset", "Vision Setting", "Goal Architecture"],
    moduleRef: 1,
    isFeatured: false,
  },
  {
    id: "c-002",
    slug: "profit-model-mastery",
    title: "Profit Model Mastery",
    description:
      "Engineer your real estate business for maximum profitability with CFO-level financial frameworks.",
    duration: "4 hours",
    level: "Intermediate",
    topics: ["Finance", "Business Model", "Scaling"],
    moduleRef: 2,
    isFeatured: true,
  },
  {
    id: "c-003",
    slug: "authority-brand-system",
    title: "Authority Brand System",
    description:
      "Position yourself as the undisputed market authority and command luxury-tier commissions.",
    duration: "3.5 hours",
    level: "Intermediate",
    topics: ["Branding", "Marketing", "Authority"],
    moduleRef: 3,
    isFeatured: true,
  },
  {
    id: "c-004",
    slug: "conversion-engine",
    title: "Conversion Engine",
    description:
      "Build a systematic pipeline that converts cold contacts into lifelong clients on autopilot.",
    duration: "5 hours",
    level: "Advanced",
    topics: ["Lead Gen", "Sales", "Automation"],
    moduleRef: 4,
    isFeatured: true,
  },
  {
    id: "c-005",
    slug: "ai-tech-stack",
    title: "Real Estate AI & Tech Stack",
    description:
      "The complete toolkit of AI-powered tools that eliminate busywork and multiply your production.",
    duration: "3 hours",
    level: "Advanced",
    topics: ["AI", "Technology", "Automation"],
    moduleRef: 5,
    isFeatured: false,
  },
];

// ── Navigation Links ─────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Academy", href: "/academy" },
  { label: "Courses", href: "/courses" },
  { label: "Technology", href: "/technology" },
  { label: "Portal", href: "/portal" },
] as const;
