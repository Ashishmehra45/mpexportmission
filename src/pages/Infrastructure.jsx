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
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Container,
  Factory,
  FileSpreadsheet,
  FlaskConical,
  Layers,
  Mail,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  TrainFront,
  Warehouse,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA CONFIG
   Production se pehle official/MPIDC photos src/assets/* se replace karein.
-------------------------------------------------------------------------- */
const INFRA_HERO_BG = "/hero-export.png";
const INDUSTRIAL_PARK_PHOTO =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=80";

/* --------------------------------------------------------------------------
   PAGE 06 CONTENT DATA
-------------------------------------------------------------------------- */
const EXISTING_ICDS = [
  "Tihi (Pithampur)",
  "Mandideep",
  "Dhannad",
  "Malanpur",
  "Powarkheda",
  "Kheda",
];

const LOGISTICS_INITIATIVES = [
  {
    num: "01",
    icon: TrainFront,
    tag: "CONCOR & Railways",
    title: "Rail Connectivity",
    desc: "Work towards a fixed-day weekly container train service from the State's depots to ports, in coordination with CONCOR and the Railways.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=760&q=78",
    alt: "Container freight terminal with rail and port connectivity",
  },
  {
    num: "02",
    icon: ShieldCheck,
    tag: "State Depots",
    title: "Customs Clearance",
    desc: "Coordinate with Customs to facilitate examination, scanner facilities and suitable working hours at State depots.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=760&q=78",
    alt: "Cargo inspection and container clearance yard",
  },
  {
    num: "03",
    icon: FileSpreadsheet,
    tag: "Freight Transparency",
    title: "Logistics Cost & Freight Information",
    desc: "Compile and share rail freight rates and available container train services with exporters.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=760&q=78",
    alt: "Export freight schedules and logistics rate compilation",
  },
  {
    num: "04",
    icon: Plane,
    tag: "Airports Authority of India",
    title: "Air Cargo Expansion",
    desc: "Prepare a plan with the Airports Authority of India to expand air cargo facilities at the State's major airports.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=760&q=78",
    alt: "Air cargo aircraft ascending for international freight operations",
  },
];

const PARK_FOCUS_AREAS = [
  {
    num: "01",
    icon: Layers,
    text: "Identify export products and export potential in each industrial park.",
  },
  {
    num: "02",
    icon: ShieldCheck,
    text: "Plan Customs clearance facilities.",
  },
  {
    num: "03",
    icon: FlaskConical,
    text: "Strengthen testing and certification facilities.",
  },
  {
    num: "04",
    icon: Warehouse,
    text: "Improve warehouse and rail connectivity.",
  },
  {
    num: "05",
    icon: Factory,
    text: "Develop shared infrastructure to support exporting units.",
  },
];

const FIRST_FOUR_AREAS = [
  { num: "01", name: "Pithampur", phase: "First phase" },
  { num: "02", name: "Mandideep", phase: "First phase" },
  { num: "03", name: "Dewas", phase: "First phase" },
  { num: "04", name: "Malanpur", phase: "First phase" },
];

const INFRA_ROADMAP = [
  {
    num: "01",
    initiative: "Plan for additional capacity and new ICD locations",
    timeline: "Within 9 months",
    bucket: "near",
    horizonLabel: "0–9 Months",
    barWidth: "35%",
  },
  {
    num: "02",
    initiative: "Plan for air cargo expansion",
    timeline: "Within 12 months",
    bucket: "near",
    horizonLabel: "Within 12 Months",
    barWidth: "48%",
  },
  {
    num: "03",
    initiative: "First four industrial-area Export Promotion Centres",
    timeline: "Within 6 months",
    bucket: "near",
    horizonLabel: "0–6 Months",
    barWidth: "24%",
  },
  {
    num: "04",
    initiative: "Export Promotion Centres in all industrial areas",
    timeline: "By March 2029",
    bucket: "long",
    horizonLabel: "Phase 1 Expansion",
    barWidth: "78%",
  },
  {
    num: "05",
    initiative: "Additional ICD capacity and new depots as per approved plan",
    timeline: "By March 2031",
    bucket: "long",
    horizonLabel: "End of Phase 1",
    barWidth: "100%",
  },
];

const ROADMAP_FILTERS = [
  { id: "all", label: "All Milestones (5)" },
  { id: "near", label: "Near-Term (6–12 Months)" },
  { id: "long", label: "Phase-1 Rollout (2029–2031)" },
];

/* --------------------------------------------------------------------------
   HELPERS — Smooth ~2.2s–2.5s CountUp from 0 (Matches Home/About/Districts)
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
      // easeOutSine: steady visible counting across the full 2.1-2.5s duration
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
export default function Infrastructure() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const existingRef = useRef(null);
  const facilitiesRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [roadmapFilter, setRoadmapFilter] = useState("all");

  const [existingStatsRef, existingIn] = useInViewOnce(0.1);
  const [parkRef, parkIn] = useInViewOnce(0.1);
  const [epcAreasRef, epcAreasIn] = useInViewOnce(0.1);
  const [roadmapRef, roadmapIn] = useInViewOnce(0.1);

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

  // GSAP + ScrollTrigger choreography (matched with Home/About/Districts)
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // 1. Hero staggered entrance
      gsap.fromTo(
        ".js-i-hero",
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
            trigger: ".js-i-hero-wrap",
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

      // 5. Industrial Park image curtain reveal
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

      // 6. Ledger rows slide-in (Planned Focus Areas)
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

      // 7. Sequential 4-Area Rollout (Pithampur → Mandideep → Dewas → Malanpur)
      const seqTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".js-epc-seq",
          start: "top 82%",
          once: true,
        },
      });

      seqTl.fromTo(
        ".js-epc-seq-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.65, ease: "power1.inOut" },
        0,
      );

      gsap.utils.toArray(".js-epc-seq-card").forEach((card, idx) => {
        seqTl.fromTo(
          card,
          { y: 22, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.56,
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

  const filteredRoadmap = INFRA_ROADMAP.filter((row) =>
    roadmapFilter === "all" ? true : row.bucket === roadmapFilter,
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
            1. HERO SECTION — PAGE 06 · INFRASTRUCTURE & LOGISTICS
        ================================================================= */}
        <section className="js-i-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-14 inset-x-0 pointer-events-none"
            >
              <img
                src={INFRA_HERO_BG}
                alt="Inland container depot and export logistics infrastructure"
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
              className="js-i-hero flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">Infrastructure</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#DBEAFE]">
                Page 06 · Export Infrastructure &amp; Logistics
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-i-hero font-serif-gov text-[34px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.12] tracking-[-0.015em] text-white">
                  Building Infrastructure for Global Trade
                </h1>

                <div
                  className="js-i-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-i-hero mt-5 text-[18px] sm:text-[21px] font-semibold leading-[1.38] text-[#F8FAFC]">
                  Strengthening Madhya Pradesh&apos;s Export Ecosystem Through
                  World-Class Infrastructure.
                </p>

                <p className="js-i-hero mt-4 max-w-[680px] text-[15px] font-normal leading-[1.75] text-slate-200">
                  Mission Export from Madhya Pradesh aims to strengthen export
                  infrastructure by improving logistics connectivity, expanding
                  cargo-handling facilities, developing export-oriented
                  industrial parks and reducing the time and cost involved in
                  moving goods to international markets.
                </p>

                <div className="js-i-hero mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollTo(existingRef)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                  >
                    <span>Explore Infrastructure</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollTo(facilitiesRef)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/55 bg-[#154378]/70 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-[#1D5FA7]"
                  >
                    <span>View Export Facilities</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </div>

              {/* Right Quick Infrastructure Snapshot (CountUp from 0) */}
              <div className="js-i-hero lg:col-span-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-6 backdrop-blur-md"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFDBFE]">
                    Infrastructure Snapshot
                  </p>
                  <div className="mt-4 space-y-3 text-[13.5px] text-slate-100">
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                      <span className="font-normal text-slate-200">
                        Existing State ICDs
                      </span>
                      <span className="font-semibold text-white tabular-nums">
                        <CountUp
                          target={6}
                          suffix=" Locations"
                          duration={2200}
                          active={heroReady}
                        />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                      <span className="font-normal text-slate-200">
                        Air Cargo Terminal
                      </span>
                      <span className="font-semibold text-white">Indore</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-normal text-slate-200">
                        Industrial-Area EPCs
                      </span>
                      <span className="font-semibold text-white tabular-nums">
                        <CountUp
                          target={4}
                          suffix=" First Phase"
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
            2. EXISTING EXPORT INFRASTRUCTURE
        ================================================================= */}
        <section
          ref={existingRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div
            ref={existingStatsRef}
            className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8"
          >
            <div className="js-reveal">
              <SectionHeading
                kicker="Existing Export Infrastructure"
                title="Madhya Pradesh's Export Connectivity Network"
                subtitle="The State has an existing network of Inland Container Depots and air cargo facilities that support exporters in moving goods to domestic ports and international markets."
              />
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12">
              {/* Card 1: Inland Container Depots */}
              <div className="js-stagger-item lg:col-span-7">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 border-t-[4px] border-t-[#0B2545] bg-[#F8FAFC] p-7 shadow-sm transition-colors hover:border-[#1D5FA7]/60 hover:bg-white sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B2545] text-white">
                        <Container className="h-6 w-6" />
                      </span>
                      <span className="rounded-md bg-[#EFF6FF] px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#154378] tabular-nums">
                        <CountUp
                          target={6}
                          suffix=" Existing Depots"
                          duration={2200}
                          active={existingIn}
                        />
                      </span>
                    </div>

                    <h3 className="font-serif-gov mt-5 text-[24px] font-bold text-[#051324]">
                      Inland Container Depots
                    </h3>
                    <p className="mt-2.5 text-[15px] font-normal leading-[1.7] text-[#334155]">
                      Tihi (Pithampur), Mandideep, Dhannad, Malanpur, Powarkheda
                      and Kheda.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {EXISTING_ICDS.map((loc) => (
                        <div
                          key={loc}
                          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#0F172A]"
                        >
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D5FA7]" />
                          <span className="truncate">{loc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-200/80 pt-4 text-[12.5px] font-medium text-[#154378]">
                    Connecting inland production hubs with major Indian sea
                    ports
                  </div>
                </motion.div>
              </div>

              {/* Card 2: Air Cargo Facility */}
              <div className="js-stagger-item lg:col-span-5">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-7 text-white shadow-md sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-[#154378] text-[#DBEAFE]">
                        <Plane className="h-6 w-6" />
                      </span>
                      <span className="rounded-md bg-[#154378] px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#BFDBFE]">
                        Operational Hub
                      </span>
                    </div>

                    <h3 className="font-serif-gov mt-5 text-[24px] font-bold text-white">
                      Air Cargo Facility
                    </h3>
                    <p className="mt-2.5 text-[15.5px] font-normal leading-[1.7] text-slate-200">
                      Existing air cargo facility at Indore.
                    </p>

                    <div className="mt-6 rounded-lg border border-white/15 bg-[#154378]/50 p-4">
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#93C5FD]">
                        Planned Expansion
                      </p>
                      <p className="mt-1.5 text-[13.5px] font-normal leading-[1.62] text-slate-100">
                        Expansion plan across the State&apos;s major airports
                        being prepared with the Airports Authority of India
                        within{" "}
                        <span className="font-semibold text-white tabular-nums">
                          <CountUp
                            target={12}
                            suffix=" months"
                            duration={2300}
                            active={existingIn}
                          />
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/15 pt-4 text-[12.5px] font-medium text-[#BFDBFE]">
                    Supporting time-sensitive &amp; high-value exports
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            3. LOGISTICS & CONNECTIVITY — Clean 4-Card Grid (No 4-dot SVG)
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Logistics & Connectivity"
                title="Reducing Export Time and Logistics Costs"
                subtitle="The Mission aims to improve the movement of export goods from Madhya Pradesh to international ports through better rail connectivity, Customs facilities and logistics coordination."
              />
            </div>

            <div className="js-stagger-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LOGISTICS_INITIATIVES.map((item) => {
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
            4. EXPORT-ORIENTED INDUSTRIAL PARKS — Curtain Reveal + Ledger
        ================================================================= */}
        <section
          ref={facilitiesRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div
            ref={parkRef}
            className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8"
          >
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="js-reveal flex flex-col justify-between gap-6 lg:col-span-6">
                <div>
                  <SectionHeading
                    kicker="Export-Oriented Industrial Parks"
                    title="Developing Industrial Parks for Export Growth"
                    subtitle="The Mission aims to make Madhya Pradesh's industrial parks more export-ready by identifying the infrastructure and facilities required by exporting industries."
                  />
                </div>

                <figure className="group">
                  <div className="js-curtain-img aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B2545] shadow-md">
                    <SmartPhoto
                      src={INDUSTRIAL_PARK_PHOTO}
                      alt="Export-oriented modern industrial park and manufacturing facility"
                      label="Export-Oriented Industrial Parks"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#1D5FA7] pl-3 text-[12.5px] font-normal text-[#475569]">
                    <span>
                      Customs clearance, testing labs, warehousing &amp; rail
                      connectivity
                    </span>
                    <span className="font-semibold text-[#051324]">MPIDC</span>
                  </figcaption>
                </figure>
              </div>

              <div className="js-reveal flex flex-col justify-center lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b-2 border-[#1D5FA7] bg-[#0B2545] px-6 py-4 text-white">
                    <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.12em]">
                      Planned Focus Areas
                    </h3>
                    <span className="text-[12px] font-medium text-[#BFDBFE] tabular-nums">
                      <CountUp
                        target={5}
                        padZero={2}
                        suffix=" Core Priorities"
                        duration={2100}
                        active={parkIn}
                      />
                    </span>
                  </div>

                  <div className="js-ledger-list divide-y divide-slate-200/80">
                    {PARK_FOCUS_AREAS.map((item) => {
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
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. EXPORT PROMOTION CENTRES IN INDUSTRIAL AREAS (Sequential 01→04)
        ================================================================= */}
        <section
          ref={epcAreasRef}
          className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Export Promotion Centres in Industrial Areas"
                title="Export Support Closer to Industries"
                subtitle="Export Promotion Centres are planned in industrial areas to help businesses access export-related guidance and support closer to their manufacturing locations."
              />

              <span className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-[12.5px] font-medium text-[#0B2545]">
                <Calendar className="h-4 w-4 text-[#1D5FA7]" />
                <span>All Industrial Areas by March 2029</span>
              </span>
            </div>

            <div className="js-epc-seq mt-10">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#154378]">
                  First Four Industrial Areas
                </p>
                <span className="text-[12px] font-medium text-[#475569] tabular-nums">
                  Target: Within{" "}
                  <CountUp
                    target={6}
                    suffix=" months"
                    duration={2200}
                    active={epcAreasIn}
                  />
                </span>
              </div>

              {/* Subtle animated horizontal progress rail connecting 01 → 04 */}
              <div className="mt-4 hidden h-[2px] w-full overflow-hidden rounded-full bg-slate-200 lg:block">
                <div
                  className="js-epc-seq-line h-full w-full origin-left bg-gradient-to-r from-[#0B2545] via-[#1D5FA7] to-[#3B82C4]"
                  style={{ transform: "scaleX(0)" }}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {FIRST_FOUR_AREAS.map((area) => (
                  <div key={area.name} className="js-epc-seq-card h-full">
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
                            <Building2 className="h-[18px] w-[18px]" />
                          </span>
                          <span className="font-serif-gov text-[20px] font-bold text-slate-300 tabular-nums group-hover:text-[#1D5FA7]">
                            {area.num}
                          </span>
                        </div>

                        <h3 className="font-serif-gov mt-4 text-[22px] font-bold text-[#051324]">
                          {area.name}
                        </h3>
                        <p className="mt-1.5 inline-block rounded bg-[#EFF6FF] px-2.5 py-0.5 text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#154378]">
                          {area.phase}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-3 text-[12px] font-medium text-[#475569]">
                        Target: Within 6 months
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            <div className="js-reveal mt-8 rounded-xl border border-slate-200 border-l-[4px] border-l-[#0B2545] bg-white px-6 py-5 shadow-sm">
              <p className="text-[14.5px] font-medium leading-[1.68] text-[#0F172A]">
                The Mission plans to establish centres in these four industrial
                areas first, followed by centres in every industrial area by
                March 2029.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. INFRASTRUCTURE DEVELOPMENT ROADMAP
        ================================================================= */}
        <section
          ref={roadmapRef}
          className="border-b border-slate-200/80 bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Infrastructure Development Roadmap"
                title="Building the Foundation for Export Growth"
                subtitle="Time-bound milestones for ICD expansion, air cargo planning and industrial-area Export Promotion Centres."
              />

              {/* Interactive Sliding Tabs */}
              <div
                className="inline-flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-1.5 shadow-sm"
                role="tablist"
                aria-label="Filter infrastructure milestones"
              >
                {ROADMAP_FILTERS.map((f) => {
                  const active = roadmapFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setRoadmapFilter(f.id)}
                      className={`relative cursor-pointer rounded-md px-3.5 py-2 text-[12.5px] transition-colors ${
                        active
                          ? "font-semibold text-white"
                          : "font-medium text-[#1E293B] hover:text-[#0B2545]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mp-infra-roadmap-tab"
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
                <div className="col-span-7 sm:col-span-6">Initiative</div>
                <div className="hidden sm:block sm:col-span-3">Horizon</div>
                <div className="col-span-5 sm:col-span-3 text-right">
                  Planned Timeline
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={roadmapFilter}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="divide-y divide-slate-200"
                >
                  {filteredRoadmap.map((row, idx) => (
                    <motion.div
                      key={row.num}
                      initial={{ opacity: 0, x: -10 }}
                      animate={
                        roadmapIn
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -10 }
                      }
                      transition={{
                        duration: 0.48,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="grid grid-cols-12 items-center gap-4 px-6 py-[18px] transition-colors even:bg-[#FAFCFF] hover:bg-[#EFF6FF]/60"
                    >
                      <div className="col-span-7 sm:col-span-6 flex items-center gap-3.5">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F4F7FB] text-[12px] font-semibold text-[#0B2545] tabular-nums">
                          {row.num}
                        </span>
                        <span className="text-[14.5px] sm:text-[15px] font-medium text-[#051324]">
                          {row.initiative}
                        </span>
                      </div>

                      <div className="hidden sm:block sm:col-span-3">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={
                              roadmapIn ? { scaleX: 1 } : { scaleX: 0 }
                            }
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

                      <div className="col-span-5 sm:col-span-3 text-right">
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
            7. CALL TO ACTION + OFFICIAL MPIDC HELPLINE
        ================================================================= */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-8 text-white shadow-xl sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    Export Support Network
                  </p>
                  <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-bold leading-[1.18] text-white">
                    Stronger Infrastructure. Greater Export Opportunities.
                  </h2>
                  <p className="mt-4 max-w-[620px] text-[15.5px] font-normal leading-[1.72] text-slate-200">
                    Madhya Pradesh is building the logistics and industrial
                    infrastructure needed to connect its businesses with global
                    markets.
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
                    <a
                      href="tel:07552577145"
                      className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>Connect with the Export Support Network</span>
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