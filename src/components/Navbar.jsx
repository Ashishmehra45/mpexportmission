import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const NAV_ITEMS = [
  { id: "home", num: "01", label: "Home", href: "#home" },
  { id: "about", num: "02", label: "About the Mission", href: "#about" },
  { id: "pillars", num: "03", label: "Pillars & Programmes", href: "#pillars" },
  { id: "districts", num: "04", label: "Districts", href: "#districts" },
  { id: "market-access", num: "05", label: "Market Access", href: "#market-access" },
  { id: "infrastructure", num: "06", label: "Infrastructure", href: "#infrastructure" },
  { id: "resources", num: "07", label: "Resources & Updates", href: "#resources" },
];

const HELPLINE = {
  phone: "0755-2577145",
  email: "export.investment@mpidc.co.in",
  office: "M.P. Industrial Development Corporation, 21 Arera Hills, Bhopal 462011",
};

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
        <rect x="2" y="2" width="40" height="40" rx="11" fill="#EBF7FF" />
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
      <div className="flex flex-col leading-[1.02]">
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

export default function Navbar({
  activeRoute,
  onNavigate,
  onContactClick,
  onContactSubmit,
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState(activeRoute || "home");
  const [copiedKey, setCopiedKey] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle");

  useEffect(() => {
    if (activeRoute) setActiveId(activeRoute);
  }, [activeRoute]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (onNavigate) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.15, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [onNavigate]);

  useEffect(() => {
    const lockScroll = isDrawerOpen || isContactOpen;
    document.body.style.overflow = lockScroll ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, isContactOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsDrawerOpen(false);
        setIsContactOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = (e, item) => {
    setActiveId(item.id);
    setIsDrawerOpen(false);

    if (onNavigate) {
      e.preventDefault();
      onNavigate(item);
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleOpenContact = () => {
    setIsDrawerOpen(false);
    if (onContactClick) {
      onContactClick();
      return;
    }
    setSubmitState("idle");
    setErrors({});
    setIsContactOpen(true);
  };

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1800);
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.fullName.trim()) next.fullName = "Enter your full name.";
    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      next.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (formData.message.trim().length < 10) {
      next.message = "Please add at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState("submitting");
    try {
      if (onContactSubmit) {
        await onContactSubmit(formData);
      }
      setSubmitState("success");
      setFormData({ fullName: "", mobile: "", email: "", message: "" });
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#E6EFF7] shadow-[0_6px_24px_-14px_rgba(0,160,246,0.18)]"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0F6] focus-visible:ring-offset-2"
            aria-label="MP Export 10X Home"
          >
            <BrandLogo />
          </a>

          {/* Center: 7 Single-Line Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden min-[1200px]:flex items-center gap-4 min-[1360px]:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-2 text-[13px] min-[1360px]:text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#00A0F6] ${
                    isActive
                      ? "text-[#00A0F6]"
                      : "text-[#111827] hover:text-[#00A0F6]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#00A0F6] origin-left transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Contact Us Pill Button + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleOpenContact}
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#00A0F6] px-5 py-2.5 text-[13.5px] font-semibold text-white whitespace-nowrap shadow-[0_8px_20px_-8px_rgba(0,160,246,0.75)] transition-all duration-200 hover:bg-[#008BD6] hover:shadow-[0_10px_24px_-8px_rgba(0,160,246,0.9)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0F6] focus-visible:ring-offset-2 cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              className="inline-flex min-[1200px]:hidden h-10 w-10 items-center justify-center rounded-full border border-[#E5EDF5] bg-white text-[#111827] transition-colors hover:border-[#00A0F6] hover:text-[#00A0F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A0F6] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#0B192C]/35 backdrop-blur-[2px] transition-opacity duration-300 min-[1200px]:hidden ${
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        aria-label="Mobile Navigation"
        className={`fixed inset-y-0 right-0 z-[60] flex w-full max-w-[360px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out min-[1200px]:hidden ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[78px] items-center justify-between border-b border-[#EDF3F9] px-5">
          <BrandLogo />
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F8FE] text-[#111827] transition-colors hover:bg-[#00A0F6] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-3">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className={`group flex items-center justify-between border-b border-[#F1F5F9] py-3.5 transition-colors ${
                  isActive ? "text-[#00A0F6]" : "text-[#111827] hover:text-[#00A0F6]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`text-[18px] font-bold tabular-nums transition-colors ${
                      isActive ? "text-[#00A0F6]" : "text-slate-300 group-hover:text-[#00A0F6]/70"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="text-[15px] font-semibold tracking-[-0.01em]">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00A0F6]" />
              </a>
            );
          })}
        </nav>

        <div className="border-t border-[#EDF3F9] bg-[#F7FBFF] p-5 space-y-4">
          <button
            type="button"
            onClick={handleOpenContact}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00A0F6] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(0,160,246,0.75)] transition-colors hover:bg-[#008BD6] cursor-pointer"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <div className="space-y-1.5 text-[12.5px] text-slate-600">
            <a
              href={`tel:${HELPLINE.phone}`}
              className="flex items-center gap-2 hover:text-[#00A0F6]"
            >
              <Phone className="h-3.5 w-3.5 text-[#00A0F6]" />
              <span className="font-medium">{HELPLINE.phone}</span>
            </a>
            <a
              href={`mailto:${HELPLINE.email}`}
              className="flex items-center gap-2 break-all hover:text-[#00A0F6]"
            >
              <Mail className="h-3.5 w-3.5 text-[#00A0F6]" />
              <span>{HELPLINE.email}</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Contact Us & MPIDC Export Helpline Modal */}
      {isContactOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B192C]/45 p-4 backdrop-blur-[3px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsContactOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#00A0F6]">
                  MPIDC Export Cell Helpline
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#111827]"
                >
                  Contact Us
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsContactOpen(false)}
                aria-label="Close contact dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F8FE] text-[#111827] hover:bg-[#00A0F6] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Direct Helpline Info Strip */}
            <div className="mt-5 grid gap-2.5 rounded-2xl bg-[#F2F9FF] p-4 border border-[#DCEEFF]">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`tel:${HELPLINE.phone}`}
                  className="flex items-center gap-2.5 text-[13.5px] font-semibold text-[#111827] hover:text-[#00A0F6]"
                >
                  <Phone className="h-4 w-4 text-[#00A0F6] shrink-0" />
                  <span>{HELPLINE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", HELPLINE.phone)}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-slate-600 border border-[#DCEEFF] hover:text-[#00A0F6] cursor-pointer"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${HELPLINE.email}`}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#111827] break-all hover:text-[#00A0F6]"
                >
                  <Mail className="h-4 w-4 text-[#00A0F6] shrink-0" />
                  <span>{HELPLINE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("email", HELPLINE.email)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-slate-600 border border-[#DCEEFF] hover:text-[#00A0F6] cursor-pointer"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-2.5 text-[12.5px] text-slate-600 pt-1 border-t border-[#DCEEFF]">
                <MapPin className="h-4 w-4 text-[#00A0F6] shrink-0 mt-0.5" />
                <span>{HELPLINE.office}</span>
              </div>
            </div>

            {submitState === "success" ? (
              <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                <h3 className="mt-2 text-[16px] font-bold text-slate-900">
                  Inquiry received
                </h3>
                <p className="mt-1 text-[13px] text-slate-600">
                  Our team will reach out to you on the provided contact details.
                </p>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(false)}
                  className="mt-4 rounded-full bg-[#00A0F6] px-6 py-2 text-[13px] font-semibold text-white hover:bg-[#008BD6] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
                {submitState === "error" && (
                  <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-[13px] text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>Submission failed. Please try again or call the helpline.</span>
                  </div>
                )}

                <div>
                  <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, fullName: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-[13.5px] text-[#111827] outline-none transition-colors focus:border-[#00A0F6] focus:ring-2 focus:ring-[#00A0F6]/15 ${
                      errors.fullName ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[12px] text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                        }))
                      }
                      placeholder="10-digit number"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-[13.5px] text-[#111827] outline-none transition-colors focus:border-[#00A0F6] focus:ring-2 focus:ring-[#00A0F6]/15 ${
                        errors.mobile ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-[13.5px] text-[#111827] outline-none transition-colors focus:border-[#00A0F6] focus:ring-2 focus:ring-[#00A0F6]/15 ${
                        errors.email ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                    Query / Message
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your export product, district, or query..."
                    className={`w-full resize-none rounded-xl border px-3.5 py-2.5 text-[13.5px] text-[#111827] outline-none transition-colors focus:border-[#00A0F6] focus:ring-2 focus:ring-[#00A0F6]/15 ${
                      errors.message ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[12px] text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00A0F6] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(0,160,246,0.75)] transition-all hover:bg-[#008BD6] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {submitState === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}