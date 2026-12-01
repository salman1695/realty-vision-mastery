import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#061324] text-[#f8f3e8] py-16 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto rounded-[22px] bg-[#081a30] border border-[#d9b675]/35 p-8 sm:p-12 shadow-2xl space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-[#d9b675]/25 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b675]">
              Realty Vision Mastery Academy™
            </p>
            <h1 className="text-3xl sm:text-4xl text-white mt-1">
              Terms of Service
            </h1>
          </div>
          <Link
            href="/"
            className="px-4 py-2 rounded-[12px] border border-[#d9b675]/45 text-xs font-semibold text-[#f2d49a] hover:bg-[#0e2440] transition-colors whitespace-nowrap"
          >
            ← Back to Home
          </Link>
        </div>

        <p className="text-xs text-[#f8f3e8]/65">
          Effective Date: December 1, 2026
        </p>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">1. Acceptance of Terms</h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            By accessing or using the Realty Vision Mastery Academy™ website,
            educational guides, classes, or private coaching services, you agree
            to be bound by these Terms of Service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">
            2. Educational &amp; Advisory Purpose
          </h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            All academy materials, frameworks, AI workflows, and coaching
            guidance are provided for professional business education. Individual
            business and brokerage results vary based on execution, local market
            conditions, and effort.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">3. Intellectual Property</h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            The Realty Vision Mastery Framework™, <em>The Vision Gap</em>{" "}
            executive guide, and all associated trademarks, copy, and training
            materials remain the exclusive intellectual property of Realty Vision
            Mastery Academy™ and Monique Carter.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">4. Modifications</h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            We reserve the right to update these terms as our academy programs
            and legal requirements evolve. Continued use of the site constitutes
            acceptance of any updated terms.
          </p>
        </section>
      </div>
    </main>
  );
}
