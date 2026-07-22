import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="container-px mx-auto max-w-5xl py-20">
        <div className="rounded-[2rem] border border-white/10 bg-[#0b1220]/95 p-10 shadow-glow">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-glow">
            Privacy Policy
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            TPL Trakker Privacy Policy
          </h1>
          <p className="mt-6 text-base leading-8 text-white/70">
            This policy explains how TPL Trakker collects, uses, and protects the
            personal information of our customers, partners, and visitors.
            We are committed to responsible data handling and transparent privacy
            practices across all our vehicle tracking, IoT, AI, and surveillance
            solutions.
          </p>

          <section className="mt-10 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-white">Information We Collect</h2>
              <p className="mt-3 text-white/70">
                We may collect contact details, device identifiers, usage data, and
                service preferences to deliver a seamless experience and support our
                enterprise fleet, industrial IoT, and connected vehicle services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">How We Use Data</h2>
              <p className="mt-3 text-white/70">
                Collected data helps us improve security, optimize fleet operations,
                deliver analytics, and provide support through our platform and
                services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">Your Rights</h2>
              <p className="mt-3 text-white/70">
                You may request access, correction, or deletion of your personal
                information by contacting us through the official TPL Trakker website.
              </p>
            </div>
          </section>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>For additional details, visit the official TPL Trakker website.</p>
            <Link href="https://www.tpltrakker.com" className="font-semibold text-cyan-glow hover:text-white">
              Visit tpltrakker.com
            </Link>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-sm text-white/50">
            <Link href="/" className="hover:text-cyan-glow">
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
