import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBgImg from "/hero-export.png";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Download,
  Factory,
  FileCheck2,
  FileText,
  Globe2,
  Landmark,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Ship,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   OFFICIAL MEDIA CONFIG
-------------------------------------------------------------------------- */
const MP_EMBLEM_URL = "/mp-logo.png";
const CM_PHOTO_URL = "/mohan-yadav.png";
const ACS_PHOTO_URL = "/neeraj.png";

const ABOUT_PHOTO_URL =
  "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80";

const GLANCE_STATS = [
  {
    index: "01",
    target: 10,
    suffix: "X",
    title: "Export Growth Target",
    desc: "Ten times the state's goods exports in ten years.",
  },
  {
    index: "02",
    target: 7,
    prefix: "₹",
    suffix: " Lakh Crore",
    title: "Goods Export Target",
    desc: "Target by 2035-36.",
  },
  {
    index: "03",
    target: 10000,
    comma: true,
    title: "New Exporters",
    desc: "To be prepared across the state.",
  },
  {
    index: "04",
    target: 55,
    title: "Districts",
    desc: "District-level export promotion across Madhya Pradesh.",
  },
];

const MISSION_FACTS = [
  { label: "Mission Period", text: "2026-27 to 2035-36" },
  {
    label: "Baseline Exports (2025-26)",
    target: 68837,
    prefix: "₹",
    suffix: " Crore",
    comma: true,
  },
  {
    label: "Target Exports (2035-36)",
    target: 7,
    prefix: "₹",
    suffix: " Lakh Crore",
  },
  { label: "New Exporters Target", target: 10000, comma: true },
];

const EXPORT_MILESTONES = [
  {
    year: "2025-26",
    target: 68837,
    prefix: "₹",
    suffix: " Cr",
    comma: true,
    tag: "Baseline",
    width: "9.8%",
    color: "#94A3B8",
  },
  {
    year: "2027-28",
    target: 1,
    prefix: "₹",
    suffix: " Lakh Cr",
    tag: "500 new exporters",
    width: "14.3%",
    color: "#3B82C4",
  },
  {
    year: "2030-31",
    target: 2,
    prefix: "₹",
    suffix: " Lakh Cr",
    tag: "Phase 1 · 3,000 exporters",
    width: "28.6%",
    color: "#1D5FA7",
  },
  {
    year: "2035-36",
    target: 7,
    prefix: "₹",
    suffix: " Lakh Cr",
    tag: "10X Goal · 10,000 exporters",
    width: "100%",
    color: "#0B2545",
    isGoal: true,
  },
];

const PHASE_METRICS = [
  {
    count: 8,
    padZero: 2,
    label: "Strategic Pillars",
    detail: "Core focus areas",
  },
  {
    count: 17,
    padZero: 2,
    label: "Major Programmes",
    detail: "Flagship interventions",
  },
  {
    count: 28,
    padZero: 2,
    label: "Phase-1 Objectives",
    detail: "Structured milestones",
  },
  {
    count: 59,
    padZero: 2,
    label: "Time-bound Actions",
    detail: "Assigned & tracked",
  },
];

const EIGHT_PILLARS = [
  {
    num: "01",
    title: "Exporter Development",
    desc: "Preparing new exporters and supporting existing exporters to expand their global business.",
    icon: Users,
    image: "/expoter-development.png",
    alt: "Exporter development training and capacity building session",
  },
  {
    num: "02",
    title: "Market Access",
    desc: "Connecting businesses with new markets, international buyers and India's trade agreements.",
    icon: Globe2,
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80",
    alt: "International shipping port connecting global markets",
  },
  {
    num: "03",
    title: "Export Finance",
    desc: "Facilitating government schemes, bank credit access and export insurance support.",
    icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    alt: "Export credit and trade finance documentation review",
  },
  {
    num: "04",
    title: "Logistics",
    desc: "Reducing transportation costs, transit delays and port connectivity bottlenecks.",
    icon: Ship,
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80",
    alt: "Intermodal container freight logistics terminal",
  },
  {
    num: "05",
    title: "Quality & Certification",
    desc: "Strengthening testing facilities and access to international export certifications.",
    icon: ShieldCheck,
    image:
      "https://i.pinimg.com/736x/85/28/1b/85281b4e650fc3a5b48371aacf63e576.jpg",
    alt: "Quality testing laboratory for export compliance",
  },
  {
    num: "06",
    title: "Export Infrastructure",
    desc: "Developing export-oriented industrial parks and shared trade facilitation infrastructure.",
    icon: Factory,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
    alt: "Modern export-oriented industrial park facility",
  },
  {
    num: "07",
    title: "Investment Attraction",
    desc: "Encouraging new export-oriented industries and anchor manufacturing investments.",
    icon: TrendingUp,
    image:
      "https://i.pinimg.com/1200x/ea/27/f2/ea27f2678fac662772215fef755cb9ec.jpg",
    alt: "Manufacturing unit supporting new export investments",
  },
  {
    num: "08",
    title: "Districts & E-commerce",
    desc: "Promoting district-level exports across all 55 districts and online global trade.",
    icon: Store,
    image: "/district.png",
    alt: "MSME entrepreneur fulfilling online export orders",
  },
];

const EXPORT_SECTORS = [
  { name: "Engineering & Auto Components", share: 26.5, color: "#0B2545" },
  { name: "Pharmaceuticals", share: 22.1, color: "#154378" },
  { name: "Agriculture & Food", share: 18.8, color: "#1D5FA7" },
  { name: "Textiles & Handicrafts", share: 16.6, color: "#3B82C4" },
  { name: "Chemicals", share: 5.3, color: "#64748B" },
  { name: "Plastics & Linoleum", share: 3.2, color: "#94A3B8" },
  { name: "Others", share: 7.5, color: "#CBD5E1" },
];

const EXPORTER_RESOURCES = [
  {
    num: "01",
    title: "Mission Export from Madhya Pradesh – Mission and Action Plan",
    category: "Action Plan",
    subtitle: "Edition 1 · December 2026 · 21 Pages PDF",
    featured: true,
    badgeStyle: "bg-[#0B2545] text-white",
    to: "/resource",
  },
  {
    num: "02",
    title: "Madhya Pradesh Export Promotion Policy 2025",
    category: "State Policy",
    subtitle: "Freight, marketing, certification & credit assistance",
    badgeStyle: "bg-[#E0ECFA] text-[#0B2545]",
    to: "/resource",
  },
  {
    num: "03",
    title: "FTA Handbook for Exporters",
    category: "Handbook",
    subtitle: "Preferential tariffs & rules of origin guide",
    badgeStyle: "bg-[#EEF2F6] text-[#154378]",
    to: "/market-access",
  },
  {
    num: "04",
    title: "FTA Action Plan 2026-27",
    category: "Action Plan",
    subtitle: "State-wide trade agreement utilisation plan",
    badgeStyle: "bg-[#E0ECFA] text-[#154378]",
    to: "/market-access",
  },
  {
    num: "05",
    title: "District Export Action Plans",
    category: "55 Districts",
    subtitle: "District-wise products, clusters & export roadmaps",
    badgeStyle: "bg-[#DBEAFE] text-[#0B2545]",
    to: "/district",
  },
];

const LATEST_UPDATES = [
  {
    date: "18 December 2026",
    tag: "Launch",
    text: "Mission Export from Madhya Pradesh launched by Hon'ble Chief Minister Dr. Mohan Yadav.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=480&q=76",
    alt: "Cargo port representing the launch of Mission Export from Madhya Pradesh",
    to: "/resource",
  },
  {
    date: "5 November 2026",
    tag: "FTA Initiative",
    text: "FTA Accelerator launched to support exporters in leveraging India's Free Trade Agreements.",
    image:
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=480&q=76",
    alt: "Container ship crossing international sea routes",
    to: "/market-access",
  },
];

const INSTITUTIONAL_BODIES = [
  {
    abbr: "DIPIP",
    name: "Department of Industrial Policy & Investment Promotion",
  },
  {
    abbr: "MPIDC",
    name: "M.P. Industrial Development Corporation Ltd.",
  },
  {
    abbr: "INVEST MP",
    name: "Invest Madhya Pradesh",
  },
  {
    abbr: "MSME",
    name: "Department of Micro, Small & Medium Enterprises",
  },
];

const TICKER_ITEMS = [
  "18 Dec 2026: Mission Export from Madhya Pradesh launched by Hon'ble Chief Minister Dr. Mohan Yadav",
  "5 Nov 2026: FTA Accelerator launched to support exporters in leveraging India's Free Trade Agreements",
  "Mission Target: ₹7 Lakh Crore Goods Exports & 10,000 New Exporters by 2035-36",
  "MPIDC Export Helpline: 0755-2577145 | export.investment@mpidc.co.in",
];

const RIBBON_ITEMS = [
  "MISSION EXPORT FROM MADHYA PRADESH",
  "₹7 LAKH CRORE BY 2035-36",
  "10,000 NEW EXPORTERS",
  "55 DISTRICTS",
  "LOCAL TO GLOBAL",
];

/* --------------------------------------------------------------------------
   HELPERS — Smooth ~2.4s CountUp from 0 (easeOutSine)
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
  decimals = 0,
  padZero = 0,
  duration = 2400,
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
      const current = target * eased;

      setVal(
        decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current),
      );

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(target);
        doneRef.current = true;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration, decimals]);

  let formatted;
  if (decimals > 0) {
    formatted = val.toFixed(decimals);
  } else if (comma) {
    formatted = Math.round(val).toLocaleString("en-IN");
  } else if (padZero > 0) {
    formatted = String(Math.round(val)).padStart(padZero, "0");
  } else {
    formatted = String(Math.round(val));
  }

  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
}

function SmartPhoto({ src, alt, className = "", label = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full items-end bg-gradient-to-br from-[#0B2545] to-[#1D5FA7] p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        {label && (
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#DBEAFE]">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function EmblemSeal({ src }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full sm:h-14 sm:w-14">
        <img
          src={src}
          alt="Government of Madhya Pradesh"
          fetchPriority="high"
          decoding="sync"
          onError={() => setFailed(true)}
          className="h-full w-full scale-[1.22] object-cover object-center"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0B2545]/20 bg-[#0B2545] text-center shadow-sm sm:h-14 sm:w-14"
      aria-label="Official Seal Placeholder"
    >
      <div className="flex h-10 w-10 flex-col items-center justify-center rounded-full border border-dashed border-[#BFDBFE]/65 text-white">
        <span className="font-serif-gov text-[11px] font-bold leading-none tracking-[0.06em]">
          MP
        </span>
        <span className="mt-0.5 text-[6.5px] font-semibold uppercase tracking-[0.08em] text-[#DBEAFE]">
          GOVT
        </span>
      </div>
    </div>
  );
}

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="max-w-[740px]">
      {kicker && (
        <div className="flex items-center gap-2.5">
          <span className="h-[2px] w-7 bg-[#0B2545]" aria-hidden="true" />
          <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#154378]">
            {kicker}
          </p>
        </div>
      )}
      <h2 className="font-serif-gov mt-2.5 text-[28px] font-black leading-[1.15] tracking-[-0.015em] text-[#051324] sm:text-[36px]">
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
   BALANCED ARCHITECTURAL HOVER-REVEAL PILLAR CARD (4+4 Layout)
-------------------------------------------------------------------------- */
function PillarHoverCard({ pillar }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = pillar.icon;

  return (
    <Link
      to={`/pillars?pillar=${pillar.num}`}
      className="group relative flex min-h-[340px] flex-col border-b border-r border-slate-200/90 bg-white px-6 py-7 transition-all duration-500 ease-out hover:z-30 hover:scale-[1.02] hover:border-transparent hover:shadow-[0_28px_60px_-14px_rgba(7,27,52,0.52)] focus-visible:z-30 focus-visible:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D5FA7] sm:min-h-[370px] sm:px-7 sm:py-8 lg:min-h-[395px]"
    >
      {/* Full-Bleed Hover Background Image + Deep Navy/Teal Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B2545] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {!imgFailed && (
          <img
            src={pillar.image}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-110 object-cover object-center transition-transform duration-700 ease-out group-hover:scale-100 group-focus-visible:scale-100"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 37, 69, 0.72) 0%, rgba(14, 72, 112, 0.80) 54%, rgba(7, 27, 52, 0.92) 100%)",
          }}
        />
      </div>

      {/* Subtle vertical architectural rib lines on idle surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 flex justify-between px-4 opacity-40 transition-opacity duration-300 group-hover:opacity-0"
      >
        <span className="h-full w-px bg-slate-200/70" />
        <span className="h-full w-px bg-slate-200/50" />
        <span className="h-full w-px bg-slate-200/70" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex h-full flex-1 flex-col">
        {/* Top Numeral + Icon */}
        <div className="flex items-start justify-between gap-3">
          <span className="text-[48px] font-normal leading-none tracking-[-0.04em] text-[#0F172A] tabular-nums transition-colors duration-300 group-hover:text-white group-focus-visible:text-white sm:text-[54px]">
            {pillar.num}
          </span>
          <span className="mt-1.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-[#154378] transition-all duration-300 group-hover:border-white/35 group-hover:bg-white/15 group-hover:text-[#93C5FD]">
            <Icon className="h-4 w-4" />
          </span>
        </div>

        {/* Vertical Dotted Divider Line */}
        <span
          aria-hidden="true"
          className="my-4 block h-10 w-0 border-l-2 border-dotted border-slate-300 transition-all duration-300 group-hover:h-12 group-hover:border-white/90 group-focus-visible:border-white/90 sm:my-5 sm:h-12"
        />

        {/* Pillar Title */}
        <h3 className="text-[20px] font-bold leading-[1.24] tracking-[-0.015em] text-[#051324] transition-colors duration-300 group-hover:text-white group-focus-visible:text-white sm:text-[21px]">
          {pillar.title}
        </h3>

        {/* Pillar Description */}
        <p className="mt-2.5 text-[13.5px] font-normal leading-[1.64] text-slate-600 transition-colors duration-300 group-hover:text-[#E2EFFF] group-focus-visible:text-[#E2EFFF]">
          {pillar.desc}
        </p>

        {/* Bottom Outlined Action Box */}
        <div className="mt-auto pt-6">
          <span className="inline-flex items-center gap-2 border border-[#7DA4C4] bg-transparent px-4 py-2 text-[12px] font-semibold tracking-[0.01em] text-[#154378] transition-all duration-300 group-hover:border-white group-hover:bg-white/10 group-hover:text-white group-focus-visible:border-white group-focus-visible:text-white">
            <span>Learn More</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* --------------------------------------------------------------------------
   MAIN HOMEPAGE COMPONENT
-------------------------------------------------------------------------- */
export default function Home() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [activeSector, setActiveSector] = useState(null);

  const [statsRef, statsIn] = useInViewOnce(0.1);
  const [factsRef, factsIn] = useInViewOnce(0.1);
  const [phaseRef, phaseIn] = useInViewOnce(0.1);
  const [sectorRef, sectorIn] = useInViewOnce(0.1);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
    return () => {
      document.documentElement.style.fontSize = "100%";
    };
  }, [fontScale]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".js-hero-in",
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

      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 8,
          scale: 1.09,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });
      }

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
            stagger: 0.065,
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

      gsap.fromTo(
        ".js-curtain-img",
        { clipPath: "inset(8% 0% 0% 0%)", scale: 1.05 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: ".js-curtain-img",
            start: "top 88%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".js-ledger-row",
        { x: -16, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".js-ledger-list",
            start: "top 88%",
            once: true,
          },
        },
      );

      gsap.utils.toArray(".js-sector-bar").forEach((bar) => {
        const pct = bar.getAttribute("data-width") || "0%";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: pct,
            duration: 2.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-sector-section",
              start: "top 84%",
              once: true,
            },
          },
        );
      });

      gsap.fromTo(
        ".js-top4-bar",
        { width: "0%" },
        {
          width: "84%",
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".js-sector-section",
            start: "top 84%",
            once: true,
          },
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const ringR = 40;
  const ringC = 2 * Math.PI * ringR;

  return (
    <MotionConfig reducedMotion="never">
      <div
        ref={pageRef}
        className="w-full overflow-x-clip bg-white text-[#0F172A]"
      >
        {/* Top reading-progress line */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#1D5FA7]"
          aria-hidden="true"
        />

        {/* =================================================================
    1. HERO SECTION — Light Editorial Split Architecture (True Laptop Center)
================================================================= */}
        <section className="js-hero-section relative flex min-h-[calc(100svh-108px)] w-full items-center overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-[#F9FBFE] to-[#EEF4FB]">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(11, 37, 69, 0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 37, 69, 0.038) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
              maskImage:
                "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 100%)",
              WebkitMaskImage:
                "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="mx-auto w-full max-w-[620px] lg:col-span-6 lg:max-w-none">
                <h1 className="js-hero-in font-serif-gov text-[34px] font-bold leading-[1.09] tracking-[-0.02em] text-[#051324] sm:text-[46px] lg:text-[52px]">
                  Mission Export{" "}
                  <span className="block text-[#154378]">
                    from Madhya Pradesh
                  </span>
                </h1>

                <div
                  className="js-hero-in mt-5 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-14 bg-[#0B2545]" />
                  <span className="h-[3px] w-8 bg-[#1D5FA7]" />
                </div>

                <p className="js-hero-in mt-5 text-[19px] font-bold leading-[1.35] text-[#0B2545] sm:text-[21px]">
                  Ten Times the State&apos;s Goods Exports in Ten Years.
                </p>

                <p className="js-hero-in mt-3 max-w-[560px] text-[15px] font-medium leading-[1.72] text-[#334155] sm:text-[15.5px]">
                  Taking Madhya Pradesh&apos;s products to global markets
                  through exporter development, market access, investment and
                  strong export infrastructure.
                </p>

                <div className="js-hero-in mt-7 flex flex-wrap items-center gap-3.5">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(11,37,69,0.5)] transition-colors hover:bg-[#154378]"
                    >
                      <span>Explore the Mission</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/district"
                      className="group inline-flex items-center gap-2 rounded-md border border-[#0B2545]/25 bg-white px-6 py-3 text-[14px] font-semibold text-[#0B2545] shadow-sm transition-colors hover:border-[#0B2545] hover:bg-[#F4F8FD]"
                    >
                      <span>Explore Export Opportunities</span>
                      <ArrowUpRight className="h-4 w-4 text-[#1D5FA7] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </motion.div>
                </div>

                <div className="js-hero-in mt-9 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:gap-6">
                  <div>
                    <p className="font-serif-gov text-[20px] font-bold leading-none text-[#051324] tabular-nums sm:text-[26px]">
                      <CountUp
                        target={7}
                        prefix="₹"
                        suffix=" Lakh Cr"
                        duration={2300}
                        active={heroReady}
                      />
                    </p>
                    <p className="mt-1.5 text-[11.5px] font-medium text-slate-600 sm:text-[12.5px]">
                      Target by 2035-36
                    </p>
                  </div>

                  <div className="border-l border-slate-200 pl-4 sm:pl-6">
                    <p className="font-serif-gov text-[20px] font-bold leading-none text-[#051324] tabular-nums sm:text-[26px]">
                      <CountUp
                        target={10000}
                        comma
                        duration={2600}
                        active={heroReady}
                      />
                    </p>
                    <p className="mt-1.5 text-[11.5px] font-medium text-slate-600 sm:text-[12.5px]">
                      New Exporters
                    </p>
                  </div>

                  <div className="border-l border-slate-200 pl-4 sm:pl-6">
                    <p className="font-serif-gov text-[20px] font-bold leading-none text-[#051324] tabular-nums sm:text-[26px]">
                      <CountUp target={55} duration={2100} active={heroReady} />
                    </p>
                    <p className="mt-1.5 text-[11.5px] font-medium text-slate-600 sm:text-[12.5px]">
                      Districts Covered
                    </p>
                  </div>
                </div>
              </div>

              <div className="js-hero-in w-full lg:col-span-6">
                <div className="relative mx-auto w-full max-w-[660px] pt-3 pr-3 sm:pt-4 sm:pr-4">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 left-5 right-0 top-8 hidden rounded-2xl border border-[#BFD4EC] bg-[#E8F0F9] sm:block"
                  />

                  <div className="relative aspect-[16/12] max-h-[540px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#0B2545] shadow-[0_24px_56px_-24px_rgba(11,37,69,0.3)] sm:aspect-[16/12]">
                    {!heroImgFailed ? (
                      <img
                        ref={heroBgRef}
                        src={heroBgImg}
                        alt="Cargo containers and export logistics terminal in India"
                        fetchPriority="high"
                        decoding="sync"
                        onError={() => setHeroImgFailed(true)}
                        className="h-full w-full scale-[1.05] object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B2545] to-[#1D5FA7] p-8 text-white">
                        <span className="font-serif-gov text-[22px] font-bold">
                          Mission Export from Madhya Pradesh
                        </span>
                      </div>
                    )}

                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#051324]/88 via-[#051324]/45 to-transparent"
                      aria-hidden="true"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 px-5 pb-4 pt-6 text-white sm:px-6 sm:pb-5">
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#BFDBFE]">
                          Phase-1 Action Plan · Until 31 Mar 2031
                        </p>
                        <p className="mt-1 text-[13.5px] font-semibold text-white tabular-nums sm:text-[14.5px]">
                          Baseline{" "}
                          <CountUp
                            target={68837}
                            prefix="₹"
                            suffix=" Cr"
                            comma
                            duration={2400}
                            active={heroReady}
                          />{" "}
                          <span className="mx-1 text-[#93C5FD]">→</span> Target{" "}
                          <CountUp
                            target={7}
                            prefix="₹"
                            suffix=" Lakh Cr"
                            duration={2200}
                            active={heroReady}
                          />
                        </p>
                      </div>

                      <span className="rounded-md border border-white/25 bg-[#0B2545]/75 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#DBEAFE] backdrop-blur-sm">
                        2026-27 to 2035-36
                      </span>
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.55 }}
                    className="absolute right-0 top-0 z-20 hidden flex-col rounded-xl border border-slate-200 border-t-[3px] border-t-[#1D5FA7] bg-white px-4 py-3 shadow-[0_12px_30px_-12px_rgba(11,37,69,0.22)] sm:flex"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#154378]">
                      10-Year Ambition
                    </span>
                    <span className="font-serif-gov mt-0.5 text-[24px] font-bold leading-none text-[#051324] tabular-nums">
                      <CountUp
                        target={10}
                        suffix="X"
                        duration={2200}
                        active={heroReady}
                      />
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium text-slate-500">
                      Goods Exports
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            ANNOUNCEMENT TICKER (Modern Editorial News-Wire · Inline CSS)
        ================================================================= */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #CBD5E1",
            boxShadow: "0 4px 14px -10px rgba(11, 37, 69, 0.18)",
          }}
        >
          <style>{`
            @keyframes mpUpdatesInlineScroll {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            .mp-updates-inline-wrap:hover .mp-updates-inline-track {
              animation-play-state: paused !important;
            }
            .mp-updates-ctrl-btn:hover {
              background-color: #0B2545 !important;
              border-color: #0B2545 !important;
              color: #FFFFFF !important;
            }
          `}</style>

          <div
            className="mp-updates-inline-wrap"
            style={{
              maxWidth: "1380px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "row",
              flexWrap: "nowrap",
              alignItems: "stretch",
              minHeight: "44px",
            }}
          >
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "stretch",
                flexShrink: 0,
                zIndex: 2,
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "0 -6px 0 0",
                  backgroundColor: "#1D5FA7",
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 13px) 100%, 0 100%)",
                }}
              />
              <div
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "#0B2545",
                  color: "#FFFFFF",
                  padding: "0 26px 0 16px",
                  fontSize: "11.5px",
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 13px) 100%, 0 100%)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                >
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M10 6h8" />
                  <path d="M10 10h8" />
                  <path d="M10 14h4" />
                </svg>
                <span>Updates</span>
              </div>
            </div>

            <div
              style={{
                flex: "1 1 0%",
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
                whiteSpace: "nowrap",
                paddingLeft: "6px",
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 3%, #000 97%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 3%, #000 97%, transparent 100%)",
              }}
            >
              <div
                className="mp-updates-inline-track"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "nowrap",
                  alignItems: "center",
                  width: "max-content",
                  willChange: "transform",
                  fontSize: "13px",
                  lineHeight: "1.4",
                  animationName: "mpUpdatesInlineScroll",
                  animationDuration: "36s",
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationPlayState: tickerPaused ? "paused" : "running",
                }}
              >
                {[0, 1].map((copy) => (
                  <div
                    key={`tick-copy-${copy}`}
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "nowrap",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    {TICKER_ITEMS.map((item, idx) => {
                      const colonIdx = item.indexOf(":");
                      const hasLabel = colonIdx > 0 && colonIdx < 28;
                      const prefix = hasLabel
                        ? item.slice(0, colonIdx).trim()
                        : null;
                      const body = hasLabel
                        ? item.slice(colonIdx + 1).trim()
                        : item;

                      return (
                        <span
                          key={`tick-${copy}-${idx}`}
                          style={{
                            display: "inline-flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: "9px",
                            whiteSpace: "nowrap",
                            paddingRight: "34px",
                          }}
                        >
                          {prefix && (
                            <span
                              style={{
                                display: "inline-block",
                                borderRadius: "3px",
                                border: "1px solid #BFDBFE",
                                backgroundColor: "#EFF6FF",
                                color: "#0B2545",
                                padding: "2px 7px",
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                lineHeight: 1.25,
                              }}
                            >
                              {prefix}
                            </span>
                          )}
                          <span style={{ fontWeight: 600, color: "#1E293B" }}>
                            {body}
                          </span>
                          <span
                            aria-hidden="true"
                            style={{
                              display: "inline-block",
                              marginLeft: "25px",
                              width: "5px",
                              height: "5px",
                              backgroundColor: "#1D5FA7",
                              transform: "rotate(45deg)",
                              flexShrink: 0,
                            }}
                          />
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                borderLeft: "1px solid #E2E8F0",
                backgroundColor: "#F8FAFC",
                padding: "0 12px",
              }}
            >
              <button
                type="button"
                className="mp-updates-ctrl-btn"
                onClick={() => setTickerPaused((p) => !p)}
                aria-label={
                  tickerPaused ? "Play announcements" : "Pause announcements"
                }
                title={tickerPaused ? "Resume updates" : "Pause updates"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "28px",
                  height: "28px",
                  borderRadius: "4px",
                  border: "1px solid #CBD5E1",
                  backgroundColor: tickerPaused ? "#0B2545" : "#FFFFFF",
                  color: tickerPaused ? "#FFFFFF" : "#0B2545",
                  cursor: "pointer",
                  transition:
                    "background-color 0.18s, color 0.18s, border-color 0.18s",
                }}
              >
                {tickerPaused ? (
                  <Play style={{ width: "12px", height: "12px" }} />
                ) : (
                  <Pause style={{ width: "12px", height: "12px" }} />
                )}
              </button>
            </div>
          </div>
        </div>

       {/* =================================================================
    2. THE EIGHT PILLARS — Clean Pillars with Gap (No Extra Strip / Lift)
================================================================= */}
<section className="flex flex-col justify-center border-b border-slate-200 bg-[#F8FAFC] py-14 lg:py-16 xl:min-h-[calc(100vh-76px)]">
  <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
    <div className="js-reveal mb-8 flex flex-wrap items-end justify-between gap-5">
      <SectionHeading
        kicker="Strategic Framework"
        title="The Eight Pillars"
        subtitle="Eight strategic pillars guiding exporter readiness, market access, finance, logistics, infrastructure, investment and district-level trade across Madhya Pradesh."
      />

      <Link
        to="/pillars"
        className="group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#154378] transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
      >
        <span>View All Pillars &amp; 17 Programmes</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>

    <div className="js-stagger-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {EIGHT_PILLARS.map((pillar) => {
        const Icon = pillar.icon;

        return (
          <div key={pillar.num} className="js-stagger-item">
            <Link
              to={`/pillars?pillar=${pillar.num}`}
              className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white px-6 py-7 transition-colors duration-300 hover:border-[#1D5FA7] sm:min-h-[370px] sm:px-7 sm:py-8 lg:min-h-[395px]"
            >
              {/* Hover Background Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B2545] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <SmartPhoto
                  src={pillar.image}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11, 37, 69, 0.72) 0%, rgba(14, 72, 112, 0.80) 54%, rgba(7, 27, 52, 0.92) 100%)",
                  }}
                />
              </div>

              <div className="relative z-10 flex h-full flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[48px] font-normal leading-none tracking-[-0.04em] text-[#0F172A] tabular-nums transition-colors duration-300 group-hover:text-white sm:text-[54px]">
                    {pillar.num}
                  </span>
                  <span className="mt-1.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-[#154378] transition-colors duration-300 group-hover:border-white/35 group-hover:bg-white/15 group-hover:text-[#93C5FD]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="my-5 block h-12 w-0 border-l-2 border-dotted border-slate-300 transition-colors duration-300 group-hover:border-white/90"
                />

                <h3 className="text-[20px] font-bold leading-[1.24] tracking-[-0.015em] text-[#051324] transition-colors duration-300 group-hover:text-white sm:text-[21px]">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] font-normal leading-[1.64] text-slate-600 transition-colors duration-300 group-hover:text-[#E2EFFF]">
                  {pillar.desc}
                </p>

                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center gap-2 border border-[#7DA4C4] bg-transparent px-4 py-2 text-[12px] font-semibold text-[#154378] transition-colors duration-300 group-hover:border-white group-hover:bg-white/10 group-hover:text-white">
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  </div>
</section>

        {/* =================================================================
            3. ABOUT THE MISSION — Left Content | Right Image (Aligned)
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
              <div className="js-reveal flex flex-col justify-between gap-6 lg:col-span-6">
                <div className="flex flex-col gap-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="h-[2px] w-7 bg-[#0B2545]"
                        aria-hidden="true"
                      />
                      <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#154378]">
                        About the Mission
                      </p>
                    </div>
                    <h2 className="font-serif-gov mt-3 text-[30px] font-black leading-[1.14] tracking-[-0.015em] text-[#051324] sm:text-[38px] lg:text-[42px]">
                      Taking Madhya Pradesh to the World
                    </h2>
                  </div>

                  <p className="max-w-[60ch] text-[15.5px] font-semibold leading-[1.7] text-[#0F172A] sm:text-[16px]">
                    Mission Export from Madhya Pradesh is a state-wide
                    initiative of the Government of Madhya Pradesh to accelerate
                    goods exports and strengthen the state&apos;s position in
                    global markets.
                  </p>

                  <div className="max-w-[60ch] space-y-3.5 text-[15px] font-medium leading-[1.76] text-[#334155]">
                    <p>
                      The mission aims to increase the state&apos;s goods
                      exports from{" "}
                      <span className="font-bold text-[#051324]">
                        ₹68,837 crore in 2025-26
                      </span>{" "}
                      to{" "}
                      <span className="font-bold text-[#051324]">
                        ₹7 lakh crore by 2035-36
                      </span>{" "}
                      and prepare{" "}
                      <span className="font-bold text-[#051324]">
                        10,000 new exporters
                      </span>
                      .
                    </p>
                    <p>
                      Through eight strategic pillars and seventeen major
                      programmes, the mission focuses on developing exporters,
                      expanding international market access, strengthening
                      logistics, attracting investment and promoting exports
                      from every district.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2.5 rounded-md bg-[#0B2545] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#154378]"
                    >
                      <span>Know More About the Mission</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <Link
                    to="/pillars"
                    className="group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#154378] transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
                  >
                    <span>View Phase-1 Action Plan</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <figure className="group flex h-full flex-col lg:col-span-6">
                <div className="js-curtain-img relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0F2F57] shadow-md lg:aspect-auto lg:min-h-[380px] lg:flex-1">
                  <SmartPhoto
                    src={ABOUT_PHOTO_URL}
                    alt="Export containers at an international trade terminal"
                    label="Madhya Pradesh Export Ecosystem"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] lg:absolute lg:inset-0"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#1D5FA7] pl-3 text-[12.5px] font-medium text-[#334155]">
                  <span>
                    Coordinated action across departments, 55 districts &amp;
                    export industries
                  </span>
                  <span className="font-extrabold text-[#051324] tabular-nums">
                    2026-27 to 2035-36
                  </span>
                </figcaption>
              </figure>
            </div>

            <div
              ref={factsRef}
              className="mt-14 grid grid-cols-1 gap-10 border-t border-slate-200 pt-12 lg:grid-cols-12 lg:gap-14"
            >
              <div className="js-ledger-list lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0B2545] pb-3">
                  <h3 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#051324]">
                    Mission Profile
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#154378]">
                    <Calendar className="h-3.5 w-3.5 text-[#1D5FA7]" />
                    Phase 1 till 31 Mar 2031
                  </span>
                </div>

                <dl className="divide-y divide-slate-200/90">
                  {MISSION_FACTS.map((row) => (
                    <div
                      key={row.label}
                      className="js-ledger-row flex items-baseline justify-between gap-4 py-4"
                    >
                      <dt className="text-[13.5px] font-semibold text-[#334155]">
                        {row.label}
                      </dt>
                      <dd className="whitespace-nowrap text-[15.5px] font-black text-[#051324] tabular-nums">
                        {row.text ? (
                          row.text
                        ) : (
                          <CountUp
                            target={row.target}
                            prefix={row.prefix}
                            suffix={row.suffix}
                            comma={row.comma}
                            duration={2400}
                            active={factsIn}
                          />
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-12">
                <div className="flex items-baseline justify-between border-b-2 border-slate-200 pb-3">
                  <h3 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#051324]">
                    Goods Export Roadmap
                  </h3>
                  <span className="rounded bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#154378]">
                    10X Target
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {EXPORT_MILESTONES.map((step, idx) => (
                    <div key={step.year}>
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex min-w-0 items-baseline gap-2.5">
                          <span className="shrink-0 text-[13px] font-extrabold text-[#051324] tabular-nums">
                            {step.year}
                          </span>
                          <span className="truncate text-[12px] font-medium text-[#475569]">
                            {step.tag}
                          </span>
                        </div>
                        <span
                          className={`whitespace-nowrap tabular-nums ${
                            step.isGoal
                              ? "text-[16.5px] font-black text-[#051324]"
                              : "text-[14px] font-bold text-[#1E293B]"
                          }`}
                        >
                          <CountUp
                            target={step.target}
                            prefix={step.prefix}
                            suffix={step.suffix}
                            comma={step.comma}
                            duration={2200 + idx * 140}
                            active={factsIn}
                          />
                        </span>
                      </div>

                      <div className="mt-2 h-[6px] w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 2.0,
                            delay: idx * 0.12,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full origin-left rounded-full"
                          style={{
                            width: step.width,
                            backgroundColor: step.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-[11.5px] font-medium text-[#475569]">
                  Bars scaled proportionally to the ₹7 lakh crore (2035-36)
                  goal.
                </p>
              </div>
            </div>

            <div
              ref={phaseRef}
              className="js-stagger-grid mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200 pt-9 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200"
            >
              {PHASE_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`js-stagger-item ${
                    idx === 0 ? "md:pr-8" : "md:px-8"
                  } ${idx === PHASE_METRICS.length - 1 ? "md:pr-0" : ""}`}
                >
                  <p className="font-serif-gov text-[34px] font-black leading-none text-[#051324] tabular-nums sm:text-[42px]">
                    <CountUp
                      target={item.count}
                      padZero={item.padZero}
                      duration={2200 + idx * 140}
                      active={phaseIn}
                    />
                  </p>
                  <p className="mt-2 text-[14.5px] font-extrabold text-[#154378]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[12.5px] font-medium text-[#475569]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            4. THE MISSION AT A GLANCE — Smooth 2.3s–2.6s KPI Cards
        ================================================================= */}
        <section
          ref={statsRef}
          className="border-b border-slate-200/80 bg-[#F8FAFC] py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal mb-9 flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                kicker="Key Targets"
                title="The Mission at a Glance"
              />
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#154378] transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
              >
                <span>View Mission Overview</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="js-stagger-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {GLANCE_STATS.map((stat, i) => (
                <div key={stat.title} className="js-stagger-item h-full">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.22 }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_3px_16px_-8px_rgba(11,37,69,0.12)] transition-colors hover:border-[#1D5FA7]/60 hover:shadow-md"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3.5px] origin-left scale-x-[0.28] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                      aria-hidden="true"
                    />

                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-slate-400 tabular-nums">
                        {stat.index}
                      </span>

                      <p className="font-serif-gov mt-4 text-[32px] font-black leading-none tracking-[-0.015em] text-[#051324] tabular-nums sm:text-[36px]">
                        <CountUp
                          target={stat.target}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          comma={stat.comma}
                          duration={2200 + i * 160}
                          active={statsIn}
                        />
                      </p>

                      <h3 className="mt-3 text-[15.5px] font-bold text-[#154378]">
                        {stat.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-medium leading-[1.58] text-[#334155]">
                        {stat.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            DUAL BLUE CORRIDOR RIBBONS (Pure Smooth CSS Infinite X-Cross)
        ================================================================= */}
        <div
          className="mp-ribbon-band relative h-[150px] w-full select-none overflow-hidden border-y border-slate-200 bg-[#F8FAFC] sm:h-[180px]"
          aria-hidden="true"
        >
          <div className="absolute top-1/2 -left-[8%] z-10 w-[116%] -translate-y-1/2 -rotate-[3.5deg] overflow-hidden bg-[#154378] py-3">
            <div className="mp-ribbon-left text-[12px] font-extrabold uppercase tracking-[0.13em] text-[#DBEAFE] sm:text-[13.5px]">
              {[0, 1].map((copy) => (
                <div
                  key={`track-a-${copy}`}
                  className="flex shrink-0 items-center"
                >
                  {[...RIBBON_ITEMS, ...RIBBON_ITEMS].map((txt, idx) => (
                    <span
                      key={`a-${copy}-${idx}`}
                      className="inline-flex items-center whitespace-nowrap pr-9"
                    >
                      <span>{txt}</span>
                      <span className="ml-9 h-1.5 w-1.5 rounded-full bg-white/60" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute top-1/2 -left-[8%] z-20 w-[116%] -translate-y-1/2 rotate-[3.5deg] overflow-hidden bg-[#0B2545] py-3 shadow-[0_10px_28px_-10px_rgba(11,37,69,0.45)]">
            <div className="mp-ribbon-right text-[12px] font-extrabold uppercase tracking-[0.13em] text-white sm:text-[13.5px]">
              {[0, 1].map((copy) => (
                <div
                  key={`track-b-${copy}`}
                  className="flex shrink-0 items-center"
                >
                  {[...RIBBON_ITEMS, ...RIBBON_ITEMS].map((txt, idx) => (
                    <span
                      key={`b-${copy}-${idx}`}
                      className="inline-flex items-center whitespace-nowrap pr-9"
                    >
                      <span>{txt}</span>
                      <span className="ml-9 h-1.5 w-1.5 rounded-full bg-[#3B82C4]" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================================
            5. OFFICIAL LEADERSHIP MESSAGES
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Leadership Messages"
                title="Messages from the State Leadership"
              />
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="js-stagger-item h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_28px_-14px_rgba(11,37,69,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_rgba(11,37,69,0.24)]">
                  <div
                    className="h-1.5 w-full bg-[#0B2545]"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 border-b border-slate-100 bg-gradient-to-br from-[#F8FAFC] to-[#EEF3F9] sm:grid-cols-12">
                    <div className="relative aspect-[4/4.3] overflow-hidden bg-[#0B2545] sm:col-span-5 sm:aspect-auto sm:min-h-[260px]">
                      {CM_PHOTO_URL ? (
                        <img
                          src={CM_PHOTO_URL}
                          alt="Dr. Mohan Yadav, Hon'ble Chief Minister, Madhya Pradesh"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] to-[#154378] text-white">
                          <span className="font-serif-gov text-[44px] font-bold tracking-[0.04em]">
                            MY
                          </span>
                          <span className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#BFDBFE]">
                            Official Portrait
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                      <div>
                        <span className="inline-block rounded-md bg-[#0B2545]/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#0B2545]">
                          Message from the Chief Minister
                        </span>

                        <h3 className="font-serif-gov mt-4 text-[26px] font-black leading-[1.15] text-[#051324] sm:text-[28px]">
                          Dr. Mohan Yadav
                        </h3>
                        <p className="mt-1.5 text-[14px] font-semibold leading-[1.5] text-[#334155]">
                          Hon&apos;ble Chief Minister, Madhya Pradesh
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-200/80 pt-3.5 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#0B2545]">
                        Government of Madhya Pradesh
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h4 className="font-serif-gov text-[22px] font-black leading-[1.3] text-[#051324]">
                      A Vision for Global Madhya Pradesh
                    </h4>

                    <div className="mt-4 space-y-3.5 text-[14.5px] font-medium leading-[1.78] text-[#334155]">
                      <p>
                        Under the leadership of the Hon&apos;ble Prime Minister,
                        Shri Narendra Modi, India is moving towards the goal of
                        Viksit Bharat by 2047. Exports are an important part of
                        this goal, and Madhya Pradesh has decided to take up
                        export promotion in mission mode.
                      </p>
                      <p>
                        Mission Export from Madhya Pradesh sets one goal for the
                        whole State: ten times our goods exports in ten years,
                        to ₹7 lakh crore by 2035-36, and 10,000 new exporters.
                      </p>
                      <p>
                        To our MSMEs, I say: the world is your market. To our
                        farmers and farmer producer organisations: your produce
                        can reach buyers abroad. To our artisans and One
                        District One Product producers: your products have good
                        prospects in global markets.
                      </p>
                      <p className="rounded-r-lg border-l-[3.5px] border-[#1D5FA7] bg-[#F4F7FB] py-3.5 pl-4 pr-4 font-bold text-[#051324]">
                        I am confident that Madhya Pradesh will contribute its
                        full share to the vision of &apos;Vocal for Local, Local
                        to Global&apos;.
                      </p>
                    </div>
                  </div>
                </article>
              </div>

              <div className="js-stagger-item h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_28px_-14px_rgba(11,37,69,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_rgba(11,37,69,0.24)]">
                  <div
                    className="h-1.5 w-full bg-[#1D5FA7]"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 border-b border-slate-100 bg-gradient-to-br from-[#F8FAFC] to-[#EEF3F9] sm:grid-cols-12">
                    <div className="relative aspect-[4/4.3] overflow-hidden bg-[#154378] sm:col-span-5 sm:aspect-auto sm:min-h-[260px]">
                      {ACS_PHOTO_URL ? (
                        <img
                          src={ACS_PHOTO_URL}
                          alt="Neeraj Mandloi, Additional Chief Secretary, Department of Industrial Policy and Investment Promotion, Government of Madhya Pradesh"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#154378] to-[#1D5FA7] text-white">
                          <span className="font-serif-gov text-[44px] font-bold tracking-[0.04em]">
                            NM
                          </span>
                          <span className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#DBEAFE]">
                            Official Portrait
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                      <div>
                        <span className="inline-block rounded-md bg-[#1D5FA7]/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#1D5FA7]">
                          Foreword · Administration
                        </span>

                        <h3 className="font-serif-gov mt-4 text-[26px] font-black leading-[1.15] text-[#051324] sm:text-[28px]">
                          Neeraj Mandloi
                        </h3>
                        <p className="mt-1.5 text-[13.5px] font-semibold leading-[1.5] text-[#334155]">
                          Additional Chief Secretary, Department of Industrial
                          Policy and Investment Promotion, Government of Madhya
                          Pradesh
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-200/80 pt-3.5 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#154378]">
                        Government of Madhya Pradesh
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h4 className="font-serif-gov text-[22px] font-black leading-[1.3] text-[#051324]">
                      A Coordinated Roadmap for Export Growth
                    </h4>

                    <div className="mt-4 space-y-3.5 text-[14.5px] font-medium leading-[1.78] text-[#334155]">
                      <p>
                        Mission Export from Madhya Pradesh provides a clear
                        roadmap to transform the state&apos;s export ecosystem.
                      </p>
                      <p>
                        The mission brings together eight strategic pillars,
                        seventeen major programmes, 28 objectives and 59
                        time-bound actions in its first-phase Action Plan.
                      </p>
                      <p>
                        Every department concerned with industry and production
                        will have an export cell, while every district will have
                        an export target and an Export Promotion Centre.
                      </p>
                      <p>
                        The Action Plan builds on the state&apos;s existing
                        policies, export infrastructure and institutional
                        arrangements, with coordinated implementation and
                        regular review.
                      </p>
                      <p>
                        Together, these efforts aim to create a stronger, more
                        competitive and globally connected export ecosystem for
                        Madhya Pradesh.
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. KEY EXPORT SECTORS – 2025-26 (Smooth 2.2s+ % & Ring Gauge)
        ================================================================= */}
        <section
          ref={sectorRef}
          className="js-sector-section border-y border-slate-200/80 bg-[#F8FAFC] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Sector Composition"
                title="Key Export Sectors – 2025-26"
                subtitle="Madhya Pradesh has a diverse export base across engineering, pharmaceuticals, agriculture, textiles and other industries."
              />
              <p className="shrink-0 text-[12px] font-semibold text-[#475569]">
                Source: DGCI&amp;S, 2025-26 · Department of Commerce
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
              <div className="js-reveal flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#051324]">
                    Share of Goods Exports
                  </h3>
                  <span className="rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11.5px] font-extrabold text-[#154378]">
                    Top 4 ≈{" "}
                    <CountUp
                      target={84}
                      suffix="%"
                      duration={2400}
                      active={sectorIn}
                    />
                  </span>
                </div>

                <div className="mt-4 divide-y divide-slate-100">
                  {EXPORT_SECTORS.map((sec, idx) => {
                    const dimmed =
                      activeSector !== null && activeSector !== sec.name;
                    return (
                      <div
                        key={sec.name}
                        onMouseEnter={() => setActiveSector(sec.name)}
                        onMouseLeave={() => setActiveSector(null)}
                        className={`py-3.5 transition-opacity duration-200 ${
                          dimmed ? "opacity-40" : "opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[13.5px] sm:text-[14px]">
                          <span className="flex items-center gap-2.5 font-bold text-[#051324]">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: sec.color }}
                            />
                            {sec.name}
                          </span>
                          <span className="font-black text-[#051324] tabular-nums">
                            <CountUp
                              target={sec.share}
                              decimals={1}
                              suffix="%"
                              duration={2200 + idx * 90}
                              active={sectorIn}
                            />
                          </span>
                        </div>

                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            data-width={`${(sec.share / 30) * 100}%`}
                            className="js-sector-bar h-full rounded-full"
                            style={{
                              width: `${(sec.share / 30) * 100}%`,
                              backgroundColor: sec.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="js-reveal flex lg:col-span-5">
                <div className="flex w-full flex-col justify-between rounded-xl border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-7 text-white shadow-md sm:p-9">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                      Key Highlight
                    </p>

                    <div className="mt-6 flex items-center gap-5">
                      <div className="relative h-24 w-24 shrink-0">
                        <svg
                          viewBox="0 0 100 100"
                          className="h-full w-full -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r={ringR}
                            fill="none"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="9"
                          />
                          <motion.circle
                            cx="50"
                            cy="50"
                            r={ringR}
                            fill="none"
                            stroke="#60A5FA"
                            strokeWidth="9"
                            strokeLinecap="round"
                            strokeDasharray={ringC}
                            initial={{ strokeDashoffset: ringC }}
                            whileInView={{
                              strokeDashoffset: ringC * (1 - 0.84),
                            }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{
                              duration: 2.2,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-serif-gov text-[20px] font-black text-white tabular-nums">
                            <CountUp
                              target={84}
                              prefix="~"
                              suffix="%"
                              duration={2400}
                              active={sectorIn}
                            />
                          </span>
                        </div>
                      </div>

                      <div>
                        <p className="font-serif-gov text-[22px] font-black leading-[1.2] text-white">
                          Top Four Export Sectors
                        </p>
                        <p className="mt-1 text-[13px] font-medium text-slate-300">
                          Engineering, Pharma, Agri &amp; Textiles
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="js-top4-bar h-full rounded-full bg-[#3B82C4]"
                        style={{ width: "84%" }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-[11.5px] font-semibold text-slate-300">
                      <span>Top 4 Sectors (~84%)</span>
                      <span>Others (~16%)</span>
                    </div>

                    <p className="mt-6 text-[14.5px] font-medium leading-[1.72] text-slate-200">
                      The four leading sectors together account for
                      approximately 84% of the state&apos;s goods exports.
                    </p>
                  </div>

                  <div className="mt-8">
                    <motion.div
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to="/district"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-[13.5px] font-extrabold text-[#0B2545] transition-colors hover:bg-[#EFF6FF]"
                      >
                        <span>Explore District Export Opportunities</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            7. OFFICIAL DOCUMENTS & POLICIES (Highlighted Modern Sarkari)
        ================================================================= */}
        <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="js-reveal flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Resources & Latest Updates"
              title="Resources for Exporters"
              subtitle="Explore important mission documents, policies and resources to understand export opportunities and available support."
            />

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/resource"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#154378]"
                >
                  <span>View All Resources</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/resource"
                  className="group inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#0B2545] transition-colors hover:border-[#0B2545] hover:bg-[#F8FAFC]"
                >
                  <span>View All Updates</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="js-reveal lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#0B2545]/20 bg-white shadow-[0_10px_32px_-16px_rgba(11,37,69,0.22)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-[#1D5FA7] bg-[#0B2545] px-6 py-[18px] text-white sm:py-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#154378] text-[#93C5FD]">
                      <FileCheck2 className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-white">
                        Official Documents &amp; Policies
                      </h3>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#BFDBFE]">
                        Verified Mission Publications &amp; State Guidelines
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-white tabular-nums">
                    05 Publications
                  </span>
                </div>

                <div className="divide-y divide-slate-200/80">
                  {EXPORTER_RESOURCES.map((res) => (
                    <Link
                      key={res.num}
                      to={res.to}
                      className={`group relative flex flex-col gap-4 px-6 py-5 transition-all duration-200 sm:flex-row sm:items-center sm:justify-between ${
                        res.featured
                          ? "border-l-[4px] border-l-[#0B2545] bg-[#EFF6FF]/75 hover:bg-[#E0ECFA]/70"
                          : "border-l-[4px] border-l-transparent bg-white hover:border-l-[#1D5FA7] hover:bg-[#F4F8FD]"
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <span
                          className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            res.featured
                              ? "bg-[#0B2545] text-white shadow-sm"
                              : "border border-slate-200 bg-[#F4F7FB] text-[#0B2545] group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white"
                          }`}
                        >
                          <FileText className="h-[18px] w-[18px]" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {res.featured && (
                              <span className="rounded bg-[#1D5FA7] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-white">
                                Featured
                              </span>
                            )}
                            <span
                              className={`rounded px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.06em] ${res.badgeStyle}`}
                            >
                              {res.category}
                            </span>
                          </div>

                          <h4 className="mt-1.5 text-[15px] font-extrabold leading-[1.4] text-[#051324] transition-colors group-hover:text-[#154378]">
                            <span className="mr-1.5 text-[#1D5FA7] tabular-nums">
                              {res.num}.
                            </span>
                            {res.title}
                          </h4>

                          <p className="mt-1 text-[12.5px] font-medium text-[#475569]">
                            {res.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-md px-3.5 py-2 text-[12px] font-extrabold transition-all sm:self-center ${
                          res.featured
                            ? "bg-[#0B2545] text-white group-hover:bg-[#1D5FA7]"
                            : "border border-slate-300 bg-white text-[#0B2545] group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white"
                        }`}
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>View PDF</span>
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#F8FAFC] px-6 py-3.5 text-[12px] font-semibold text-[#334155]">
                  <span>
                    Updated annually as per the Mission Action Plan schedule.
                  </span>
                  <Link
                    to="/resource"
                    className="inline-flex items-center gap-1 font-extrabold text-[#154378] hover:text-[#0B2545]"
                  >
                    <span>Open Repository</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="js-reveal flex flex-col gap-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b-2 border-[#0B2545] pb-3">
                  <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#051324]">
                    Latest Updates
                  </h3>
                  <span className="text-[12px] font-bold text-[#1D5FA7]">
                    Official Releases
                  </span>
                </div>

                {LATEST_UPDATES.map((item) => (
                  <motion.div
                    key={item.date}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      to={item.to}
                      className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_3px_14px_-8px_rgba(11,37,69,0.12)] transition-all hover:border-[#1D5FA7]/60 hover:shadow-md"
                    >
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#0F2F57]">
                        <SmartPhoto
                          src={item.image}
                          alt={item.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1 py-0.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                          <span className="inline-flex items-center gap-1 font-bold text-[#1D5FA7]">
                            <Calendar className="h-3.5 w-3.5" />
                            {item.date}
                          </span>
                          <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#154378]">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] font-bold leading-[1.48] text-[#051324] transition-colors group-hover:text-[#1D5FA7]">
                          {item.text}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 border-l-[4px] border-l-[#0B2545] bg-[#F4F7FB] p-5 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B2545]">
                    <Building2 className="h-[18px] w-[18px]" />
                  </span>
                  <div className="space-y-1.5 text-[13px]">
                    <p className="text-[14px] font-extrabold text-[#051324]">
                      MPIDC Export Cell &amp; Helpline
                    </p>
                    <p className="flex items-center gap-2 text-[#1E293B]">
                      <Phone className="h-3.5 w-3.5 text-[#1D5FA7]" />
                      <a
                        href="tel:07552577145"
                        className="font-bold hover:text-[#1D5FA7]"
                      >
                        0755-2577145
                      </a>
                    </p>
                    <p className="flex items-center gap-2 break-all text-[#1E293B]">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#1D5FA7]" />
                      <a
                        href="mailto:export.investment@mpidc.co.in"
                        className="font-bold hover:text-[#1D5FA7]"
                      >
                        export.investment@mpidc.co.in
                      </a>
                    </p>
                    <p className="flex items-start gap-2 font-medium text-[#334155]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D5FA7]" />
                      <span>21 Arera Hills, Bhopal 462011</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            8. INSTITUTIONAL FRAMEWORK & IMPLEMENTING AGENCIES
        ================================================================= */}
        <section className="border-t border-slate-200 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] py-14 sm:py-16">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col items-center text-center">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-7 bg-[#1D5FA7]" aria-hidden="true" />
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#154378]">
                  Institutional Framework &amp; Implementing Agencies
                </p>
                <span className="h-[2px] w-7 bg-[#1D5FA7]" aria-hidden="true" />
              </div>
              <h2 className="font-serif-gov mt-2.5 text-[24px] font-black text-[#051324] sm:text-[28px]">
                Coordinated State &amp; Trade Execution
              </h2>
            </div>

            <div className="js-stagger-grid mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {INSTITUTIONAL_BODIES.map((org, idx) => (
                <div key={org.abbr} className="js-stagger-item h-full">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_-8px_rgba(11,37,69,0.12)] transition-colors hover:border-[#1D5FA7]/55"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-gov inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[12px] font-black text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                          {org.abbr.slice(0, 2)}
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-slate-400 tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-serif-gov mt-4 text-[18px] font-black tracking-[0.02em] text-[#051324]">
                        {org.abbr}
                      </h3>
                      <p className="mt-1.5 text-[13px] font-medium leading-[1.58] text-[#334155]">
                        {org.name}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-3 text-[13px] font-bold text-[#154378]">
                      Mission Partner
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
