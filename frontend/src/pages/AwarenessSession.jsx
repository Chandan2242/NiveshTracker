
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Users,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  BriefcaseBusiness,
} from "lucide-react";

export default function AwarenessSession() {
  return (
    <div className="min-h-screen bg-[#F7FAFB] text-slate-800">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#173B45]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#3D7A89]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#3D7A89]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <Users size={16} />
              For Organizations & Teams
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Financial Awareness
              <span className="block text-[#80C5D0]">
                Sessions
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Build financial awareness within your organization.
              Help your teams understand financial concepts and
              become more confident in their financial decisions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#about-session"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#173B45] transition hover:bg-[#E8F3F5]"
              >
                Explore Sessions
                <ArrowRight size={18} />
              </a>

              {/* <Link
                to="/"
                className="inline-flex items-center rounded-xl border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Visit NiveshTrack
              </Link> */}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-sm sm:p-9">
              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-2xl bg-white p-6">
                  <BookOpen className="mb-5 text-[#3D7A89]" size={34} />
                  <h3 className="font-bold text-[#173B45]">
                    Financial Knowledge
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Understand important financial concepts.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#DDF0F2] p-6">
                  <ShieldCheck className="mb-5 text-[#3D7A89]" size={34} />
                  <h3 className="font-bold text-[#173B45]">
                    Financial Awareness
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Develop awareness for informed decisions.
                  </p>
                </div>

                <div className="col-span-2 rounded-2xl bg-[#3D7A89] p-6">
                  <div className="flex items-center gap-4">
                    <BriefcaseBusiness
                      className="shrink-0 text-white"
                      size={38}
                    />
                    <div>
                      <h3 className="font-bold text-white">
                        For Organizations & Teams
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/80">
                        Financial awareness sessions designed for
                        organizational audiences.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* About */}
      <section id="about-session" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#3D7A89]">
            Know More
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#173B45] sm:text-4xl">
            Financial Awareness for Better Decisions
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Financial awareness plays an important role in everyday life.
            Our awareness session page is designed for organizations and
            teams interested in building a stronger understanding of
            financial matters.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
            <BookOpen className="text-[#3D7A89]" size={34} />
            <h3 className="mt-5 text-xl font-bold text-[#173B45]">
              Learn
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Build a better understanding of financial concepts
              through awareness and learning.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
            <TrendingUp className="text-[#3D7A89]" size={34} />
            <h3 className="mt-5 text-xl font-bold text-[#173B45]">
              Understand
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Improve awareness of financial choices and
              their importance.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
            <Users className="text-[#3D7A89]" size={34} />
            <h3 className="mt-5 text-xl font-bold text-[#173B45]">
              Participate
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Encourage teams and organizations to participate
              in financial awareness initiatives.
            </p>
          </div>

        </div>
      </section>

      {/* Closing Section
      <section className="bg-[#EAF3F5] px-5 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-[#173B45] sm:text-4xl">
            Make Financial Awareness a Priority
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Explore NiveshTrack and take a step towards
            better financial awareness.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#3D7A89] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#285C69]"
          >
            Explore NiveshTrack
            <ArrowRight size={18} />
          </Link>
        </div>
      </section> */}

    </div>
  );
}
