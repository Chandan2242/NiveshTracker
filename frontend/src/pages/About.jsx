
import {
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Users,
  Search,
  LockKeyhole,
  Handshake,
  Eye,
  Target,
  HeartHandshake,
  Lightbulb,
  Award,
  Landmark,
  ChartNoAxesCombined,
  Wallet,
  Sparkles,
  CheckCircle2,
  Globe,
  BriefcaseBusiness,
} from "lucide-react";

// APP STORE LINKS
const APP_STORE_LINK =
  "https://apps.apple.com/in/app/nivesh-track/id6744318014";

const GOOGLE_PLAY_LINK =
  "https://play.google.com/store/apps/details?id=com.niveshtrack.niveshtrack&hl=en_IN";

// OPEN APP STORE ACCORDING TO DEVICE
const openNiveshTrackApp = () => {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;

  const isIOS =
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const isAndroid = /android/i.test(userAgent);

  if (isAndroid) {
    window.location.href = GOOGLE_PLAY_LINK;
  } else if (isIOS) {
    window.location.href = APP_STORE_LINK;
  } else {
    window.location.href = GOOGLE_PLAY_LINK;
  }
};

const expertise = [
  "Equity Research",
  "Portfolio Advisory",
  "Wealth Planning",
  "Tax Strategy",
  "Market Intelligence",
  "Estate Planning",
];

const credentials = [
  {
    icon: ShieldCheck,
    title: "AMFI-registered MFD",
    highlight: "ARN-165724",
    description: "Est. 2019",
  },
  {
    icon: Users,
    title: "1,900+ families",
    highlight: "~₹500 Cr AUM",
    description: "Tracked across our investors",
  },
  {
    icon: Handshake,
    title: "A named relationship manager",
    highlight: "One contact",
    description: "Every service line",
  },
  {
    icon: Globe,
    title: "Free awareness sessions",
    highlight: "For organizations",
    description: "& teams",
  },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Mission",
    description:
      "Make financial stability and growth more accessible to individuals in India through tailored financial services, practical knowledge and personalized guidance.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "Build a trusted financial services experience that empowers individuals to make informed decisions and work towards a more secure financial future.",
  },
  {
    icon: Lightbulb,
    title: "Values",
    description:
      "We value integrity, transparency, client-centricity, innovation, excellence, teamwork and sustainable financial decision-making.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        className={`text-xs font-bold uppercase tracking-[0.22em] sm:text-sm ${
          light ? "text-[#9CC4CC]" : "text-[#3D7A89]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-sm leading-7 sm:text-base ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function About() {
  return (
    <main className="about-page overflow-hidden bg-white text-slate-900">
      <style>{`
        .about-page {
          font-family: "Montserrat", sans-serif;
          font-size: 18px;
        }

        .about-page p,
        .about-page a,
        .about-page button,
        .about-page li {
          font-family: "Montserrat", sans-serif;
          font-size: 18px;
        }

        /* EXPERTISE SLIDER */
        .about-page .expertise-marquee {
          width: 100%;
          overflow: hidden;
        }

        .about-page .expertise-marquee-track {
          display: flex;
          width: max-content;
          animation: expertise-marquee-scroll 28s linear infinite;
          will-change: transform;
        }

        .about-page .expertise-marquee-group {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 16px;
          padding-right: 16px;
        }

        .about-page .expertise-marquee:hover .expertise-marquee-track {
          animation-play-state: paused;
        }

        @keyframes expertise-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        /* HERO GRAPH - CONTINUOUS SEQUENTIAL GROWTH ANIMATION */
        .about-page .animated-chart-bar {
          height: 5%;
          flex-shrink: 0;
          transform-origin: bottom;
          animation: chart-progress 5s ease-in-out infinite;
          animation-fill-mode: both;
          will-change: height;
        }

        .about-page .animated-chart-bar:nth-child(1) {
          animation-delay: 0s;
        }

        .about-page .animated-chart-bar:nth-child(2) {
          animation-delay: 0.15s;
        }

        .about-page .animated-chart-bar:nth-child(3) {
          animation-delay: 0.30s;
        }

        .about-page .animated-chart-bar:nth-child(4) {
          animation-delay: 0.45s;
        }

        .about-page .animated-chart-bar:nth-child(5) {
          animation-delay: 0.60s;
        }

        .about-page .animated-chart-bar:nth-child(6) {
          animation-delay: 0.75s;
        }

        .about-page .animated-chart-bar:nth-child(7) {
          animation-delay: 0.90s;
        }

        .about-page .animated-chart-bar:nth-child(8) {
          animation-delay: 1.05s;
        }

        .about-page .animated-chart-bar:nth-child(9) {
          animation-delay: 1.20s;
        }

        .about-page .animated-chart-bar:nth-child(10) {
          animation-delay: 1.35s;
        }

        .about-page .animated-chart-bar:nth-child(11) {
          animation-delay: 1.50s;
        }

        .about-page .animated-chart-bar:nth-child(12) {
          animation-delay: 1.65s;
        }

        @keyframes chart-progress {
          0% {
            height: 5%;
          }

          35% {
            height: var(--bar-height);
          }

          65% {
            height: var(--bar-height);
          }

          100% {
            height: 5%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-page .expertise-marquee-track,
          .about-page .animated-chart-bar {
            animation: none;
          }
        }

        @media (max-width: 640px) {
          .about-page .expertise-marquee-track {
            animation-duration: 22s;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative isolate bg-[#f3faf6]">
        <div className="absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#3D7A89]/15 blur-3xl" />
        <div className="absolute -bottom-20 left-10 -z-10 h-72 w-72 rounded-full bg-[#3D7A89]/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3D7A89]/20 bg-white px-4 py-2 text-sm font-semibold text-[#315F6A] shadow-sm">
              <Sparkles size={16} />
              ABOUT NIVESH TRACK
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Maximize Returns
              <span className="mt-2 block text-[#3D7A89]">
                With Expert Guidance
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Unlock growth opportunities through strategic planning,
              professional guidance and a data-driven approach to wealth
              management.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3D7A89] px-6 py-4 font-bold text-white shadow-lg shadow-[#244F59]/15 transition hover:-translate-y-0.5 hover:bg-[#315F6A]"
              >
                Talk to Our Team <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={openNiveshTrackApp}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-800 transition hover:border-[#3D7A89]/40 hover:text-[#3D7A89]"
              >
                Discover Our Story on the App
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#3D7A89]" />
                Client-focused
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#3D7A89]" />
                Research-led
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#3D7A89]" />
                Transparent
              </span>
            </div>
          </div>

          {/* ANIMATED FINANCIAL GRAPH */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-5 rounded-[2rem] bg-[#3D7A89]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-[#244F59]/10 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm text-slate-500">Our approach</p>
                  <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                    Your goals come first
                  </h2>
                </div>

                <div className="rounded-2xl bg-[#3D7A89]/10 p-3 text-[#3D7A89]">
                  <ShieldCheck size={28} />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-300">
                      Financial journey
                    </p>
                    <p className="mt-2 text-2xl font-bold sm:text-3xl">
                      Plan with purpose
                    </p>
                  </div>

                  <ChartNoAxesCombined
                    size={30}
                    className="text-[#9CC4CC]"
                  />
                </div>

                <div className="mt-7 flex h-32 items-end gap-2 sm:h-40 sm:gap-3">
                  {[28, 40, 35, 51, 46, 62, 58, 73, 67, 84, 78, 95].map(
                    (height, index) => (
                      <div
                        key={index}
                        className={`animated-chart-bar flex-1 rounded-t-md ${
                          index === 11 ? "bg-[#9CC4CC]" : "bg-[#3D7A89]"
                        }`}
                        style={{
                          "--bar-height": `${height}%`,
                        }}
                      />
                    )
                  )}
                </div>

                <div className="mt-3 flex justify-between text-xs text-slate-400">
                  <span>Today</span>
                  <span>Illustrative progress</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-100 p-4">
                  <Target className="text-[#3D7A89]" size={23} />
                  <p className="mt-3 font-bold">Your goals</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    A plan shaped around you
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 p-4">
                  <ShieldCheck className="text-[#3D7A89]" size={23} />
                  <p className="mt-3 font-bold">Informed choices</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Clarity about risk
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-5 text-slate-400">
                Illustrative design only. No actual investment performance is
                represented.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS / TRUST HIGHLIGHTS */}
      <section className="relative z-10 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#3D7A89]/30 hover:shadow-xl sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3D7A89]/10 text-[#3D7A89] transition group-hover:bg-[#3D7A89] group-hover:text-white">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-xl font-bold text-[#3D7A89]">
                  {item.highlight}
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-7 max-w-7xl text-center text-sm font-semibold text-slate-600">
          Nivesh Track — A brand of Cadence Finserve Pvt Ltd
        </p>
      </section>

      {/* WHO WE ARE */}
      <section
        id="who-we-are"
        className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#3D7A89]">
              Who we are
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              More Than Numbers.
              <span className="block text-[#3D7A89]">
                It's About Your Future.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Step into the world of Nivesh Track, where your financial
              journey is about more than just numbers. It is about the hopes,
              dreams and aspirations that matter most to you.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              We aim to make financial planning easier to understand through
              clear information, thoughtful guidance and solutions that
              consider your individual circumstances.
            </p>

            <a
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#3D7A89] hover:text-[#315F6A]"
            >
              Get to Know Us <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl bg-[#3D7A89] p-6 text-white sm:p-7">
              <div className="w-fit rounded-xl bg-white/10 p-3">
                <Users size={27} />
              </div>
              <h3 className="mt-5 text-xl font-bold">Expert Guidance</h3>
              <p className="mt-3 text-sm leading-7 text-[#E2EFF1]">
                Financial guidance designed around your needs, priorities and
                long-term objectives.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-100 bg-slate-50 p-6 sm:mt-10 sm:p-7">
              <div className="w-fit rounded-xl bg-white p-3 text-[#3D7A89] shadow-sm">
                <Handshake size={27} />
              </div>
              <h3 className="mt-5 text-xl font-bold">Building Trust</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Honest communication and a commitment to helping clients
                understand their choices.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-100 bg-slate-50 p-6 sm:-mt-3 sm:p-7">
              <div className="w-fit rounded-xl bg-white p-3 text-[#3D7A89] shadow-sm">
                <Target size={27} />
              </div>
              <h3 className="mt-5 text-xl font-bold">Our Mission</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Empower individuals with knowledge and support to work towards
                their financial goals.
              </p>
            </article>

            <article className="rounded-3xl bg-slate-950 p-6 text-white sm:mt-7 sm:p-7">
              <div className="w-fit rounded-xl bg-white/10 p-3 text-[#9CC4CC]">
                <HeartHandshake size={27} />
              </div>
              <h3 className="mt-5 text-xl font-bold">
                Your Future, Our Priority
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Help you approach financial decisions with a clearer view of
                your future and responsibilities.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* EXPERTISE MARQUEE */}
      <section className="overflow-hidden border-y border-[#3D7A89]/15 bg-[#f3faf6] py-6">
        <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#315F6A]">
          Our areas of expertise
        </p>

        <div className="expertise-marquee">
          <div className="expertise-marquee-track">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="expertise-marquee-group"
                aria-hidden={group === 1}
              >
                {expertise.map((item) => (
                  <div
                    key={`${group}-${item}`}
                    className="flex items-center gap-3 whitespace-nowrap rounded-full border border-[#3D7A89]/15 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm"
                  >
                    <span className="h-2 w-2 flex-shrink-0 rounded-full bg-[#3D7A89]" />
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What guides us"
            title="Our Mission, Vision & Values"
            description="The principles behind our commitment to financial awareness, responsible guidance and client-focused service."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className={`rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                    index === 1
                      ? "border-[#3D7A89] bg-[#3D7A89] text-white"
                      : "border-slate-100 bg-white text-slate-900 shadow-sm"
                  }`}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      index === 1
                        ? "bg-white/10 text-[#D6E7EA]"
                        : "bg-[#3D7A89]/10 text-[#3D7A89]"
                    }`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold">{value.title}</h3>

                  <p
                    className={`mt-4 text-sm leading-7 ${
                      index === 1 ? "text-[#E2EFF1]" : "text-slate-600"
                    }`}
                  >
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#315F6A] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-10 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#D6E7EA]">
              <Award size={29} />
            </div>

            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#D6E7EA]">
              Let's start
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Investing Now Starts With a Conversation
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#E2EFF1] sm:text-base">
              Every financial journey is different. Connect with our team to
              discuss your goals and explore your available options.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-[#315F6A] transition hover:bg-[#EAF3F4]"
              >
                Get in Touch <ArrowRight size={18} />
              </a>

              <button
                type="button"
                onClick={openNiveshTrackApp}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore Services on App
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="px-5 pb-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <p className="font-bold text-slate-800">Investment disclaimer</p>

          <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
            Mutual fund investments are subject to market risks. Please read
            all scheme-related documents carefully before investing. Past
            performance is not indicative of future returns. Investments can
            lose value, and returns are not guaranteed. Product eligibility,
            fees and applicable terms should be verified before investing.
            Information on this page is for general educational purposes and
            is not a substitute for personalized financial, investment or tax
            advice.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
