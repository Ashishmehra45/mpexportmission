import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Eye,
  Factory,
  FileCheck2,
  Globe2,
  Layers,
  MapPin,
  Rocket,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA CONFIG
   Apni official/local image lagani ho to src/assets/ se import kar lena.
-------------------------------------------------------------------------- */
const ABOUT_HERO_BG = "/hero-export.png";
const ABOUT_SIDE_PHOTO =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80";

/* --------------------------------------------------------------------------
   PAGE 02 CONTENT DATA
-------------------------------------------------------------------------- */
const MISSION_TARGETS = [
  {
    index: "01",
    target: 10,
    suffix: "X",
    title: "Export Growth",
    desc: "Tenfold increase in goods exports",
  },
  {
    index: "02",
    target: 7,
    prefix: "₹",
    suffix: " Lakh Cr",
    title: "Export Target",
    desc: "By 2035-36",
  },
  {
    index: "03",
    target: 10000,
    comma: true,
    title: "New Exporters",
    desc: "To be developed across the State",
  },
  {
    index: "04",
    target: 55,
    title: "Districts",
    desc: "District-level export promotion",
  },
];

const EXPORT_ROADMAP = [
  {
    year: "2025-26 (Baseline)",
    target: 68837,
    prefix: "₹",
    suffix: " crore",
    comma: true,
    phase: "Baseline",
    pct: "9.8%",
    color: "#64748B",
  },
  {
    year: "2027-28",
    target: 1,
    prefix: "₹",
    suffix: " lakh crore",
    phase: "Phase 1 Milestone",
    pct: "14.3%",
    color: "#3B82C4",
  },
  {
    year: "2030-31",
    target: 2,
    prefix: "₹",
    suffix: " lakh crore",
    phase: "End of Phase 1",
    pct: "28.6%",
    color: "#1D5FA7",
  },
  {
    year: "2035-36",
    target: 7,
    prefix: "₹",
    suffix: " lakh crore",
    phase: "Ten-Year Mission Goal",
    pct: "100%",
    color: "#0B2545",
    highlight: true,
  },
];

const WHY_IT_MATTERS = [
  {
    num: "01",
    icon: Globe2,
    title: "Global Market Opportunities",
    desc: "Connect local products and industries with international buyers.",
  },
  {
    num: "02",
    icon: Users,
    title: "Exporter Development",
    desc: "Prepare new exporters and support existing businesses in expanding globally.",
  },
  {
    num: "03",
    icon: Factory,
    title: "Industrial Growth",
    desc: "Encourage new export-oriented investments and manufacturing facilities.",
  },
  {
    num: "04",
    icon: MapPin,
    title: "District-Level Participation",
    desc: "Strengthen export promotion across all 55 districts.",
  },
  {
    num: "05",
    icon: Briefcase,
    title: "Employment Generation",
    desc: "Support industrial expansion and new business opportunities.",
  },
  {
    num: "06",
    icon: Award,
    title: "Global Recognition",
    desc: "Promote Madhya Pradesh's products and brands in international markets.",
  },
];

const IMPLEMENTATION_STATS = [
  { count: 8, padZero: 2, label: "Strategic Pillars" },
  { count: 17, padZero: 2, label: "Main Programmes" },
  { count: 28, padZero: 2, label: "Phase-1 Objectives" },
  { count: 59, padZero: 2, label: "Time-bound Actions" },
];

const IMPLEMENTATION_HIGHLIGHTS = [
  {
    icon: Building2,
    title: "Departmental Export Cells",
    note: "Dedicated export coordination across concerned state departments.",
  },
  {
    icon: MapPin,
    title: "District Export Promotion Centres",
    note: "On-ground institutional facilitation across all 55 districts.",
  },
  {
    icon: Rocket,
    title: "Export Accelerator Programme",
    note: "Structured mentoring and readiness support for scaling exporters.",
  },
  {
    icon: Compass,
    title: "Market Access and FTA Support",
    note: "Buyer connects, trade fairs and Free Trade Agreement utilisation.",
  },
  {
    icon: Layers,
    title: "Export Infrastructure Development",
    note: "Export-oriented industrial parks, logistics and shared facilities.",
  },
  {
    icon: FileCheck2,
    title: "Annual Action Plan and Progress Review",
    note: "Time-bound tracking, institutional review and course correction.",
  },
];

/* --------------------------------------------------------------------------
   HELPERS — Smooth ~2.4s CountUp from 0 (Matches Home.jsx)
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
      // easeOutSine: steady visible counting across the full 2.2-2.6s duration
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

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="max-w-[740px]">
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
   MAIN PAGE COMPONENT
-------------------------------------------------------------------------- */
export default function AboutMission() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [sideImgFailed, setSideImgFailed] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  const [targetsRef, targetsIn] = useInViewOnce(0.1);
  const [roadmapRef, roadmapIn] = useInViewOnce(0.1);
  const [implRef, implIn] = useInViewOnce(0.1);

  // Trigger hero figures counting from 0 on mount
  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Smooth top scroll-progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // GSAP + ScrollTrigger choreography (matched with Home.jsx)
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // 1. Hero staggered entrance
      gsap.fromTo(
        ".js-about-hero",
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

      // 2. Hero background parallax
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-about-hero-wrap",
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
            stagger: 0.07,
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

      // 5. Image curtain reveal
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

      // 6. Ledger rows slide-in (independent per list)
      gsap.utils.toArray(".js-ledger-list").forEach((list) => {
        const rows = list.querySelectorAll(".js-ledger-row");
        if (!rows.length) return;
        gsap.fromTo(
          rows,
          { x: -16, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: list,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // 7. Smooth 2.0s roadmap bars synchronized with CountUp
      gsap.utils.toArray(".js-roadmap-bar").forEach((bar, idx) => {
        const w = bar.getAttribute("data-width") || "0%";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: w,
            duration: 2.0,
            delay: idx * 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".js-roadmap-section",
              start: "top 84%",
              once: true,
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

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
            1. PAGE HERO — Page 02 · About Us
        ================================================================= */}
        <section className="js-about-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-14 inset-x-0 pointer-events-none"
            >
              <img
                src={ABOUT_HERO_BG}
                alt="Madhya Pradesh export and logistics infrastructure"
                fetchPriority="high"
                decoding="sync"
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
                "linear-gradient(96deg, rgba(7, 27, 52, 0.94) 0%, rgba(11, 37, 69, 0.82) 52%, rgba(21, 67, 120, 0.62) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            {/* Breadcrumb & Page Identifier */}
            <nav
              aria-label="Breadcrumb"
              className="js-about-hero flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">About the Mission</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DBEAFE]">
                Page 02 · About Us
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-about-hero font-serif-gov text-[32px] sm:text-[44px] lg:text-[52px] font-black leading-[1.12] tracking-[-0.015em] text-white">
                  About Mission Export from Madhya Pradesh
                </h1>

                <div
                  className="js-about-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-about-hero mt-5 text-[18px] sm:text-[21px] font-bold leading-[1.38] text-[#F8FAFC]">
                  A State-wide Mission to Transform Madhya Pradesh into a
                  Leading Export Hub.
                </p>

                <div className="js-about-hero mt-4 max-w-[680px] space-y-3 text-[15px] font-medium leading-[1.74] text-slate-200">
                  <p>
                    Mission Export from Madhya Pradesh is a flagship initiative
                    of the Government of Madhya Pradesh, designed to accelerate
                    the state&apos;s goods exports, strengthen its export
                    ecosystem and connect local industries with global markets.
                  </p>
                  <p>
                    With a focused roadmap, coordinated departmental action and
                    district-level participation, the Mission aims to achieve
                    tenfold export growth by 2035-36.
                  </p>
                </div>
              </div>

              {/* Right Quick Mandate Strip (10X & 55 count up from 0) */}
              <div className="js-about-hero lg:col-span-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-6 backdrop-blur-md"
                >
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#BFDBFE]">
                    Mission Horizon
                  </p>
                  <p className="font-serif-gov mt-2 text-[24px] font-black text-white tabular-nums">
                    2026-27 to 2035-36
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-[13px] text-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <span>First Phase</span>
                      <span className="font-bold text-white">
                        Until 31 March 2031
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>Growth Ambition</span>
                      <span className="font-bold text-white tabular-nums">
                        <CountUp
                          target={10}
                          suffix="X Goods Exports"
                          duration={2200}
                          active={heroReady}
                        />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>Geographic Coverage</span>
                      <span className="font-bold text-white tabular-nums">
                        <CountUp
                          target={55}
                          suffix=" Districts"
                          duration={2400}
                          active={heroReady}
                        />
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
            2. ABOUT THE MISSION — Left Content | Right Curtain-Reveal Image
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
              {/* Left Narrative */}
              <div className="js-reveal flex flex-col justify-between gap-6 lg:col-span-6">
                <div>
                  <SectionHeading
                    kicker="About the Mission"
                    title="A Vision to Take Madhya Pradesh to the World"
                  />

                  <div className="mt-6 space-y-4 text-[15.5px] font-medium leading-[1.78] text-[#1E293B]">
                    <p>
                      Madhya Pradesh has a strong industrial and agricultural
                      base, with products reaching international markets across
                      engineering, pharmaceuticals, agriculture, food
                      processing, textiles and handicrafts.
                    </p>
                    <p>
                      To unlock this potential, the Government of Madhya Pradesh
                      has launched{" "}
                      <span className="font-bold text-[#051324]">
                        Mission Export from Madhya Pradesh
                      </span>{" "}
                      — a ten-year strategic initiative focused on expanding
                      exports, developing new exporters and attracting
                      export-oriented investments.
                    </p>
                    <p>
                      The Mission brings together government departments,
                      industries, exporters, MSMEs, farmers, entrepreneurs and
                      district administrations under a common vision.
                    </p>
                  </div>
                </div>

                {/* Stakeholder Tag Strip */}
                <div className="border-t border-slate-200 pt-5">
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#154378]">
                    Unified Ecosystem Stakeholders
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      "Government Departments",
                      "Industries & Exporters",
                      "MSMEs",
                      "Farmers & FPOs",
                      "Entrepreneurs",
                      "55 District Administrations",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-[#F4F7FB] px-3 py-1.5 text-[12.5px] font-bold text-[#0B2545]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Equal-Height Image with Curtain Reveal */}
              <figure className="group flex h-full flex-col lg:col-span-6">
                <div className="js-curtain-img relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0B2545] shadow-md lg:aspect-auto lg:flex-1 lg:min-h-[380px]">
                  {!sideImgFailed ? (
                    <img
                      src={ABOUT_SIDE_PHOTO}
                      alt="Export logistics containers and industrial infrastructure"
                      loading="lazy"
                      decoding="async"
                      onError={() => setSideImgFailed(true)}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] lg:absolute lg:inset-0"
                    />
                  ) : (
                    <div className="flex h-full w-full items-end bg-gradient-to-br from-[#0B2545] to-[#1D5FA7] p-6">
                      <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#DBEAFE]">
                        Madhya Pradesh Export Ecosystem
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#1D5FA7] pl-3 text-[12.5px] font-medium text-[#334155]">
                  <span>
                    Engineering, pharmaceuticals, agriculture, food processing,
                    textiles &amp; handicrafts
                  </span>
                  <span className="font-bold text-[#051324]">
                    Government of MP
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* =================================================================
            3. VISION & MISSION — Authoritative Executive Two-Column Spread
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Guiding Purpose"
                title="Vision & Mission"
              />
            </div>

            <div className="js-stagger-grid mt-9 grid grid-cols-1 gap-7 lg:grid-cols-2">
              {/* Our Vision */}
              <div className="js-stagger-item h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 border-t-[4px] border-t-[#0B2545] bg-white p-7 sm:p-9 shadow-[0_4px_24px_-14px_rgba(11,37,69,0.14)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B2545] text-white">
                        <Eye className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#154378]">
                        Long-Term Direction
                      </span>
                    </div>

                    <h3 className="font-serif-gov mt-6 text-[24px] sm:text-[26px] font-black text-[#051324]">
                      Our Vision
                    </h3>
                    <p className="mt-3.5 text-[16px] font-semibold leading-[1.72] text-[#1E293B]">
                      To establish Madhya Pradesh as a globally competitive
                      export hub, taking the state&apos;s products to
                      international markets.
                    </p>
                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-4 text-[12.5px] font-bold text-[#154378]">
                    Global Competitiveness · Local to Global
                  </div>
                </motion.div>
              </div>

              {/* Our Mission */}
              <div className="js-stagger-item h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-7 sm:p-9 text-white shadow-[0_6px_28px_-14px_rgba(11,37,69,0.3)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#154378] text-[#DBEAFE]">
                        <Target className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                        Ten-Year Mandate
                      </span>
                    </div>

                    <h3 className="font-serif-gov mt-6 text-[24px] sm:text-[26px] font-black text-white">
                      Our Mission
                    </h3>
                    <p className="mt-3.5 text-[16px] font-medium leading-[1.72] text-slate-100">
                      To achieve tenfold growth in the state&apos;s goods
                      exports over ten years through exporter development,
                      market expansion, improved infrastructure and coordinated
                      implementation.
                    </p>
                  </div>

                  <div className="mt-7 border-t border-white/15 pt-4 text-[12.5px] font-bold text-[#BFDBFE]">
                    Exporter Development · Market Access · Infrastructure
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            4. MISSION TARGETS — Smooth 2.2s–2.7s CountUp Cards
        ================================================================= */}
        <section
          ref={targetsRef}
          className="border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Mission Targets"
                title="Our Goals for 2035-36"
                subtitle="Four headline targets anchoring Madhya Pradesh's ten-year export transformation."
              />
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MISSION_TARGETS.map((item, i) => (
                <div key={item.title} className="js-stagger-item h-full">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.22 }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#1D5FA7]/60 hover:bg-white hover:shadow-md"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3.5px] origin-left scale-x-[0.28] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400 tabular-nums">
                        {item.index}
                      </span>
                      <p className="font-serif-gov mt-4 text-[34px] sm:text-[38px] font-black leading-none text-[#051324] tabular-nums">
                        <CountUp
                          target={item.target}
                          prefix={item.prefix}
                          suffix={item.suffix}
                          comma={item.comma}
                          duration={2200 + i * 160}
                          active={targetsIn}
                        />
                      </p>
                      <h3 className="mt-3 text-[15.5px] font-extrabold text-[#154378]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-medium leading-[1.58] text-[#334155]">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            5. EXPORT GROWTH ROADMAP — Animated Figures + 2.0s Bars
        ================================================================= */}
        <section
          ref={roadmapRef}
          className="js-roadmap-section border-b border-slate-200/80 bg-[#F8FAFC] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Export Growth Roadmap"
                title="A Decade of Export Transformation"
                subtitle="Phased goods export milestones from the 2025-26 baseline to the ₹7 lakh crore target by 2035-36."
              />
              <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#0B2545]">
                <Calendar className="h-4 w-4 text-[#1D5FA7]" />
                First Phase: Until 31 March 2031
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left: Clean Institutional Target Table */}
              <div className="js-reveal overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-6">
                <div className="grid grid-cols-12 border-b-2 border-[#1D5FA7] bg-[#0B2545] px-6 py-3.5 text-[12px] font-extrabold uppercase tracking-[0.1em] text-white">
                  <div className="col-span-7">Financial Year</div>
                  <div className="col-span-5 text-right">
                    Goods Export Target
                  </div>
                </div>

                <div className="js-ledger-list divide-y divide-slate-200">
                  {EXPORT_ROADMAP.map((row, idx) => (
                    <div
                      key={row.year}
                      className={`js-ledger-row grid grid-cols-12 items-center gap-3 px-6 py-5 ${
                        row.highlight
                          ? "bg-[#EFF6FF]"
                          : "bg-white even:bg-[#FAFCFF]"
                      }`}
                    >
                      <div className="col-span-7">
                        <p className="text-[15px] font-extrabold text-[#051324] tabular-nums">
                          {row.year}
                        </p>
                        <p className="mt-0.5 text-[12px] font-semibold text-[#154378]">
                          {row.phase}
                        </p>
                      </div>
                      <div className="col-span-5 text-right">
                        <span
                          className={`font-serif-gov font-black tabular-nums ${
                            row.highlight
                              ? "text-[20px] text-[#0B2545]"
                              : "text-[17px] text-[#051324]"
                          }`}
                        >
                          <CountUp
                            target={row.target}
                            prefix={row.prefix}
                            suffix={row.suffix}
                            comma={row.comma}
                            duration={2200 + idx * 140}
                            active={roadmapIn}
                          />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Proportional Visual Growth Ladder */}
              <div className="js-reveal flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-[18px] w-[18px] text-[#1D5FA7]" />
                      <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#051324]">
                        Proportional Trajectory (2025-26 to 2035-36)
                      </h3>
                    </div>
                    <span className="rounded bg-[#EFF6FF] px-2.5 py-0.5 text-[11.5px] font-extrabold text-[#154378] tabular-nums">
                      <CountUp
                        target={10}
                        suffix="X Scale"
                        duration={2400}
                        active={roadmapIn}
                      />
                    </span>
                  </div>

                  <div className="mt-6 space-y-6">
                    {EXPORT_ROADMAP.map((row, idx) => (
                      <div key={`bar-${row.year}`}>
                        <div className="flex items-baseline justify-between gap-3 text-[13.5px]">
                          <span className="font-extrabold text-[#051324] tabular-nums">
                            {row.year}
                          </span>
                          <span className="font-bold text-[#154378] tabular-nums">
                            <CountUp
                              target={row.target}
                              prefix={row.prefix}
                              suffix={row.suffix}
                              comma={row.comma}
                              duration={2200 + idx * 140}
                              active={roadmapIn}
                            />
                          </span>
                        </div>
                        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            data-width={row.pct}
                            className="js-roadmap-bar h-full rounded-full"
                            style={{
                              width: "0%",
                              backgroundColor: row.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mandatory Disclaimer Note */}
                <p className="mt-7 rounded-lg border-l-[3px] border-[#1D5FA7] bg-[#F4F7FB] px-4 py-3 text-[12.5px] font-semibold leading-[1.6] text-[#1E293B]">
                  All figures are mission targets, not achieved results. The
                  first phase runs until 31 March 2031.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. WHY THIS MISSION MATTERS — 6 Structured Impact Cards
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Why This Mission Matters"
                title="Unlocking the Export Potential of Madhya Pradesh"
                subtitle="Six foundational outcomes driving global competitiveness, industrial expansion and inclusive growth across the State."
              />
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_IT_MATTERS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.num} className="js-stagger-item h-full">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.22 }}
                      className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-6px_rgba(11,37,69,0.08)] transition-colors hover:border-[#1D5FA7]/60 hover:bg-[#FAFBFD]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-serif-gov text-[20px] font-black text-slate-300 tabular-nums transition-colors group-hover:text-[#1D5FA7]">
                            {item.num}
                          </span>
                        </div>

                        <h3 className="mt-5 text-[17px] font-extrabold text-[#051324] group-hover:text-[#154378]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[14px] font-medium leading-[1.65] text-[#334155]">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            7. MISSION IMPLEMENTATION — CountUp Architecture + Highlights
        ================================================================= */}
        <section
          ref={implRef}
          className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Left: Narrative + 08 / 17 / 28 / 59 CountUp Grid */}
              <div className="js-reveal lg:col-span-5">
                <SectionHeading
                  kicker="Mission Implementation"
                  title="A Coordinated Approach for Export Growth"
                />

                <div className="mt-5 space-y-4 text-[15px] font-medium leading-[1.76] text-[#1E293B]">
                  <p>
                    The Mission will be implemented through eight strategic
                    pillars, 17 main programmes and a first-phase Action Plan
                    comprising 28 objectives and 59 time-bound actions.
                  </p>
                  <p>
                    Every concerned department will work towards common export
                    objectives, supported by district-level institutions and
                    regular progress reviews.
                  </p>
                </div>

                {/* 2x2 Architecture Count Grid (00 → 08/17/28/59) */}
                <div className="js-stagger-grid mt-7 grid grid-cols-2 gap-3.5">
                  {IMPLEMENTATION_STATS.map((st, idx) => (
                    <div
                      key={st.label}
                      className="js-stagger-item rounded-xl border border-slate-200 border-t-[3px] border-t-[#0B2545] bg-white p-4 shadow-sm"
                    >
                      <p className="font-serif-gov text-[30px] font-black leading-none text-[#051324] tabular-nums">
                        <CountUp
                          target={st.count}
                          padZero={st.padZero}
                          duration={2200 + idx * 140}
                          active={implIn}
                        />
                      </p>
                      <p className="mt-1.5 text-[13px] font-bold text-[#154378]">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Implementation Highlights (6 Institutional Mechanisms) */}
              <div className="js-reveal lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b-2 border-[#1D5FA7] bg-[#0B2545] px-6 py-4 text-white">
                    <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.12em]">
                      Implementation Highlights
                    </h3>
                    <span className="text-[12px] font-semibold text-[#BFDBFE]">
                      06 Institutional Mechanisms
                    </span>
                  </div>

                  <div className="js-ledger-list divide-y divide-slate-200/80">
                    {IMPLEMENTATION_HIGHLIGHTS.map((hl) => {
                      const Icon = hl.icon;
                      return (
                        <div
                          key={hl.title}
                          className="js-ledger-row group flex items-start gap-4 px-6 py-[18px] transition-colors hover:bg-[#F8FAFC]"
                        >
                          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-[15px] font-extrabold text-[#051324]">
                                {hl.title}
                              </h4>
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D5FA7]" />
                            </div>
                            <p className="mt-0.5 text-[13.5px] font-medium text-[#334155]">
                              {hl.note}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            8. CALL TO ACTION + OFFICIAL SOURCE ATTRIBUTION
        ================================================================= */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-8 sm:p-12 text-white shadow-xl">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#93C5FD]">
                    Participate in the Mission
                  </p>
                  <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-black leading-[1.18] text-white">
                    Be a Part of Madhya Pradesh&apos;s Global Journey
                  </h2>
                  <p className="mt-4 max-w-[680px] text-[15.5px] font-medium leading-[1.72] text-slate-200">
                    Whether you are an established exporter, MSME, manufacturer,
                    farmer, artisan or aspiring entrepreneur, the Mission aims
                    to create opportunities to take your products to
                    international markets.
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/district"
                      className="group inline-flex items-center gap-2.5 rounded-md bg-white px-7 py-3.5 text-[14.5px] font-extrabold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>Explore Export Opportunities</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <Link
                    to="/pillars"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#BFDBFE] transition-colors hover:text-white"
                  >
                    <span>Explore All 8 Pillars &amp; Programmes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Official Source Footnote */}
            <p className="mt-6 text-center text-[12.5px] font-semibold text-[#475569]">
              Source: Mission Export from Madhya Pradesh – Mission and Action
              Plan, December 2026.
            </p>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}