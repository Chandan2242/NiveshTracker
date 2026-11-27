
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#f3faf6] px-5 py-16">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <h1 className="mb-8 text-center text-3xl font-bold text-[#3D7A89] sm:text-4xl">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-[15px] leading-8 text-gray-700">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              What We Collect
            </h2>

            <p className="mb-2 font-medium">
              We may collect the following information:
            </p>

            <p><strong>Name and contact details</strong></p>

            <p>
              We may collect personal information directly from you, such as
              your name, email address, contact details, or other identifiers,
              when you register an account, make a purchase, or interact with
              certain features of the application.
            </p>

            <p>
              Your personal information is used to provide you with access to
              the application's features and functionalities, personalize
              your experience, and communicate with you about your account or
              transactions.
            </p>

            <p>
              We implement industry-standard security measures to protect
              your personal information from unauthorized access, alteration,
              disclosure, or destruction.
            </p>

            <p>
              You have the right to control and manage your personal
              information within the application. You can update your account
              details, manage your communication preferences, or exercise
              your rights under applicable data protection laws.
            </p>

            <p>
              You can also choose to delete your account or request the
              deletion of certain personal information by contacting us
              through the provided channels or using the option available on
              the app settings page.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              Collection and Use of Image Data
            </h2>

            <p>
              When you grant permission, our application may access your
              device's camera or photo gallery to enable features that involve
              capturing or uploading images.
            </p>

            <p>
              The images you upload or capture within our application may be
              used for document verification during Video KYC.
            </p>

            <p>
              We do not share your image data with third parties unless
              required by law or necessary to provide the services you have
              requested.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              Use of Location Data
            </h2>

            <p>
              We access your location to verify your identity and grant access
              to the application's features and functionalities.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              Security
            </h2>

            <p>
              We are committed to ensuring that your information is secure.
              In order to prevent unauthorized access or disclosure, we have
              put in place suitable physical, electronic, and managerial
              procedures to safeguard and secure the information we collect
              online.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
