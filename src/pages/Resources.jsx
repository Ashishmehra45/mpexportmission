import { useEffect, useMemo, useRef, useState } from "react";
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
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe2,
  Landmark,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA & PDF CONFIG
   Apni official PDF files public/docs/ mein rakh kar neeche paths set karein.
-------------------------------------------------------------------------- */
const RESOURCES_HERO_BG = "/hero-export.png";

const FEATURED_DOCUMENT = {
  badge: "Featured Document",
  date: "December 2026",
  title: "Mission Export from Madhya Pradesh",
  edition: "Mission and Action Plan · Edition 1",
  desc: "Official roadmap outlining the mission's vision, eight pillars, seventeen programmes, targets and first-phase action plan.",
  meta: "21 Pages · PDF",
  pdfUrl: "/docs/mission-export-mp-action-plan-ed1.pdf",
};

const POLICY_DOCUMENTS = [
  {
    num: "01",
    category: "Policy",
    icon: FileText,
    title: "Export Promotion Policy 2025",
    desc: "State policy covering assistance for freight, marketing, certification, export infrastructure and interest on export credit.",
    format: "Official Policy · PDF",
    pdfUrl: "/docs/mp-export-promotion-policy-2025.pdf",
  },
  {
    num: "02",
    category: "FTA",
    icon: BookOpen,
    title: "FTA Handbook for Exporters",
    desc: "Guidance to help exporters understand Free Trade Agreements and explore preferential market access.",
    format: "Exporter Guide · PDF",
    pdfUrl: "/docs/fta-handbook-for-exporters.pdf",
  },
  {
    num: "03",
    category: "FTA",
    icon: Compass,
    title: "FTA Action Plan 2026–27",
    desc: "State-level action plan for improving awareness and utilisation of India's Free Trade Agreements.",
    format: "Action Plan · PDF",
    pdfUrl: "/docs/fta-action-plan-2026-27.pdf",
  },
  {
    num: "04",
    category: "Districts",
    icon: MapPin,
    title: "District Export Action Plans",
    desc: "District-wise plans for identifying export opportunities and strengthening local export ecosystems across all 55 districts.",
    format: "55 Districts · PDF Collection",
    pdfUrl: "/districts",
    isInternalRoute: true,
  },
];

const DOC_CATEGORIES = ["All", "Policy", "FTA", "Districts"];

const ACTION_PLAN_HIGHLIGHTS = [
  {
    index: "01",
    target: 8,
    label: "Strategic Pillars",
    note: "Complete export ecosystem",
  },
  {
    index: "02",
    target: 28,
    label: "Objectives",
    note: "Defined first-phase outcomes",
  },
  {
    index: "03",
    target: 59,
    label: "Time-bound Actions",
    note: "Department-wise accountability",
  },
  {
    index: "04",
    target: 2031,
    label: "First Phase Target Year",
    note: "Runs until 31 March 2031",
  },
];

const LATEST_ANNOUNCEMENTS = [
  {
    id: "launch-dec-2026",
    date: "18 December 2026",
    tag: "Mission Launch",
    location: "Jabalpur Division · RISE 2026",
    headline:
      "Mission Export from Madhya Pradesh launched by Hon’ble Chief Minister Dr. Mohan Yadav at the Export, FTA and ODOP Workshop, Jabalpur Division, RISE 2026.",
    icon: Sparkles,
  },
  {
    id: "fta-nov-2026",
    date: "5 November 2026",
    tag: "FTA Initiative",
    location: "State-wide Export Support",
    headline:
      "FTA Accelerator launched to help exporters understand and utilise India's Free Trade Agreements.",
    icon: Compass,
  },
];

const USEFUL_LINKS = [
  {
    num: "01",
    abbr: "DGFT",
    icon: Globe2,
    title: "Directorate General of Foreign Trade (DGFT)",
    desc: "IEC registration, Foreign Trade Policy, export-import procedures and national trade portal.",
    href: "https://www.dgft.gov.in/",
  },
  {
    num: "02",
    abbr: "GoI",
    icon: Landmark,
    title: "Export Promotion Mission – Government of India",
    desc: "Central schemes for interest subvention, certification, market access and freight assistance.",
    href: "https://commerce.gov.in/",
  },
  {
    num: "03",
    abbr: "EPCs",
    icon: FileCheck2,
    title: "Export Promotion Councils",
    desc: "Sector-specific councils connecting exporters with RCMC, international fairs and overseas buyers.",
    href: "https://www.fieo.org/",
  },
  {
    num: "04",
    abbr: "MPIDC",
    icon: Building2,
    title: "MPIDC – Madhya Pradesh Industrial Development Corporation",
    desc: "Nodal State agency coordinating industrial parks, investor facilitation and the MPIDC Export Cell.",
    href: "https://invest.mp.gov.in/",
  },
];

/* --------------------------------------------------------------------------
   HELPERS
-------------------------------------------------------------------------- */
function useInViewOnce(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function CountUp({ target, active }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }

    let raf;
    const t0 = performance.now();
    const duration = 1100;

    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return <>{val}</>;
}

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="max-w-[760px]">
      {kicker && (
        <div className="flex items-center gap-2.5">
          <span className="h-[2px] w-7 bg-[#0B2545]" aria-hidden="true" />
          <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#154378]">
            {kicker}
          </p>
        </div>
      )}
      <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-black leading-[1.15] text-[#051324]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] font-medium leading-[1.68] text-[#1E293B]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   MAIN COMPONENT
-------------------------------------------------------------------------- */
export default function Resources() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const docsRef = useRef(null);
  const updatesRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [docSearch, setDocSearch] = useState("");

  const [planStatsRef, planStatsIn] = useInViewOnce(0.2);

  // Top scroll-progress line
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // GSAP + ScrollTrigger choreography
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".js-r-hero",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        },
      );

      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-r-hero-wrap",
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }

      gsap.utils.toArray(".js-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const filteredDocs = useMemo(() => {
    const q = docSearch.trim().toLowerCase();
    return POLICY_DOCUMENTS.filter((doc) => {
      if (activeCategory !== "All" && doc.category !== activeCategory) {
        return false;
      }
      if (
        q &&
        !doc.title.toLowerCase().includes(q) &&
        !doc.desc.toLowerCase().includes(q) &&
        !doc.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, docSearch]);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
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
            1. PAGE HERO — RESOURCES & UPDATES
        ================================================================= */}
        <div className="mp-tricolor-bar h-[3px] w-full" aria-hidden="true" />
        <section className="js-r-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-12 inset-x-0 pointer-events-none"
            >
              <img
                src={RESOURCES_HERO_BG}
                alt="Madhya Pradesh export resources and trade documentation"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full scale-[1.03] object-cover object-center opacity-35"
              />
            </div>
          )}

          <div
            className="mp-gov-grid absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(96deg, rgba(7, 27, 52, 0.94) 0%, rgba(11, 37, 69, 0.82) 54%, rgba(21, 67, 120, 0.62) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <nav
              aria-label="Breadcrumb"
              className="js-r-hero flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">Resources &amp; Updates</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DBEAFE]">
                Official Repository
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-r-hero font-serif-gov text-[34px] sm:text-[46px] lg:text-[54px] font-black leading-[1.1] tracking-[-0.015em] text-white">
                  Resources &amp; Updates
                </h1>

                <div
                  className="js-r-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-r-hero mt-5 text-[18px] sm:text-[21px] font-bold leading-[1.38] text-[#F8FAFC]">
                  Official Documents, Policies and Latest Developments.
                </p>

                <p className="js-r-hero mt-4 max-w-[680px] text-[15px] font-medium leading-[1.74] text-slate-200">
                  Access important documents, export policies, action plans,
                  guidelines and announcements related to Mission Export from
                  Madhya Pradesh. Stay informed about the initiatives and
                  opportunities supporting exporters across the State.
                </p>

                <div className="js-r-hero mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollTo(docsRef)}
                    className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-extrabold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    <span>Browse Policies &amp; Guides</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollTo(updatesRef)}
                    className="group inline-flex items-center gap-2 rounded-md border border-white/55 bg-[#154378]/70 px-6 py-3 text-[14px] font-bold text-white transition-colors hover:border-white hover:bg-[#1D5FA7] cursor-pointer"
                  >
                    <span>Latest Announcements</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </div>

              {/* Right Repository Index Summary */}
              <div className="js-r-hero lg:col-span-4">
                <div className="rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-6 backdrop-blur-md">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#BFDBFE]">
                    Document Index
                  </p>
                  <div className="mt-4 space-y-3 text-[13.5px] text-slate-100">
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                      <span className="text-slate-200">Featured Edition</span>
                      <span className="font-extrabold text-white">
                        December 2026
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                      <span className="text-slate-200">
                        Policies &amp; Guidelines
                      </span>
                      <span className="font-extrabold text-white">
                        04 Core Publications
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-200">Action Plan Update</span>
                      <span className="font-extrabold text-white">Annual</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[3px] w-full bg-[#1D5FA7]" aria-hidden="true" />
        </section>

        {/* =================================================================
            2. FEATURED DOCUMENT — Official Booklet Showcase
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-14 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_32px_-16px_rgba(11,37,69,0.16)]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Editorial Document Cover Preview */}
                <div className="relative flex flex-col justify-between bg-[#0B2545] p-8 sm:p-10 text-white lg:col-span-5">
                  <div
                    className="mp-gov-grid absolute inset-0 pointer-events-none opacity-60"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#154378] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#BFDBFE]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {FEATURED_DOCUMENT.badge}
                    </span>
                    <span className="text-[12px] font-bold text-[#93C5FD]">
                      {FEATURED_DOCUMENT.date}
                    </span>
                  </div>

                  {/* Stylized Official Booklet Cover Frame */}
                  <div className="relative z-10 my-8 rounded-lg border border-white/20 border-l-[6px] border-l-[#3B82C4] bg-[#071B34]/85 p-6 shadow-lg">
                    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#93C5FD]">
                      Government of Madhya Pradesh
                    </p>
                    <h3 className="font-serif-gov mt-3 text-[22px] sm:text-[25px] font-black leading-[1.2] text-white">
                      {FEATURED_DOCUMENT.title}
                    </h3>
                    <div className="mt-4 h-[2px] w-12 bg-[#3B82C4]" />
                    <p className="mt-3 text-[12.5px] font-semibold text-slate-300">
                      {FEATURED_DOCUMENT.edition}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 text-[12px] font-bold text-[#BFDBFE]">
                    <span>{FEATURED_DOCUMENT.meta}</span>
                    <span>Official Release</span>
                  </div>
                </div>

                {/* Right: Document Details & Download CTA */}
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-md bg-[#EFF6FF] px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#154378]">
                        {FEATURED_DOCUMENT.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#334155]">
                        <Calendar className="h-4 w-4 text-[#1D5FA7]" />
                        {FEATURED_DOCUMENT.date}
                      </span>
                    </div>

                    <h2 className="font-serif-gov mt-4 text-[28px] sm:text-[36px] font-black leading-[1.15] text-[#051324]">
                      {FEATURED_DOCUMENT.title}
                    </h2>

                    <p className="mt-2 text-[15px] font-extrabold text-[#154378]">
                      {FEATURED_DOCUMENT.edition}
                    </p>

                    <p className="mt-4 max-w-[620px] text-[15.5px] font-medium leading-[1.76] text-[#1E293B]">
                      {FEATURED_DOCUMENT.desc}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-[13px] font-extrabold text-[#051324]">
                        <FileText className="h-4 w-4 text-[#1D5FA7]" />
                        {FEATURED_DOCUMENT.meta}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-[13px] font-bold text-[#334155]">
                        <CheckCircle2 className="h-4 w-4 text-[#1D5FA7]" />
                        Phase-1 Action Plan Included
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <a
                        href={FEATURED_DOCUMENT.pdfUrl}
                        download
                        className="group inline-flex items-center gap-2.5 rounded-md bg-[#0B2545] px-6 py-3.5 text-[14px] font-extrabold text-white shadow-sm transition-colors hover:bg-[#154378]"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download Mission Action Plan</span>
                      </a>
                    </motion.div>

                    <Link
                      to="/pillars"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#154378] transition-colors hover:text-[#0B2545]"
                    >
                      <span>Explore 8 Pillars &amp; 17 Programmes</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            3. POLICIES & GUIDELINES — Filterable Document Cards
        ================================================================= */}
        <section
          ref={docsRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Official Library"
                title="Policies & Guidelines"
                subtitle="Explore the policy framework and guidelines designed to strengthen exports and support businesses in Madhya Pradesh."
              />

              {/* Compact Search */}
              <div className="relative w-full sm:w-[290px]">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={docSearch}
                  onChange={(e) => setDocSearch(e.target.value)}
                  placeholder="Search policies & guides..."
                  aria-label="Search policies and guidelines"
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-[13.5px] font-semibold text-[#051324] placeholder:font-medium placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none"
                />
                {docSearch && (
                  <button
                    type="button"
                    onClick={() => setDocSearch("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-[#0B2545] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="js-reveal mt-8 flex flex-wrap gap-1.5 border-b border-slate-200 pb-5">
              {DOC_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-md px-4 py-2 text-[13px] font-bold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "border border-slate-200 bg-[#F8FAFC] text-[#1E293B] hover:border-[#1D5FA7] hover:text-[#0B2545]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="mp-resource-cat-tab"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[#0B2545]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* 2x2 Document Cards Grid */}
            <AnimatePresence mode="wait">
              {filteredDocs.length === 0 ? (
                <motion.div
                  key="empty-docs"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center"
                >
                  <p className="text-[15.5px] font-bold text-[#051324]">
                    No documents matched your search.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDocSearch("");
                      setActiveCategory("All");
                    }}
                    className="mt-3 rounded-md bg-[#0B2545] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#154378] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeCategory}-${docSearch}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2"
                >
                  {filteredDocs.map((doc) => {
                    const Icon = doc.icon;
                    return (
                      <motion.div
                        key={doc.num}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.22 }}
                        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-7 transition-colors hover:border-[#1D5FA7]/60 hover:bg-white hover:shadow-md"
                      >
                        <span
                          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.28] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                          aria-hidden="true"
                        />

                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                              <Icon className="h-5 w-5" />
                            </span>

                            <div className="flex items-center gap-2.5">
                              <span className="rounded bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#154378]">
                                {doc.category}
                              </span>
                              <span className="font-serif-gov text-[22px] font-black text-slate-300 tabular-nums transition-colors group-hover:text-[#1D5FA7]">
                                {doc.num}
                              </span>
                            </div>
                          </div>

                          <h3 className="font-serif-gov mt-5 text-[20px] sm:text-[22px] font-black leading-[1.28] text-[#051324] group-hover:text-[#154378]">
                            {doc.title}
                          </h3>

                          <p className="mt-2.5 text-[14.5px] font-medium leading-[1.68] text-[#334155]">
                            {doc.desc}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
                          <span className="text-[12px] font-bold text-[#475569]">
                            {doc.format}
                          </span>

                          {doc.isInternalRoute ? (
                            <Link
                              to={doc.pdfUrl}
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#0B2545] px-4 py-2 text-[12.5px] font-extrabold text-white transition-colors hover:bg-[#154378]"
                            >
                              <span>Explore 55 Plans</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          ) : (
                            <a
                              href={doc.pdfUrl}
                              download
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#0B2545] px-4 py-2 text-[12.5px] font-extrabold text-white transition-colors hover:bg-[#154378]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>Download PDF</span>
                            </a>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* =================================================================
            4. MISSION ACTION PLAN & IMPLEMENTATION
        ================================================================= */}
        <section
          ref={planStatsRef}
          className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Implementation Framework"
                title="Mission Action Plan"
                subtitle="Track the mission's objectives, implementation priorities and time-bound activities."
              />

              <span className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-[12.5px] font-bold text-[#0B2545]">
                <Calendar className="h-4 w-4 text-[#1D5FA7]" />
                Updated Annually
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ACTION_PLAN_HIGHLIGHTS.map((stat) => (
                <div key={stat.label} className="js-reveal h-full">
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
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400 tabular-nums">
                        {stat.index}
                      </span>
                      <p className="font-serif-gov mt-4 text-[40px] sm:text-[44px] font-black leading-none text-[#051324] tabular-nums">
                        <CountUp target={stat.target} active={planStatsIn} />
                      </p>
                      <h3 className="mt-3 text-[16px] font-extrabold text-[#154378]">
                        {stat.label}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium text-[#334155]">
                        {stat.note}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="js-reveal mt-8 rounded-xl border border-slate-200 border-l-[4px] border-l-[#0B2545] bg-white px-6 py-5 shadow-sm">
              <p className="text-[14.5px] font-semibold leading-[1.7] text-[#051324]">
                The first-phase Action Plan runs until 31 March 2031. It defines
                specific objectives, responsible departments and timelines for
                implementation. The Action Plan will be updated every year.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. LATEST UPDATES & ANNOUNCEMENTS
        ================================================================= */}
        <section
          ref={updatesRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Latest Developments"
                title="Latest Updates"
                subtitle="Official announcements, launches and institutional milestones under Mission Export from Madhya Pradesh."
              />

              <span className="inline-flex w-fit items-center gap-2 rounded-md bg-[#EFF6FF] px-3.5 py-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#154378]">
                <Megaphone className="h-4 w-4 text-[#1D5FA7]" />
                Official Announcements
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {LATEST_ANNOUNCEMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="js-reveal h-full">
                    <motion.article
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 border-t-[4px] border-t-[#0B2545] bg-[#F8FAFC] p-7 shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:border-t-[#1D5FA7] hover:bg-white hover:shadow-md"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
                          <span className="inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-3 py-1 text-[12px] font-extrabold text-white">
                            <Calendar className="h-3.5 w-3.5 text-[#93C5FD]" />
                            {item.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#154378]">
                            <Icon className="h-3.5 w-3.5 text-[#1D5FA7]" />
                            {item.tag}
                          </span>
                        </div>

                        <h3 className="font-serif-gov mt-5 text-[19px] sm:text-[21px] font-black leading-[1.4] text-[#051324] group-hover:text-[#154378]">
                          {item.headline}
                        </h3>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-3.5 text-[12.5px] font-bold text-[#475569]">
                        <span>{item.location}</span>
                        <span className="text-[#1D5FA7]">Press Release</span>
                      </div>
                    </motion.article>
                  </div>
                );
              })}
            </div>

            {/* Future announcements note */}
            <div className="js-reveal mt-7 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-5 py-4 text-[13.5px] font-semibold text-[#334155]">
              <Bell className="h-4 w-4 shrink-0 text-[#1D5FA7]" />
              <span>
                Future announcements, circulars and trade notifications will be
                published here as the Mission progresses.
              </span>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. USEFUL LINKS — Important Export Resources
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-22">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Useful Links"
                title="Important Export Resources"
                subtitle="Key national and state portals supporting trade registration, schemes, export councils and investment facilitation."
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {USEFUL_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <div key={link.num} className="js-reveal h-full">
                    <motion.a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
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
                          <span className="rounded bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#154378]">
                            {link.abbr}
                          </span>
                        </div>

                        <h3 className="mt-4 text-[16px] font-extrabold leading-[1.35] text-[#051324] group-hover:text-[#1D5FA7]">
                          {link.title}
                        </h3>
                        <p className="mt-2 text-[13px] font-medium leading-[1.6] text-[#334155]">
                          {link.desc}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] font-extrabold text-[#154378] group-hover:text-[#0B2545]">
                        <span>Visit Official Portal</span>
                        <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </motion.a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            7. NEED ASSISTANCE? — MPIDC Export Cell CTA
        ================================================================= */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-8 sm:p-12 text-white shadow-xl">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#93C5FD]">
                    Need Assistance?
                  </p>
                  <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-black leading-[1.18] text-white">
                    Need Help with Export Information?
                  </h2>
                  <p className="mt-4 max-w-[640px] text-[15.5px] font-medium leading-[1.72] text-slate-200">
                    Connect with the MPIDC Export Cell for assistance and
                    guidance related to export promotion initiatives.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-5 text-[14px]">
                    <a
                      href="tel:07552577145"
                      className="inline-flex items-center gap-2 font-extrabold text-white transition-colors hover:text-[#BFDBFE]"
                    >
                      <Phone className="h-4 w-4 text-[#93C5FD]" />
                      <span>0755-2577145</span>
                    </a>
                    <a
                      href="mailto:export.investment@mpidc.co.in"
                      className="inline-flex items-center gap-2 font-extrabold text-white transition-colors hover:text-[#BFDBFE] break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <span>export.investment@mpidc.co.in</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 lg:col-span-4 lg:justify-end">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <a
                      href="tel:07552577145"
                      className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-extrabold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <Phone className="h-4 w-4 text-[#1D5FA7]" />
                      <span>Contact Export Helpline</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}