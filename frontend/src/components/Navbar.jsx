
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../assets/NiveshTracklogo.webp";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  EN: {
    aboutUs: "About Us",
    otherServices: "Services",
    theApp: "The app",
    calculators: "Financial Calculator",
    resources: "Resources",
    contact: "Contact",
    riskProfile: "Risk Profile",
    riskDescription: "A 2-minute self-assessment",
    awareness: "Awareness Session",
    awarenessDescription: "For your organization",
    relationshipManager: "Relationship Manager",
    trustCompliance: "Trust & Compliance",
    logout: "Logout",
    dashboard: "Dashboard",
    loginPanel: "Login Panel",
    login: "Login",
    signup: "Sign Up",
    getApp: "Get the app",
    closeMenu: "Close menu",
    openMenu: "Open menu",
    home: "NiveshTrack Home",
    services: {
      PMS: "PMS",
      AIF: "AIF",
      SIF: "SIF",
      Insurance: "Insurance",
      "Tax Planning": "Tax Planning",
      "Estate Planning": "Estate Planning",
      "GIFT City Investing": "GIFT City Investing",
    },
  },

  HI: {
    aboutUs: "हमारे बारे में",
    otherServices: "सेवाएँ",
    theApp: "ऐप",
    calculators: "फाइनेंशियल कैलकुलेटर",
    resources: "संसाधन",
    contact: "संपर्क",
    riskProfile: "जोखिम प्रोफाइल",
    riskDescription: "2 मिनट का स्वयं मूल्यांकन",
    awareness: "जागरूकता सत्र",
    awarenessDescription: "आपके संगठन के लिए",
    relationshipManager: "रिलेशनशिप मैनेजर",
    trustCompliance: "विश्वास और अनुपालन",
    logout: "लॉग आउट",
    dashboard: "Dashboard",
    loginPanel: "लॉगिन पैनल",
    login: "लॉगिन",
    signup: "साइन अप",
    getApp: "ऐप डाउनलोड करें",
    closeMenu: "मेन्यू बंद करें",
    openMenu: "मेन्यू खोलें",
    home: "NiveshTrack होम",
    services: {
      PMS: "PMS",
      AIF: "AIF",
      SIF: "SIF",
      Insurance: "बीमा",
      "Tax Planning": "टैक्स प्लानिंग",
      "Estate Planning": "एस्टेट प्लानिंग",
      "GIFT City Investing": "GIFT City निवेश",
    },
  },
};

const services = [
  { name: "PMS", path: "/pms" },
  { name: "AIF", path: "/aif" },
  { name: "SIF", path: "/sif" },
  { name: "Insurance", path: "/insurance" },
  { name: "Tax Planning", path: "/tax-planning" },
  { name: "Estate Planning", path: "/estate-planning" },
  { name: "GIFT City Investing", path: "/gift-city-investing" },
];

const FOOTER_APP_TARGET = "niveshtrack-footer-app-target";

function getAuthUser() {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const savedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  if (!token || !savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch {
    return null;
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [user, setUser] = useState(() => getAuthUser());

  const { language, setLanguage } = useLanguage();
  const t = translations[language] || translations.EN;

  const location = useLocation();
  const navigate = useNavigate();

  const resources = [
    {
      name: t.riskProfile,
      description: t.riskDescription,
      section: "risk-profile",
    },
    {
      name: t.awareness,
      description: t.awarenessDescription,
      section: "awareness",
    },
    {
      name: t.relationshipManager,
      path: "/relationship-manager",
    },
    {
      name: t.trustCompliance,
      path: "/trust-compliance",
    },
  ];

  useEffect(() => {
    setUser(getAuthUser());
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setResourcesOpen(false);
    setConnectOpen(false);
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  const goToSection = (id) => {
    closeMenu();

    const sectionId = id === "awareness" ? "guidance" : id;

    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate("/", {
        state: { scrollTo: sectionId },
      });
    }
  };

  const openAppSection = () => {
    goToSection("app");
  };

  const openFooterAppSection = () => {
    closeMenu();

    const footerTarget = document.getElementById(FOOTER_APP_TARGET);

    if (footerTarget) {
      footerTarget.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setUser(null);
    closeMenu();
    navigate("/");
  };

  // RESPONSIVE DESKTOP NAVIGATION TEXT
  const linkClass = ({ isActive }) =>
    `whitespace-nowrap text-[15px] 2xl:text-base font-bold transition-colors ${
      isActive
        ? "text-[#3D7A89]"
        : "text-slate-800 hover:text-[#3D7A89]"
    }`;

  const dropdownClass =
    "absolute left-0 top-full z-50 w-64 rounded-xl border border-slate-100 bg-white p-2 shadow-xl";

  const dropdownLinkClass =
    "block w-full cursor-pointer rounded-lg px-4 py-3 text-left text-[15px] font-semibold text-slate-800 transition hover:bg-[#3D7A89]/10 hover:text-[#3D7A89]";

  const dropdownButtonClass =
    "flex items-center gap-1 whitespace-nowrap text-[15px] 2xl:text-base font-bold text-slate-800 transition hover:text-[#3D7A89]";

  const handleResourceClick = (item) => {
    if (item.section) {
      goToSection(item.section);
    } else if (item.path) {
      closeMenu();
      navigate(item.path);
    }
  };

  const LanguageButtons = () => (
    <div className="flex shrink-0 items-center rounded-full border border-slate-200 p-1">
      <button
        type="button"
        onClick={() => changeLanguage("EN")}
        className={`rounded-full px-2.5 py-1.5 text-sm font-bold 2xl:px-3 2xl:py-2 ${
          language === "EN"
            ? "bg-[#3D7A89] text-white"
            : "text-slate-700 hover:text-[#3D7A89]"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("HI")}
        className={`rounded-full px-2.5 py-1.5 text-sm font-bold 2xl:px-3 2xl:py-2 ${
          language === "HI"
            ? "bg-[#3D7A89] text-white"
            : "text-slate-700 hover:text-[#3D7A89]"
        }`}
      >
        हिंदी
      </button>
    </div>
  );

  return (
    <header className="relative z-50 w-full bg-white shadow-sm">
      <nav
        className="navbar-inner mx-auto flex min-h-[76px] w-full items-center justify-between gap-3 px-3 sm:min-h-[88px] sm:px-5 md:px-6 lg:min-h-[100px] lg:px-8 xl:min-h-[108px] xl:gap-3 xl:px-6 2xl:min-h-[120px] 2xl:gap-6 2xl:px-12"
        aria-label="Main navigation"
      >
        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex min-w-0 shrink-0 items-center"
          aria-label={t.home}
        >
          <img
            src={logo}
            alt="NiveshTrack Logo"
            className="h-auto w-[125px] object-contain sm:w-[145px] md:w-[155px] lg:w-[165px] xl:w-[150px] 2xl:w-[190px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-6">
          <NavLink
            to="/about-us"
            className={linkClass}
            onClick={closeMenu}
          >
            {t.aboutUs}
          </NavLink>

          {/* SERVICES */}
          <div
            className="relative shrink-0"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={dropdownButtonClass}
            >
              {t.otherServices}
              <ChevronDown
                size={16}
                strokeWidth={2.5}
                className={`transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className={dropdownClass}>
                {services.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `${dropdownLinkClass} ${
                        isActive ? "bg-[#3D7A89]/10 text-[#3D7A89]" : ""
                      }`
                    }
                  >
                    {t.services[item.name]}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/financial-calculator"
            className={linkClass}
            onClick={closeMenu}
          >
            {t.calculators}
          </NavLink>

          {/* RESOURCES */}
          <div
            className="relative shrink-0"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setResourcesOpen((prev) => !prev)}
              aria-expanded={resourcesOpen}
              className={dropdownButtonClass}
            >
              {t.resources}
              <ChevronDown
                size={16}
                strokeWidth={2.5}
                className={`transition-transform ${
                  resourcesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {resourcesOpen && (
              <div className={dropdownClass}>
                {resources.map((item) => (
                  <button
                    key={item.section || item.path}
                    type="button"
                    onClick={() => handleResourceClick(item)}
                    className={dropdownLinkClass}
                  >
                    <span className="block">{item.name}</span>

                    {item.description && (
                      <span className="mt-1 block text-xs font-medium text-slate-500">
                        {item.description}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/contact"
            className={linkClass}
            onClick={closeMenu}
          >
            {t.contact}
          </NavLink>
        </div>

        {/* DESKTOP RIGHT SIDE */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex 2xl:gap-4">
          <LanguageButtons />

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="whitespace-nowrap rounded-lg bg-[#3D7A89] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#315F6A] 2xl:px-5 2xl:py-3 2xl:text-[15px]"
                >
                  {t.dashboard}
                </Link>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="whitespace-nowrap rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50 2xl:px-5 2xl:py-3 2xl:text-[15px]"
              >
                {t.logout}
              </button>
            </>
          ) : (
            <div
              className="relative shrink-0"
              onMouseEnter={() => setConnectOpen(true)}
              onMouseLeave={() => setConnectOpen(false)}
            >
              <button
                type="button"
                onClick={() => setConnectOpen((prev) => !prev)}
                aria-expanded={connectOpen}
                className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#3D7A89] px-3 py-2.5 text-sm font-semibold text-[#3D7A89] transition hover:bg-[#3D7A89]/10 2xl:gap-2 2xl:px-5 2xl:py-3 2xl:text-[15px]"
              >
                {t.loginPanel}
                <ChevronDown
                  size={16}
                  strokeWidth={2.5}
                  className={`transition-transform ${
                    connectOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {connectOpen && (
                <div className={`${dropdownClass} right-0 left-auto`}>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className={dropdownLinkClass}
                  >
                    {t.login}
                  </Link>

                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className={dropdownLinkClass}
                  >
                    {t.signup}
                  </Link>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={openFooterAppSection}
            className="flex min-h-[48px] w-[115px] shrink-0 items-center justify-center rounded-full bg-[#3D7A89] px-3 text-center text-sm font-bold leading-5 text-white transition hover:bg-[#315F6A] 2xl:min-h-[58px] 2xl:w-[155px] 2xl:px-5 2xl:text-[15px]"
          >
            {t.getApp}
          </button>
        </div>

        {/* MOBILE / TABLET MENU BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setServicesOpen(false);
            setResourcesOpen(false);
            setConnectOpen(false);
          }}
          className="shrink-0 rounded-lg p-2 text-slate-800 hover:bg-slate-100 xl:hidden"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* MOBILE / TABLET MENU */}
      {menuOpen && (
        <div className="max-h-[calc(100dvh-110px)] overflow-y-auto border-t border-slate-100 bg-white px-3 pb-5 pt-3 shadow-lg sm:px-5">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-1">
            <NavLink
              to="/about-us"
              onClick={closeMenu}
              className={dropdownLinkClass}
            >
              {t.aboutUs}
            </NavLink>

            {/* SERVICES */}
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t.otherServices}
              <ChevronDown
                size={18}
                className={servicesOpen ? "rotate-180" : ""}
              />
            </button>

            {servicesOpen && (
              <div className="ml-3 flex flex-col border-l-2 border-[#3D7A89]/25 pl-3">
                {services.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={dropdownLinkClass}
                  >
                    {t.services[item.name]}
                  </NavLink>
                ))}
              </div>
            )}

            <NavLink
              to="/financial-calculator"
              onClick={closeMenu}
              className={dropdownLinkClass}
            >
              {t.calculators}
            </NavLink>

            {/* RESOURCES */}
            <button
              type="button"
              onClick={() => setResourcesOpen((prev) => !prev)}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t.resources}
              <ChevronDown
                size={18}
                className={resourcesOpen ? "rotate-180" : ""}
              />
            </button>

            {resourcesOpen && (
              <div className="ml-3 flex flex-col border-l-2 border-[#3D7A89]/25 pl-3">
                {resources.map((item) => (
                  <button
                    key={item.section || item.path}
                    type="button"
                    onClick={() => handleResourceClick(item)}
                    className={dropdownLinkClass}
                  >
                    <span className="block">{item.name}</span>

                    {item.description && (
                      <span className="mt-1 block text-xs font-medium text-slate-500">
                        {item.description}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={dropdownLinkClass}
            >
              {t.contact}
            </NavLink>

            {/* LANGUAGE */}
            <div className="flex items-center gap-2 border-t border-slate-100 px-3 pt-4">
              <LanguageButtons />
            </div>

            {/* LOGIN / DASHBOARD / LOGOUT */}
            <div className="mt-2 border-t border-slate-100 pt-4">
              {user ? (
                <div className="flex flex-col gap-2">
                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={closeMenu}
                      className="w-full rounded-lg bg-[#3D7A89] px-4 py-3 text-center text-[15px] font-bold text-white"
                    >
                      {t.dashboard}
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-[15px] font-bold text-slate-800"
                  >
                    {t.logout}
                  </button>
                </div>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={() => setConnectOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-lg border border-[#3D7A89] px-4 py-3 text-left text-[15px] font-bold text-[#3D7A89]"
                  >
                    {t.loginPanel}
                    <ChevronDown
                      size={17}
                      className={connectOpen ? "rotate-180" : ""}
                    />
                  </button>

                  {connectOpen && (
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <Link
                        to="/login"
                        onClick={closeMenu}
                        className="rounded-lg border border-[#3D7A89] px-4 py-3 text-center text-[15px] font-bold text-[#3D7A89]"
                      >
                        {t.login}
                      </Link>

                      <Link
                        to="/signup"
                        onClick={closeMenu}
                        className="rounded-lg bg-[#3D7A89] px-4 py-3 text-center text-[15px] font-bold text-white"
                      >
                        {t.signup}
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* GET THE APP */}
            <button
              type="button"
              onClick={openFooterAppSection}
              className="mt-3 w-full rounded-full bg-[#3D7A89] px-5 py-3 text-center text-[15px] font-bold text-white transition hover:bg-[#315F6A]"
            >
              {t.getApp}
            </button>
          </div>
        </div>
      )}

      {/* BOTTOM TEAL STRIP */}
      <div className="h-[3px] w-full bg-[#3D7A89]" />
    </header>
  );
}
