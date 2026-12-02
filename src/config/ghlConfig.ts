/**
 * Centralized GoHighLevel (GHL) Link Configuration.
 * Populate any URL below to route buttons directly to your live GHL funnels,
 * calendars, or social profiles in a new tab. Leave as "" to open the
 * built-in rounded executive modal instead.
 */
export const GHL_CONFIG = {
  // Temporary local luxury form templates (in /public/ghl-forms/) for preview & GHL handoff.
  // Replace with live GHL funnel/form URLs once the GHL developer provides them.
  waitlistUrl: "/ghl-forms/waitlist-form.html", // Previous GHL: "https://api.leadconnectorhq.com/widget/form/A8C8sizbmLUDVtftT7lj"
  classesUrl: "/ghl-forms/classes-form.html",
  coachingCalendarUrl: "/ghl-forms/coaching-form.html", // Previous GHL: "https://api.leadconnectorhq.com/widget/booking/CoGzMGjYiloAvwsmUMS2"
  resourcesUrl: "/ghl-forms/resources-form.html", // Previous GHL: "https://api.leadconnectorhq.com/widget/form/aTqaYlW9c6Zj4VoDdQQ9"
  studentLoginUrl: "/ghl-forms/student-portal-form.html",
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
} as const;

export type ModalPurpose =
  | "waitlist"
  | "classes"
  | "coaching"
  | "resources"
  | "login"
  | "social";

export interface ModalContext {
  purpose: ModalPurpose;
  title: string;
  subtitle: string;
  ctaLabel: string;
  requiresForm: boolean;
}

export const MODAL_PRESETS: Record<ModalPurpose, ModalContext> = {
  waitlist: {
    purpose: "waitlist",
    title: "Request Priority Access",
    subtitle:
      "Join Monique Carter's executive priority list for Realty Vision Mastery Academy™ enrollment invitations.",
    ctaLabel: "Submit Priority Request",
    requiresForm: true,
  },
  classes: {
    purpose: "classes",
    title: "Individual Professional Development Classes",
    subtitle:
      "Reserve early notification when standalone executive classes and CE modules open for registration.",
    ctaLabel: "Request Class Schedule",
    requiresForm: true,
  },
  coaching: {
    purpose: "coaching",
    title: "Private Business Coaching Consultation",
    subtitle:
      "Request a confidential 1-on-1 strategy consultation to explore private coaching with Monique Carter.",
    ctaLabel: "Request Coaching Details",
    requiresForm: true,
  },
  resources: {
    purpose: "resources",
    title: "Complimentary Executive Resources",
    subtitle:
      "Receive Monique Carter's curated business planning checklist and leadership briefing straight to your inbox.",
    ctaLabel: "Send Free Resources",
    requiresForm: true,
  },
  login: {
    purpose: "login",
    title: "Student Portal Access",
    subtitle:
      "Our member portal link will be activated once cohort onboarding opens. Request priority access below to receive your login credentials at launch.",
    ctaLabel: "Notify Me at Launch",
    requiresForm: true,
  },
  social: {
    purpose: "social",
    title: "Official Social Channels",
    subtitle:
      "Our official social profile link is being finalized for launch. Join our priority list to receive direct updates from Monique Carter.",
    ctaLabel: "Join Priority List",
    requiresForm: true,
  },
};
