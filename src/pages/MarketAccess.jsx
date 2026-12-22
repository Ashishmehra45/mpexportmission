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
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  FileCheck2,
  Globe2,
  Handshake,
  Headphones,
  Mail,
  Network,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA CONFIG
   Production se pehle official/licensed photos src/assets/* se replace karein.
-------------------------------------------------------------------------- */
const MARKET_HERO_BG = "/hero-export.png";

/* --------------------------------------------------------------------------
   PAGE 05 CONTENT DATA
-------------------------------------------------------------------------- */
const GLOBAL_INITIATIVES = [
  {
    num: "01",
    icon: Globe2,
    tag: "Annual Calendar",
    title: "International Trade Fairs",
    desc: "Prepare an annual calendar of international trade fairs and facilitate participation of Madhya Pradesh exporters in priority global exhibitions.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=760&q=78",
    alt: "International trade exhibition hall connecting global buyers and exporters",
  },
  {
    num: "02",
    icon: Handshake,
    tag: "Annual in MP",
    title: "Reverse Buyer-Seller Meets",
    desc: "Organise an annual buyer-seller meet in Madhya Pradesh to connect local exporters with international buyers.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=760&q=78",
    alt: "Business delegates in an international buyer-seller meeting",
  },
  {
    num: "03",
    icon: Building2,
    tag: "5 Desks at MPIDC",
    title: "International Market Desks",
    desc: "Establish five market desks at MPIDC to provide exporters with international buyer lists and market-related information.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=760&q=78",
    alt: "Trade intelligence desk analysing international market data and buyer lists",
  },
  {
    num: "04",
    icon: Award,
    tag: "State Identity",
    title: "Made in Madhya Pradesh",
    desc: "Develop a common identity for State products and promote selected products through global marketplaces, export packaging and international fairs.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=760&q=78",
    alt: "Export packaging and global shipping containers carrying state products",
  },
];

const FTA_SUPPORT_ITEMS = [
  {
    num: "01",
    icon: Headphones,
    text: "Guidance through the FTA Helpdesk.",
  },
  {
    num: "02",
    icon: BookOpen,
    text: "Access to the FTA Handbook for Exporters.",
  },
  {
    num: "03",
    icon: Scale,
    text: "Support in understanding preferential tariffs and rules of origin.",
  },
  {
    num: "04",
    icon: Compass,
    text: "Assistance in identifying opportunities under India's trade agreements.",
  },
  {
    num: "05",
    icon: Users,
    text: "Exporter awareness and capacity-building sessions.",
  },
];

const EPC_INITIATIVES = [
  {
    num: "01",
    icon: Building2,
    title: "State-Level EPC Offices",
    desc: "Facilitate offices of relevant Export Promotion Councils in Madhya Pradesh.",
  },
  {
    num: "02",
    icon: Network,
    title: "Sector-Specific Trade Bodies",
    desc: "Connect exporters with sector-specific trade bodies.",
  },
  {
    num: "03",
    icon: FileCheck2,
    title: "Guidance & International Networks",
    desc: "Improve access to export guidance, market information and international networks.",
  },
];

const ACTION_PLAN_ROWS = [
  {
    num: "01",
    initiative: "Annual international trade fair calendar",
    timeline: "Within 3 months, then every year",
    horizon: "short",
    horizonLabel: "0–3 Months",
    barWidth: "25%",
  },
  {
    num: "02",
    initiative: "Five international market desks",
    timeline: "Within 6 months",
    horizon: "mid",
    horizonLabel: "Within 6 Months",
    barWidth: "50%",
  },
  {
    num: "03",
    initiative: "Export Promotion Council offices",
    timeline: "Within 12 months",
    horizon: "annual",
    horizonLabel: "Within 12 Months",
    barWidth: "85%",
  },
  {
    num: "04",
    initiative: "Made in Madhya Pradesh mark",
    timeline: "Within 12 months",
    horizon: "annual",
    horizonLabel: "Within 12 Months",
    barWidth: "85%",
  },
  {
    num: "05",
    initiative: "Promotion of five selected products",
    timeline: "Within 12 months",
    horizon: "annual",
    horizonLabel: "Within 12 Months",
    barWidth: "85%",
  },
  {
    num: "06",
    initiative: "Reverse buyer-seller meet",
    timeline: "Every year from 2027-28",
    horizon: "recurring",
    horizonLabel: "Annual · 2027-28+",
    barWidth: "100%",
  },
];

const PLAN_FILTERS = [
  { id: "all", label: "All Milestones (6)" },
  { id: "short", label: "Immediate (3–6 Months)" },
  { id: "annual", label: "12-Month Targets" },
  { id: "recurring", label: "Annual Flagships" },
];

/* --------------------------------------------------------------------------
   HELPERS — Smooth ~2.1s–2.4s CountUp from 0 (Matches Other Updated Pages)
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
      // easeOutSine: steady visible counting across the full 2.1-2.4s duration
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
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#DBEAFE]">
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
-------------------------------------------------------------------------- */
export default function MarketAccess() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const marketsRef = useRef(null);
  const ftaRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [planFilter, setPlanFilter] = useState("all");

  const [ftaStatsRef, ftaIn] = useInViewOnce(0.1);
  const [epcRef, epcIn] = useInViewOnce(0.1);
  const [planRef, planIn] = useInViewOnce(0.1);

  // Trigger hero CountUp from 0 on mount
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

  // GSAP + ScrollTrigger choreography (matched with Home/About/Districts/Infra)
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // 1. Hero staggered entrance
      gsap.fromTo(
        ".js-m-hero",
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
            trigger: ".js-m-hero-wrap",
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

      // 5. Ledger rows slide-in (FTA Support Services)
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

      // 6. Sequential 3-card rollout for Export Promotion Council Connect
      const epcTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".js-epc-seq",
          start: "top 82%",
          once: true,
        },
      });

      epcTl.fromTo(
        ".js-epc-seq-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: "power1.inOut" },
        0,
      );

      gsap.utils.toArray(".js-epc-seq-card").forEach((card, idx) => {
        epcTl.fromTo(
          card,
          { y: 22, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.58,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          idx * 0.28,
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredPlanRows = ACTION_PLAN_ROWS.filter((row) => {
    if (planFilter === "all") return true;
    if (planFilter === "short") {
      return row.horizon === "short" || row.horizon === "mid";
    }
    if (planFilter === "annual") return row.horizon === "annual";
    if (planFilter === "recurring") {
      return row.horizon === "recurring" || row.horizon === "short";
    }
    return true;
  });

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
            1. HERO SECTION — PAGE 05 · MARKET ACCESS
        ================================================================= */}
        <section className="js-m-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-14 inset-x-0 pointer-events-none"
            >
              <img
                src={MARKET_HERO_BG}
                alt="Global shipping lanes and export logistics terminal"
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
                "linear-gradient(96deg, rgba(7, 27, 52, 0.94) 0%, rgba(11, 37, 69, 0.82) 54%, rgba(21, 67, 120, 0.62) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <nav
              aria-label="Breadcrumb"
              className="js-m-hero flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">Market Access</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#DBEAFE]">
                Page 05 · Global Markets &amp; FTA
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-m-hero font-serif-gov text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.12] tracking-[-0.015em] text-white">
                  Opening Global Markets for Madhya Pradesh
                </h1>

                <div
                  className="js-m-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-m-hero mt-5 text-[18px] sm:text-[21px] font-semibold leading-[1.38] text-[#F8FAFC]">
                  Connecting Madhya Pradesh&apos;s Businesses with International
                  Buyers and Opportunities.
                </p>

                <p className="js-m-hero mt-4 max-w-[680px] text-[15px] font-normal leading-[1.75] text-slate-200">
                  The Market Access initiative aims to expand the global reach
                  of Madhya Pradesh&apos;s products by helping exporters explore
                  new markets, connect with international buyers, participate in
                  global trade events and leverage India&apos;s Free Trade
                  Agreements.
                </p>

                <div className="js-m-hero mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollTo(marketsRef)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                  >
                    <span>Explore Global Markets</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollTo(ftaRef)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/55 bg-[#154378]/70 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-[#1D5FA7]"
                  >
                    <span>FTA Support</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </div>

              {/* Right Quick Highlights Card (CountUp on Market Desks) */}
              <div className="js-m-hero lg:col-span-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-6 backdrop-blur-md"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFDBFE]">
                    Market Access Highlights
                  </p>
                  <div className="mt-4 space-y-3 text-[13.5px] text-slate-100">
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                      <span className="font-normal text-slate-200">
                        FTA Accelerator
                      </span>
                      <span className="font-semibold text-white">
                        Launched 5 Nov 2026
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                      <span className="font-normal text-slate-200">
                        Market Desks
                      </span>
                      <span className="font-semibold text-white tabular-nums">
                        <CountUp
                          target={5}
                          suffix=" Desks at MPIDC"
                          duration={2200}
                          active={heroReady}
                        />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-normal text-slate-200">
                        Reverse BSM
                      </span>
                      <span className="font-semibold text-white">
                        Annual from 2027-28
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
            2. GLOBAL MARKET OPPORTUNITIES — Clean 4-Card Grid (No 4-dot SVG)
        ================================================================= */}
        <section
          ref={marketsRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Global Market Opportunities"
                title="Taking Madhya Pradesh to the World"
                subtitle="The Mission focuses on building a stronger international presence for Madhya Pradesh's industries and products through targeted market development, international partnerships and export promotion activities."
              />
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {GLOBAL_INITIATIVES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.num} className="js-stagger-item h-full">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.22 }}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_4px_20px_-10px_rgba(11,37,69,0.12)] transition-colors hover:border-[#1D5FA7]/60"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B2545]">
                        <SmartPhoto
                          src={item.image}
                          alt={item.alt}
                          label={item.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                        <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0B2545] shadow-sm">
                          {item.tag}
                        </span>
                        <span className="absolute top-3 right-3 rounded-md bg-[#0B2545]/90 px-2.5 py-0.5 text-[11px] font-semibold text-white tabular-nums backdrop-blur-sm">
                          {item.num}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center gap-2 text-[#154378]">
                            <Icon className="h-4 w-4 shrink-0" />
                            <h3 className="text-[16px] font-semibold leading-[1.32] text-[#051324] group-hover:text-[#1D5FA7]">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-2.5 text-[13.5px] font-normal leading-[1.64] text-[#475569]">
                            {item.desc}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] font-medium text-[#154378]">
                          <span>Key Initiative {item.num}</span>
                          <CheckCircle2 className="h-4 w-4 text-[#1D5FA7]" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            3. FREE TRADE AGREEMENT (FTA) SUPPORT — Ledger Slide-In
        ================================================================= */}
        <section
          ref={ftaRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div
            ref={ftaStatsRef}
            className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8"
          >
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Narrative + Launch Status Card */}
              <div className="js-reveal lg:col-span-5">
                <SectionHeading
                  kicker="Free Trade Agreement (FTA) Support"
                  title="Unlocking Opportunities Through Free Trade Agreements"
                />

                <p className="mt-5 text-[15.5px] font-normal leading-[1.78] text-[#334155]">
                  India&apos;s Free Trade Agreements can provide exporters
                  access to international markets and preferential trade
                  benefits. Through the FTA Accelerator, Madhya Pradesh aims to
                  help businesses understand and utilise these opportunities.
                </p>

                <div className="mt-7 rounded-xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-6 text-white shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#154378] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#BFDBFE]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Active Programme
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#93C5FD]">
                      <Calendar className="h-3.5 w-3.5" />
                      Launched 5 November 2026
                    </span>
                  </div>

                  <h3 className="font-serif-gov mt-4 text-[22px] font-bold text-white">
                    MP FTA Accelerator &amp; Helpdesk
                  </h3>
                  <p className="mt-2 text-[13.5px] font-normal leading-[1.64] text-slate-200">
                    Dedicated institutional guidance on preferential tariffs,
                    rules of origin and export documentation under India&apos;s
                    trade agreements.
                  </p>

                  <div className="mt-6">
                    <motion.div
                      className="inline-block"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to="/resource"
                        className="group inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0B2545] transition-colors hover:bg-[#EFF6FF]"
                      >
                        <span>Explore FTA Accelerator</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Right: Key Support Checklist */}
              <div className="js-reveal lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1D5FA7] bg-[#0B2545] px-6 py-4 text-white">
                    <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.12em]">
                      Key FTA Support Services
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#BFDBFE] tabular-nums">
                      <ShieldCheck className="h-4 w-4" />
                      <CountUp
                        target={5}
                        padZero={2}
                        suffix=" Core Services"
                        duration={2100}
                        active={ftaIn}
                      />
                    </span>
                  </div>

                  <div className="js-ledger-list divide-y divide-slate-200/80">
                    {FTA_SUPPORT_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.num} className="js-ledger-row">
                          <motion.div
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.18 }}
                            className="group flex items-center gap-4 px-6 py-[18px] transition-colors hover:bg-[#F8FAFC]"
                          >
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                              <Icon className="h-[18px] w-[18px]" />
                            </span>
                            <p className="flex-1 text-[15px] font-medium leading-[1.52] text-[#0F172A]">
                              {item.text}
                            </p>
                            <span className="font-serif-gov text-[16px] font-bold text-slate-300 tabular-nums group-hover:text-[#1D5FA7]">
                              {item.num}
                            </span>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4 text-[13px]">
                    <span className="font-normal text-[#475569]">
                      Download the official{" "}
                      <span className="font-semibold text-[#051324]">
                        FTA Handbook for Exporters
                      </span>{" "}
                      &amp;{" "}
                      <span className="font-semibold text-[#051324]">
                        FTA Action Plan 2026-27
                      </span>
                      .
                    </span>
                    <Link
                      to="/resource"
                      className="inline-flex items-center gap-1 font-semibold text-[#154378] hover:text-[#0B2545]"
                    >
                      <span>View Documents</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            4. EXPORT PROMOTION COUNCIL CONNECT — Sequential 01 → 02 → 03
        ================================================================= */}
        <section
          ref={epcRef}
          className="border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                kicker="Export Promotion Council Connect"
                title="Strengthening Industry Connections"
                subtitle="The Mission aims to bring Export Promotion Councils closer to Madhya Pradesh's industries by facilitating their presence in the State and strengthening coordination with exporters."
              />
              <span className="inline-flex w-fit items-center rounded-md border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-[12px] font-medium text-[#154378] tabular-nums">
                <CountUp
                  target={3}
                  padZero={2}
                  suffix=" Key Initiatives"
                  duration={2100}
                  active={epcIn}
                />
              </span>
            </div>

            <div className="js-epc-seq mt-10">
              {/* Subtle animated horizontal rail connecting 01 → 03 */}
              <div className="mb-5 hidden h-[2px] w-full overflow-hidden rounded-full bg-slate-200 md:block">
                <div
                  className="js-epc-seq-line h-full w-full origin-left bg-gradient-to-r from-[#0B2545] via-[#1D5FA7] to-[#3B82C4]"
                  style={{ transform: "scaleX(0)" }}
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {EPC_INITIATIVES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.num} className="js-epc-seq-card h-full">
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.22 }}
                        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-7 transition-colors hover:border-[#1D5FA7]/60 hover:bg-white hover:shadow-md"
                      >
                        <span
                          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                          aria-hidden="true"
                        />

                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="font-serif-gov text-[22px] font-bold text-slate-300 tabular-nums transition-colors group-hover:text-[#1D5FA7]">
                              {item.num}
                            </span>
                          </div>

                          <h3 className="mt-5 text-[17px] font-semibold text-[#051324] group-hover:text-[#154378]">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-[14px] font-normal leading-[1.68] text-[#475569]">
                            {item.desc}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-slate-200/80 pt-3.5 text-[12px] font-medium text-[#154378]">
                          Key Initiative · Institutional Connect
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. MARKET ACCESS ACTION PLAN (Interactive Filter + Animated Bars)
        ================================================================= */}
        <section
          ref={planRef}
          className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Market Access Action Plan"
                title="A Roadmap for Global Market Expansion"
                subtitle="Time-bound deliverables driving trade fairs, buyer-seller meets, market desks, EPC offices and State branding."
              />

              {/* Interactive Sliding Tabs */}
              <div
                className="inline-flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm"
                role="tablist"
                aria-label="Filter action plan milestones"
              >
                {PLAN_FILTERS.map((f) => {
                  const active = planFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPlanFilter(f.id)}
                      className={`relative cursor-pointer rounded-md px-3.5 py-2 text-[12.5px] transition-colors ${
                        active
                          ? "font-semibold text-white"
                          : "font-medium text-[#1E293B] hover:text-[#0B2545]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mp-market-plan-tab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md bg-[#0B2545]"
                        />
                      )}
                      <span className="relative z-10">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="js-reveal mt-9 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="grid grid-cols-12 border-b-2 border-[#1D5FA7] bg-[#0B2545] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.1em] text-white">
                <div className="col-span-7 sm:col-span-6">
                  Initiative{" "}
                  <span className="ml-1 font-normal text-[#BFDBFE] tabular-nums">
                    (
                    <CountUp
                      target={ACTION_PLAN_ROWS.length}
                      duration={2100}
                      active={planIn}
                    />
                    )
                  </span>
                </div>
                <div className="hidden sm:col-span-3 sm:block">Horizon</div>
                <div className="col-span-5 text-right sm:col-span-3">
                  Target / Timeline
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={planFilter}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="divide-y divide-slate-200"
                >
                  {filteredPlanRows.map((row, idx) => (
                    <motion.div
                      key={row.num}
                      initial={{ opacity: 0, x: -10 }}
                      animate={
                        planIn ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
                      }
                      transition={{
                        duration: 0.48,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="grid grid-cols-12 items-center gap-4 px-6 py-[18px] transition-colors even:bg-[#FAFCFF] hover:bg-[#EFF6FF]/60"
                    >
                      <div className="col-span-7 flex items-center gap-3.5 sm:col-span-6">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F4F7FB] text-[12px] font-semibold text-[#0B2545] tabular-nums">
                          {row.num}
                        </span>
                        <span className="text-[14.5px] font-medium text-[#051324] sm:text-[15px]">
                          {row.initiative}
                        </span>
                      </div>

                      <div className="hidden sm:col-span-3 sm:block">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={planIn ? { scaleX: 1 } : { scaleX: 0 }}
                            transition={{
                              duration: 1.5,
                              delay: 0.1 + idx * 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full origin-left rounded-full bg-[#1D5FA7]"
                            style={{ width: row.barWidth }}
                          />
                        </div>
                        <span className="mt-1 inline-block text-[11px] font-medium text-[#475569]">
                          {row.horizonLabel}
                        </span>
                      </div>

                      <div className="col-span-5 text-right sm:col-span-3">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#EFF6FF] px-3 py-1.5 text-[12.5px] font-semibold text-[#0B2545]">
                          <Clock className="hidden h-3.5 w-3.5 text-[#1D5FA7] sm:inline" />
                          {row.timeline}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. CALL TO ACTION + OFFICIAL MPIDC HELPLINE
        ================================================================= */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-8 text-white shadow-xl sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    Global Trade Support
                  </p>
                  <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-bold leading-[1.18] text-white">
                    Take Your Business to Global Markets
                  </h2>
                  <p className="mt-4 max-w-[620px] text-[15.5px] font-normal leading-[1.72] text-slate-200">
                    Explore international trade opportunities, understand
                    India&apos;s trade agreements and connect with the support
                    ecosystem available under Mission Export from Madhya
                    Pradesh.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-[13.5px]">
                    <a
                      href="tel:07552577145"
                      className="inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-[#BFDBFE]"
                    >
                      <Phone className="h-4 w-4 text-[#93C5FD]" />
                      <span>MPIDC Export Helpline: 0755-2577145</span>
                    </a>
                    <a
                      href="mailto:export.investment@mpidc.co.in"
                      className="inline-flex items-center gap-2 break-all font-medium text-white transition-colors hover:text-[#BFDBFE]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <span>export.investment@mpidc.co.in</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <button
                      type="button"
                      onClick={() => scrollTo(ftaRef)}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>Explore FTA Support</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <a
                      href="tel:07552577145"
                      className="group inline-flex items-center gap-2 rounded-md border border-white/50 bg-[#154378]/70 px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-[#1D5FA7]"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Contact Export Helpline</span>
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