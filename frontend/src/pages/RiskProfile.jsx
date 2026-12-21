
import { useState } from "react";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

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

  const resetAssessment = () => {
    setRiskAnswers({});
    setRiskResult("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white px-5 py-12 text-slate-900 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#3D7A89] transition hover:text-[#285866]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3D7A89]/10 text-[#3D7A89]">
            <ShieldCheck size={30} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#3D7A89] sm:text-sm">
            Know yourself first
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            What kind of investor are you?
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            A two-minute self-assessment — not a substitute for the fuller
            risk-profiling your relationship manager will do as part of
            onboarding, in line with SEBI's KYC norms.
          </p>
        </div>

        <div className="space-y-6">
          {riskQuestions.map((item, index) => (
            <div
              key={item.question}
              className="rounded-2xl border border-[#3D7A89]/15 bg-white p-6 shadow-sm"
            >
              <h2 className="font-bold text-slate-900">
                {item.question}
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {item.options.map(([label, score]) => (
                  <label
                    key={label}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${
                      riskAnswers[index]?.label === label
                        ? "border-[#3D7A89] bg-[#3D7A89]/5"
                        : "border-slate-200 hover:border-[#3D7A89]/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`risk-${index}`}
                      checked={riskAnswers[index]?.label === label}
                      onChange={() => {
                        setRiskAnswers((previous) => ({
                          ...previous,
                          [index]: { label, score },
                        }));
                        setRiskResult("");
                      }}
                      className="accent-[#3D7A89]"
                    />

                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={calculateRisk}
          className="mt-7 w-full rounded-xl bg-[#3D7A89] px-6 py-4 font-bold text-white transition hover:bg-[#326674]"
        >
          See my risk profile
        </button>

        {riskResult && (
          <div className="mt-5 rounded-2xl border border-[#3D7A89]/25 bg-white p-6 text-center shadow-sm">
            <p className="text-sm text-slate-500">
              Your indicative risk profile
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#3D7A89]">
              {riskResult}
            </h2>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              This is an educational self-assessment only, not an official
              risk profile or investment recommendation.
            </p>

            <button
              type="button"
              onClick={resetAssessment}
              className="mt-5 rounded-xl border border-[#3D7A89] px-5 py-3 text-sm font-bold text-[#3D7A89] transition hover:bg-[#3D7A89]/5"
            >
              Retake assessment
            </button>
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          This assessment is for educational purposes only. It does not
          constitute investment advice or an official risk assessment.
          Investments are subject to market risks.
        </p>

      </div>
    </div>
  );
}
