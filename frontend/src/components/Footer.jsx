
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

const mapLink =
  "https://www.google.com/maps/dir/26.8992896,80.9182975/Wealth+Bees,+D-147,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow,+Uttar+Pradesh+226010/@26.8446714,80.9239315,13z/data=!4m10!4m9!1m1!1s0x399be38062793ec7:0xc145fb96bebd0a80!2m2!1d80.9996309!2d26.8633379!3e0!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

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
      ["Risk Profile", "/risk-profile"],
      ["Awareness Sessions", "/awareness-session"],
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
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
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

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-1">

        {/* COMPANY INFORMATION AND FOOTER COLUMNS */}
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
                <Phone
                  size={17}
                  className="shrink-0 text-[#9CC4CC]"
                />
                +91 78004 50600
              </a>

              <a
                href="mailto:niveshtrack@gmail.com"
                className="flex items-center gap-3 text-sm text-slate-300 transition hover:text-[#9CC4CC]"
              >
                <Mail
                  size={17}
                  className="shrink-0 text-[#9CC4CC]"
                />
                niveshtrack@gmail.com
              </a>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm leading-6 text-slate-300 transition hover:text-[#9CC4CC]"
              >
                <MapPin
                  size={17}
                  className="mt-1 shrink-0 text-[#9CC4CC]"
                />

                <span>
                  Wealth Bees, D-147, Vibhuti Khand, Gomti Nagar,
                  Lucknow, Uttar Pradesh - 226010, India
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
        <div className="mt-10 border-t border-slate-800 pt-6">

          <h4 className="mb-3 text-sm font-bold tracking-wider text-white">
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
        <div
          id="niveshtrack-footer-app-target"
          className="mt-6 border-t border-slate-800 pt-5"
        >
          <div className="flex flex-row items-center justify-center gap-8 sm:gap-16 lg:gap-[350px]">

            <img
              src={amfi}
              alt="Google Play Store"
              className="h-[80px] w-auto max-w-[250px] object-contain"
            />

            <img
              src={mutualfund}
              alt="Apple App Store"
              className="h-[80px] w-auto max-w-[250px] object-contain"
            />

          </div>
        </div>

        {/* COPYRIGHT AND TRUST LINKS */}
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-slate-800 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">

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

        {/* BOTTOM LEGAL LINKS */}
        <div className="mt-4 border-t border-slate-800 pt-4 pb-1">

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
