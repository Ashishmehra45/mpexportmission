import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ExternalLink,
  Phone,
  Mail,
  Building2,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About the Mission", to: "/about" },
  { label: "Pillars & Programmes", to: "/pillars" },
  { label: "Districts", to: "/districts" },
  { label: "Market Access", to: "/market-access" },
  { label: "Infrastructure", to: "/infrastructure" },
  { label: "Resources & Updates", to: "/resources" },
];

// Apne official external portals aur PDF file paths yahan update kar dein
const IMPORTANT_LINKS = [
  { label: "MPIDC", href: "#mpidc" },
  { label: "Directorate General of Foreign Trade (DGFT)", href: "#dgft" },
  { label: "Export Promotion Policy 2025", href: "#export-promotion-policy-2025" },
  { label: "FTA Handbook for Exporters", href: "#fta-handbook" },
  { label: "District Export Action Plans", to: "/districts" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Disclaimer", to: "/disclaimer" },
  { label: "Accessibility", to: "/accessibility" },
  { label: "Sitemap", to: "/sitemap" },
];

function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="40" height="40" rx="11" fill="#FFFFFF" />
        <path
          d="M11 26.5V17.5L19 13L27 17.5V26.5L19 31L11 26.5Z"
          stroke="#00A0F6"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M11 17.5L19 22L27 17.5M19 22V31"
          stroke="#00A0F6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 14L33 10.5M33 10.5L32.2 17.8M33 10.5L26.8 10.2"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-[1.04]">
        <span className="text-[15px] font-extrabold tracking-[-0.02em] text-[#111827] whitespace-nowrap">
          MP EXPORT
        </span>
        <span className="text-[13px] font-extrabold tracking-[0.04em] text-[#00A0F6] whitespace-nowrap">
          10X
        </span>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white pt-10 px-3 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1440px] rounded-t-[32px] border border-b-0 border-[#DCEEFF] bg-[#F2F9FF]">
        {/* Top Accent Strip */}
        <div className="h-1.5 w-full rounded-t-[32px] bg-[#00A0F6]" />

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-14">
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0F6]"
              aria-label="MP Export 10X Home"
            >
              <BrandLogo />
            </Link>

            <p className="mt-3 text-[13.5px] font-bold tracking-[-0.01em] text-[#0284C7]">
              Mission Export from Madhya Pradesh
            </p>

            <p className="mt-3 max-w-[340px] text-[13.5px] leading-[1.65] text-slate-600">
              A Government of Madhya Pradesh initiative to strengthen the
              state&apos;s export ecosystem, promote local industries and connect
              Madhya Pradesh&apos;s products with global markets.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#111827]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#00A0F6] focus-visible:outline-none focus-visible:text-[#00A0F6]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#111827]">
              Important Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {IMPORTANT_LINKS.map((item) => {
                const isExternalUrl =
                  item.href &&
                  (item.href.startsWith("http") || item.href.endsWith(".pdf"));

                return (
                  <li key={item.label}>
                    {item.to ? (
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#00A0F6] focus-visible:outline-none focus-visible:text-[#00A0F6]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target={isExternalUrl ? "_blank" : undefined}
                        rel={isExternalUrl ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#00A0F6] focus-visible:outline-none focus-visible:text-[#00A0F6]"
                      >
                        <span>{item.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-[#00A0F6]" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#111827]">
              Contact Us
            </h3>

            <div className="mt-4 rounded-2xl border border-[#DCEEFF] bg-white p-4 shadow-[0_8px_24px_-18px_rgba(0,160,246,0.35)]">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EBF7FF] text-[#00A0F6]">
                  <Building2 className="h-4 w-4" />
                </span>
                <div className="text-[13px] leading-[1.45]">
                  <p className="font-bold text-[#111827]">
                    M.P. Industrial Development Corporation (MPIDC)
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Government of Madhya Pradesh
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-[#EDF4FC] pt-3.5 text-[13px]">
                <a
                  href="tel:07552577145"
                  className="group flex items-center gap-2.5 text-slate-700 transition-colors hover:text-[#00A0F6]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EBF7FF] text-[#00A0F6] transition-colors group-hover:bg-[#00A0F6] group-hover:text-white">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.04em] text-slate-400">
                      Export Helpline
                    </span>
                    <span className="font-semibold text-[#111827] group-hover:text-[#00A0F6]">
                      0755-2577145
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:export.investment@mpidc.co.in"
                  className="group flex items-center gap-2.5 text-slate-700 transition-colors hover:text-[#00A0F6]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EBF7FF] text-[#00A0F6] transition-colors group-hover:bg-[#00A0F6] group-hover:text-white">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.04em] text-slate-400">
                      Email
                    </span>
                    <span className="block break-all font-semibold text-[#111827] group-hover:text-[#00A0F6]">
                      export.investment@mpidc.co.in
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="border-t border-[#DCEEFF] px-6 py-5 sm:px-10 lg:px-12">
          <div className="flex flex-col items-center justify-between gap-3 text-center text-[12.5px] text-slate-600 lg:flex-row lg:text-left">
            <p className="font-medium text-slate-700">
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
                    className="font-medium text-slate-600 transition-colors hover:text-[#00A0F6]"
                  >
                    {item.label}
                  </Link>
                  {idx < LEGAL_LINKS.length - 1 && (
                    <span aria-hidden="true" className="text-[#B8D7F2]">
                      |
                    </span>
                  )}
                </Fragment>
              ))}
            </nav>

            <p className="inline-flex items-center gap-2 font-semibold text-[#0284C7]">
              <span
                className="h-2 w-2 rounded-full bg-[#00A0F6]"
                aria-hidden="true"
              />
              Taking Madhya Pradesh&apos;s Products to the World.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}