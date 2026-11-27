
import React from "react";
import { ExternalLink, FileText } from "lucide-react";

import commissionImage from "../assets/Commission Disclosures.png";

export default function CommissionDisclosures() {
  return (
    <div className="min-h-screen bg-[#f3faf6] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A89]">
            NiveshTrack
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Commission Disclosures
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            Commission received in a particular mutual fund scheme,
            category-wise.
          </p>
        </div>

        {/* IMAGE SECTION */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3D7A89]/10 text-[#3D7A89]">
              <FileText size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Commission Details
              </h2>

              <p className="text-sm text-slate-500">
                Category-wise commission disclosure
              </p>
            </div>
          </div>

          {/* COMMISSION IMAGE */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
            <img
              src={commissionImage}
              alt="Commission Disclosures"
              className="h-auto w-full object-contain"
            />
          </div>

        </div>

      

      </div>
    </div>
  );
}
