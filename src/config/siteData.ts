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

// ── Academy Core Modules (7-Module Curriculum) ───────────────────────
export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 1,
    title: "Founder's Message, Mission & Philosophy",
    subtitle: "The Blueprint for Executive Real Estate Mastery",
    description:
      "An intimate executive welcome from Monique Carter establishing the mindset, ethics, and transformational philosophy behind Realty Vision Mastery Academy™.",
    lessons: [
      "Welcome & 28-year leadership journey",
      "The Vision-Driven Real Estate philosophy",
      "How to execute your 90-day Academy roadmap",
    ],
    subLessons: [
      { id: "1-1", title: "Welcome & 28-Year Leadership Journey", duration: "08:30" },
      { id: "1-2", title: "The Vision-Driven Real Estate Philosophy", duration: "10:15" },
      { id: "1-3", title: "Setting Your 90-Day Academy Roadmap", duration: "07:45" },
    ],
    hasAudio: true,
    hasAssignment: false,
    flipcards: [
      {
        front: "The Vision Gap",
        back: "The distance between transactional hustle and running an intentional, systems-backed real estate enterprise.",
      },
      {
        front: "Ethics as a Moat",
        back: "Long-term market dominance comes from repeatable client trust, integrity, and consistent follow-through—not shortcuts.",
      },
    ],
    quiz: {
      question: "What is the primary goal of Module 1's 90-day Academy roadmap?",
      options: [
        "Memorizing every real estate law in all 50 states",
        "Aligning daily production habits with an intentional executive vision",
        "Buying as many cold leads as possible on day one",
      ],
      correctIndex: 1,
      explanation:
        "Monique emphasizes aligning your daily habits and systems with a clear executive vision before scaling spend.",
    },
    icon: "target",
    hidePricing: false,
  },
  {
    id: 2,
    title: "Business Vision & Profit Model",
    subtitle: "Engineering Your Real Estate Enterprise",
    description:
      "Build the financial architecture of a scalable real estate business. Master profit margin modeling, GCI reverse-engineering, and overhead optimization.",
    lessons: [
      "Profit-first business model design",
      "GCI reverse-engineering & transaction math",
      "Expense audit & overhead reduction",
    ],
    subLessons: [
      { id: "2-1", title: "Profit-First Business Model Design", duration: "12:20" },
      { id: "2-2", title: "GCI Reverse-Engineering & Deal Math", duration: "11:05" },
      { id: "2-3", title: "Overhead Audit & Margin Protection", duration: "09:40" },
    ],
    hasAudio: true,
    hasAssignment: true,
    flipcards: [
      {
        front: "GCI vs. Net Profit",
        back: "Gross Commission Income is vanity; Net Profit after splits, marketing, and overhead is the true health metric of your business.",
      },
      {
        front: "Reverse-Engineered Targets",
        back: "Divide annual net goal by average commission per side to determine exact weekly conversations and appointments needed.",
      },
    ],
    quiz: {
      question: "Which metric best measures the true financial health of a real estate business?",
      options: [
        "Total social media impressions",
        "Net profit margin after expenses and splits",
        "Number of active software subscriptions",
      ],
      correctIndex: 1,
      explanation:
        "High GCI without expense discipline shrinks take-home income; CFO-level agents manage net profit margin first.",
    },
    icon: "chart",
    hidePricing: false,
  },
  {
    id: 3,
    title: "Market Position & Brand Messaging",
    subtitle: "Becoming the Recognized Authority",
    description:
      "Craft an unmistakable market identity that commands premium fees and attracts ideal clients through trust, proof, and strategic positioning.",
    lessons: [
      "Niche authority & market positioning",
      "Brand messaging pillars: Trust, Proof & Positioning",
      "Luxury listing presentation language",
    ],
    subLessons: [
      { id: "3-1", title: "Niche Authority & Market Positioning", duration: "11:45" },
      { id: "3-2", title: "Trust, Proof & Positioning Framework", duration: "13:10" },
      { id: "3-3", title: "Executive Listing Presentation Language", duration: "09:55" },
    ],
    hasAudio: true,
    hasAssignment: true,
    flipcards: [
      {
        front: "Brand Positioning",
        back: "How prospects perceive your unique value before you ever step into the listing appointment.",
      },
      {
        front: "Proof-Driven Messaging",
        back: "Pairing verified outcomes ($643M+ volume, 3,572+ transactions, awards) with clear client benefits eliminates fee resistance.",
      },
    ],
    quiz: {
      question: "Why is clear brand positioning critical before scaling lead generation?",
      options: [
        "It eliminates the need to follow up with prospects",
        "It builds pre-appointment trust so clients don't treat you like a commodity",
        "It replaces the MLS entirely",
      ],
      correctIndex: 1,
      explanation:
        "Strong branding establishes trust, proof, and positioning before the first conversation, protecting your commission.",
    },
    icon: "crown",
    hidePricing: false,
  },
  {
    id: 4,
    title: "Personal Brand, Google Business Profile, YouTube & VSL",
    subtitle: "Digital Visibility & Authority Assets",
    description:
      "Turn your personal brand into a 24/7 digital magnet using an optimized Google Business Profile, evergreen YouTube content, and a high-converting VSL.",
    lessons: [
      "Google Business Profile optimization & local SEO",
      "YouTube authority channel blueprint",
      "Scripting your personal Video Sales Letter (VSL)",
    ],
    subLessons: [
      { id: "4-1", title: "Google Business Profile & Local Authority", duration: "10:50" },
      { id: "4-2", title: "YouTube Evergreen Market Blueprint", duration: "14:15" },
      { id: "4-3", title: "Scripting Your Personal VSL", duration: "11:30" },
    ],
    hasAudio: true,
    hasAssignment: true,
    flipcards: [
      {
        front: "Video Sales Letter (VSL)",
        back: "A concise 3–5 minute executive video introducing your story, proof, and client process—building trust at scale.",
      },
      {
        front: "Google Business Profile",
        back: "Your highest-intent local discovery asset; verified reviews and consistent updates drive warm inbound calls.",
      },
    ],
    quiz: {
      question: "What makes YouTube and Google Business Profile high-leverage brand assets?",
      options: [
        "They disappear after 24 hours like stories",
        "They compound over time and capture high-intent local searches",
        "They require zero consistency",
      ],
      correctIndex: 1,
      explanation:
        "Evergreen search assets compound—prospects watching your videos or reading GBP reviews arrive pre-sold.",
    },
    icon: "video",
    hidePricing: false,
  },
  {
    id: 5,
    title: "Lead Generation Systems & Pipeline Economics",
    subtitle: "Building Your Perpetual Client Pipeline",
    description:
      "Design a predictable multi-channel pipeline by pairing Sphere of Influence activation with disciplined cost-per-acquisition and pipeline math.",
    lessons: [
      "Database segmentation & SOI activation",
      "Evaluating paid vs. organic lead economics",
      "Referral partner network construction",
    ],
    subLessons: [
      { id: "5-1", title: "Database Segmentation & SOI Activation", duration: "12:00" },
      { id: "5-2", title: "Lead Source Economics & CAC Math", duration: "10:40" },
      { id: "5-3", title: "Building a Referral Partner Network", duration: "09:20" },
    ],
    hasAudio: true,
    hasAssignment: true,
    flipcards: [
      {
        front: "Pipeline Economics",
        back: "Measuring cost per conversation, speed-to-appointment, and net ROI per channel instead of vanity lead counts.",
      },
      {
        front: "SOI Activation",
        back: "Structured, value-first touchpoints to your Sphere of Influence—consistently the highest-margin transaction source.",
      },
    ],
    quiz: {
      question: "How should you evaluate a new lead generation channel?",
      options: [
        "By total raw clicks regardless of conversions",
        "By cost per appointment, conversion rate, and net ROI per closing",
        "By whichever ad has the brightest colors",
      ],
      correctIndex: 1,
      explanation:
        "Pipeline economics focus on cost per qualified appointment and net profit per closed deal.",
    },
    icon: "zap",
    hidePricing: false,
  },
  {
    id: 6,
    title: "Conversion Engine, Operations & Core Workflows",
    subtitle: "Turning Contacts Into Closed Contracts",
    description:
      "Install repeatable conversion scripts, objection handling, and transaction-to-close operational workflows so no opportunity slips through the cracks.",
    lessons: [
      "Speed-to-lead & multi-touch follow-up cadences",
      "Executive objection handling & appointment setting",
      "Contract-to-close operational checklists",
    ],
    subLessons: [
      { id: "6-1", title: "Multi-Touch Follow-Up Cadences", duration: "11:25" },
      { id: "6-2", title: "Objection Handling & Appointment Setting", duration: "13:00" },
      { id: "6-3", title: "Contract-to-Close Core Workflows", duration: "10:10" },
    ],
    hasAudio: true,
    hasAssignment: true,
    flipcards: [
      {
        front: "Speed-to-Lead",
        back: "Responding within the first 5 minutes—ideally under 60 seconds—dramatically multiplies contact-to-appointment rates.",
      },
      {
        front: "Standard Operating Workflow",
        back: "Documented step-by-step checklists from lead intake to closing table so quality never depends on memory.",
      },
    ],
    quiz: {
      question: "Why do most agents lose warm inbound inquiries?",
      options: [
        "Too much follow-up in the first 30 seconds",
        "Slow initial response and stopping after 1–2 follow-up attempts",
        "Using a calendar link",
      ],
      correctIndex: 1,
      explanation:
        "Consistent, timely follow-up across multiple touchpoints converts prospects who aren't ready on the first call.",
    },
    icon: "settings",
    hidePricing: false,
  },
  {
    id: 7,
    title: "Real Estate Technology & AI Stack",
    subtitle: "The Future-Proof Agent's Toolkit",
    description:
      "Understand the core technology and AI systems used inside the Academy—CRM automation, speed-to-lead engines, and missed-call assistants—strictly as educational operational leverage.",
    lessons: [
      "Overall Legion AI & CRM system architecture",
      "Speed-to-lead conversion automation",
      "Missed-call AI assistant & smart scheduling",
    ],
    subLessons: [
      { id: "7-1", title: "Overall Academy Tech & CRM Architecture", duration: "11:15" },
      { id: "7-2", title: "Speed-to-Lead AI Conversion Workflows", duration: "09:50" },
      { id: "7-3", title: "Missed-Call AI Assistant & Scheduling", duration: "08:45" },
    ],
    hasAudio: true,
    hasAssignment: true,
    flipcards: [
      {
        front: "AI as Leverage",
        back: "Automation handles instant response, reminders, and routing so you can focus on high-value human advisory.",
      },
      {
        front: "Missed-Call Text-Back",
        back: "Automatically engaging missed callers within seconds via SMS so opportunities never dial the next agent.",
      },
    ],
    quiz: {
      question: "What is the primary role of AI and automation in Monique's Academy Tech Stack?",
      options: [
        "Replacing the agent at the closing table",
        "Eliminating slow response gaps and repetitive admin so agents focus on clients",
        "Sending unverified spam messages",
      ],
      correctIndex: 1,
      explanation:
        "Technology supports your human relationships by capturing inquiries immediately and keeping your pipeline organized.",
    },
    icon: "cpu",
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
    moduleRef: 6,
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
    moduleRef: 7,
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
