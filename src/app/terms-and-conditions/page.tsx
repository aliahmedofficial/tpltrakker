import Link from "next/link";

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="container-px mx-auto max-w-5xl py-20">
        <div className="rounded-[2rem] border border-white/10 bg-[#0b1220]/95 p-10 shadow-glow">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-glow">
            Terms & Conditions
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            TPL Trakker Terms & Conditions
          </h1>
          <p className="mt-6 text-base leading-8 text-white/70">
            These terms govern your use of TPL Trakker products and services,
            including fleet management, tracking, IoT, AI, and video surveillance
            solutions. By using our platforms, you agree to comply with these
            conditions.
          </p>

          <section className="mt-10 space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-white">Use of Services</h2>
              <p className="mt-3 text-white/70">
                Users must follow applicable laws and our acceptable use policies
                when accessing TPL Trakker services. Unauthorized access or misuse of
                the platform is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">Liability</h2>
              <p className="mt-3 text-white/70">
                TPL Trakker is not liable for indirect or consequential damages. Our
                liability is subject to the limitations defined in the applicable
                service agreement.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">Privacy & Security</h2>
              <p className="mt-3 text-white/70">
                We protect your information in accordance with our Privacy Policy and
                maintain technical and organizational measures to safeguard service
                data.
              </p>
            </div>
          </section>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>Learn more via the official TPL Trakker website.</p>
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
