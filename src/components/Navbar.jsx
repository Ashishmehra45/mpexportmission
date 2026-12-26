import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { MISSION_META } from "../data/missionData";

const NAV_LINKS = [
  { to: "/mission", label: "The Mission" },
  { to: "/pillars", label: "Pillars and Programmes" },
  { to: "/exporters", label: "For Exporters" },
  { to: "/documents", label: "Documents" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Route change hote hi mobile drawer auto-close
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6decd] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="flex h-[60px] items-center justify-between gap-3 overflow-hidden sm:h-[74px] lg:h-[78px]">
          <Link
            to="/"
            className="flex shrink-0 items-center focus:outline-none"
          >
            <img
              src="/logo.jpeg"
              alt="Mission Export from Madhya Pradesh"
              className="h-14 w-auto origin-left scale-125 object-contain mix-blend-multiply brightness-[1.04] contrast-[1.04] sm:h-16 lg:h-[72px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap text-[13px] font-medium transition-colors xl:text-[13.5px] ${
                    active
                      ? "text-[#721420] underline decoration-[#d4b46a] decoration-2 underline-offset-8"
                      : "text-[#1b0e10] hover:text-[#721420]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="whitespace-nowrap rounded-sm bg-[#721420] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#5a0f19] xl:px-5 xl:text-[13px]"
            >
              {MISSION_META.contactCta}
            </Link>
          </nav>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#e6decd] bg-[#faf7f2] text-[#1b0e10] transition hover:border-[#d4b46a] hover:text-[#721420] lg:hidden"
            aria-label="Toggle Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Drawer */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#e6decd] bg-white px-4 pb-5 pt-3 shadow-[0_18px_36px_-18px_rgba(40,6,11,0.22)] sm:px-5 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-sm border-l-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-[#721420] bg-[#faf7f2] font-semibold text-[#721420]"
                      : "border-transparent text-[#1b0e10] hover:bg-[#faf7f2] hover:text-[#721420]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2.5 rounded-sm bg-[#721420] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#5a0f19]"
            >
              {MISSION_META.contactCta}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}