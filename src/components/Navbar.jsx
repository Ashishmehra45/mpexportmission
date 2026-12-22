import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X, ArrowRight, ArrowUpRight } from "lucide-react";

export const NAV_ITEMS = [
  { label: "Home", to: "/", end: true },
  { label: "About the Mission", to: "/about" },
  { label: "Pillars & Programmes", to: "/pillars" },
  { label: "Districts", to: "/district" },
  { label: "Market Access", to: "/market-access" },
  { label: "Infrastructure", to: "/infrastructure" },
  { label: "Resources & Updates", to: "/resource" },
];

function BrandLogo() {
  return (
    <div className="flex select-none items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2545] text-white shadow-sm">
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
        <span className="font-serif-gov whitespace-nowrap text-[16px] font-bold tracking-[-0.01em] text-[#051324]">
          MP EXPORT <span className="text-[#1D5FA7]">10X</span>
        </span>
        <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
          Govt. of Madhya Pradesh
        </span>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const isContactActive = pathname === "/contact";

  useEffect(() => {
    setIsDrawerOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "border-b border-slate-200 bg-white/95 shadow-[0_6px_24px_-14px_rgba(11,37,69,0.2)] backdrop-blur-md"
            : "border-b border-slate-200/80 bg-white"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FA7] focus-visible:ring-offset-2"
            aria-label="MP Export 10X Home"
          >
            <BrandLogo />
          </Link>

          {/* Center: Desktop Route Links with Sliding Active Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 min-[1200px]:flex min-[1340px]:gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="group relative whitespace-nowrap py-2 text-[13.5px] tracking-[-0.01em] focus-visible:text-[#1D5FA7] focus-visible:outline-none"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-[#0B2545]"
                          : "font-medium text-slate-700 group-hover:text-[#0B2545]"
                      }`}
                    >
                      {item.label}
                    </span>

                    {isActive ? (
                      <motion.span
                        layoutId="mp-navbar-active-line"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-[#1D5FA7]"
                      />
                    ) : (
                      <span className="absolute inset-x-0 -bottom-[1px] h-[2.5px] origin-left scale-x-0 rounded-full bg-[#1D5FA7]/65 transition-transform duration-200 group-hover:scale-x-100" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Contact Page Link + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <motion.div
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="hidden sm:block"
            >
              <Link
                to="/contact"
                aria-current={isContactActive ? "page" : undefined}
                className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FA7] focus-visible:ring-offset-2 ${
                  isContactActive
                    ? "bg-[#1D5FA7] ring-2 ring-[#1D5FA7]/25"
                    : "bg-[#0B2545] hover:bg-[#154378]"
                }`}
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white text-[#0B2545] transition-colors hover:border-[#0B2545] hover:bg-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FA7] min-[1200px]:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Over Drawer (Clean links, no numbering) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#051324]/45 backdrop-blur-[2px] min-[1200px]:hidden"
              aria-hidden="true"
            />

            <motion.aside
              key="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-[330px] flex-col bg-white shadow-2xl min-[1200px]:hidden"
            >
              <div className="flex h-[76px] items-center justify-between border-b border-slate-200 px-5">
                <Link to="/" onClick={() => setIsDrawerOpen(false)}>
                  <BrandLogo />
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-[#F8FAFC] text-[#0B2545] transition-colors hover:border-[#0B2545] hover:bg-[#0B2545] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.04 + idx * 0.03,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={() => setIsDrawerOpen(false)}
                        className={({ isActive }) =>
                          `group flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] transition-colors ${
                            isActive
                              ? "border-l-[3px] border-l-[#1D5FA7] bg-[#EFF6FF] font-semibold text-[#0B2545]"
                              : "font-medium text-[#1E293B] hover:bg-[#F8FAFC] hover:text-[#0B2545]"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span>{item.label}</span>
                            <ArrowRight
                              className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                                isActive ? "text-[#1D5FA7]" : "text-slate-400"
                              }`}
                            />
                          </>
                        )}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-slate-200 bg-[#F8FAFC] p-5">
                <Link
                  to="/contact"
                  onClick={() => setIsDrawerOpen(false)}
                  className={`flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors ${
                    isContactActive
                      ? "bg-[#1D5FA7]"
                      : "bg-[#0B2545] hover:bg-[#154378]"
                  }`}
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}