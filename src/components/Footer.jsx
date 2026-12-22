import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Phone,
  Mail,
  Building2,
  MapPin,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About the Mission", to: "/about" },
  { label: "Pillars & Programmes", to: "/pillars" },
  { label: "Districts", to: "/district" },
  { label: "Market Access", to: "/market-access" },
  { label: "Infrastructure", to: "/infrastructure" },
  { label: "Resources & Updates", to: "/resource" },
  { label: "Contact Us", to: "/contact" },
];

const IMPORTANT_LINKS = [
  { label: "MPIDC – Invest Madhya Pradesh", href: "https://invest.mp.gov.in/" },
  {
    label: "Directorate General of Foreign Trade (DGFT)",
    href: "https://www.dgft.gov.in/",
  },
  { label: "Export Promotion Policy 2025", to: "/resource" },
  { label: "FTA Handbook for Exporters", to: "/resource" },
  { label: "District Export Action Plans", to: "/district" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Disclaimer", to: "/disclaimer" },
  { label: "Accessibility", to: "/accessibility" },
  { label: "Sitemap", to: "/sitemap" },
];

function FooterBrandLogo() {
  return (
    <div className="flex select-none items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#154378] text-white">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4 15.5V8.5L11 4.5L18 8.5V15.5L11 19.5L4 15.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M4 8.5L11 12.5L18 8.5M11 12.5V19.5"
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 6.5L21 3.5M21 3.5L20.4 8.2M21 3.5L16.4 3.2"
            stroke="#60A5FA"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-serif-gov whitespace-nowrap text-[17px] font-bold tracking-[-0.01em] text-white">
          MP EXPORT <span className="text-[#60A5FA]">10X</span>
        </span>
        <span className="mt-1 whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#BFDBFE]">
          Government of Madhya Pradesh
        </span>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#071B34] text-slate-200">
      {/* Clean Single Top Accent Line */}
      <div className="h-[3px] w-full bg-[#1D5FA7]" aria-hidden="true" />

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Mission Identity */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              aria-label="MP Export 10X Home"
            >
              <FooterBrandLogo />
            </Link>

            <p className="mt-4 text-[14px] font-semibold text-[#93C5FD]">
              Mission Export from Madhya Pradesh
            </p>

            <p className="mt-2.5 max-w-[350px] text-[13.5px] font-normal leading-[1.7] text-slate-300">
              A Government of Madhya Pradesh initiative to strengthen the
              state&apos;s export ecosystem, promote local industries and
              connect Madhya Pradesh&apos;s products with global markets.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[11.5px] font-medium text-[#DBEAFE]">
              <span>Mission Period: 2026-27 to 2035-36</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <div className="mt-2.5 h-[2px] w-8 bg-[#3B82C4]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-[13.5px] font-normal text-slate-300 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-0.5 text-[#60A5FA] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Important Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white">
              Important Links
            </h3>
            <div className="mt-2.5 h-[2px] w-8 bg-[#3B82C4]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {IMPORTANT_LINKS.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] font-normal text-slate-300 transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-0.5 text-[#60A5FA] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[13.5px] font-normal text-slate-300 transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-[#60A5FA]" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Office Details */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white">
              Official Contact
            </h3>
            <div className="mt-2.5 h-[2px] w-8 bg-[#3B82C4]" aria-hidden="true" />

            <div className="mt-4 rounded-xl border border-white/10 bg-[#0B2545] p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#154378] text-[#BFDBFE]">
                  <Building2 className="h-4 w-4" />
                </span>
                <div className="text-[13px] leading-[1.45]">
                  <p className="font-semibold text-white">
                    M.P. Industrial Development Corporation (MPIDC)
                  </p>
                  <p className="mt-0.5 font-normal text-slate-300">
                    Department of Industrial Policy &amp; Investment Promotion
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3.5 text-[13px]">
                <a
                  href="tel:07552577145"
                  className="flex items-center gap-2.5 font-medium text-slate-200 transition-colors hover:text-white tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>0755-2577145</span>
                </a>

                <a
                  href="mailto:export.investment@mpidc.co.in"
                  className="flex items-center gap-2.5 break-all font-medium text-slate-200 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>export.investment@mpidc.co.in</span>
                </a>

                <p className="flex items-start gap-2.5 text-[12.5px] font-normal text-slate-300">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>21 Arera Hills, Bhopal 462011, Madhya Pradesh</span>
                </p>
              </div>

              <Link
                to="/contact"
                className="group mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-[12.5px] font-semibold text-[#DBEAFE] transition-colors hover:border-[#3B82C4] hover:bg-[#154378] hover:text-white"
              >
                <span>Send an Inquiry</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#051324]">
        <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-3 px-4 py-5 text-center text-[12.5px] text-slate-400 sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <p className="font-normal text-slate-300">
            &copy; 2026 Government of Madhya Pradesh. All Rights Reserved.
          </p>

          <nav
            aria-label="Footer Legal Links"
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5"
          >
            {LEGAL_LINKS.map((item, idx) => (
              <Fragment key={item.to}>
                <Link
                  to={item.to}
                  className="font-normal text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
                {idx < LEGAL_LINKS.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    |
                  </span>
                )}
              </Fragment>
            ))}
          </nav>

          <p className="font-medium text-[#93C5FD]">
            Taking Madhya Pradesh&apos;s Products to the World.
          </p>
        </div>
      </div>
    </footer>
  );
}