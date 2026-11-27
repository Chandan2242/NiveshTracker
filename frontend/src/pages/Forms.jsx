
import React from "react";
import { Link } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";

export default function Forms() {
  return (
    <div className="min-h-screen bg-[#f3faf6] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A89]">
            NiveshTrack
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Forms
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Access the required forms below.
          </p>
        </div>

        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:shadow-md sm:p-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3D7A89]/10 text-[#3D7A89]">
            <FileText size={30} />
          </div>

          <h2 className="text-xl font-bold text-slate-800">
            Nivesh Onboarding Form
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Complete your client onboarding process by filling out the form
            with the required details.
          </p>

          <Link
            to="/onboarding"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#3D7A89] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#326775]"
          >
            Click Here
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}

