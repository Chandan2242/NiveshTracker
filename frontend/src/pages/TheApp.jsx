
import nivesh5 from "../assets/nivesh5.webp";

// App Store Links
const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.niveshtrack.niveshtrack&hl=en_IN";

const APPLE_STORE_URL =
  "https://apps.apple.com/in/app/nivesh-track/id6744318014";

// App Features
const appFeatures = [
  [
    "Self-serve KYC & onboarding",
    "Complete KYC digitally on the Nivesh Track platform — in a few minutes, from anywhere.",
  ],
  [
    "Pick your own scheme, or start from our shortlist",
    "Search and choose independently, or start from a shortlist curated by our investment research desk — the decision is always yours.",
  ],
  [
    "Consolidated portfolio view",
    "Every scheme, folio and SIP across fund houses in one running account.",
  ],
  [
    "Systematic reports",
    "Pull statements and performance reports on your own schedule.",
  ],
  [
    "Goal tracking",
    "Tag investments to a goal and watch progress against it specifically.",
  ],
  [
    "Start and manage SIPs",
    "New SIPs and one-time purchases, right from the app.",
  ],
  [
    "A named relationship manager",
    "One person at Nivesh Track for onboarding, SIP changes and goal-based guidance.",
  ],
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#3D7A89] sm:text-sm">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

// Apple App Store Logo
function AppleStoreIcon({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.05 12.54c.02 2.02 1.77 2.69 1.79 2.7-.02.05-.28.97-.92 1.92-.55.82-1.13 1.63-2.03 1.65-.88.02-1.16-.53-2.16-.53s-1.31.51-2.14.55c-.86.03-1.52-.89-2.08-1.71-1.13-1.64-1.99-4.64-.83-6.66.57-1.01 1.59-1.65 2.69-1.67.84-.02 1.64.57 2.16.57.51 0 1.48-.71 2.5-.61.43.02 1.65.17 2.43 1.3-.06.04-1.45.85-1.43 2.49ZM15.4 6.92c.45-.54.75-1.3.67-2.05-.65.03-1.43.43-1.9.97-.42.48-.79 1.25-.69 1.98.72.05 1.46-.37 1.92-.9Z" />
    </svg>
  );
}

// Google Play Store Logo
function GooglePlayIcon({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill="#00D6FF"
        d="M3.2 2.1C2.45 2.5 2 3.3 2 4.3v15.4c0 1 .45 1.8 1.2 2.2L14 12 3.2 2.1Z"
      />
      <path
        fill="#00F076"
        d="m3.2 2.1 12.5 7.2-3.4 2.7L3.2 2.1Z"
      />
      <path
        fill="#FFCF00"
        d="m15.7 9.3 4.1 2.4c1 .6 1 1.5 0 2.1l-4.1 2.4-3.4-4.2 3.4-2.7Z"
      />
      <path
        fill="#FF3A44"
        d="m3.2 21.9 12.5-7.2-3.4-2.7-9.1 9.9Z"
      />
    </svg>
  );
}

function TheApp() {
  return (
    <div className="nt-home overflow-hidden bg-white text-slate-900">
      <style>{`
        .nt-home {
          --nt-brand: #3D7A89;
          --nt-brand-dark: #285866;
          --nt-ink: #102A35;
          --nt-muted: #61747C;
          color: var(--nt-ink);
          background: #FFFFFF !important;
        }

        .nt-home section {
          scroll-margin-top: 100px;
          background: #FFFFFF !important;
          position: relative;
          padding-top: clamp(58px, 7vw, 92px);
          padding-bottom: clamp(58px, 7vw, 92px);
        }

        .nt-home section > .mx-auto {
          position: relative;
          width: 100%;
          max-width: 1440px;
          margin-left: auto;
          margin-right: auto;
        }

        .nt-home h1,
        .nt-home h2,
        .nt-home h3 {
          letter-spacing: -0.035em;
        }

        .nt-home section article {
          background-color: #FFFFFF;
          border-color: rgba(61,122,137,.17) !important;
          border-radius: 22px !important;
          box-shadow: 0 8px 28px rgba(16,42,53,.045);
          transition: transform .24s ease, box-shadow .24s ease, border-color .24s ease;
        }

        .nt-home section article:hover {
          transform: translateY(-4px);
          border-color: rgba(61,122,137,.42) !important;
          box-shadow: 0 18px 38px rgba(16,42,53,.10);
        }

        .nt-app-hero {
          background:
            radial-gradient(circle at 85% 15%, rgba(61,122,137,.12), transparent 32%),
            linear-gradient(115deg, #F4FAFB 0%, #FFFFFF 65%, #EDF6F7 100%);
        }

        .nt-app-hero-image {
          animation: ntHeroFloat 5s ease-in-out infinite;
        }

        @keyframes ntHeroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        .nt-app-banner {
          background:
            radial-gradient(circle at 85% 15%, rgba(255,255,255,.13), transparent 30%),
            linear-gradient(120deg, #102A35 0%, #285866 55%, #3D7A89 100%);
        }

        .nt-app-banner-button {
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease;
        }

        .nt-app-banner-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(0,0,0,.22);
        }

        @media (prefers-reduced-motion: reduce) {
          .nt-app-hero-image {
            animation: none;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="nt-app-hero overflow-hidden px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* LEFT CONTENT */}
          <div className="relative z-10 text-center lg:text-left">
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#102A35] sm:text-5xl lg:text-[58px]">
              Your Investments.
              <span className="block text-[#3D7A89]">
                All in One Place.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
              Take control of your mutual fund journey with the Nivesh Track
              app. Explore schemes, manage SIPs, track your portfolio and
              stay connected with your relationship manager — all from your phone.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600 lg:justify-start">
              <span className="flex items-center gap-2">
                <span className="text-[#3D7A89]">✓</span>
                Manage your SIPs
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#3D7A89]">✓</span>
                Track investments
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#3D7A89]">✓</span>
                Digital onboarding
              </span>
            </div>
          </div>

          {/* RIGHT IMAGE — IMAGE ONLY */}
          <div className="relative mx-auto w-full max-w-xl">
            <img
              src={nivesh5}
              alt="Nivesh Track mobile investment app"
              className="nt-app-hero-image h-auto max-h-[520px] w-full object-contain"
              fetchPriority="high"
            />
          </div>

        </div>
      </section>

      {/* APP FEATURES */}
      <section id="app-features" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Start here — the Nivesh Track app"
            title="Your mutual fund journey, starting from zero paperwork."
            description="Nivesh Track is built to make mutual fund investing smooth, right from your phone. Complete your KYC and place your first SIP in a few minutes, end to end on the Nivesh Track platform — no branch visit, no paper forms."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {appFeatures.map(([title, description], index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#3D7A89]/15 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold tracking-widest text-[#3D7A89]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-3 text-lg font-bold">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GETTING STARTED */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Getting started"
            title="Four steps to your first SIP."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Download & register",
                "Get the app and sign up with your PAN and mobile number.",
              ],
              [
                "Complete self-serve e-KYC",
                "Verify identity digitally on our onboarding platform, in line with SEBI KYC norms.",
              ],
              [
                "Explore & invest",
                "Pick a scheme yourself, or start from our shortlist, then start a SIP.",
              ],
              [
                "Track in one place",
                "Your passbook updates as transactions settle.",
              ],
            ].map(([title, description], index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#3D7A89]/15 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-bold tracking-widest text-[#3D7A89]">
                  STEP {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 text-lg font-bold">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM APP DOWNLOAD BANNER */}
      <section className="px-5 pb-16 pt-6 sm:px-8 sm:pb-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="nt-app-banner relative overflow-hidden rounded-[28px] px-7 py-10 shadow-xl sm:px-10 sm:py-12 lg:px-14 lg:py-14">

            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-9 h-40 w-40 rounded-full border border-white/10" />

            <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">

              <div className="max-w-xl text-center lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A9D9E2] sm:text-sm">
                  Start investing smarter
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                  Your investment journey deserves a smarter start.
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
                  Download the Nivesh Track app and bring your mutual
                  fund investments, SIPs and portfolio tracking together
                  in one place. Start your investment journey with
                  confidence, right from your phone.
                </p>

                <p className="mt-5 text-xs font-medium tracking-wide text-[#C5E5EA]">
                  One app. A clearer view of your investments.
                </p>
              </div>

              <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:w-auto sm:gap-4">

                <a
                  href={APPLE_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Nivesh Track on the Apple App Store"
                  className="nt-app-banner-button inline-flex min-w-[190px] flex-1 items-center justify-center gap-3 rounded-xl border border-white/20 bg-[#111827] px-5 py-4 text-white shadow-lg sm:flex-none"
                >
                  <AppleStoreIcon className="h-8 w-8 shrink-0" />

                  <span className="flex flex-col text-left">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-white/70">
                      Download on the
                    </span>
                    <span className="text-lg font-bold leading-tight">
                      App Store
                    </span>
                  </span>
                </a>

                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Nivesh Track on Google Play"
                  className="nt-app-banner-button inline-flex min-w-[190px] flex-1 items-center justify-center gap-3 rounded-xl border border-white/20 bg-[#111827] px-5 py-4 text-white shadow-lg sm:flex-none"
                >
                  <GooglePlayIcon className="h-8 w-8 shrink-0" />

                  <span className="flex flex-col text-left">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-white/70">
                      Get it on
                    </span>
                    <span className="text-lg font-bold leading-tight">
                      Google Play
                    </span>
                  </span>
                </a>

              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TheApp;
