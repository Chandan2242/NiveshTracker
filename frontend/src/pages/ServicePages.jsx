
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Calculator,
  ShieldCheck,
  Landmark,
  House,
  FileCheck,
  CheckCircle2,
  HandCoins,
  PiggyBank,
  BriefcaseBusiness,
  Layers3,
  Globe2,
  HeartPulse,
  Car,
  Plane,
  Building2,
  Users,
  Shield,
  Wallet,
  Headset,
  BadgeCheck,
  FileText,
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

  if (isIOS) {
    window.location.href = APP_STORE_LINK;
  } else {
    window.location.href = GOOGLE_PLAY_LINK;
  }
};

// All Services
const services = [
  {
    slug: "mutual-funds",
    title: "Mutual Funds",
    short: "Explore investment opportunities for your financial goals.",
    description:
      "Understand mutual funds, investment approaches, diversification and long-term wealth planning according to your goals and risk profile.",
    icon: TrendingUp,
    tag: "Investment",
    benefits: [
      "Understand different mutual fund categories",
      "Learn about SIP and lump-sum investing",
      "Explore diversification and risk",
      "Align investments with your financial goals",
    ],
  },
  {
    slug: "pms",
    title: "PMS",
    short: "Professionally managed, concentrated portfolios for eligible investors.",
    description:
      "Explore Portfolio Management Services through our empanelled partners and understand portfolio strategies, eligibility, risks and investment requirements.",
    icon: BriefcaseBusiness,
    tag: "Portfolio Management",
    benefits: [
      "Understand Portfolio Management Services",
      "Explore different portfolio strategies",
      "Learn about eligibility and investment requirements",
      "Understand associated risks and fees",
    ],
  },
  {
    slug: "pfms",
    title: "Portfolio Management Services (PFMS)",
    short: "Explore professionally managed portfolio solutions.",
    description:
      "Explore Portfolio Management Services through our empanelled partners and understand portfolio strategies, eligibility, investment requirements and associated risks.",
    icon: BriefcaseBusiness,
    tag: "Portfolio Management",
    benefits: [
      "Understand Portfolio Management Services",
      "Explore different portfolio strategies",
      "Learn about eligibility and investment requirements",
      "Understand associated risks and fees",
    ],
  },
  {
    slug: "aif",
    title: "AIF",
    short: "Explore alternative investment opportunities.",
    description:
      "Learn about Category I, II and III Alternative Investment Funds and explore opportunities through our empanelled fund managers.",
    icon: Layers3,
    tag: "Alternative Investments",
    benefits: [
      "Understand Category I, II and III AIFs",
      "Explore alternative investment strategies",
      "Learn about eligibility and investment requirements",
      "Understand investment risks and fund structures",
    ],
  },
  {
    slug: "sif",
    title: "SIF",
    short: "Explore specialised investment funds.",
    description:
      "Understand Specialised Investment Funds, their strategies, eligibility and how they differ from mutual funds and PMS.",
    icon: TrendingUp,
    tag: "Specialised Investment",
    benefits: [
      "Understand the SIF investment category",
      "Explore different investment strategies",
      "Learn about eligibility requirements",
      "Understand associated risks and costs",
    ],
  },
  {
    slug: "insurance",
    title: "Insurance",
    short: "Explore protection options for individuals, families and businesses.",
    description:
      "Explore life, health and general insurance options through our insurance partners. Understand available coverage, policy features and protection requirements.",
    icon: ShieldCheck,
    tag: "Protection",
    benefits: [
      "Explore life and term insurance",
      "Understand health insurance coverage",
      "Explore motor, home and travel insurance",
      "Understand business insurance options",
    ],
  },
  {
    slug: "tax-planning",
    title: "Tax Planning",
    short: "Make informed decisions about tax planning.",
    description:
      "Explore general tax-planning inputs alongside your investments and understand applicable tax provisions and deductions.",
    icon: Calculator,
    tag: "Tax Planning",
    benefits: [
      "Understand applicable tax provisions",
      "Explore eligible deductions and exemptions",
      "Plan tax-related financial decisions",
      "Organise relevant financial documents",
    ],
  },
  {
    slug: "tax-consultancy",
    title: "Tax Consultancy",
    short: "Understand tax planning and tax-related requirements.",
    description:
      "Understand tax planning, applicable deductions and tax-related requirements to organise your finances more effectively.",
    icon: FileCheck,
    tag: "Tax Consultancy",
    benefits: [
      "Understand applicable tax provisions",
      "Explore eligible deductions and exemptions",
      "Plan tax-related financial decisions",
      "Organise relevant financial documents",
    ],
  },
  {
    slug: "estate-planning",
    title: "Estate Planning",
    short: "Plan how your assets may be managed and transferred.",
    description:
      "Understand the basics of wills, nominations and succession planning with support from a legal partner.",
    icon: House,
    tag: "Legacy Planning",
    benefits: [
      "Understand the purpose of a will",
      "Review nominations and asset records",
      "Organise important financial documents",
      "Learn about succession planning",
    ],
  },
  {
    slug: "gift-city-investing",
    title: "GIFT City Investing",
    short: "Explore global investment access through GIFT City's IFSC.",
    description:
      "Learn about global investment opportunities through GIFT City's IFSC with the support of a designated partner.",
    icon: Globe2,
    tag: "Global Investments",
    benefits: [
      "Understand GIFT City's IFSC framework",
      "Explore available investment opportunities",
      "Understand eligibility and onboarding requirements",
      "Learn about associated risks and regulations",
    ],
  },
  {
    slug: "loans",
    title: "Loans",
    short: "Understand borrowing options and repayment commitments.",
    description:
      "Compare loan features, understand interest rates and repayment terms, and evaluate borrowing according to your financial situation.",
    icon: HandCoins,
    tag: "Borrowing",
    benefits: [
      "Understand common loan types",
      "Learn about interest rates and EMI",
      "Compare fees and repayment conditions",
      "Plan borrowing within your budget",
    ],
  },
  {
    slug: "fd-bonds",
    title: "FD & Bonds",
    short: "Explore fixed-income products and their features.",
    description:
      "Learn how fixed deposits and bonds work, including returns, tenure, liquidity, taxation and the risks associated with different products.",
    icon: Landmark,
    tag: "Fixed Income",
    benefits: [
      "Understand fixed deposit features",
      "Explore different types of bonds",
      "Compare tenure and potential returns",
      "Understand liquidity and investment risks",
    ],
  },
];

// General Services
const generalServices = [
  {
    slug: "financial-planning",
    title: "Financial Planning",
    short: "Organise your financial priorities, savings and future goals.",
    description:
      "Build a clearer financial roadmap by organising your income, savings, investments, expenses and future financial goals.",
    icon: PiggyBank,
    tag: "Financial Planning",
    benefits: [
      "Identify your short-term and long-term goals",
      "Organise savings and financial priorities",
      "Understand budgeting and cash flow",
      "Create a structured financial roadmap",
    ],
  },
  {
    slug: "investment-guidance",
    title: "Investment Guidance",
    short: "Understand investment choices, diversification and risk.",
    description:
      "Understand different investment options, diversification and risk considerations to make informed financial decisions.",
    icon: TrendingUp,
    tag: "Investment Guidance",
    benefits: [
      "Understand different investment options",
      "Learn about diversification",
      "Evaluate risk and investment horizon",
      "Align investment choices with your goals",
    ],
  },
  {
    slug: "protection-planning",
    title: "Protection Planning",
    short: "Review your insurance needs and financial protection priorities.",
    description:
      "Review your financial protection priorities and understand how insurance can help manage unexpected financial risks.",
    icon: ShieldCheck,
    tag: "Protection Planning",
    benefits: [
      "Review life and health protection needs",
      "Understand insurance coverage",
      "Learn about policy terms and exclusions",
      "Organise your protection priorities",
    ],
  },
  {
    slug: "loan-guidance",
    title: "Loan Guidance",
    short: "Understand borrowing options, interest and repayment commitments.",
    description:
      "Explore borrowing options and understand interest rates, EMIs, fees and repayment commitments before making a borrowing decision.",
    icon: HandCoins,
    tag: "Loan Guidance",
    benefits: [
      "Understand common loan options",
      "Learn how interest and EMIs work",
      "Compare repayment terms and charges",
      "Evaluate borrowing within your budget",
    ],
  },
];

const allServices = [...services, ...generalServices];

// Page Hero
function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-100 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#3D7A89]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#3D7A89]/12 blur-3xl" />
      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#3D7A89] to-[#285866]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#3D7A89]">
          {eyebrow}
        </p>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/financial-calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3D7A89] to-[#285866] px-6 py-3.5 font-semibold text-white shadow-md shadow-[#3D7A89]/20 transition hover:from-[#326C79] hover:to-[#214B56]"
          >
            Financial Calculator <Calculator size={18} />
          </Link>

          <button
            type="button"
            onClick={openNiveshTrackApp}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-[#3D7A89] hover:text-[#3D7A89]"
          >
            Explore Services on App <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

// Fully Clickable Service Card
function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <Link
      to={`/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B8D0D5] hover:shadow-xl hover:shadow-[#3D7A89]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3D7A89] sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EAF2F3] to-[#D7E7EA] text-[#3D7A89] transition group-hover:bg-[#3D7A89] group-hover:text-white">
          <Icon size={27} />
        </div>

        <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-500">
          {service.tag}
        </span>
      </div>

      <h2 className="mt-6 text-xl font-bold text-slate-900">
        {service.title}
      </h2>

      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
        {service.short}
      </p>

      <span className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-bold text-[#3D7A89]">
        Explore Service
        <ArrowRight
          size={17}
          className="transition group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}

// Insurance Plan Card
function InsuranceCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EAF2F3] to-[#D7E7EA] text-[#3D7A89]">
        <Icon size={27} />
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

// Dedicated Insurance Page
function InsurancePage() {
  const individualPlans = [
    {
      icon: ShieldCheck,
      title: "Life / Term Insurance",
      description:
        "Explore life and term insurance options designed to provide financial protection to your family in your absence.",
    },
    {
      icon: HeartPulse,
      title: "Health Insurance",
      description:
        "Understand health insurance coverage for medical expenses, hospitalisation and eligible healthcare needs.",
    },
    {
      icon: Car,
      title: "Motor Insurance",
      description:
        "Explore insurance options for cars and two-wheelers, including applicable third-party and own-damage coverage.",
    },
    {
      icon: House,
      title: "Home Insurance",
      description:
        "Understand coverage options that may help protect your home and belongings against specified risks.",
    },
    {
      icon: Plane,
      title: "Travel Insurance",
      description:
        "Explore travel protection for eligible medical emergencies, trip disruptions and other covered travel-related events.",
    },
  ];

  const businessPlans = [
    {
      icon: Users,
      title: "Group Health Insurance",
      description:
        "Explore health coverage options for employees and eligible members of an organisation.",
    },
    {
      icon: HeartPulse,
      title: "Group Life Insurance",
      description:
        "Understand group life insurance options that can provide financial protection to eligible employees.",
    },
    {
      icon: Shield,
      title: "Fire Insurance",
      description:
        "Explore insurance coverage for eligible property and business assets against specified fire-related risks.",
    },
    {
      icon: Building2,
      title: "Property Insurance",
      description:
        "Understand protection options for commercial buildings, equipment, stock and other eligible property.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Directors & Officers Liability",
      description:
        "Explore liability insurance designed for eligible directors and officers against specified management-related claims.",
    },
  ];

  const advantages = [
    {
      icon: ShieldCheck,
      title: "Protection Against Uncertainties",
      description:
        "Understand insurance options that may help reduce the financial impact of unexpected events.",
    },
    {
      icon: Wallet,
      title: "Financial Planning Support",
      description:
        "Explore coverage options that can help you plan for potential financial responsibilities.",
    },
    {
      icon: BadgeCheck,
      title: "Multiple Insurance Options",
      description:
        "Explore life, health and general insurance products from available insurance partners.",
    },
    {
      icon: Headset,
      title: "Relationship Manager Support",
      description:
        "Get assistance in understanding insurance requirements and the next steps in the process.",
    },
    {
      icon: FileText,
      title: "Policy Information",
      description:
        "Understand policy features, terms, exclusions and documentation before making a decision.",
    },
    {
      icon: CheckCircle2,
      title: "Claim Process Assistance",
      description:
        "Get support in understanding the applicable claim process and documentation requirements.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Insurance Solutions"
        title="Insurance Plans for Every Stage of Life"
        description="Protect yourself, your family and your business against life's uncertainties. Explore insurance options and understand coverage that may suit your requirements."
      />

      {/* INSURANCE INTRO */}
      <section className="relative isolate overflow-hidden bg-white px-5 py-14 sm:px-8 lg:px-10">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#3D7A89]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#3D7A89]/10 blur-3xl" />
        <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#3D7A89]">
              Insurance Solutions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Financial Protection for What Matters Most
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Life is unpredictable. Insurance can help you prepare for
              unexpected events by providing financial protection according
              to the terms and conditions of the selected policy.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you are looking for personal coverage, family
              protection or business insurance, explore different insurance
              categories and understand their features before choosing a
              policy.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3D7A89] to-[#285866] px-6 py-3.5 font-semibold text-white shadow-md shadow-[#3D7A89]/20 transition hover:from-[#326C79] hover:to-[#214B56]"
            >
              Discuss Your Requirements <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#D7E5E8] bg-white p-8 sm:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#3D7A89] shadow-sm">
              <ShieldCheck size={34} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Protection for Every Need
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              From individual and family protection to business-related
              coverage, explore available insurance options through our
              insurance partners.
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Individual insurance",
                "Family protection",
                "Business insurance",
                "Insurance assistance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#3D7A89]"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDIVIDUAL INSURANCE */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-[#3D7A89]">
              Individual Insurance
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Insurance Plans for Individuals
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Explore insurance options designed to help protect you, your
              family, your vehicle and your property.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {individualPlans.map((plan) => (
              <InsuranceCard key={plan.title} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS INSURANCE */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-[#3D7A89]">
              Business Insurance
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Protection Solutions for Businesses
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Understand insurance options that may help businesses manage
              specified employee, property and operational risks.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessPlans.map((plan) => (
              <InsuranceCard key={plan.title} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-[#3D7A89]">
              Benefits of Insurance
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Why Consider Insurance?
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Insurance can be an important part of managing financial risks
              and preparing for unexpected situations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#EAF2F3] to-[#D7E7EA] text-[#3D7A89]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#3D7A89]">
              Why Nivesh Track
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Support to Help You Understand Insurance
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Choosing insurance requires understanding your needs,
              coverage options, policy terms and applicable exclusions.
              Our team can help you navigate the available information
              and connect with relevant insurance partners.
            </p>
          </div>

          <div className="space-y-5">
            {[
              "Assistance in understanding insurance requirements",
              "Access to available insurance partner options",
              "Support in understanding policy features and exclusions",
              "Relationship manager assistance",
              "Help understanding the applicable claim process",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#3D7A89]"
                />
                <p className="leading-7 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSURANCE CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1240px] rounded-3xl bg-gradient-to-r from-[#3D7A89] via-[#326C79] to-[#285866] p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold">
              Looking for the Right Insurance Option?
            </h2>

            <p className="mt-4 leading-7 text-[#EAF2F3]">
              Connect with our team to discuss your insurance requirements
              and understand the available options.
            </p>
          </div>

          <Link
            to="/contact"
            className="mt-7 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-[#2F626F] transition hover:bg-slate-100 lg:ml-8 lg:mt-0"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="bg-white px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1240px] rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs leading-6 text-slate-500">
            Insurance is the subject matter of solicitation. Insurance
            products, premiums, benefits, exclusions, eligibility and claim
            conditions are determined by the respective insurer and policy
            documents. Nivesh Track provides information and facilitates
            connections through relevant partners. Please review the
            applicable policy wording and terms before purchasing any
            insurance product.
          </p>
        </div>
      </section>
    </>
  );
}

// All Services Page
export function AllServices() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Financial Solutions for Your Life Goals"
        description="Explore financial planning, investment education and other services designed to help you make informed financial decisions."
      />

      <section className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#3D7A89]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#3D7A89]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Explore Our Services
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Find information about the financial topics that matter to you.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#3D7A89] via-[#326C79] to-[#285866] p-8 text-white sm:p-10 lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Have a financial question?
              </h2>

              <p className="mt-3 leading-7 text-[#EAF2F3]">
                Contact our team to discuss your requirements and learn
                which services may be relevant to your needs.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 transition hover:bg-slate-100 lg:ml-8 lg:mt-0"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// Individual Service Detail Page
export default function ServiceDetail() {
  const { slug } = useParams();

  const service = allServices.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="px-5 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Service Not Found
        </h1>

        <p className="mt-3 text-slate-600">
          Please select a service from our services page.
        </p>

        <Link
          to="/services"
          className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-[#3D7A89] to-[#285866] px-6 py-3 font-semibold text-white"
        >
          View All Services
        </Link>
      </section>
    );
  }

  // Insurance has its own dedicated page
  if (slug === "insurance") {
    return <InsurancePage />;
  }

  const Icon = service.icon;

  return (
    <>
      <PageHero
        eyebrow={service.tag}
        title={service.title}
        description={service.description}
      />

      <section className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#3D7A89]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#3D7A89]/10 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EAF2F3] to-[#D7E7EA] text-[#3D7A89]">
              <Icon size={28} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
              How We Can Help
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              {service.description}
            </p>

            <div className="mt-8 space-y-4">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#3D7A89]"
                  />

                  <p className="leading-7 text-slate-700">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-[#D7E5E8] bg-white p-7 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-[#3D7A89]">
              Get Started
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Let's discuss your needs.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Contact us to ask questions about this service and understand
              the next steps.
            </p>

            <Link
              to="/contact"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3D7A89] to-[#285866] px-5 py-3.5 font-semibold text-white shadow-md shadow-[#3D7A89]/20 transition hover:from-[#326C79] hover:to-[#214B56]"
            >
              Send an Enquiry <ArrowRight size={18} />
            </Link>

            <Link
              to="/services"
              className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#3D7A89]"
            >
              View All Services <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
