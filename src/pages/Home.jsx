import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Cpu,
  Download,
  FileText,
  Globe2,
  GraduationCap,
  Landmark,
  Map,
  Rocket,
  Scale,
  ShieldCheck,
  TrendingUp,
  Truck,
} from "lucide-react";
import HeroGrowth3D from "../components/three/HeroTradeScene";
import Tilt3D from "../components/ui/Tilt3D";
import {
  FEATURED_DOCUMENT,
  HERO_STATS,
  LEADERSHIP_MESSAGES,
  MISSION_META,
  PARTNER_LOGOS,
  PHASE_ONE_DATA,
  PILLARS,
  POLICY_DOCUMENTS,
  START_HERE_PATHS,
} from "../data/missionData";

const PILLAR_ICONS = [
  GraduationCap,
  Globe2,
  Building2,
  Truck,
  TrendingUp,
  ShieldCheck,
  Cpu,
  Scale,
];

const START_ICON_MAP = {
  rocket: Rocket,
  globe: Globe2,
  factory: Building2,
  landmark: Landmark,
};

// Reusable scroll-triggered animated counter (supports commas, ₹, lakh crore, X, etc.)
function AnimatedCounter({
  value,
  active = true,
  duration = 1300,
  delay = 0,
  padZero = 0,
}) {
  const str = String(value);
  const match = str.match(/^([^0-9]*)([0-9]+(?:,[0-9]+)*(?:\.[0-9]+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const rawNumStr = match ? match[2] : "";
  const hasCommas = rawNumStr.includes(",");
  const targetNum = match ? parseFloat(rawNumStr.replace(/,/g, "")) : 0;
  const suffix = match ? match[3] : str;
  const hasDecimals = rawNumStr.includes(".");
  const decimalPlaces = hasDecimals ? rawNumStr.split(".")[1].length : 0;

  const formatNum = (n) => {
    let out = hasDecimals ? n.toFixed(decimalPlaces) : Math.round(n).toString();
    if (padZero > 0 && !hasDecimals) {
      out = out.padStart(padZero, "0");
    }
    if (hasCommas) {
      out = Number(out).toLocaleString("en-IN");
    }
    return `${prefix}${out}${suffix}`;
  };

  const [display, setDisplay] = useState(match ? formatNum(0) : str);

  useEffect(() => {
    if (!active || !match) return;

    let rafId = null;
    let startTime = null;
    const timeoutId = setTimeout(() => {
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = targetNum * eased;

        if (progress < 1) {
          setDisplay(formatNum(current));
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(str);
        }
      };
      rafId = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, str, duration, delay]);

  return <span>{display}</span>;
}

// Reusable hook to trigger animations once when section scrolls into view
function useInViewOnce(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function PhaseOneSection() {
  const [sectionRef, inView] = useInViewOnce(0.22);

  return (
    <section
      ref={sectionRef}
      className="hero-wine-bg relative overflow-hidden border-y-[3px] border-[#d4b46a] py-20 text-white"
    >
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy + Animated 3D Pedestal Stat Blocks */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4b46a]">
              Action Plan Horizon
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-white sm:text-5xl">
              {PHASE_ONE_DATA.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#f2ece2]/85">
              {PHASE_ONE_DATA.description}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PHASE_ONE_DATA.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="pedestal-3d border border-[#d4b46a]/55 bg-gradient-to-b from-[#3d0c15] to-[#210409] px-5 py-6"
                >
                  <p className="font-editorial text-4xl font-medium text-[#f1d489]">
                    <AnimatedCounter
                      value={stat.value}
                      active={inView}
                      duration={1250}
                      delay={idx * 160}
                    />
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#f2ece2]/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Architectural 3D Stepped Roadmap Bars (Drop Top-to-Bottom on Scroll) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#d4b46a]/30 bg-[#1a0307]/70 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4b46a]">
                <span>Phase 1 Trajectory</span>
                <span>Updated Annually</span>
              </div>

              <div className="flex h-56 items-end justify-between gap-3 overflow-hidden border-b-2 border-[#d4b46a]/70 pb-1 sm:gap-5">
                {PHASE_ONE_DATA.timelineSteps.map((step, i) => (
                  <div
                    key={step.year}
                    className="group flex h-full flex-1 flex-col items-center justify-end"
                  >
                    <span
                      className="mb-2 hidden text-center text-[10px] font-medium text-[#f2ece2]/75 transition-all duration-500 group-hover:text-[#f1d489] sm:block"
                      style={{
                        opacity: inView ? 1 : 0,
                        transform: inView
                          ? "translateY(0px)"
                          : "translateY(-18px)",
                        transitionDelay: `${260 + i * 110}ms`,
                      }}
                    >
                      {step.note}
                    </span>

                    <div
                      className="relative w-full"
                      style={{
                        height: `${step.heightPct}%`,
                        opacity: inView ? 1 : 0,
                        transform: inView
                          ? "translateY(0%)"
                          : "translateY(-135%)",
                        transition:
                          "transform 780ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                        transitionDelay: `${i * 110}ms`,
                        willChange: "transform, opacity",
                        background:
                          i === PHASE_ONE_DATA.timelineSteps.length - 1
                            ? "linear-gradient(180deg, #e7c978 0%, #b89443 100%)"
                            : "linear-gradient(180deg, #981f2f 0%, #4a0c16 100%)",
                        boxShadow:
                          "6px 0 0 rgba(212,180,106,0.22), inset 0 2px 0 rgba(255,245,214,0.45)",
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2 text-center">
                {PHASE_ONE_DATA.timelineSteps.map((step, i) => (
                  <span
                    key={step.year}
                    className="text-[11px] font-semibold tracking-wide text-[#e6dfd2]/90 transition-opacity duration-500"
                    style={{
                      opacity: inView ? 1 : 0,
                      transitionDelay: `${300 + i * 90}ms`,
                    }}
                  >
                    {step.year}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [hoveredPillarIdx, setHoveredPillarIdx] = useState(null);
  const hoveredPillar =
    hoveredPillarIdx !== null ? PILLARS[hoveredPillarIdx] : null;

  const [heroStatsRef, heroStatsInView] = useInViewOnce(0.25);
  const [startRef, startInView] = useInViewOnce(0.18);
  const [pillarsRef, pillarsInView] = useInViewOnce(0.12);

  return (
    <div className="bg-[#faf7f2] text-[#1b0e10]">
      {/* 1. Deep Wine / Burgundy Hero + Live 3D Trajectory Pillars */}
      <section className="hero-wine-bg relative overflow-hidden pb-24 pt-10 md:pb-28 md:pt-12 lg:pb-32">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="min-w-0 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4b46a]">
                Madhya Pradesh · Trade &amp; Export Roadmap
              </p>

              <h1 className="font-editorial mt-4 text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                {MISSION_META.heroHeadlineLine1}{" "}
                <span className="block">{MISSION_META.heroHeadlineLine2}</span>
                <span className="italic text-[#d4b46a]">
                  {MISSION_META.heroHeadlineAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#f2ece2]/88 sm:text-[17px]">
                {MISSION_META.heroDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/exporters"
                  className="inline-flex items-center justify-center rounded-sm bg-[#d4b46a] px-6 py-3 text-sm font-semibold text-[#1b0e10] transition hover:bg-[#c6a352]"
                >
                  {MISSION_META.primaryCta}
                </Link>
                <a
                  href="#eight-pillars"
                  className="inline-flex items-center justify-center rounded-sm border border-white/45 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#d4b46a] hover:text-[#d4b46a]"
                >
                  {MISSION_META.secondaryCta}
                </a>
              </div>
            </div>

            {/* Right Wide 3D Monumental Pillars Stage */}
            <div className="relative min-w-0 lg:col-span-7">
              <HeroGrowth3D
                pillars={PILLARS}
                onHoverPillar={setHoveredPillarIdx}
                onSelectPillar={(pillar) => navigate(`/pillars/${pillar.slug}`)}
              />

              <div className="mt-1 flex items-center justify-between border-t border-[#d4b46a]/25 px-2 pt-2.5 text-[11px] font-medium text-[#e6dfd2]/80">
                <span>{MISSION_META.baselineChartNote}</span>
                <span className="text-[#d4b46a]">
                  {hoveredPillar
                    ? `Pillar ${hoveredPillar.number} · ${hoveredPillar.title} →`
                    : MISSION_META.targetChartNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overlapping White Stats Strip (Animated Count-Up) */}
      <section
        ref={heroStatsRef}
        className="relative z-20 mx-auto -mt-14 max-w-7xl px-5 md:-mt-16 lg:px-8"
      >
        <div className="grid grid-cols-1 divide-y divide-[#e6decd] border-t-[3px] border-[#d4b46a] bg-white shadow-[0_14px_40px_-20px_rgba(40,6,11,0.22)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {HERO_STATS.map((stat, idx) => (
            <div key={stat.label} className="px-7 py-8 sm:px-9 sm:py-9">
              <p className="font-editorial whitespace-pre-line text-4xl font-medium leading-[1.06] text-[#721420] sm:text-[46px]">
                <AnimatedCounter
                  value={stat.value}
                  active={heroStatsInView}
                  duration={1350}
                  delay={idx * 150}
                />
              </p>
              <p className="mt-3 text-sm font-medium text-[#4a3d40]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Start Here — 3D Tilt Pathway Cards */}
      <section
        id="start-here"
        ref={startRef}
        className="mx-auto max-w-7xl px-5 pb-8 pt-20 lg:px-8"
      >
        <div className="border-b border-[#e6decd] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#721420]">
            Start here
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-medium text-[#1b0e10] sm:text-4xl">
            Choose what describes you.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {START_HERE_PATHS.map((path, idx) => {
            const Icon = START_ICON_MAP[path.iconKey] || Rocket;
            return (
              <Tilt3D
                key={path.id}
                maxTilt={5}
                className="flex h-full flex-col border border-[#e6decd] border-t-[3px] border-t-[#721420] bg-white shadow-[0_10px_28px_-18px_rgba(40,6,11,0.22)]"
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#e6decd] bg-[#faf7f2] text-[#721420] shadow-[inset_0_-2px_0_#d4b46a]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-editorial text-xl font-medium text-[#b89443]">
                        <AnimatedCounter
                          value={`0${idx + 1}`}
                          active={startInView}
                          duration={750}
                          delay={idx * 100}
                          padZero={2}
                        />
                      </span>
                    </div>

                    <h3 className="font-editorial mt-5 text-[23px] font-medium leading-snug text-[#1b0e10]">
                      {path.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5c4e50]">
                      {path.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5 border-t border-[#f0e9da] pt-4">
                    {path.links.map((lnk) => (
                      <Link
                        key={lnk.label}
                        to={lnk.to}
                        className="group/lnk flex items-center justify-between gap-2 text-[13px] font-semibold text-[#721420] transition hover:text-[#4d0d16]"
                      >
                        <span className="leading-snug group-hover/lnk:underline">
                          {lnk.label}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#b89443] transition-transform group-hover/lnk:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Tilt3D>
            );
          })}
        </div>
      </section>

      {/* 4. Eight Pillars Grid (Clean gaps, zero dark-blue background bars) */}
      <section
        id="eight-pillars"
        ref={pillarsRef}
        className="mx-auto max-w-7xl px-5 py-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#e6decd] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#721420]">
              Strategic Architecture
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#1b0e10] sm:text-4xl">
              The Eight Pillars
            </h2>
          </div>
          <Link
            to="/pillars"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#721420] hover:underline"
          >
            Open 3D Pillars Page <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Link
                key={pillar.id}
                to={`/pillars/${pillar.slug}`}
                className="pillar-card-3d group flex flex-col justify-between border border-[#e6decd] border-t-2 border-t-[#721420] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-3xl font-medium text-[#721420]">
                      <AnimatedCounter
                        value={pillar.number}
                        active={pillarsInView}
                        duration={850}
                        delay={idx * 70}
                        padZero={2}
                      />
                    </span>
                    <Icon className="h-5 w-5 text-[#b89443] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="font-editorial mt-4 text-xl font-medium text-[#1b0e10]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c4e50]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#f0e9da] pt-3.5 text-xs font-semibold uppercase tracking-wider text-[#5c4e50] group-hover:text-[#721420]">
                  <span>
                    <AnimatedCounter
                      value={pillar.programmesCount}
                      active={pillarsInView}
                      duration={800}
                      delay={idx * 70}
                    />{" "}
                    Programmes
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Phase 1 Runs to 31 March 2031 — Animated Counters + Top-to-Bottom Dropping Bars */}
      <PhaseOneSection />

      {/* 6. From the State Leadership — 3D Layered Portrait Quote Cards */}
      <section className="border-b border-[#e6decd] bg-[#f3ede1] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="border-b border-[#ddd3be] pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#721420]">
              Governance &amp; Vision
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#1b0e10] sm:text-4xl">
              From the State leadership
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {LEADERSHIP_MESSAGES.map((leader) => (
              <div
                key={leader.id}
                className="group grid gap-6 border border-[#e2d8c5] bg-white p-6 shadow-[0_14px_34px_-22px_rgba(40,6,11,0.25)] transition hover:border-[#d4b46a] sm:grid-cols-[164px_1fr] sm:p-8"
              >
                {/* Layered 3D Portrait Frame */}
                <div className="portrait-frame-3d">
                  <div className="portrait-inner-3d h-48 w-full sm:h-52">
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-2 -right-2 inset-0 border border-[#d4b46a] bg-[#28060b]"
                      style={{ transform: "translateZ(-12px)" }}
                    />
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden border border-[#d8cfb9] bg-[#eee8da]">
                      {leader.photoUrl ? (
                        <img
                          src={leader.photoUrl}
                          alt={leader.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="px-3 text-center text-[11px] font-semibold uppercase tracking-wider text-[#6e5e60]">
                          {leader.photoLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Editorial Pull Quote */}
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="font-editorial block text-5xl leading-none text-[#d4b46a]">
                      &ldquo;
                    </span>
                    <p className="font-editorial -mt-2 text-lg leading-relaxed text-[#1b0e10] sm:text-[19.5px]">
                      {leader.quote}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#f0e9da] pt-4">
                    <p className="font-editorial text-xl font-semibold text-[#721420]">
                      {leader.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#5c4e50]">
                      {leader.role}
                    </p>
                    <Link
                      to={leader.to}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#721420] hover:underline"
                    >
                      {leader.ctaLabel}{" "}
                      <ArrowRight className="h-3.5 w-3.5 text-[#b89443] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* 7. Documents — All Interactive 3D Hardcover Booklets */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e6decd] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#721420]">
              Repository
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#1b0e10] sm:text-4xl">
              Documents
            </h2>
          </div>
          <Link
            to="/documents"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#721420] hover:underline"
          >
            Open Documents Repository <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* All Documents as 3D Hardcover Booklets */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              id: "featured-mission",
              edition: FEATURED_DOCUMENT.edition,
              title: FEATURED_DOCUMENT.title,
              subtitle: "10X Goods Exports · 2035-36",
              ctaLabel: FEATURED_DOCUMENT.ctaLabel,
              to: FEATURED_DOCUMENT.to,
              downloads: FEATURED_DOCUMENT.downloads || null,
            },
            ...POLICY_DOCUMENTS.map((doc) => {
              const titleLower = (doc.title || "").toLowerCase();
              const isFtaHandbook =
                titleLower.includes("fta") && titleLower.includes("handbook");
              const isFtaActionPlan =
                titleLower.includes("fta") && titleLower.includes("action");

              // Agar missionData.js me downloads array nahi diya hai, toh default Hindi/English paths set ho jayenge
              const autoDownloads =
                doc.downloads ||
                (isFtaHandbook
                  ? [
                      { label: "English", href: "/docs/fta-handbook-english.pdf" },
                      { label: "हिन्दी", href: "/docs/fta-handbook-hindi.pdf" },
                    ]
                  : isFtaActionPlan
                  ? [
                      { label: "English", href: "/docs/fta-action-plan-english.pdf" },
                      { label: "हिन्दी", href: "/docs/fta-action-plan-hindi.pdf" },
                    ]
                  : null);

              return {
                id: doc.id,
                edition: doc.edition || doc.actionLabel || "Policy Document",
                title: doc.title,
                subtitle: doc.subtitle || "Mission Export · MP",
                ctaLabel: doc.actionLabel || "Download PDF",
                to: doc.to,
                downloads: autoDownloads,
              };
            }),
          ].map((book) => (
            <div
              key={book.id}
              className="flex flex-col items-center justify-between border border-[#e6decd] bg-[#f6f1e6] px-6 py-9 transition-shadow hover:shadow-[0_14px_32px_-20px_rgba(40,6,11,0.28)]"
            >
              {/* 3D Hardcover Book */}
              <div className="book-stage scale-[0.92] sm:scale-95">
                <div className="book-3d">
                  <div className="book-face-back" />
                  <div className="book-spine" />
                  <div className="book-pages-right" />
                  <div className="book-pages-top" />

                  <div className="book-face-front hero-wine-bg flex flex-col justify-between border border-[#d4b46a]/65 p-5 text-white">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#d4b46a]/45 pb-2.5">
                        <BookOpen className="h-4 w-4 text-[#d4b46a]" />
                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
                          Govt. of MP
                        </span>
                      </div>
                      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f1d489]">
                        {book.edition}
                      </p>
                      <h3 className="font-editorial mt-2.5 text-[19px] font-medium leading-snug text-white">
                        {book.title}
                      </h3>
                    </div>

                    <div className="border-t border-[#d4b46a]/40 pt-2.5">
                      <div className="h-1 w-12 bg-[#d4b46a]" />
                      <p className="mt-2 text-[9.5px] uppercase tracking-[0.15em] text-[#e6dfd2]/80">
                        {book.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="book-shadow" />
                </div>
              </div>

              {/* Bottom Title & Download Buttons */}
              <div className="mt-3 w-full text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#721420]">
                  {book.edition}
                </p>

                {book.downloads ? (
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    {book.downloads.map((file) => (
                      <a
                        key={file.label}
                        href={file.href}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm bg-[#721420] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5a0f19]"
                      >
                        <Download className="h-3.5 w-3.5 text-[#d4b46a]" />
                        {file.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <Link
                    to={book.to}
                    className="mt-4 inline-flex items-center gap-2 rounded-sm bg-[#721420] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#5a0f19]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#d4b46a]" />
                    {book.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Institutional Partners & Departments Logo Strip */}
      <section className="border-t border-[#e6decd] bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#721420]">
            Nodal Departments &amp; Agencies
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_LOGOS.map((agency) => (
              <div
                key={agency.id}
                className="pillar-card-3d flex items-center gap-4 border border-[#e6decd] bg-[#faf7f2] p-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-[#e2d8c5] bg-[#eee8da] text-[10px] font-semibold uppercase tracking-wider text-[#5c4e50]">
                  {agency.logoUrl ? (
                    <img
                      src={agency.logoUrl}
                      alt={agency.name}
                      className="h-10 w-10 object-contain"
                    />
                  ) : (
                    "Logo"
                  )}
                </div>
                <p className="text-xs font-semibold leading-snug text-[#1b0e10]">
                  {agency.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
