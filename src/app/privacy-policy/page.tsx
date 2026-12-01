import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#061324] text-[#f8f3e8] py-16 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto rounded-[22px] bg-[#081a30] border border-[#d9b675]/35 p-8 sm:p-12 shadow-2xl space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-[#d9b675]/25 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9b675]">
              Realty Vision Mastery Academy™
            </p>
            <h1 className="text-3xl sm:text-4xl text-white mt-1">
              Privacy Policy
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
          <h2 className="text-xl text-[#f2d49a]">1. Information We Collect</h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            When you join the priority waitlist, download executive guides such
            as <em>The Vision Gap</em>, or schedule a private coaching
            consultation with Realty Vision Mastery Academy™, we may collect
            your name, email address, phone number, and business inquiry notes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">2. How We Use Information</h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            Your information is used strictly to deliver requested educational
            resources, respond to coaching or academy inquiries, and share
            program enrollment updates. We never sell or rent your personal
            information to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">
            3. Third-Party Scheduling &amp; CRM Tools
          </h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            Forms, booking calendars, and student portal links may route to
            secure third-party platforms (including GoHighLevel) governed by
            their respective privacy and security standards.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl text-[#f2d49a]">4. Contact &amp; Updates</h2>
          <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
            To request access, correction, or removal of your contact
            information, please reach out through our official consultation
            request form on the home page.
          </p>
        </section>
      </div>
    </main>
  );
}
