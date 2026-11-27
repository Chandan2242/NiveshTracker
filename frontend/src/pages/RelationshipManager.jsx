
import { Link } from "react-router-dom";
import {
  UserRound,
  Calculator,
  ClipboardCheck,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Phone,
} from "lucide-react";

// Left Teal + Right Light Teal Gradient Pattern
const SectionBackground = ({ reverse = false }) => (
  <>
    {/* LEFT SIDE - Light Teal */}
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${
        reverse ? "-top-20" : "-bottom-24"
      } -left-24 -z-10 h-80 w-80 rounded-full bg-[#3D7A89]/15 blur-3xl`}
    />

    {/* RIGHT SIDE - Soft Teal */}
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${
        reverse ? "-bottom-24" : "-top-20"
      } -right-24 -z-10 h-72 w-72 rounded-full bg-[#3D7A89]/10 blur-3xl`}
    />
  </>
);

export default function RelationshipManager() {
  return (
    <main className="overflow-hidden bg-[#f3faf6]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <SectionBackground />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3D7A89]/20 bg-white/70 px-4 py-2 text-sm font-semibold text-[#3D7A89]">
              <UserRound size={16} />
              Personal Relationship Manager
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Your Financial Journey,
              <span className="text-[#3D7A89]">
                {" "}Guided Personally.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Get personalized assistance for your investment journey.
              Our relationship managers help you understand your financial
              goals and navigate your investment options with confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3D7A89] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#3D7A89]/15 transition hover:bg-[#315F6A]"
              >
                Request a Callback
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/financial-calculator"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-3.5 font-semibold text-slate-800 transition hover:border-[#3D7A89] hover:text-[#3D7A89]"
              >
                Explore Calculators
                <Calculator size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 shadow-xl shadow-[#3D7A89]/5 backdrop-blur-sm sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3D7A89]/10 to-[#3D7A89]/20 text-[#3D7A89]">
                <UserRound size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900">
                A Dedicated Partner for Your Financial Goals
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                From understanding your investment options to tracking your
                financial journey, get the assistance you need at every step.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Personalized assistance",
                  "Investment-related support",
                  "Regular portfolio discussions",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <ShieldCheck
                      className="shrink-0 text-[#3D7A89]"
                      size={20}
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDANCE SECTION */}
      <section className="relative isolate overflow-hidden px-5 py-16 sm:px-8 lg:px-10">
        <SectionBackground reverse />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-[#3D7A89]">
              Personal Guidance
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              How Your Relationship Manager Helps
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Get assistance throughout your investment journey with
              personalized support and clear communication.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: UserRound,
                title: "Understand Your Goals",
                description:
                  "Discuss your financial goals, investment preferences and expectations.",
              },
              {
                icon: ClipboardCheck,
                title: "Get Investment Support",
                description:
                  "Receive assistance in understanding available investment products and processes.",
              },
              {
                icon: Clock,
                title: "Stay Connected",
                description:
                  "Get continued assistance and updates throughout your investment journey.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-white/80 bg-white/75 p-7 shadow-lg shadow-[#3D7A89]/5 backdrop-blur-sm transition hover:-translate-y-1"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3D7A89]/10 to-[#3D7A89]/20 text-[#3D7A89]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUICK LINKS SECTION */}
      <section className="relative isolate overflow-hidden px-5 py-16 sm:px-8 lg:px-10">
        <SectionBackground />

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-[#3D7A89]">
              Explore More
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Take the Next Step
            </h2>

            <p className="mt-4 text-slate-600">
              Explore our tools and services to make informed financial decisions.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              to="/financial-calculator"
              className="group rounded-2xl border border-white/80 bg-white/75 p-7 shadow-lg shadow-[#3D7A89]/5 transition hover:-translate-y-1 hover:border-[#3D7A89]/30"
            >
              <div className="flex items-center justify-between">
                <Calculator size={30} className="text-[#3D7A89]" />
                <ArrowUpRight
                  size={22}
                  className="text-slate-400 transition group-hover:text-[#3D7A89]"
                />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Financial Calculator
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Use financial calculators to estimate investments and plan
                your financial goals.
              </p>
            </Link>

            <Link
              to="/trust-compliance"
              className="group rounded-2xl border border-white/80 bg-white/75 p-7 shadow-lg shadow-[#3D7A89]/5 transition hover:-translate-y-1 hover:border-[#3D7A89]/30"
            >
              <div className="flex items-center justify-between">
                <ShieldCheck size={30} className="text-[#3D7A89]" />
                <ArrowUpRight
                  size={22}
                  className="text-slate-400 transition group-hover:text-[#3D7A89]"
                />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Trust & Compliance
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Learn about our regulatory status, transparency and
                commitment to responsible distribution.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA - NO SEPARATE FORM */}
      <section className="relative isolate overflow-hidden px-5 py-16 sm:px-8 lg:px-10">
        <SectionBackground reverse />

        <div className="relative mx-auto max-w-5xl rounded-3xl border border-white/80 bg-white/80 p-8 text-center shadow-xl shadow-[#3D7A89]/5 backdrop-blur-sm sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3D7A89]/10 to-[#3D7A89]/20 text-[#3D7A89]">
            <Phone size={28} />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
            Need Personal Investment Assistance?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            Share your financial requirements with our team through our
            Contact page. Our team will connect with you to understand your
            goals and provide the necessary assistance.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#3D7A89] px-7 py-4 font-semibold text-white shadow-lg shadow-[#3D7A89]/15 transition hover:bg-[#315F6A]"
          >
            Contact Our Team
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
