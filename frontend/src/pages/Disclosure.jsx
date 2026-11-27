
import React from "react";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

import disclosureImage from "../assets/disclosure.png";

export default function Disclosure() {
  return (
    <div className="min-h-screen bg-[#f3faf6] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* PAGE HEADER */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A89]">
            NiveshTrack
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Disclosure
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            Transparency and disclosure of commission earned by us as an
            organisation.
          </p>
        </div>

        {/* DISCLOSURE CONTENT */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">

          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3D7A89]/10 text-[#3D7A89]">
              <FileText size={22} />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Our Disclosure
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-base">
            <p>
              We are purely distributor of mutual funds and hence earn our
              commission as a product distributor. However, incidental to
              our services we provide services like fixed deposits, bonds
              etc. We do not charge any extra fees for any of these
              incidental services.
            </p>

            <p>
              As a part of our disclosure norms, below are the details of
              the commission earned by us as an organisation. We keep a
              very transparent and clear disclosure of our earnings for
              the understanding of our clients.
            </p>
          </div>

          {/* DISCLOSURE IMAGE */}
          <div className="mt-10">
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Commission Earned by Our Organisation
            </h3>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
              <img
                src={disclosureImage}
                alt="Commission disclosure details"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* COMMISSION DISCLOSURES LINK */}
          <div className="mt-8 rounded-xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">
              Scheme-wise Commission Disclosures
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              View commission received in a particular scheme, category-wise.
            </p>

            <Link
              to="/commission-disclosures"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#3D7A89] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#326775]"
            >
              Commission Disclosures
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
