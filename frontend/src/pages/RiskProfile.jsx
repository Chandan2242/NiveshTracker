
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const riskQuestions = [
  {
    question: "1. Your age bracket",
    options: [
      ["Under 30", 3],
      ["30–45", 3],
      ["46–55", 2],
      ["Above 55", 1],
    ],
  },
  {
    question: "2. How long before you'll likely need this money?",
    options: [
      ["Under 1 year", 1],
      ["1–3 years", 2],
      ["3–7 years", 3],
      ["7+ years", 4],
    ],
  },
  {
    question: "3. Your portfolio drops 20% in a month. You:",
    options: [
      ["Sell everything", 1],
      ["Sell some, to be safe", 2],
      ["Do nothing, wait it out", 3],
      ["Invest more while it's down", 4],
    ],
  },
  {
    question: "4. Your main goal with this money",
    options: [
      ["Protect what I have", 1],
      ["A regular income", 2],
      ["Balanced growth", 3],
      ["Maximum long-term growth", 4],
    ],
  },
  {
    question: "5. Your investing experience so far",
    options: [
      ["None", 1],
      ["Some — mutual funds or FDs", 2],
      ["Moderate — direct equities too", 3],
      ["Experienced across several asset classes", 4],
    ],
  },
  {
    question: "6. Your income stability",
    options: [
      ["Irregular / uncertain", 1],
      ["Stable, single source", 2],
      ["Stable, multiple sources", 3],
      ["Very stable, with surplus", 4],
    ],
  },
];

export default function RiskProfile() {
  const [riskAnswers, setRiskAnswers] = useState({});
  const [riskResult, setRiskResult] = useState("");

  const calculateRisk = () => {
    const answers = Object.values(riskAnswers);

    if (answers.length !== 6) {
      alert("Please answer all six questions.");
      return;
    }

    const score = answers.reduce(
      (total, answer) => total + Number(answer.score),
      0
    );

    if (score <= 7) {
      setRiskResult("Conservative");
    } else if (score <= 13) {
      setRiskResult("Moderate");
    } else if (score <= 19) {
      setRiskResult("Growth-oriented");
    } else {
      setRiskResult("Aggressive");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-slate-800">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link
            to="/"
            className="text-xl font-extrabold tracking-tight text-[#173B45]"
          >
            Nivesh<span className="text-[#3D7A89]">Track</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-[#3D7A89] transition hover:text-[#173B45]"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Risk Profile Section */}
      <main className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#3D7A89]">
            Know yourself first
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#173B45] sm:text-4xl">
            What kind of investor are you?
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            A two-minute self-assessment — not a substitute for the fuller
            risk-profiling your relationship manager will do as part of
            onboarding, in line with SEBI's KYC norms.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-9">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#173B45]">
              Risk Assessment
            </h2>

            <span className="rounded-full bg-[#3D7A89]/10 px-4 py-2 text-xs font-bold text-[#3D7A89]">
              2 Minute Assessment
            </span>
          </div>

          <div className="space-y-8">
            {riskQuestions.map((item, index) => (
              <div
                key={index}
                className="border-b border-slate-100 pb-7 last:border-0 last:pb-0"
              >
                <h3 className="mb-4 text-base font-bold leading-7 text-slate-800">
                  {item.question}
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  {item.options.map(([label, score]) => (
                    <label
                      key={label}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm transition ${
                        riskAnswers[index]?.label === label
                          ? "border-[#3D7A89] bg-[#3D7A89]/5"
                          : "border-slate-200 hover:border-[#3D7A89]/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`risk-question-${index}`}
                        checked={riskAnswers[index]?.label === label}
                        onChange={() => {
                          setRiskAnswers((prev) => ({
                            ...prev,
                            [index]: { label, score },
                          }));
                          setRiskResult("");
                        }}
                        className="h-4 w-4 accent-[#3D7A89]"
                      />

                      <span className="font-medium text-slate-700">
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={calculateRisk}
              className="w-full rounded-xl bg-[#3D7A89] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#285C69] hover:shadow-lg"
            >
              See my risk profile
            </button>
          </div>

          {riskResult && (
            <div className="mt-7 rounded-2xl border border-[#3D7A89]/20 bg-[#3D7A89]/5 p-6 text-center">
              <p className="text-sm font-semibold text-slate-600">
                Your indicative risk profile
              </p>

              <h3 className="mt-2 text-2xl font-extrabold text-[#3D7A89]">
                {riskResult}
              </h3>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                This is an educational self-assessment only, not an official
                risk profile or investment recommendation.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
