
import React from "react";
import { Upload, User, Users, FileText, MapPin } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#3D7A89] focus:ring-2 focus:ring-[#3D7A89]/20";

const labelClass = "mb-2 block text-sm font-medium text-slate-700";

function Field({ label, required = false, children }) {
  return (
    <div>
      <label className={labelClass}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function AddressFields({ prefix }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="md:col-span-2">
        <Field label="Address Line 1" required>
          <input
            className={inputClass}
            placeholder="Enter address line 1"
            required
          />
        </Field>
      </div>

      <div className="md:col-span-2">
        <Field label="Address Line 2">
          <input
            className={inputClass}
            placeholder="Enter address line 2"
          />
        </Field>
      </div>

      <Field label="City" required>
        <input className={inputClass} placeholder="Enter city" required />
      </Field>

      <Field label="State / Province / Region" required>
        <input className={inputClass} placeholder="Enter state" required />
      </Field>

      <Field label="Pin Code / Postal Code" required>
        <input
          className={inputClass}
          placeholder="Enter PIN code"
          required
        />
      </Field>

      <Field label="Country" required>
        <select className={inputClass} defaultValue="India" required>
          <option value="India">India</option>
        </select>
      </Field>
    </div>
  );
}

function DocumentUpload({ label }) {
  return (
    <Field label={label} required>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 transition hover:border-[#3D7A89] hover:bg-[#3D7A89]/5">
        <Upload className="text-[#3D7A89]" size={22} />

        <div>
          <p className="text-sm font-medium text-slate-700">
            Choose File
          </p>
          <p className="text-xs text-slate-500">
            Upload JPG, PNG or PDF
          </p>
        </div>

        <input
          type="file"
          className="hidden"
          accept=".jpg,.jpeg,.png,.pdf"
          required
        />
      </label>
    </Field>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="rounded-xl bg-[#3D7A89]/10 p-3 text-[#3D7A89]">
          <Icon size={21} />
        </div>

        <h2 className="text-lg font-semibold text-slate-800">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

export default function Onboarding() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Onboarding form frontend is ready. Backend connection will be added later."
    );
  };

  return (
    <div className="min-h-screen bg-[#f3faf6] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* PAGE HEADER */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#3D7A89]">
            NiveshTrack
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Client Onboarding
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Please fill in the details below to complete your onboarding process.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* REFERENCE DETAILS */}
          <Section icon={FileText} title="Reference Details">
            <Field label="Reference">
              <input
                className={inputClass}
                placeholder="Enter reference name or code"
              />
            </Field>
          </Section>

          {/* APPLICANT DETAILS */}
          <Section icon={User} title="Applicant Details">
            <div className="grid gap-5 md:grid-cols-2">

              <Field label="First Name" required>
                <input
                  className={inputClass}
                  placeholder="First name"
                  required
                />
              </Field>

              <Field label="Middle Name">
                <input
                  className={inputClass}
                  placeholder="Middle name"
                />
              </Field>

              <Field label="Last Name" required>
                <input
                  className={inputClass}
                  placeholder="Last name"
                  required
                />
              </Field>

              <Field label="Date of Birth" required>
                <input
                  type="date"
                  className={inputClass}
                  required
                />
              </Field>

              <Field label="Occupation" required>
                <select
                  className={inputClass}
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select occupation
                  </option>
                  <option>Private Sector</option>
                  <option>Government Sector</option>
                  <option>Business</option>
                  <option>Self Employed</option>
                  <option>Professional</option>
                  <option>Retired</option>
                  <option>Student</option>
                  <option>Other</option>
                </select>
              </Field>

              <Field label="Income Slab" required>
                <select
                  className={inputClass}
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select income slab
                  </option>
                  <option>Below ₹1 Lakh</option>
                  <option>₹1 Lakh - ₹5 Lakhs</option>
                  <option>₹5 Lakhs - ₹10 Lakhs</option>
                  <option>₹10 Lakhs - ₹25 Lakhs</option>
                  <option>₹25 Lakhs - ₹50 Lakhs</option>
                  <option>Above ₹50 Lakhs</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Mother's Name" required>
                  <input
                    className={inputClass}
                    placeholder="Enter mother's full name"
                    required
                  />
                </Field>
              </div>

            </div>
          </Section>

          {/* APPLICANT ADDRESS */}
          <Section icon={MapPin} title="Applicant Address">
            <AddressFields prefix="applicant" />
          </Section>

          {/* CONTACT DETAILS */}
          <Section icon={User} title="Contact Details">
            <div className="grid gap-5 md:grid-cols-2">

              <Field label="Email Address" required>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="example@email.com"
                  required
                />
              </Field>

              <Field label="Mobile Number" required>
                <input
                  type="tel"
                  className={inputClass}
                  placeholder="Enter mobile number"
                  required
                />
              </Field>

            </div>
          </Section>

          {/* NOMINEE DETAILS */}
          <Section icon={Users} title="Nominee Details">
            <div className="space-y-6">

              <Field label="Nominee Full Name" required>
                <input
                  className={inputClass}
                  placeholder="Enter nominee full name"
                  required
                />
              </Field>

              <div>
                <h3 className="mb-4 text-sm font-semibold text-slate-700">
                  Nominee Address
                </h3>

                <AddressFields prefix="nominee" />
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <Field label="Nominee DOB" required>
                  <input
                    type="date"
                    className={inputClass}
                    required
                  />
                </Field>

                <Field label="Nominee Email" required>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="Nominee email"
                    required
                  />
                </Field>

                <Field label="Nominee Mobile Number" required>
                  <input
                    type="tel"
                    className={inputClass}
                    placeholder="Nominee mobile number"
                    required
                  />
                </Field>

                <Field label="Nominee Relationship" required>
                  <select
                    className={inputClass}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select relationship
                    </option>
                    <option>Spouse</option>
                    <option>Father</option>
                    <option>Mother</option>
                    <option>Son</option>
                    <option>Daughter</option>
                    <option>Brother</option>
                    <option>Sister</option>
                    <option>Other</option>
                  </select>
                </Field>

              </div>
            </div>
          </Section>

          {/* DOCUMENT UPLOADS */}
          <Section icon={Upload} title="Document Uploads">
            <div className="grid gap-5 md:grid-cols-2">
              <DocumentUpload label="Cancelled Cheque" />

              <DocumentUpload label="Client Aadhaar Card Front" />

              <DocumentUpload label="Client Aadhaar Card Back" />

              <DocumentUpload label="Client PAN Card" />

              <DocumentUpload label="Nominee ID (PAN / Aadhaar / Driving License)" />
            </div>
          </Section>

          {/* ADDITIONAL INFORMATION */}
          <Section icon={FileText} title="Additional Information">
            <Field label="Comment or Message">
              <textarea
                className={inputClass}
                rows="4"
                placeholder="Enter your comment or message..."
              />
            </Field>
          </Section>

          {/* SUBMIT BUTTON */}
          <div className="rounded-2xl border border-[#3D7A89]/20 bg-white p-5 text-center shadow-sm">
            <p className="mb-4 text-xs leading-5 text-slate-500">
              Please review all the information before submitting the form.
            </p>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#3D7A89] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#3D7A89]/20 transition hover:bg-[#326775] sm:w-auto"
            >
              Submit Onboarding Form
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
