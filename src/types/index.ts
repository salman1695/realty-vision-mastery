// ── Sub-Lesson, Flipcard & Quiz Types ────────────────────────────────
export interface SubLesson {
  id: string;
  title: string;
  duration: string;
}

export interface ConceptFlipcard {
  front: string;
  back: string;
}

export interface QuickQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// ── Academy Module Types ────────────────────────────────────────────
export interface AcademyModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  lessons: string[];
  subLessons: SubLesson[];
  hasAudio: boolean;
  hasAssignment: boolean;
  flipcards: ConceptFlipcard[];
  quiz: QuickQuizQuestion;
  icon: string;
  hidePricing?: boolean;
  comingSoon?: boolean;
}

// ── Individual Course Item ───────────────────────────────────────────
export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Executive";
  topics: string[];
  price?: number;
  isFeatured?: boolean;
  moduleRef?: number; // references AcademyModule.id
}

// ── Lead / Waitlist Form ─────────────────────────────────────────────
export interface LeadFormData {
  fullName: string;
  email: string;
  phone: string;
  interest: LeadInterest;
  source?: string;
  timestamp?: string;
}

export type LeadInterest =
  | "full-academy"
  | "single-course"
  | "technology-stack"
  | "general-info";

// ── Site Config Shape ────────────────────────────────────────────────
export type LaunchMode = "waitlist" | "checkout";

export interface SiteConfig {
  launchMode: LaunchMode;
  showPricing: boolean;
  academyPrice: number;
  singleCoursePrice: number;
}
