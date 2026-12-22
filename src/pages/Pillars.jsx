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
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Factory,
  FileCheck2,
  FileText,
  Globe2,
  Landmark,
  Layers,
  MapPin,
  PackageCheck,
  Rocket,
  Search,
  ShieldCheck,
  Ship,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA CONFIG
-------------------------------------------------------------------------- */
const PILLARS_HERO_BG = "/hero-export.png";

/* --------------------------------------------------------------------------
   PAGE 03 CONTENT DATA (Word-for-Word)
-------------------------------------------------------------------------- */
const HERO_METRICS = [
  { target: 8, padZero: 2, label: "Strategic Pillars" },
  { target: 17, padZero: 2, label: "Major Programmes" },
  { target: 28, padZero: 2, label: "Objectives" },
  { target: 59, padZero: 2, label: "Time-bound Actions" },
];

const STRATEGIC_PILLARS = [
  {
    num: "01",
    title: "Exporter Development",
    desc: "Prepare new exporters and help existing exporters expand their global business.",
    icon: Users,
  },
  {
    num: "02",
    title: "Market Access",
    desc: "Explore new international markets, connect with buyers and leverage trade agreements.",
    icon: Globe2,
  },
  {
    num: "03",
    title: "Export Finance",
    desc: "Improve access to government schemes, bank credit and export insurance.",
    icon: Landmark,
  },
  {
    num: "04",
    title: "Logistics",
    desc: "Reduce freight costs and transportation time to ports.",
    icon: Ship,
  },
  {
    num: "05",
    title: "Quality & Certification",
    desc: "Strengthen testing facilities and access to international certifications within the State.",
    icon: ShieldCheck,
  },
  {
    num: "06",
    title: "Export Infrastructure",
    desc: "Develop export-oriented industrial parks and shared export facilities.",
    icon: Factory,
  },
  {
    num: "07",
    title: "Investment Attraction",
    desc: "Attract new industries and investments focused on international markets.",
    icon: TrendingUp,
  },
  {
    num: "08",
    title: "Districts & E-commerce",
    desc: "Set export targets for every district and promote online exports.",
    icon: Store,
  },
];

const PROGRAMME_GROUPS = [
  {
    id: "all",
    label: "All 17 Programmes",
    short: "All (17)",
  },
  {
    id: "A",
    label: "A. Exporter Development & Industrial Growth",
    short: "Part A (01–09)",
  },
  {
    id: "B",
    label: "B. Finance, Value Addition & Market Expansion",
    short: "Part B (10–17)",
  },
];

const MAJOR_PROGRAMMES = [
  // Group A: Exporter Development & Industrial Growth
  {
    num: "01",
    group: "A",
    pillar: "01",
    icon: Target,
    title: "Ten-Times Target by Sector",
    desc: "Set export growth targets for textiles, pharmaceuticals, engineering and auto, agriculture and food, chemicals and plastics.",
  },
  {
    num: "02",
    group: "A",
    pillar: "01",
    icon: Building2,
    title: "Departmental Export Cells",
    desc: "Establish export cells in every department concerned with industry and production to coordinate implementation.",
  },
  {
    num: "03",
    group: "A",
    pillar: "06",
    icon: Factory,
    title: "Export-Oriented Industrial Parks",
    desc: "Upgrade industrial parks with facilities such as Customs clearance, testing, warehousing and rail connectivity.",
  },
  {
    num: "04",
    group: "A",
    pillar: "07",
    icon: TrendingUp,
    title: "New Investment for Exports",
    desc: "Develop export plans for every new industrial park and major industrial unit, encouraging export-oriented anchor investments.",
  },
  {
    num: "05",
    group: "A",
    pillar: "01",
    icon: Users,
    title: "Expansion of Existing Exporters",
    desc: "Provide dedicated support to the State's 100 leading exporting units to help them expand.",
  },
  {
    num: "06",
    group: "A",
    pillar: "08",
    icon: Rocket,
    title: "Export Accelerator",
    desc: "Develop 10,000 new exporters through district-level training, registration support, certification, e-commerce and buyer-seller meetings.",
  },
  {
    num: "07",
    group: "A",
    pillar: "05",
    icon: Layers,
    title: "Sector Accelerator",
    desc: "Prepare units from major industrial sectors and selected ODOP products for international markets through structured batches.",
  },
  {
    num: "08",
    group: "A",
    pillar: "02",
    icon: Compass,
    title: "FTA Accelerator",
    desc: "Help exporters understand and benefit from India's Free Trade Agreements through the FTA Helpdesk and FTA Accelerator.",
  },
  {
    num: "09",
    group: "A",
    pillar: "08",
    icon: Sparkles,
    title: "She Exports MP & Startup to Export",
    desc: "Support women entrepreneurs and startups through enrolment, training, incubation and market linkages.",
  },

  // Group B: Finance, Value Addition & Market Expansion
  {
    num: "10",
    group: "B",
    pillar: "03",
    icon: Landmark,
    title: "Government of India Scheme Support",
    desc: "Help exporters access interest subvention, certification, market access and freight assistance under the Central Government's Export Promotion Mission.",
  },
  {
    num: "11",
    group: "B",
    pillar: "05",
    icon: PackageCheck,
    title: "From Raw Material to Finished Goods",
    desc: "Promote value addition by encouraging exports of finished products, such as garments instead of yarn and processed food instead of raw agricultural produce.",
  },
  {
    num: "12",
    group: "B",
    pillar: "04",
    icon: Ship,
    title: "Export Logistics Infrastructure",
    desc: "Expand existing inland container depots, establish new depots and strengthen air cargo facilities.",
  },
  {
    num: "13",
    group: "B",
    pillar: "04",
    icon: MapPin,
    title: "Lower Logistics Cost & Time",
    desc: "Facilitate Customs clearance at State depots and fixed-schedule container train services to ports.",
  },
  {
    num: "14",
    group: "B",
    pillar: "02",
    icon: Award,
    title: "Brands of Madhya Pradesh",
    desc: "Promote selected products and companies as recognised brands in international markets.",
  },
  {
    num: "15",
    group: "B",
    pillar: "02",
    icon: Globe2,
    title: "Presence in Foreign Markets",
    desc: "Connect State exporters with overseas buyers through Indian Missions and Export Promotion Councils.",
  },
  {
    num: "16",
    group: "B",
    pillar: "06",
    icon: Building2,
    title: "Offices of Export Promotion Councils",
    desc: "Facilitate the establishment of Export Promotion Council offices in Madhya Pradesh for key export sectors.",
  },
  {
    num: "17",
    group: "B",
    pillar: "03",
    icon: FileCheck2,
    title: "Correct Recording of the State's Exports",
    desc: "Work with Customs and DGFT to ensure goods manufactured in Madhya Pradesh are correctly recorded as the State's exports.",
  },
];

const ACTION_PLAN_STATS = [
  {
    step: "Step 01",
    target: 8,
    label: "Strategic Pillars",
    note: "State-wide ecosystem architecture",
  },
  {
    step: "Step 02",
    target: 28,
    label: "Objectives",
    note: "Defined first-phase outcomes",
  },
  {
    step: "Step 03",
    target: 59,
    label: "Time-bound Actions",
    note: "Assigned to responsible offices",
  },
];

/* --------------------------------------------------------------------------
   HELPERS — Smooth ~2.1s–2.55s CountUp from 0 (Matches Other Updated Pages)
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
      // easeOutSine: steady visible counting across the full 2.1-2.55s duration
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
export default function PillarsProgrammes() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const programmesRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [activeGroup, setActiveGroup] = useState("all");
  const [selectedPillar, setSelectedPillar] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [actionRef, actionIn] = useInViewOnce(0.1);

  // Trigger hero CountUp from 0 on mount
  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Smooth top scroll-progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // GSAP + ScrollTrigger choreography (matched across all pages)
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // 1. Hero staggered entrance
      gsap.fromTo(
        ".js-p-hero",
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
            trigger: ".js-p-hero-wrap",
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

      // 4. Staggered 8-pillar grid reveal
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

      // 5. Sequential 3-stage Mission Action Plan progression
      const planTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".js-action-plan-seq",
          start: "top 82%",
          once: true,
        },
      });

      planTl.fromTo(
        ".js-plan-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.45, ease: "power1.inOut" },
        0,
      );

      gsap.utils.toArray(".js-plan-seq-card").forEach((card, idx) => {
        planTl.fromTo(
          card,
          { y: 22, opacity: 0, scale: 0.96 },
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

  // Filtered programmes
  const filteredProgrammes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return MAJOR_PROGRAMMES.filter((item) => {
      if (activeGroup !== "all" && item.group !== activeGroup) return false;
      if (selectedPillar && item.pillar !== selectedPillar) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.desc.toLowerCase().includes(q) &&
        !item.num.includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeGroup, selectedPillar, searchTerm]);

  const groupAList = filteredProgrammes.filter((p) => p.group === "A");
  const groupBList = filteredProgrammes.filter((p) => p.group === "B");

  const handlePillarClick = (num) => {
    const next = selectedPillar === num ? null : num;
    setSelectedPillar(next);
    if (next) {
      setActiveGroup("all");
      programmesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const activePillarObj = STRATEGIC_PILLARS.find(
    (p) => p.num === selectedPillar,
  );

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
            1. PAGE HERO — PAGE 03 · STRATEGIC FRAMEWORK
        ================================================================= */}
        <section className="js-p-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-14 inset-x-0 pointer-events-none"
            >
              <img
                src={PILLARS_HERO_BG}
                alt="Madhya Pradesh export corridors and container infrastructure"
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
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="js-p-hero flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">Pillars &amp; Programmes</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#DBEAFE]">
                Page 03 · Strategic Framework
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-p-hero font-serif-gov text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.12] tracking-[-0.015em] text-white">
                  Eight Pillars. One Mission.
                </h1>

                <div
                  className="js-p-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-p-hero mt-5 text-[18px] sm:text-[21px] font-semibold leading-[1.38] text-[#F8FAFC]">
                  A Strategic Framework for Transforming Madhya Pradesh into a
                  Global Export Hub.
                </p>

                <p className="js-p-hero mt-4 max-w-[680px] text-[15px] font-normal leading-[1.75] text-slate-200">
                  Mission Export from Madhya Pradesh is built on eight strategic
                  pillars supported by 17 major programmes. Together, they focus
                  on developing exporters, expanding international markets,
                  strengthening infrastructure and promoting exports across all
                  districts.
                </p>
              </div>

              {/* Right Quick Architecture Summary (CountUp from 0) */}
              <div className="js-p-hero lg:col-span-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-2 gap-3 rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-5 backdrop-blur-md"
                >
                  {HERO_METRICS.map((m, idx) => (
                    <div
                      key={m.label}
                      className="rounded-lg bg-[#071B34]/60 p-3.5"
                    >
                      <p className="font-serif-gov text-[28px] font-bold leading-none text-white tabular-nums">
                        <CountUp
                          target={m.target}
                          padZero={m.padZero}
                          duration={2100 + idx * 150}
                          active={heroReady}
                        />
                      </p>
                      <p className="mt-1.5 text-[12px] font-medium text-[#BFDBFE]">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>

          <div className="h-[3px] w-full bg-[#1D5FA7]" aria-hidden="true" />
        </section>

        {/* =================================================================
            2. THE EIGHT STRATEGIC PILLARS (Interactive, No 4-dot SVG)
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Strategic Architecture"
                title="The Eight Strategic Pillars"
                subtitle="Click any pillar below to filter its related programmes in the Action Matrix."
              />

              {selectedPillar && (
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-md border border-[#1D5FA7] bg-[#EFF6FF] px-3.5 py-2 text-[12.5px] font-semibold text-[#0B2545] transition-colors hover:bg-[#DBEAFE]"
                >
                  <span>Showing Pillar {selectedPillar}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STRATEGIC_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = selectedPillar === pillar.num;
                const linkedCount = MAJOR_PROGRAMMES.filter(
                  (p) => p.pillar === pillar.num,
                ).length;

                return (
                  <div key={pillar.num} className="js-stagger-item h-full">
                    <motion.button
                      type="button"
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.2 }}
                      aria-pressed={isActive}
                      onClick={() => handlePillarClick(pillar.num)}
                      className={`group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-6 text-left transition-all ${
                        isActive
                          ? "border-[#1D5FA7] bg-[#0B2545] text-white shadow-lg"
                          : "border-slate-200 bg-[#F8FAFC] text-[#051324] hover:border-[#1D5FA7]/60 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <span
                        className={`absolute inset-x-0 top-0 h-[3px] origin-left transition-all duration-300 ${
                          isActive
                            ? "scale-x-100 bg-[#3B82C4]"
                            : "scale-x-[0.28] bg-[#0B2545] group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                        }`}
                        aria-hidden="true"
                      />

                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
                              isActive
                                ? "border-white/20 bg-[#154378] text-white"
                                : "border-slate-200 bg-white text-[#0B2545] group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>

                          <span
                            className={`font-serif-gov text-[24px] font-bold leading-none tabular-nums transition-colors ${
                              isActive
                                ? "text-[#93C5FD]"
                                : "text-slate-300 group-hover:text-[#1D5FA7]"
                            }`}
                          >
                            {pillar.num}
                          </span>
                        </div>

                        <h3
                          className={`mt-5 text-[16.5px] font-semibold leading-[1.3] ${
                            isActive ? "text-white" : "text-[#051324]"
                          }`}
                        >
                          {pillar.title}
                        </h3>

                        <p
                          className={`mt-2 text-[13.5px] font-normal leading-[1.64] ${
                            isActive ? "text-slate-200" : "text-[#475569]"
                          }`}
                        >
                          {pillar.desc}
                        </p>
                      </div>

                      <div
                        className={`mt-5 flex items-center justify-between border-t pt-3 text-[12px] font-medium ${
                          isActive
                            ? "border-white/15 text-[#BFDBFE]"
                            : "border-slate-200/80 text-[#154378]"
                        }`}
                      >
                        <span>
                          {linkedCount}{" "}
                          {linkedCount === 1 ? "Programme" : "Programmes"}
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            3. THE 17 MAJOR PROGRAMMES — Sliding Tabs + Animated Cards
        ================================================================= */}
        <section
          ref={programmesRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="The 17 Major Programmes"
                title="Turning Strategy into Action"
                subtitle="These programmes translate the Mission's eight pillars into practical initiatives."
              />

              {/* Compact Search Input */}
              <div className="relative w-full sm:w-[300px]">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search programmes..."
                  aria-label="Search the 17 major programmes"
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-[13.5px] font-medium text-[#051324] placeholder:font-normal placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-[#0B2545]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Sliding Pill Tabs (Framer Motion layoutId) */}
            <div className="js-reveal mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div
                className="inline-flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm"
                role="tablist"
                aria-label="Programme categories"
              >
                {PROGRAMME_GROUPS.map((tab) => {
                  const isActive = activeGroup === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveGroup(tab.id);
                        setSelectedPillar(null);
                      }}
                      className={`relative cursor-pointer rounded-md px-4 py-2 text-[13px] transition-colors ${
                        isActive
                          ? "font-semibold text-white"
                          : "font-medium text-[#1E293B] hover:text-[#0B2545]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mp-programme-tab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md bg-[#0B2545]"
                        />
                      )}
                      <span className="relative z-10">{tab.short}</span>
                    </button>
                  );
                })}
              </div>

              {activePillarObj && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-[#1D5FA7]/40 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0B2545]">
                  <span className="font-semibold text-[#1D5FA7]">
                    Pillar {activePillarObj.num}:
                  </span>
                  <span>{activePillarObj.title}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedPillar(null)}
                    aria-label="Clear pillar filter"
                    className="ml-1 cursor-pointer rounded p-0.5 text-slate-500 hover:bg-slate-100 hover:text-[#0B2545]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Filtered Programmes Content */}
            <AnimatePresence mode="wait">
              {filteredProgrammes.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center"
                >
                  <p className="text-[16px] font-semibold text-[#051324]">
                    No matching programmes found.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedPillar(null);
                      setActiveGroup("all");
                    }}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0B2545] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#154378]"
                  >
                    Reset Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeGroup}-${selectedPillar || "none"}-${searchTerm}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="mt-10 space-y-12"
                >
                  {/* Group A */}
                  {groupAList.length > 0 && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0B2545] pb-3">
                        <h3 className="font-serif-gov text-[20px] sm:text-[22px] font-bold text-[#051324]">
                          A. Exporter Development &amp; Industrial Growth
                        </h3>
                        <span className="rounded bg-[#0B2545] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white tabular-nums">
                          Programmes 01–09
                        </span>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {groupAList.map((prog, idx) => {
                          const Icon = prog.icon;
                          return (
                            <motion.div
                              key={prog.num}
                              initial={{ opacity: 0, y: 14 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.36,
                                delay: idx * 0.045,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              whileHover={{ y: -4 }}
                              className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 border-t-[3px] border-t-[#0B2545] bg-white p-6 shadow-[0_2px_14px_-8px_rgba(11,37,69,0.12)] transition-colors hover:border-[#1D5FA7]/60 hover:border-t-[#1D5FA7]"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-3">
                                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                                    <Icon className="h-[18px] w-[18px]" />
                                  </span>
                                  <span className="font-serif-gov text-[20px] font-bold text-slate-300 tabular-nums transition-colors group-hover:text-[#1D5FA7]">
                                    {prog.num}
                                  </span>
                                </div>

                                <h4 className="mt-4 text-[16px] font-semibold leading-[1.35] text-[#051324] group-hover:text-[#154378]">
                                  {prog.num}. {prog.title}
                                </h4>
                                <p className="mt-2 text-[13.5px] font-normal leading-[1.65] text-[#475569]">
                                  {prog.desc}
                                </p>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] font-medium text-[#154378]">
                                <span>Pillar {prog.pillar}</span>
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#1D5FA7]" />
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Group B */}
                  {groupBList.length > 0 && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1D5FA7] pb-3">
                        <h3 className="font-serif-gov text-[20px] sm:text-[22px] font-bold text-[#051324]">
                          B. Finance, Value Addition &amp; Market Expansion
                        </h3>
                        <span className="rounded bg-[#154378] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white tabular-nums">
                          Programmes 10–17
                        </span>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {groupBList.map((prog, idx) => {
                          const Icon = prog.icon;
                          return (
                            <motion.div
                              key={prog.num}
                              initial={{ opacity: 0, y: 14 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.36,
                                delay: idx * 0.045,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              whileHover={{ y: -4 }}
                              className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 border-t-[3px] border-t-[#154378] bg-white p-6 shadow-[0_2px_14px_-8px_rgba(11,37,69,0.12)] transition-colors hover:border-[#1D5FA7]/60 hover:border-t-[#0B2545]"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-3">
                                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#154378] transition-colors group-hover:border-[#154378] group-hover:bg-[#154378] group-hover:text-white">
                                    <Icon className="h-[18px] w-[18px]" />
                                  </span>
                                  <span className="font-serif-gov text-[20px] font-bold text-slate-300 tabular-nums transition-colors group-hover:text-[#0B2545]">
                                    {prog.num}
                                  </span>
                                </div>

                                <h4 className="mt-4 text-[16px] font-semibold leading-[1.35] text-[#051324] group-hover:text-[#154378]">
                                  {prog.num}. {prog.title}
                                </h4>
                                <p className="mt-2 text-[13.5px] font-normal leading-[1.65] text-[#475569]">
                                  {prog.desc}
                                </p>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] font-medium text-[#154378]">
                                <span>Pillar {prog.pillar}</span>
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#1D5FA7]" />
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* =================================================================
            4. MISSION ACTION PLAN — Sequential 3-Stage Flow + 2.1s–2.5s CountUp
        ================================================================= */}
        <section
          ref={actionRef}
          className="border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Mission Action Plan"
                title="From Strategy to Implementation"
                subtitle="The first phase of the Mission runs until 31 March 2031. Its Action Plan provides a structured implementation framework."
              />

              <span className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-[#F4F7FB] px-4 py-2 text-[12.5px] font-medium text-[#0B2545]">
                <Calendar className="h-4 w-4 text-[#1D5FA7]" />
                <span>First Phase: Until 31 March 2031</span>
              </span>
            </div>

            {/* Connected 3-Stage Metric Progression */}
            <div className="js-action-plan-seq relative mt-12">
              <div
                className="js-plan-line hidden lg:block absolute top-[52px] left-[16%] right-[16%] h-[3px] origin-left bg-gradient-to-r from-[#0B2545] via-[#1D5FA7] to-[#0B2545]"
                style={{ transform: "scaleX(0)" }}
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
                {ACTION_PLAN_STATS.map((item, idx) => (
                  <div
                    key={item.label}
                    className="js-plan-seq-card relative z-10 h-full"
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 text-center shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:bg-white"
                    >
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1D5FA7] bg-white text-[12px] font-semibold text-[#0B2545] shadow-sm tabular-nums">
                        0{idx + 1}
                      </span>

                      <p className="font-serif-gov mt-5 text-[46px] sm:text-[52px] font-bold leading-none text-[#051324] tabular-nums">
                        <CountUp
                          target={item.target}
                          duration={2100 + idx * 200}
                          active={actionIn}
                        />
                      </p>

                      <h3 className="mt-3 text-[17.5px] font-semibold text-[#154378]">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-normal text-[#475569]">
                        {item.note}
                      </p>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Accountability Footnote Band */}
            <div className="js-reveal mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 border-l-[4px] border-l-[#0B2545] bg-[#F4F7FB] px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5FA7]" />
                <p className="text-[14.5px] font-medium leading-[1.68] text-[#0F172A]">
                  Each action identifies the responsible government office and
                  its implementation timeline. The Action Plan will be updated
                  annually.
                </p>
              </div>

              <Link
                to="/resource"
                className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#154378] transition-colors hover:text-[#0B2545]"
              >
                <span>Action Plan Document</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. CALL TO ACTION
        ================================================================= */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-8 text-white shadow-xl sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    Take the Next Step
                  </p>
                  <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-bold leading-[1.18] text-white">
                    Together, Let&apos;s Take Madhya Pradesh to Global Markets.
                  </h2>
                  <p className="mt-4 max-w-[600px] text-[15.5px] font-normal leading-[1.72] text-slate-200">
                    Explore the opportunities, programmes and support available
                    under Mission Export from Madhya Pradesh.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/district"
                      className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>Explore Export Opportunities</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/resource"
                      className="group inline-flex items-center gap-2 rounded-md border border-white/50 bg-[#154378]/70 px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-[#1D5FA7]"
                    >
                      <span>View Mission Action Plan</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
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