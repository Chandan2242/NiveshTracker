
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import logo from "../assets/NiveshTracklogo.webp";
import mutualfund from "../assets/mutualfund.png";
import amfi from "../assets/amfi-removebg-preview.png";

const APP_STORE_LINK =
  "https://apps.apple.com/in/app/nivesh-track/id6744318014";

const GOOGLE_PLAY_LINK =
  "https://play.google.com/store/apps/details?id=com.niveshtrack.niveshtrack&hl=en_IN";

const mapLink =
  "https://www.google.com/maps/dir//Wealth+Bees,+Janki+Vallabh+Complex,+Veer+Vinay+achowk,+near+Union+Bank,+Mohalla+Chikni,+Alijanpurva,+Balrampur,+Uttar+Pradesh+271201/@26.8951005,80.9336832,15z/data=!4m8!4m7!1m5!1s0x3999d95a5505dbc7:0x6e8a991c5710a5ac!2m2!1d82.1799882!2d27.4301134?entry=ttu&g_ep=EgoyMDI2MTEwNC4wIKXMDSoASAFQAw%3D%3D";

const columns = [
  {
    title: "SERVICES",
    links: [
      ["Mutual Fund & SIP", "/mutual-funds"],
      ["PMS", "/pms"],
      ["AIF", "/aif"],
      ["SIF", "/sif"],
      ["Insurance", "/insurance"],
      ["Tax & Estate Planning", "/tax-planning"],
      ["GIFT City Investing", "/gift-city-investing"],
    ],
  },
  {
    title: "CALCULATORS",
    links: [
      ["Goal SIP Calculator", "/financial-calculator"],
      ["Retirement Calculator", "/financial-calculator"],
      ["Step-up SIP Calculator", "/financial-calculator"],
      ["SWP Calculator", "/financial-calculator"],
    ],
  },
  {
    title: "RESOURCES",
    links: [
      ["Risk Profile", "/about-us"],
      ["Awareness Sessions", "/contact"],
      ["Relationship Manager", "/relationship-manager"],
      ["Financial Calculator", "/financial-calculator"],
    ],
  },
  {
    title: "COMPANY",
    links: [
      ["About Us", "/about-us"],
      ["Trust & Compliance", "/trust-compliance"],
      ["Contact Us", "/contact"],
    ],
  },
];

function FooterLink({ name, path }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (event) => {
    if (path !== "/financial-calculator") return;

    event.preventDefault();

    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
    }
  };

  return (
    <li>
      <Link
        to={path}
        onClick={handleClick}
        className="group inline-flex items-center gap-1 text-sm leading-6 text-slate-300 transition-all duration-200 hover:translate-x-1 hover:text-[#9CC4CC]"
      >
        {name}
        <ArrowUpRight
          size={13}
          className="opacity-0 transition-opacity group-hover:opacity-100"
        />
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      {/* FOOTER APP CTA */}
      <div
        id="niveshtrack-footer-app-target"
        className="scroll-mt-24 border-b border-slate-800"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-7 md:flex-row md:items-center">

          <div>
            <h3 className="text-lg font-bold tracking-tight text-white">
              Let's plan your financial future together.
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Connect with our team for assistance with your financial goals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {/* APP STORE BUTTON */}
            <a
              id="footer-app-store"
              href={APP_STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download NiveshTrack on the App Store"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-black px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:border-[#3D7A89] hover:bg-slate-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
                className="h-5 w-5 shrink-0 fill-white"
                aria-hidden="true"
              >
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.3-41.7-85.1-44.6-35.8-2.8-75 20.9-89.3 20.9-15.1 0-49.9-19.9-77.1-19.9C60.9 141.2 0 186.8 0 279.7c0 27.4 5 55.7 15.1 85 13.4 36.7 61.8 126.7 112.2 125.2 24.9-.6 42.5-17.7 75.7-17.7 32.2 0 48.4 17.7 76.2 17.7 50.8-.7 94.6-82.5 107.4-119.3-68.2-32.2-67.9-100-67.9-101.9zM261.6 103.1c27.5-32.6 25-62.2 24.2-72.9-24.3 1.4-52.4 16.5-68.4 34.7-17.7 19.7-28.1 44.1-25.9 71.6 26.2 2 50.2-11.5 70.1-33.4z" />
              </svg>
              <span>App Store</span>
            </a>

            {/* GOOGLE PLAY BUTTON */}
            <a
              id="footer-get-app"
              href={GOOGLE_PLAY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get the App on Google Play"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-black px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:border-[#3D7A89] hover:bg-slate-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              >
                <path fill="#00D7FE" d="M42 27C32 38 27 55 27 76v360c0 21 5 38 15 49l207-229L42 27Z" />
                <path fill="#00F076" d="m42 27 260 229 72-72L76 20C62 13 50 16 42 27Z" />
                <path fill="#FF3A44" d="M42 485c9 11 21 14 35 7l298-164-73-72L42 485Z" />
                <path fill="#FFCA00" d="m374 184-72 72 73 72 94-52c27-15 27-39 0-54l-95-38Z" />
              </svg>
              <span>Get the App</span>
            </a>

            {/* CALLBACK BUTTON */}
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-[#3D7A89] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#315F6A]"
            >
              Request a Callback
            </Link>

          </div>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">

          {/* COMPANY INFORMATION */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="NiveshTrack"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              NIVESH TRACK — A BRAND OF CADENCE FINSERVE PRIVATE LIMITED
            </p>

            <p className="mt-3 text-xs font-semibold tracking-wider text-[#9CC4CC]">
              AMFI-REGISTERED MFD · ARN-165724
            </p>

            <div className="mt-7 space-y-4">

              <a
                href="tel:+917800450600"
                className="flex items-center gap-3 text-sm text-slate-300 transition hover:text-[#9CC4CC]"
              >
                <Phone size={17} className="shrink-0 text-[#9CC4CC]" />
                +91 78004 50600
              </a>

              <a
                href="mailto:niveshtrack@gmail.com"
                className="flex items-center gap-3 text-sm text-slate-300 transition hover:text-[#9CC4CC]"
              >
                <Mail size={17} className="shrink-0 text-[#9CC4CC]" />
                niveshtrack@gmail.com
              </a>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm leading-6 text-slate-300 transition hover:text-[#9CC4CC]"
              >
                <MapPin size={17} className="mt-1 shrink-0 text-[#9CC4CC]" />
                <span>
                  Wealth Bees, Janki Vallabh Complex, Veer Vinayak Chowk,
                  Near Union Bank, Balrampur, Uttar Pradesh - 271201
                </span>
              </a>

            </div>
          </div>

          {/* FOOTER COLUMNS */}
          {columns.map((column) => (
            <div key={column.title}>

              <h4 className="mb-5 text-sm font-bold tracking-wider text-white">
                {column.title}
              </h4>

              <ul className="space-y-3">
                {column.links.map(([name, path]) => (
                  <FooterLink
                    key={name}
                    name={name}
                    path={path}
                  />
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* REGULATORY DISCLAIMER */}
        <div className="mt-14 border-t border-slate-800 pt-8">

          <h4 className="mb-4 text-sm font-bold tracking-wider text-white">
            REGULATORY DISCLAIMER
          </h4>

          <p className="text-xs leading-7 text-slate-400">
            Nivesh Track, a brand of Cadence Finserve Private Limited, is an
            AMFI-registered Mutual Fund Distributor (ARN-165724) and is not a
            SEBI-registered Investment Adviser. We are purely a distributor of
            mutual funds and earn our commission as a product distributor from
            Asset Management Companies; we do not charge investors any
            additional fee for this. Mutual fund investments are subject to
            market risks. The NAVs of schemes may go up or down depending on
            factors and forces affecting the securities market, including
            fluctuations in interest rates. Please read all scheme-related
            documents carefully before investing, including the Scheme
            Information Document and Key Information Memorandum. Past
            performance is not indicative of future performance. PMS, AIF,
            SIF, insurance, tax planning, estate planning and GIFT City
            investing are each governed by their own regulator, separate from
            our AMFI registration, and are offered only once the relevant
            registration or partner arrangement is confirmed and on file.
            Please visit our Trust & Compliance page for current status. While
            all efforts have been made to keep this website accurate, please
            refer to official scheme documents and regulatory notifications
            as the authentic source before acting on anything shown here.
            Nothing on this website constitutes investment advice, a
            recommendation, or an offer to buy or sell any security or scheme.
            For any clarification, write to niveshtrack@gmail.com.
          </p>

        </div>

        {/* APP DOWNLOAD IMAGES */}
        <div className="mt-8 border-t border-slate-800 pt-6">
          <div className="flex flex-row items-center justify-center gap-8 sm:gap-16 lg:gap-[350px]">

            {/* FIRST IMAGE - GOOGLE PLAY STORE */}
            <a
              href={GOOGLE_PLAY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download NiveshTrack from Google Play Store"
              className="block transition-transform duration-300 hover:scale-105"
            >
              <img
                src={amfi}
                alt="Google Play Store"
                className="h-[80px] w-auto max-w-[250px] object-contain"
              />
            </a>

            {/* SECOND IMAGE - APP STORE */}
            <a
              href={APP_STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download NiveshTrack from Apple App Store"
              className="block transition-transform duration-300 hover:scale-105"
            >
              <img
                src={mutualfund}
                alt="Apple App Store"
                className="h-[80px] w-auto max-w-[250px] object-contain"
              />
            </a>

          </div>
        </div>

        {/* COPYRIGHT AND TRUST LINKS */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">

          <p>
            © {new Date().getFullYear()} NiveshTrack. All rights reserved.
          </p>

          <Link
            to="/trust-compliance"
            className="transition hover:text-[#9CC4CC]"
          >
            Trust & Compliance
          </Link>

        </div>

        {/* SEPARATE BOTTOM LEGAL LINKS */}
        <div className="mt-5 border-t border-slate-800 pt-5">

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-400">

            <Link
              to="/privacy-policy"
              className="transition hover:text-[#9CC4CC]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/disclosure"
              className="transition hover:text-[#9CC4CC]"
            >
              Disclosure
            </Link>

            <Link
              to="/forms"
              className="transition hover:text-[#9CC4CC]"
            >
              Forms
            </Link>

          </div>
        </div>

      </div>
    </footer>
  );
}
