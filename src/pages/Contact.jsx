import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Globe2,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA & OFFICIAL CONTACT CONFIG
-------------------------------------------------------------------------- */
const CONTACT_HERO_BG = "/hero-export.png";

const OFFICIAL_CONTACT = {
  agency: "M.P. Industrial Development Corporation (MPIDC)",
  department: "Department of Industrial Policy & Investment Promotion",
  phoneDisplay: "0755-2577145",
  phoneHref: "tel:07552577145",
  email: "export.investment@mpidc.co.in",
  emailHref: "mailto:export.investment@mpidc.co.in",
  address: "21 Arera Hills, Bhopal 462011, Madhya Pradesh",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=21+Arera+Hills+Bhopal+462011+Madhya+Pradesh",
};

const MP_DISTRICTS_55 = [
  "Agar Malwa",
  "Alirajpur",
  "Anuppur",
  "Ashoknagar",
  "Balaghat",
  "Barwani",
  "Betul",
  "Bhind",
  "Bhopal",
  "Burhanpur",
  "Chhatarpur",
  "Chhindwara",
  "Damoh",
  "Datia",
  "Dewas",
  "Dhar",
  "Dindori",
  "Guna",
  "Gwalior",
  "Harda",
  "Indore",
  "Jabalpur",
  "Jhabua",
  "Katni",
  "Khandwa",
  "Khargone",
  "Maihar",
  "Mandla",
  "Mandsaur",
  "Mauganj",
  "Morena",
  "Narmadapuram",
  "Narsinghpur",
  "Neemuch",
  "Niwari",
  "Pandhurna",
  "Panna",
  "Raisen",
  "Rajgarh",
  "Ratlam",
  "Rewa",
  "Sagar",
  "Satna",
  "Sehore",
  "Seoni",
  "Shahdol",
  "Shajapur",
  "Sheopur",
  "Shivpuri",
  "Sidhi",
  "Singrauli",
  "Tikamgarh",
  "Ujjain",
  "Umaria",
  "Vidisha",
];

const INQUIRY_SUBJECTS = [
  "Export Registration & Documentation",
  "FTA Accelerator & Preferential Tariffs",
  "Export Accelerator Programme",
  "District Export Promotion Centre (DIC)",
  "Logistics, ICDs & Air Cargo",
  "Export-Oriented Industrial Parks",
  "Export Promotion Policy & Incentives",
  "General Mission Inquiry",
];

const SUPPORT_DESKS = [
  {
    num: "01",
    icon: Headphones,
    title: "Export Development & Accelerator",
    desc: "Guidance for new exporters, training programmes and scaling existing export units.",
    linkLabel: "View Pillars & Programmes",
    to: "/pillars",
  },
  {
    num: "02",
    icon: Globe2,
    title: "FTA Helpdesk & Market Access",
    desc: "Support on India's Free Trade Agreements, rules of origin, trade fairs and overseas buyers.",
    linkLabel: "Explore Market Access",
    to: "/market-access",
  },
  {
    num: "03",
    icon: MapPin,
    title: "District Export Promotion",
    desc: "District Export Action Plans, DEPC coordination and local DIC facilitation across 55 districts.",
    linkLabel: "Explore 55 Districts",
    to: "/district",
  },
  {
    num: "04",
    icon: Compass,
    title: "Infrastructure & Logistics",
    desc: "Information on Inland Container Depots, rail connectivity, Customs clearance and air cargo.",
    linkLabel: "View Infrastructure",
    to: "/infrastructure",
  },
];

const CONTACT_FAQS = [
  {
    id: "faq-helpline",
    q: "How can I reach the MPIDC Export Cell directly?",
    a: "You can call the MPIDC Export Helpline on 0755-2577145 or email export.investment@mpidc.co.in. The office is located at 21 Arera Hills, Bhopal 462011, Madhya Pradesh.",
  },
  {
    id: "faq-fta",
    q: "Where can I get guidance on Free Trade Agreements (FTAs)?",
    a: "Under the FTA Accelerator launched on 5 November 2026, exporters can access the FTA Helpdesk, the FTA Handbook for Exporters, and guidance on preferential tariffs and rules of origin. Visit the Market Access or Resources page to view related details.",
  },
  {
    id: "faq-district",
    q: "Are Export Promotion Centres available in every district?",
    a: "The Mission plans to establish Export Promotion Centres within District Industries Centres across all 55 districts by March 2028. Industrial-area centres begin with Pithampur, Mandideep, Dewas and Malanpur in the first phase, expanding to every industrial area by March 2029.",
  },
  {
    id: "faq-ecommerce",
    q: "How does the Mission support MSMEs and artisans selling online?",
    a: "The Mission aims to connect 100 MSMEs and artisans in each district (5,500 across all 55 districts) to international e-commerce export platforms by March 2029.",
  },
  {
    id: "faq-docs",
    q: "Where can I download the official Mission documents and policies?",
    a: "Visit the Resources & Updates page for the Mission Export from Madhya Pradesh Action Plan (Edition 1, December 2026), Export Promotion Policy 2025, FTA Handbook for Exporters, FTA Action Plan 2026–27, and District Export Action Plans.",
  },
];

/* --------------------------------------------------------------------------
   HELPERS — Smooth ~2.1s–2.5s CountUp from 0 (Matches All Updated Pages)
-------------------------------------------------------------------------- */
function useInViewOnce(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -20px 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, inView]);

  return [ref, inView];
}

function CountUp({
  target,
  prefix = "",
  suffix = "",
  comma = false,
  padZero = 0,
  duration = 2300,
  active = false,
}) {
  const [val, setVal] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!active || doneRef.current) return;

    let raf;
    const t0 = performance.now();

    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = Math.sin((p * Math.PI) / 2);
      setVal(Math.round(target * eased));

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(target);
        doneRef.current = true;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  const formatted = comma
    ? Math.round(val).toLocaleString("en-IN")
    : padZero > 0
      ? String(Math.round(val)).padStart(padZero, "0")
      : String(Math.round(val));

  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
}

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="max-w-[760px]">
      {kicker && (
        <div className="flex items-center gap-2.5">
          <span className="h-[2px] w-7 bg-[#0B2545]" aria-hidden="true" />
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#154378]">
            {kicker}
          </p>
        </div>
      )}
      <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-bold leading-[1.16] text-[#051324]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] font-normal leading-[1.7] text-[#334155]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   MAIN COMPONENT
   Optional prop `onContactSubmit(payload)` — backend API connect karne ke liye.
-------------------------------------------------------------------------- */
export default function Contact({ onContactSubmit }) {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const formSectionRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");
  const [openFaq, setOpenFaq] = useState(CONTACT_FAQS[0].id);

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNo: "",
    email: "",
    district: "",
    organization: "",
    subject: INQUIRY_SUBJECTS[0],
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle"); // idle | submitting | success | error

  const [desksRef, desksIn] = useInViewOnce(0.1);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Top scroll-progress line
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // GSAP + ScrollTrigger choreography (matched with sibling pages)
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // 1. Hero staggered entrance
      gsap.fromTo(
        ".js-c-hero",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );

      // 2. Hero subtle scroll parallax
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-c-hero-wrap",
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });
      }

      // 3. Section block reveals
      gsap.utils.toArray(".js-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      // 4. Staggered card grids
      gsap.utils.toArray(".js-stagger-grid").forEach((grid) => {
        const items = grid.querySelectorAll(".js-stagger-item");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 24, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.075,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: grid,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.fullName.trim()) next.fullName = "Enter your full name.";
    if (!/^[6-9]\d{9}$/.test(formData.mobileNo)) {
      next.mobileNo = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!formData.district) next.district = "Select your district.";
    if (formData.message.trim().length < 10) {
      next.message = "Please enter at least 10 characters describing your query.";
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
        await onContactSubmit({
          fullName: formData.fullName.trim(),
          mobileNo: formData.mobileNo,
          email: formData.email.trim(),
          district: formData.district,
          organization: formData.organization.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
        });
      }
      // Backend API connect karne ke liye App.jsx se onContactSubmit pass karein
      setSubmitState("success");
      setFormData({
        fullName: "",
        mobileNo: "",
        email: "",
        district: "",
        organization: "",
        subject: INQUIRY_SUBJECTS[0],
        message: "",
      });
    } catch {
      setSubmitState("error");
    }
  };

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <MotionConfig reducedMotion="never">
      <div
        ref={pageRef}
        className="w-full overflow-x-clip bg-white text-[#0F172A]"
      >
        {/* Reading Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#1D5FA7]"
          aria-hidden="true"
        />

        {/* =================================================================
            1. PAGE HERO — CONTACT & EXPORT HELPLINE
        ================================================================= */}
        <section className="js-c-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="pointer-events-none absolute -inset-y-14 inset-x-0"
            >
              <img
                src={CONTACT_HERO_BG}
                alt="MPIDC Export Cell and trade facilitation"
                fetchPriority="high"
                decoding="sync"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full scale-[1.03] object-cover object-center opacity-35"
              />
            </div>
          )}

          <div
            className="mp-gov-grid pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(7, 27, 52, 0.94) 0%, rgba(11, 37, 69, 0.82) 54%, rgba(21, 67, 120, 0.62) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <nav
              aria-label="Breadcrumb"
              className="js-c-hero flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">Contact Us</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#DBEAFE]">
                MPIDC Export Cell
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-c-hero font-serif-gov text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.12] tracking-[-0.015em] text-white">
                  Connect with the Export Support Network
                </h1>

                <div
                  className="js-c-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-c-hero mt-5 text-[18px] sm:text-[21px] font-semibold leading-[1.38] text-[#F8FAFC]">
                  Dedicated Facilitation for Exporters, MSMEs and New Entrants.
                </p>

                <p className="js-c-hero mt-4 max-w-[680px] text-[15px] font-normal leading-[1.75] text-slate-200">
                  Reach out to the MPIDC Export Cell for guidance on export
                  registration, Free Trade Agreements, district-level support,
                  infrastructure facilities and Mission Export from Madhya
                  Pradesh initiatives.
                </p>

                <div className="js-c-hero mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={scrollToForm}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                  >
                    <span>Submit an Inquiry</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </motion.button>

                  <motion.a
                    href={OFFICIAL_CONTACT.phoneHref}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center gap-2 rounded-md border border-white/55 bg-[#154378]/70 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-[#1D5FA7]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {OFFICIAL_CONTACT.phoneDisplay}</span>
                  </motion.a>
                </div>
              </div>

              {/* Right Quick Contact Snapshot */}
              <div className="js-c-hero lg:col-span-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-6 backdrop-blur-md"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFDBFE]">
                    Quick Reach
                  </p>
                  <p className="font-serif-gov mt-2 text-[26px] font-bold leading-none text-white tabular-nums">
                    {OFFICIAL_CONTACT.phoneDisplay}
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-[13px] text-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-normal">District Coverage</span>
                      <span className="font-semibold text-white tabular-nums">
                        <CountUp
                          target={55}
                          suffix=" Districts"
                          duration={2200}
                          active={heroReady}
                        />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-normal">Nodal Agency</span>
                      <span className="font-semibold text-white">MPIDC</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-normal">Head Office</span>
                      <span className="font-semibold text-white">
                        Bhopal, MP
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="h-[3px] w-full bg-[#1D5FA7]" aria-hidden="true" />
        </section>

        {/* =================================================================
            2. DIRECT CONTACT CHANNELS — 3 Clean Action Cards
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-14 lg:py-16">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-stagger-grid grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Card 1: Helpline Phone */}
              <div className="js-stagger-item h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:shadow-md"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                      <Phone className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#154378]">
                      Export Helpline
                    </p>
                    <a
                      href={OFFICIAL_CONTACT.phoneHref}
                      className="font-serif-gov mt-1.5 block text-[22px] font-bold text-[#051324] transition-colors hover:text-[#1D5FA7] tabular-nums"
                    >
                      {OFFICIAL_CONTACT.phoneDisplay}
                    </a>
                    <p className="mt-1.5 text-[13.5px] font-normal text-[#475569]">
                      Direct telephone line for the MPIDC Export Cell.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <a
                      href={OFFICIAL_CONTACT.phoneHref}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#154378] hover:text-[#0B2545]"
                    >
                      <span>Call Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("phone", OFFICIAL_CONTACT.phoneDisplay)
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11.5px] font-medium text-slate-600 transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
                    >
                      {copiedKey === "phone" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Card 2: Official Email */}
              <div className="js-stagger-item h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:shadow-md"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#154378]">
                      Official Email
                    </p>
                    <a
                      href={OFFICIAL_CONTACT.emailHref}
                      className="mt-1.5 block break-all text-[17px] font-bold leading-[1.35] text-[#051324] transition-colors hover:text-[#1D5FA7]"
                    >
                      {OFFICIAL_CONTACT.email}
                    </a>
                    <p className="mt-1.5 text-[13.5px] font-normal text-[#475569]">
                      Write to us with your export query or policy request.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <a
                      href={OFFICIAL_CONTACT.emailHref}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#154378] hover:text-[#0B2545]"
                    >
                      <span>Send Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("email", OFFICIAL_CONTACT.email)
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11.5px] font-medium text-slate-600 transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
                    >
                      {copiedKey === "email" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Card 3: Office Address */}
              <div className="js-stagger-item h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:shadow-md"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#154378]">
                      Head Office
                    </p>
                    <p className="mt-1.5 text-[15.5px] font-semibold leading-[1.45] text-[#051324]">
                      {OFFICIAL_CONTACT.address}
                    </p>
                    <p className="mt-1.5 text-[13px] font-normal text-[#475569]">
                      {OFFICIAL_CONTACT.agency}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <a
                      href={OFFICIAL_CONTACT.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#154378] hover:text-[#0B2545]"
                    >
                      <span>Open in Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("address", OFFICIAL_CONTACT.address)
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11.5px] font-medium text-slate-600 transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
                    >
                      {copiedKey === "address" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            3. INQUIRY FORM + OFFICIAL OFFICE PANEL
        ================================================================= */}
        <section
          ref={formSectionRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Structured Export Inquiry Form */}
              <div className="js-reveal lg:col-span-7">
                <SectionHeading
                  kicker="Write to Us"
                  title="Send an Export Inquiry"
                  subtitle="Share your business details, district and query below so the relevant export desk can assist you."
                />

                <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 border-t-[4px] border-t-[#0B2545] bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
                  <AnimatePresence mode="wait">
                    {submitState === "success" ? (
                      <motion.div
                        key="form-success"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="rounded-xl border border-emerald-200 bg-white p-8 text-center"
                      >
                        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                          <CheckCircle2 className="h-6 w-6" />
                        </span>
                        <h3 className="font-serif-gov mt-4 text-[22px] font-bold text-[#051324]">
                          Inquiry Received
                        </h3>
                        <p className="mx-auto mt-2 max-w-[440px] text-[14.5px] font-normal leading-[1.65] text-[#475569]">
                          Thank you for reaching out. Your message has been
                          captured for review. For urgent assistance, call{" "}
                          <a
                            href={OFFICIAL_CONTACT.phoneHref}
                            className="font-semibold text-[#0B2545] hover:text-[#1D5FA7]"
                          >
                            {OFFICIAL_CONTACT.phoneDisplay}
                          </a>
                          .
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitState("idle")}
                          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B2545] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#154378]"
                        >
                          <span>Submit Another Inquiry</span>
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form-fields"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-5"
                        noValidate
                      >
                        {submitState === "error" && (
                          <div
                            role="alert"
                            className="flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-700"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>
                              Could not submit your inquiry right now. Please
                              try again or call {OFFICIAL_CONTACT.phoneDisplay}.
                            </span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-fullName"
                              className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                            >
                              Full Name <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="contact-fullName"
                              type="text"
                              value={formData.fullName}
                              onChange={(e) =>
                                handleFieldChange("fullName", e.target.value)
                              }
                              placeholder="Enter your full name"
                              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15 ${
                                errors.fullName
                                  ? "border-red-400"
                                  : "border-slate-300"
                              }`}
                            />
                            {errors.fullName && (
                              <p className="mt-1 text-[12px] font-medium text-red-600">
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-mobileNo"
                              className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                            >
                              Mobile Number{" "}
                              <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="contact-mobileNo"
                              type="tel"
                              inputMode="numeric"
                              value={formData.mobileNo}
                              onChange={(e) =>
                                handleFieldChange(
                                  "mobileNo",
                                  e.target.value.replace(/\D/g, "").slice(0, 10),
                                )
                              }
                              placeholder="10-digit mobile number"
                              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15 ${
                                errors.mobileNo
                                  ? "border-red-400"
                                  : "border-slate-300"
                              }`}
                            />
                            {errors.mobileNo && (
                              <p className="mt-1 text-[12px] font-medium text-red-600">
                                {errors.mobileNo}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-email"
                              className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                            >
                              Email Address{" "}
                              <span className="text-red-600">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                handleFieldChange("email", e.target.value)
                              }
                              placeholder="name@company.com"
                              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15 ${
                                errors.email
                                  ? "border-red-400"
                                  : "border-slate-300"
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1 text-[12px] font-medium text-red-600">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-district"
                              className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                            >
                              District <span className="text-red-600">*</span>
                            </label>
                            <select
                              id="contact-district"
                              value={formData.district}
                              onChange={(e) =>
                                handleFieldChange("district", e.target.value)
                              }
                              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15 ${
                                errors.district
                                  ? "border-red-400"
                                  : "border-slate-300"
                              }`}
                            >
                              <option value="">Select your district</option>
                              {MP_DISTRICTS_55.map((dist) => (
                                <option key={dist} value={dist}>
                                  {dist}
                                </option>
                              ))}
                            </select>
                            {errors.district && (
                              <p className="mt-1 text-[12px] font-medium text-red-600">
                                {errors.district}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-organization"
                              className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                            >
                              Organisation / Enterprise{" "}
                              <span className="font-normal text-slate-400">
                                (Optional)
                              </span>
                            </label>
                            <input
                              id="contact-organization"
                              type="text"
                              value={formData.organization}
                              onChange={(e) =>
                                handleFieldChange("organization", e.target.value)
                              }
                              placeholder="Company, MSME, FPO or unit name"
                              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-subject"
                              className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                            >
                              Inquiry Topic
                            </label>
                            <select
                              id="contact-subject"
                              value={formData.subject}
                              onChange={(e) =>
                                handleFieldChange("subject", e.target.value)
                              }
                              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15"
                            >
                              {INQUIRY_SUBJECTS.map((subj) => (
                                <option key={subj} value={subj}>
                                  {subj}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-message"
                            className="mb-1.5 block text-[13px] font-semibold text-[#051324]"
                          >
                            Message / Query{" "}
                            <span className="text-red-600">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            rows={4}
                            value={formData.message}
                            onChange={(e) =>
                              handleFieldChange("message", e.target.value)
                            }
                            placeholder="Share details about your product, target export market or support requirement..."
                            className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-[14px] font-normal text-[#051324] placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none focus:ring-2 focus:ring-[#1D5FA7]/15 ${
                              errors.message
                                ? "border-red-400"
                                : "border-slate-300"
                            }`}
                          />
                          {errors.message && (
                            <p className="mt-1 text-[12px] font-medium text-red-600">
                              {errors.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                          <p className="text-[12px] font-normal text-[#64748B]">
                            Fields marked with{" "}
                            <span className="text-red-600">*</span> are
                            required.
                          </p>

                          <motion.button
                            type="submit"
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={submitState === "submitting"}
                            className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B2545] px-7 py-3 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#154378] disabled:cursor-not-allowed disabled:opacity-65"
                          >
                            <Send className="h-4 w-4" />
                            <span>
                              {submitState === "submitting"
                                ? "Submitting..."
                                : "Submit Inquiry"}
                            </span>
                          </motion.button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right: Official Nodal Agency Details & Quick Resources */}
              <div className="js-reveal flex flex-col gap-6 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-7 text-white shadow-md sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    Nodal Coordinating Agency
                  </p>
                  <h3 className="font-serif-gov mt-2.5 text-[23px] font-bold leading-[1.28] text-white">
                    {OFFICIAL_CONTACT.agency}
                  </h3>
                  <p className="mt-2 text-[14px] font-normal leading-[1.6] text-slate-300">
                    {OFFICIAL_CONTACT.department}, Government of Madhya Pradesh
                  </p>

                  <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-[14px]">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#154378] text-[#93C5FD]">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#BFDBFE]">
                          Address
                        </dt>
                        <dd className="mt-0.5 font-medium text-white">
                          {OFFICIAL_CONTACT.address}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#154378] text-[#93C5FD]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#BFDBFE]">
                          Export Helpline
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={OFFICIAL_CONTACT.phoneHref}
                            className="font-semibold text-white hover:text-[#BFDBFE] tabular-nums"
                          >
                            {OFFICIAL_CONTACT.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#154378] text-[#93C5FD]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#BFDBFE]">
                          Email
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={OFFICIAL_CONTACT.emailHref}
                            className="break-all font-medium text-white hover:text-[#BFDBFE]"
                          >
                            {OFFICIAL_CONTACT.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 border-t border-white/15 pt-5">
                    <a
                      href={OFFICIAL_CONTACT.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0B2545] transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>View Office Location on Google Maps</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Compact Resource Links Card */}
                <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6">
                  <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0B2545]">
                    <FileText className="h-4 w-4 text-[#1D5FA7]" />
                    <span>Helpful Before You Write</span>
                  </div>
                  <ul className="mt-4 divide-y divide-slate-200/80 text-[13.5px]">
                    {[
                      {
                        label: "Mission Action Plan & Policy Documents",
                        to: "/resource",
                      },
                      {
                        label: "District Export Action Plans (55 Districts)",
                        to: "/district",
                      },
                      {
                        label: "FTA Accelerator & Buyer-Seller Meets",
                        to: "/market-access",
                      },
                    ].map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="group flex items-center justify-between gap-3 py-3 font-medium text-[#1E293B] transition-colors hover:text-[#0B2545]"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#1D5FA7] transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            4. SUPPORT DESKS — Who to Contact Across the Mission
        ================================================================= */}
        <section
          ref={desksRef}
          className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                kicker="Support Ecosystem"
                title="Explore Mission Support Desks"
                subtitle="Jump straight to the section covering your export requirement."
              />
              <span className="inline-flex w-fit items-center rounded-md border border-slate-200 bg-white px-3.5 py-2 text-[12px] font-medium text-[#154378] tabular-nums">
                <CountUp
                  target={4}
                  padZero={2}
                  suffix=" Focus Areas"
                  duration={2100}
                  active={desksIn}
                />
              </span>
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SUPPORT_DESKS.map((desk) => {
                const Icon = desk.icon;
                return (
                  <div key={desk.num} className="js-stagger-item h-full">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:shadow-md"
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <span className="font-serif-gov text-[20px] font-bold text-slate-300 tabular-nums transition-colors group-hover:text-[#1D5FA7]">
                            {desk.num}
                          </span>
                        </div>
                        <h3 className="mt-4 text-[16px] font-semibold leading-[1.35] text-[#051324]">
                          {desk.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] font-normal leading-[1.62] text-[#475569]">
                          {desk.desc}
                        </p>
                      </div>

                      <Link
                        to={desk.to}
                        className="mt-5 inline-flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-[12.5px] font-semibold text-[#154378] transition-colors hover:text-[#0B2545]"
                      >
                        <span>{desk.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            5. FREQUENTLY ASKED QUESTIONS — Smooth Accordion
        ================================================================= */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="js-reveal lg:col-span-4">
                <SectionHeading
                  kicker="Common Questions"
                  title="Frequently Asked Questions"
                  subtitle="Quick answers on reaching the Export Cell, district facilitation and official Mission resources."
                />
              </div>

              <div className="js-reveal lg:col-span-8">
                <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  {CONTACT_FAQS.map((item) => {
                    const isOpen = openFaq === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? "" : item.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-[18px] text-left transition-colors hover:bg-[#F8FAFC]"
                        >
                          <span
                            className={`text-[15px] font-semibold leading-[1.45] ${
                              isOpen ? "text-[#0B2545]" : "text-[#0F172A]"
                            }`}
                          >
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#1D5FA7] transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.24,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-slate-100 bg-[#F8FAFC] px-6 py-4 text-[14.5px] font-normal leading-[1.7] text-[#334155]">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}