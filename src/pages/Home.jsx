import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBgImg from "/hero-export.png";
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
  Download,
  Factory,
  FileText,
  Globe2,
  Landmark,
  Mail,
  MapPin,
  Megaphone,
  Move,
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
   Launch se pehle src/assets/* se official GoMP emblem, CM/ACS portraits
   aur licensed MPIDC/export infrastructure photos yahan import karein.
-------------------------------------------------------------------------- */
const MP_EMBLEM_URL = ""; // Official GoMP emblem PNG
const CM_PHOTO_URL = "/mohan-yadav.png"; // Official portrait of Dr. Mohan Yadav
const ACS_PHOTO_URL = "/neeraj.png"; // Official portrait of Neeraj Mandloi

const ABOUT_PHOTO_URL =
  "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=85";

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
  { label: "Mission Period", value: "2026-27 to 2035-36" },
  { label: "Baseline Exports (2025-26)", value: "₹68,837 Crore" },
  { label: "Target Exports (2035-36)", value: "₹7 Lakh Crore" },
  { label: "New Exporters Target", value: "10,000" },
];

const EXPORT_MILESTONES = [
  {
    year: "2025-26",
    value: "₹68,837 Cr",
    tag: "Baseline",
    width: "9.8%",
    color: "#94A3B8",
  },
  {
    year: "2027-28",
    value: "₹1 Lakh Cr",
    tag: "500 new exporters",
    width: "14.3%",
    color: "#3B82C4",
  },
  {
    year: "2030-31",
    value: "₹2 Lakh Cr",
    tag: "Phase 1 · 3,000 exporters",
    width: "28.6%",
    color: "#1D5FA7",
  },
  {
    year: "2035-36",
    value: "₹7 Lakh Cr",
    tag: "10X Goal · 10,000 exporters",
    width: "100%",
    color: "#0B2545",
    isGoal: true,
  },
];

const PHASE_METRICS = [
  { count: "08", label: "Strategic Pillars", detail: "Core focus areas" },
  { count: "17", label: "Major Programmes", detail: "Flagship interventions" },
  { count: "28", label: "Phase-1 Objectives", detail: "Structured milestones" },
  { count: "59", label: "Time-bound Actions", detail: "Assigned & tracked" },
];

const EIGHT_PILLARS = [
  {
    num: "01",
    title: "Exporter Development",
    desc: "Preparing new exporters and supporting existing exporters to expand.",
    icon: Users,
    angle: -26,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    alt: "Exporter development and training session",
  },
  {
    num: "02",
    title: "Market Access",
    desc: "Connecting businesses with new markets, international buyers and trade agreements.",
    icon: Globe2,
    angle: -6,
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80",
    alt: "International shipping port connecting global markets",
  },
  {
    num: "03",
    title: "Export Finance",
    desc: "Facilitating government schemes, bank credit and export insurance.",
    icon: Landmark,
    angle: 18,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    alt: "Export credit and trade finance documentation review",
  },
  {
    num: "04",
    title: "Logistics",
    desc: "Reducing transportation costs and time to ports.",
    icon: Ship,
    angle: 38,
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80",
    alt: "Intermodal container freight logistics terminal",
  },
  {
    num: "05",
    title: "Quality and Certification",
    desc: "Strengthening testing facilities and international certification.",
    icon: ShieldCheck,
    angle: 148,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    alt: "Quality testing laboratory for export compliance",
  },
  {
    num: "06",
    title: "Export Infrastructure",
    desc: "Developing export-oriented industrial parks and shared facilities.",
    icon: Factory,
    angle: 174,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
    alt: "Modern export-oriented industrial park facility",
  },
  {
    num: "07",
    title: "Investment Attraction",
    desc: "Encouraging new export-oriented industries and investments.",
    icon: TrendingUp,
    angle: 204,
    image:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80",
    alt: "Manufacturing unit supporting new export investments",
  },
  {
    num: "08",
    title: "Districts and E-commerce",
    desc: "Promoting district-level exports and online export opportunities.",
    icon: Store,
    angle: -40,
    image:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=80",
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
    to: "/resources",
  },
  {
    num: "02",
    title: "Madhya Pradesh Export Promotion Policy 2025",
    category: "State Policy",
    to: "/resources",
  },
  {
    num: "03",
    title: "FTA Handbook for Exporters",
    category: "Handbook",
    to: "/market-access",
  },
  {
    num: "04",
    title: "FTA Action Plan 2026-27",
    category: "Action Plan",
    to: "/market-access",
  },
  {
    num: "05",
    title: "District Export Action Plans",
    category: "55 Districts",
    to: "/districts",
  },
];

const LATEST_UPDATES = [
  {
    date: "18 December 2026",
    tag: "Launch",
    text: "Mission Export from Madhya Pradesh launched by Hon'ble Chief Minister Dr. Mohan Yadav.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80",
    alt: "Cargo port representing the launch of Mission Export from Madhya Pradesh",
    to: "/resources",
  },
  {
    date: "5 November 2026",
    tag: "FTA Initiative",
    text: "FTA Accelerator launched to support exporters in leveraging India's Free Trade Agreements.",
    image:
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=900&q=80",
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
   HELPERS
-------------------------------------------------------------------------- */
function useInViewOnce(threshold = 0.18) {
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

function CountUp({ target, prefix = "", suffix = "", comma, active }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }

    let raf;
    const t0 = performance.now();
    const duration = 1150;

    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <>
      {prefix}
      {comma ? val.toLocaleString("en-IN") : val}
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
      <img
        src={src}
        alt="Government of Madhya Pradesh"
        onError={() => setFailed(true)}
        className="h-14 w-14 shrink-0 rounded-full bg-white object-contain p-1 ring-1 ring-white/40 shadow-sm"
      />
    );
  }

  return (
    <div
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#154378]/85 text-center backdrop-blur-sm shadow-sm"
      aria-label="Official Seal Placeholder"
    >
      <div className="flex h-11 w-11 flex-col items-center justify-center rounded-full border border-dashed border-[#BFDBFE]/65 text-white">
        <span className="font-serif-gov text-[12px] font-bold leading-none tracking-[0.06em]">
          MP
        </span>
        <span className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.08em] text-[#DBEAFE]">
          GOVT
        </span>
      </div>
    </div>
  );
}

function LeaderPortrait({ src, alt, initials }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-[88px] w-[76px] shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-cover object-top shadow-sm"
      />
    );
  }

  return (
    <div
      className="flex h-[88px] w-[76px] shrink-0 flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] select-none"
      aria-label={alt}
    >
      <span className="font-serif-gov text-[22px] font-bold tracking-[0.04em]">
        {initials}
      </span>
      <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-slate-500">
        Portrait
      </span>
    </div>
  );
}

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="max-w-[720px]">
      {kicker && (
        <div className="flex items-center gap-2.5">
          <span className="h-[1.5px] w-6 bg-[#1D5FA7]" aria-hidden="true" />
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#1D5FA7]">
            {kicker}
          </p>
        </div>
      )}
      <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-bold leading-[1.16] tracking-[-0.015em] text-[#0B2545]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] leading-[1.68] text-slate-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   INTERACTIVE 3D HANGING BLUE CONTAINER (mouse tilt + 360° click/drag)
-------------------------------------------------------------------------- */
function InstitutionalContainer3D({ pillarAngle, activeNum }) {
  const stageRef = useRef(null);
  const cubeRef = useRef(null);
  const shadowRef = useRef(null);
  const draggingRef = useRef(false);
  const originRef = useRef({ x: 0, y: 0, rx: -11, ry: -26 });
  const targetRef = useRef({ rx: -11, ry: -26 });
  const currRef = useRef({ rx: -11, ry: -26 });

  useEffect(() => {
    if (!draggingRef.current) {
      targetRef.current = { rx: -11, ry: pillarAngle };
    }
  }, [pillarAngle]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf;
    const loop = () => {
      currRef.current.rx += (targetRef.current.rx - currRef.current.rx) * 0.085;
      currRef.current.ry += (targetRef.current.ry - currRef.current.ry) * 0.085;

      const { rx, ry } = currRef.current;
      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateX(${rx.toFixed(
          2,
        )}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
      if (shadowRef.current) {
        const sx = Math.max(-24, Math.min(24, -ry * 0.14));
        const sc = 1 + Math.abs(Math.sin((ry * Math.PI) / 180)) * 0.12;
        shadowRef.current.style.transform = `translate3d(${sx.toFixed(
          1,
        )}px, 0, 0) scaleX(${sc.toFixed(3)})`;
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMove = (e) => {
    if (draggingRef.current) {
      const dx = e.clientX - originRef.current.x;
      const dy = e.clientY - originRef.current.y;
      targetRef.current = {
        rx: Math.max(-38, Math.min(26, originRef.current.rx - dy * 0.36)),
        ry: originRef.current.ry + dx * 0.68,
      };
      return;
    }

    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    targetRef.current = {
      rx: -10 - ny * 26,
      ry: -20 + nx * 130,
    };
  };

  const handleDown = (e) => {
    draggingRef.current = true;
    originRef.current = {
      x: e.clientX,
      y: e.clientY,
      rx: targetRef.current.rx,
      ry: targetRef.current.ry,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleUp = () => {
    draggingRef.current = false;
  };

  const W = 310;
  const H = 148;
  const D = 128;

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onPointerLeave={handleUp}
      className="relative flex min-h-[300px] sm:min-h-[348px] w-full flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] to-[#EEF3F9] p-4 select-none touch-none cursor-grab active:cursor-grabbing"
    >
      {/* Overhead steel pulley & rigging cables */}
      <svg
        viewBox="0 0 360 110"
        className="z-10 w-[235px] sm:w-[300px] -mb-9 pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="180"
          y1="0"
          x2="180"
          y2="18"
          stroke="#0B2545"
          strokeWidth="5"
        />
        <rect x="166" y="16" width="28" height="26" rx="5" fill="#0B2545" />
        <circle cx="180" cy="29" r="5" fill="#CBD5E1" />
        <path
          d="M180 42c0 8-7 10-7 17 0 6 5 9 10 8 4-1 6-6 3-9"
          stroke="#0B2545"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          x1="180"
          y1="56"
          x2="36"
          y2="110"
          stroke="#475569"
          strokeWidth="2"
        />
        <line
          x1="180"
          y1="56"
          x2="324"
          y2="110"
          stroke="#475569"
          strokeWidth="2"
        />
        <line
          x1="180"
          y1="56"
          x2="112"
          y2="105"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <line
          x1="180"
          y1="56"
          x2="248"
          y2="105"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
      </svg>

      {/* Hanging 3D steel container */}
      <div className="mp-crane-bob flex items-center justify-center">
        <div
          className="scale-[0.74] sm:scale-[0.94] lg:scale-100"
          style={{ perspective: "1150px" }}
        >
          <div
            ref={cubeRef}
            className="relative"
            style={{
              width: `${W}px`,
              height: `${H}px`,
              transformStyle: "preserve-3d",
              transform: "rotateX(-11deg) rotateY(-26deg)",
            }}
          >
            {/* Front wall */}
            <div
              className="mp-steel-front absolute inset-0 flex items-center justify-between border-y-[8px] border-x-[6px] border-[#0B2545] px-6"
              style={{ transform: `translateZ(${D / 2}px)` }}
            >
              <div className="border border-white/30 bg-[#0B2545]/75 px-3 py-1.5 text-white">
                <p className="text-[12px] font-bold leading-none tracking-[0.14em]">
                  MP EXPORT
                </p>
                <p className="mt-1 text-[9px] font-semibold tracking-[0.14em] text-[#DBEAFE]">
                  10X · 2035-36
                </p>
              </div>
              <div className="text-right font-mono text-[10px] leading-tight text-white">
                <p className="font-bold">MPIDC · GOI</p>
                <p className="text-[#DBEAFE]">PILLAR {activeNum}</p>
              </div>
              <span className="absolute -top-2 -left-1.5 h-3.5 w-3.5 bg-[#071B34]" />
              <span className="absolute -top-2 -right-1.5 h-3.5 w-3.5 bg-[#071B34]" />
              <span className="absolute -bottom-2 -left-1.5 h-3.5 w-3.5 bg-[#071B34]" />
              <span className="absolute -bottom-2 -right-1.5 h-3.5 w-3.5 bg-[#071B34]" />
            </div>

            {/* Back wall */}
            <div
              className="mp-steel-front absolute inset-0 flex items-center justify-center border-y-[8px] border-x-[6px] border-[#0B2545]"
              style={{ transform: `rotateY(180deg) translateZ(${D / 2}px)` }}
            >
              <span className="text-[12.5px] font-bold tracking-[0.2em] text-white/90">
                LOCAL TO GLOBAL
              </span>
            </div>

            {/* Right double cargo doors */}
            <div
              className="absolute top-0 flex border-y-[8px] border-x-[6px] border-[#081C36] bg-[#154378]"
              style={{
                width: `${D}px`,
                height: `${H}px`,
                left: `${(W - D) / 2}px`,
                transform: `rotateY(90deg) translateZ(${W / 2}px)`,
              }}
            >
              <div className="relative h-full w-1/2 border-r-2 border-[#071B34] bg-[#103561]">
                <span className="absolute inset-y-2 right-2.5 w-1 rounded-full bg-slate-200/80" />
                <span className="absolute inset-y-2 left-3 w-1 rounded-full bg-slate-300/70" />
              </div>
              <div className="relative h-full w-1/2 bg-[#154378]">
                <span className="absolute inset-y-2 left-2.5 w-1 rounded-full bg-slate-200/80" />
                <span className="absolute inset-y-2 right-3 w-1 rounded-full bg-slate-300/70" />
              </div>
            </div>

            {/* Left end wall */}
            <div
              className="mp-steel-side absolute top-0 flex items-center justify-center border-y-[8px] border-x-[6px] border-[#081C36]"
              style={{
                width: `${D}px`,
                height: `${H}px`,
                left: `${(W - D) / 2}px`,
                transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
              }}
            >
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#DBEAFE]">
                GOVT OF MP
              </span>
            </div>

            {/* Top roof */}
            <div
              className="mp-steel-roof absolute left-0 border-[5px] border-[#0B2545]"
              style={{
                width: `${W}px`,
                height: `${D}px`,
                top: `${(H - D) / 2}px`,
                transform: `rotateX(90deg) translateZ(${H / 2}px)`,
              }}
            />

            {/* Bottom chassis */}
            <div
              className="absolute left-0 border-[4px] border-[#071B34] bg-[#081C36]"
              style={{
                width: `${W}px`,
                height: `${D}px`,
                top: `${(H - D) / 2}px`,
                transform: `rotateX(-90deg) translateZ(${H / 2}px)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Floor shadow */}
      <div
        ref={shadowRef}
        className="mt-7 h-4 w-[210px] sm:w-[270px] rounded-full bg-[#0B2545]/15 blur-xl pointer-events-none"
        aria-hidden="true"
      />

      <p className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-slate-500">
        <Move className="h-3.5 w-3.5 text-[#1D5FA7]" />
        <span>Move cursor or drag to rotate container</span>
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   MAIN HOMEPAGE COMPONENT
-------------------------------------------------------------------------- */
export default function Home() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [activeSector, setActiveSector] = useState(null);
  const [activePillar, setActivePillar] = useState(0);

  const [statsRef, statsIn] = useInViewOnce(0.2);

  // Smooth top reading-progress bar (Framer Motion)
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

  // GSAP + ScrollTrigger choreography (auto-cleaned via gsap.context)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // 1. Hero entrance stagger
      gsap.fromTo(
        ".js-hero-in",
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

      // 2. Hero background parallax
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }

      // 3. Section block reveals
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

      // 4. Curved blue corridor route line across Eight Pillars
      gsap.utils.toArray(".js-route-line").forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 1200;
        gsap.set(path, { strokeDasharray: `${len}`, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".js-pillars-grid",
            start: "top 82%",
            once: true,
          },
        });
      });

      // 5. Sector bar fill widths via ScrollTrigger
      gsap.utils.toArray(".js-sector-bar").forEach((bar) => {
        const pct = bar.getAttribute("data-width") || "0%";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: pct,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".js-sector-section",
              start: "top 80%",
              once: true,
            },
          },
        );
      });

      // 6. Top-4 share segmented bar
      gsap.fromTo(
        ".js-top4-bar",
        { width: "0%" },
        {
          width: "84%",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".js-sector-section",
            start: "top 80%",
            once: true,
          },
        },
      );

      // 7. Subtle horizontal scrub shift on crossed blue ribbon band
      gsap.fromTo(
        ".js-ribbon-shift-a",
        { xPercent: -3 },
        {
          xPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: ".mp-ribbon-band",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        },
      );

      gsap.fromTo(
        ".js-ribbon-shift-b",
        { xPercent: 3 },
        {
          xPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: ".mp-ribbon-band",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const currentPillar = EIGHT_PILLARS[activePillar];
  const CurrentPillarIcon = currentPillar.icon;
  const ringR = 40;
  const ringC = 2 * Math.PI * ringR;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={pageRef}
        className="w-full overflow-x-clip bg-white text-slate-800"
      >
        {/* Slim reading-progress line */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#1D5FA7]"
          aria-hidden="true"
        />

        {/* =================================================================
            TOP GOVERNMENT UTILITY STRIP
        ================================================================= */}
        <div className="mp-tricolor-bar h-[3px] w-full" aria-hidden="true" />
        <div className="border-b border-white/10 bg-[#071B34] text-slate-200">
          <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8 text-[11.5px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-white">
                Government of Madhya Pradesh
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-white/25"
              >
                |
              </span>
              <span className="hidden sm:inline text-slate-300">
                Department of Industrial Policy &amp; Investment Promotion
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:07552577145"
                className="hidden md:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
              >
                <Phone className="h-3 w-3 text-[#93C5FD]" />
                <span>Export Helpline: 0755-2577145</span>
              </a>
              <span
                aria-hidden="true"
                className="hidden md:inline text-white/25"
              >
                |
              </span>
              <div
                className="inline-flex items-center overflow-hidden rounded border border-white/20"
                role="group"
                aria-label="Text size controls"
              >
                {[
                  { label: "A-", value: 93.75 },
                  { label: "A", value: 100 },
                  { label: "A+", value: 106.25 },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    aria-pressed={fontScale === btn.value}
                    onClick={() => setFontScale(btn.value)}
                    className={`px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                      fontScale === btn.value
                        ? "bg-[#1D5FA7] text-white"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            1. HERO SECTION — Crisp Photo + Clean Executive Mandate Card
        ================================================================= */}
        <section className="js-hero-section relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-12 inset-x-0 pointer-events-none"
            >
              <img
                src={heroBgImg}
                alt="Cargo containers and export logistics terminal"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full scale-[1.03] object-cover object-[65%_58%]"
              />
            </div>
          )}

          {/* Directional scrim — text readable on left, photo sharp on right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(96deg, rgba(7, 27, 52, 0.90) 0%, rgba(11, 37, 69, 0.64) 45%, rgba(11, 37, 69, 0.16) 76%, rgba(7, 27, 52, 0.34) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071B34]/60 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Official Heading & Narrative */}
              <div className="lg:col-span-7 xl:col-span-8">
                <div className="js-hero-in flex items-center gap-4">
                  <EmblemSeal src={MP_EMBLEM_URL} />
                  <div>
                    <p className="text-[11.5px] sm:text-[12.5px] font-bold uppercase tracking-[0.15em] text-[#BFDBFE]">
                      Government of Madhya Pradesh Initiative
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-slate-200">
                      Mission Period: 2026-27 to 2035-36
                    </p>
                  </div>
                </div>

                <h1 className="js-hero-in font-serif-gov mt-6 text-[32px] sm:text-[46px] lg:text-[54px] font-bold uppercase leading-[1.1] tracking-[-0.015em] text-white drop-shadow-[0_2px_12px_rgba(7,27,52,0.35)]">
                  Mission Export from Madhya Pradesh
                </h1>

                <div
                  className="js-hero-in mt-5 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-9 bg-[#3B82C4]" />
                </div>

                <p className="js-hero-in mt-5 text-[19px] sm:text-[22px] font-semibold leading-[1.35] text-white">
                  Ten Times the State&apos;s Goods Exports in Ten Years.
                </p>

                <p className="js-hero-in mt-3 max-w-[640px] text-[15px] sm:text-[15.5px] leading-[1.7] text-slate-200">
                  Taking Madhya Pradesh&apos;s products to global markets
                  through exporter development, market access, investment and
                  strong export infrastructure.
                </p>

                <div className="js-hero-in mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-bold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>Explore the Mission</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/districts"
                      className="group inline-flex items-center gap-2 rounded-md border border-white/55 bg-[#0B2545]/55 px-6 py-3 text-[14px] font-semibold text-white backdrop-blur-[4px] transition-colors hover:border-white hover:bg-[#1D5FA7]"
                    >
                      <span>Explore Export Opportunities</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Right: Modern Elevated Mandate Summary Card */}
              <div className="js-hero-in lg:col-span-5 xl:col-span-4">
                <div className="rounded-xl border border-white/25 border-t-[4px] border-t-[#1D5FA7] bg-white/95 p-6 sm:p-7 text-[#0B2545] shadow-2xl backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1D5FA7]">
                    Mission Mandate
                  </p>

                  <div className="mt-5 divide-y divide-slate-200/80">
                    <div className="pb-5">
                      <p className="font-serif-gov text-[30px] sm:text-[34px] font-bold leading-none tracking-[-0.01em] text-[#0B2545] tabular-nums">
                        ₹7 Lakh Crore
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium text-slate-600">
                        Export Target by 2035-36
                      </p>
                    </div>

                    <div className="py-5">
                      <p className="font-serif-gov text-[30px] sm:text-[34px] font-bold leading-none tracking-[-0.01em] text-[#0B2545] tabular-nums">
                        10,000
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium text-slate-600">
                        New Exporters to be Prepared
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-5 text-[12.5px]">
                      <div>
                        <p className="text-slate-500">Mission Period</p>
                        <p className="mt-0.5 font-bold text-[#0B2545]">
                          2026-27 to 2035-36
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">First Phase</p>
                        <p className="mt-0.5 font-bold text-[#0B2545]">
                          Until 31 Mar 2031
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[3px] w-full bg-[#1D5FA7]" aria-hidden="true" />
        </section>

        {/* =================================================================
            ANNOUNCEMENT TICKER (Clean subtle bar + Pause / Play)
        ================================================================= */}
        <div className="border-b border-slate-200 bg-[#F8FAFC]">
          <div className="mp-ticker-wrap mx-auto flex max-w-[1380px] items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0B2545] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
              <Megaphone className="h-3.5 w-3.5 text-[#93C5FD]" />
              <span>Updates</span>
            </div>

            <div className="min-w-0 flex-1 overflow-hidden">
              <div
                className={`mp-ticker-track flex w-max items-center gap-10 text-[13px] font-medium text-slate-700 ${
                  tickerPaused ? "is-paused" : ""
                }`}
              >
                {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-10 whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#1D5FA7]"
                    />
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTickerPaused((p) => !p)}
              aria-label={
                tickerPaused ? "Play announcements" : "Pause announcements"
              }
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B2545] transition-colors hover:border-[#0B2545] hover:bg-[#0B2545] hover:text-white cursor-pointer"
            >
              {tickerPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* =================================================================
            2. THE MISSION AT A GLANCE — Clean Modern KPI Cards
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
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#154378] border-b border-transparent pb-0.5 transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
              >
                <span>View Mission Overview</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {GLANCE_STATS.map((stat) => (
                <div key={stat.title} className="js-reveal h-full">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_-6px_rgba(11,37,69,0.08)] transition-colors hover:border-[#1D5FA7]/50"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.28] bg-[#0B2545] transition-all duration-300 group-hover:scale-x-100 group-hover:bg-[#1D5FA7]"
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 tabular-nums">
                          {stat.index}
                        </span>
                      </div>

                      <p className="font-serif-gov mt-4 text-[32px] sm:text-[36px] font-bold leading-none tracking-[-0.015em] text-[#0B2545] tabular-nums">
                        <CountUp
                          target={stat.target}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          comma={stat.comma}
                          active={statsIn}
                        />
                      </p>

                      <h3 className="mt-3 text-[15px] font-bold text-[#154378]">
                        {stat.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.58] text-slate-600">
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
    3. ABOUT THE MISSION — Left Content | Right Image (Aligned)
================================================================= */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            {/* Row 1: Left Content | Right Image */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
              {/* Left Side: Heading, Copy & Actions */}
              <div className="js-reveal flex flex-col justify-between gap-6 lg:col-span-6">
                <div className="flex flex-col gap-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="h-[1.5px] w-7 bg-[#1D5FA7]"
                        aria-hidden="true"
                      />
                      <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#1D5FA7]">
                        About the Mission
                      </p>
                    </div>
                    <h2 className="font-serif-gov mt-3 text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.015em] text-[#0B2545]">
                      Taking Madhya Pradesh to the World
                    </h2>
                  </div>

                  <p className="max-w-[60ch] text-[15.5px] sm:text-[16px] leading-[1.7] text-slate-700">
                    Mission Export from Madhya Pradesh is a state-wide
                    initiative of the Government of Madhya Pradesh to accelerate
                    goods exports and strengthen the state&apos;s position in
                    global markets.
                  </p>

                  <div className="max-w-[60ch] space-y-3.5 text-[15px] leading-[1.76] text-slate-600">
                    <p>
                      The mission aims to increase the state&apos;s goods
                      exports from{" "}
                      <span className="font-semibold text-[#0B2545]">
                        ₹68,837 crore in 2025-26
                      </span>{" "}
                      to{" "}
                      <span className="font-semibold text-[#0B2545]">
                        ₹7 lakh crore by 2035-36
                      </span>{" "}
                      and prepare{" "}
                      <span className="font-semibold text-[#0B2545]">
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
                      className="group inline-flex items-center gap-2.5 rounded-md bg-[#0B2545] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#154378]"
                    >
                      <span>Know More About the Mission</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <Link
                    to="/pillars"
                    className="group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[13.5px] font-semibold text-[#154378] transition-colors hover:border-[#1D5FA7] hover:text-[#0B2545]"
                  >
                    <span>View Phase-1 Action Plan</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Side: Equal-Height Image */}
              <figure className="js-reveal group flex h-full flex-col lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0F2F57] shadow-sm lg:aspect-auto lg:flex-1 lg:min-h-[380px]">
                  <SmartPhoto
                    src={ABOUT_PHOTO_URL}
                    alt="Export containers at an international trade terminal"
                    label="Madhya Pradesh Export Ecosystem"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:absolute lg:inset-0"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#1D5FA7] pl-3 text-[12.5px] text-slate-500">
                  <span>
                    Coordinated action across departments, 55 districts &amp;
                    export industries
                  </span>
                  <span className="font-semibold text-[#0B2545] tabular-nums">
                    2026-27 to 2035-36
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Row 2: Mission Profile Ledger | Goods Export Roadmap */}
            <div className="js-reveal mt-14 grid grid-cols-1 gap-10 border-t border-slate-200 pt-12 lg:grid-cols-12 lg:gap-14">
              {/* Mission Profile */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B2545] pb-3">
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B2545]">
                    Mission Profile
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-[#1D5FA7]" />
                    Phase 1 till 31 Mar 2031
                  </span>
                </div>

                <dl className="divide-y divide-slate-200/90">
                  {MISSION_FACTS.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <dt className="text-[13.5px] text-slate-600">
                        {row.label}
                      </dt>
                      <dd className="whitespace-nowrap text-[15px] font-bold text-[#0B2545] tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Goods Export Roadmap */}
              <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-12">
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B2545]">
                    Goods Export Roadmap
                  </h3>
                  <span className="text-[11.5px] font-semibold text-[#1D5FA7]">
                    10X Target
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {EXPORT_MILESTONES.map((step, idx) => (
                    <div key={step.year}>
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex min-w-0 items-baseline gap-2.5">
                          <span className="shrink-0 text-[12.5px] font-bold text-[#0B2545] tabular-nums">
                            {step.year}
                          </span>
                          <span className="truncate text-[12px] text-slate-500">
                            {step.tag}
                          </span>
                        </div>
                        <span
                          className={`whitespace-nowrap tabular-nums ${
                            step.isGoal
                              ? "text-[16px] font-bold text-[#0B2545]"
                              : "text-[13.5px] font-semibold text-slate-700"
                          }`}
                        >
                          {step.value}
                        </span>
                      </div>

                      <div className="mt-2 h-[5px] w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.85,
                            delay: idx * 0.1,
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

                <p className="mt-4 text-[11.5px] text-slate-500">
                  Bars scaled proportionally to the ₹7 lakh crore (2035-36)
                  goal.
                </p>
              </div>
            </div>

            {/* Row 3: Bottom Open Metrics Strip */}
            <div className="js-reveal mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200 pt-9 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200">
              {PHASE_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`${idx === 0 ? "md:pr-8" : "md:px-8"} ${
                    idx === PHASE_METRICS.length - 1 ? "md:pr-0" : ""
                  }`}
                >
                  <p className="font-serif-gov text-[34px] sm:text-[40px] font-bold leading-none text-[#0B2545] tabular-nums">
                    {item.count}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[#154378]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-slate-500">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* =================================================================
    DUAL BLUE CORRIDOR RIBBONS (Sharp Centered X-Cross)
================================================================= */}
        <div
          className="mp-ribbon-band relative h-[150px] sm:h-[180px] w-full overflow-hidden border-y border-slate-200 bg-[#F8FAFC] select-none"
          aria-hidden="true"
        >
          {/* Back Ribbon: Right to Left (-3.5deg) */}
          <div className="js-ribbon-shift-a absolute top-1/2 -left-[8%] z-10 w-[116%] -translate-y-1/2 -rotate-[3.5deg] overflow-hidden bg-[#154378] py-3">
            <div className="mp-ribbon-left text-[12px] sm:text-[13.5px] font-bold uppercase tracking-[0.13em] text-[#DBEAFE]">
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

          {/* Front Ribbon: Left to Right (+3.5deg) */}
          <div className="js-ribbon-shift-b absolute top-1/2 -left-[8%] z-20 w-[116%] -translate-y-1/2 rotate-[3.5deg] overflow-hidden bg-[#0B2545] py-3 shadow-[0_10px_28px_-10px_rgba(11,37,69,0.45)]">
            <div className="mp-ribbon-right text-[12px] sm:text-[13.5px] font-bold uppercase tracking-[0.13em] text-white">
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
    4. OFFICIAL LEADERSHIP MESSAGES — Large Portrait Executive Cards
================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Leadership Messages"
                title="Messages from the State Leadership"
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* ================= CARD 1: CHIEF MINISTER ================= */}
              <article className="js-reveal group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_28px_-14px_rgba(11,37,69,0.16)] transition-shadow duration-300 hover:shadow-[0_14px_38px_-16px_rgba(11,37,69,0.22)]">
                <div className="h-1.5 w-full bg-[#0B2545]" aria-hidden="true" />

                {/* Large Top Portrait Banner + Identity */}
                <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-slate-100 bg-gradient-to-br from-[#F8FAFC] to-[#EEF3F9]">
                  {/* Large Portrait Frame */}
                  <div className="relative sm:col-span-5 aspect-[4/4.3] sm:aspect-auto sm:min-h-[260px] overflow-hidden bg-[#0B2545]">
                    {CM_PHOTO_URL ? (
                      <img
                        src={CM_PHOTO_URL}
                        alt="Dr. Mohan Yadav, Hon'ble Chief Minister, Madhya Pradesh"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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

                  {/* Leader Details */}
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                    <div>
                      <span className="inline-block rounded-md bg-[#0B2545]/8 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#0B2545]">
                        Message from the Chief Minister
                      </span>

                      <h3 className="font-serif-gov mt-4 text-[26px] sm:text-[28px] font-bold leading-[1.15] text-[#0B2545]">
                        Dr. Mohan Yadav
                      </h3>
                      <p className="mt-1.5 text-[14px] font-medium leading-[1.5] text-slate-600">
                        Hon&apos;ble Chief Minister, Madhya Pradesh
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-slate-200/80 pt-3.5 text-[12.5px] font-semibold text-[#1D5FA7]">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span>18 December 2026</span>
                    </div>
                  </div>
                </div>

                {/* Message Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h4 className="font-serif-gov text-[22px] font-bold leading-[1.3] text-[#0B2545]">
                    A Vision for Global Madhya Pradesh
                  </h4>

                  <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.78] text-slate-600">
                    <p>
                      Under the leadership of the Hon&apos;ble Prime Minister,
                      Shri Narendra Modi, India is moving towards the goal of
                      Viksit Bharat by 2047. Exports are an important part of
                      this goal, and Madhya Pradesh has decided to take up
                      export promotion in mission mode.
                    </p>
                    <p>
                      Mission Export from Madhya Pradesh sets one goal for the
                      whole State: ten times our goods exports in ten years, to
                      ₹7 lakh crore by 2035-36, and 10,000 new exporters.
                    </p>
                    <p>
                      To our MSMEs, I say: the world is your market. To our
                      farmers and farmer producer organisations: your produce
                      can reach buyers abroad. To our artisans and One District
                      One Product producers: your products have good prospects
                      in global markets.
                    </p>
                    <p className="rounded-r-lg border-l-[3px] border-[#1D5FA7] bg-[#F4F7FB] py-3.5 pl-4 pr-4 font-medium text-[#0B2545]">
                      I am confident that Madhya Pradesh will contribute its
                      full share to the vision of &apos;Vocal for Local, Local
                      to Global&apos;.
                    </p>
                  </div>
                </div>
              </article>

              {/* ================= CARD 2: ADMINISTRATION FOREWORD ================= */}
              <article className="js-reveal group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_28px_-14px_rgba(11,37,69,0.16)] transition-shadow duration-300 hover:shadow-[0_14px_38px_-16px_rgba(11,37,69,0.22)]">
                <div className="h-1.5 w-full bg-[#1D5FA7]" aria-hidden="true" />

                {/* Large Top Portrait Banner + Identity */}
                <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-slate-100 bg-gradient-to-br from-[#F8FAFC] to-[#EEF3F9]">
                  {/* Large Portrait Frame */}
                  <div className="relative sm:col-span-5 aspect-[4/4.3] sm:aspect-auto sm:min-h-[260px] overflow-hidden bg-[#154378]">
                    {ACS_PHOTO_URL ? (
                      <img
                        src={ACS_PHOTO_URL}
                        alt="Neeraj Mandloi, Additional Chief Secretary, Department of Industrial Policy and Investment Promotion, Government of Madhya Pradesh"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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

                  {/* Leader Details */}
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                    <div>
                      <span className="inline-block rounded-md bg-[#1D5FA7]/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.13em] text-[#1D5FA7]">
                        Foreword · Administration
                      </span>

                      <h3 className="font-serif-gov mt-4 text-[26px] sm:text-[28px] font-bold leading-[1.15] text-[#0B2545]">
                        Neeraj Mandloi
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-medium leading-[1.5] text-slate-600">
                        Additional Chief Secretary, Department of Industrial
                        Policy and Investment Promotion, Government of Madhya
                        Pradesh
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-200/80 pt-3.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#154378]">
                      Government of Madhya Pradesh
                    </div>
                  </div>
                </div>

                {/* Message Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h4 className="font-serif-gov text-[22px] font-bold leading-[1.3] text-[#0B2545]">
                    A Coordinated Roadmap for Export Growth
                  </h4>

                  <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.78] text-slate-600">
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
                      arrangements, with coordinated implementation and regular
                      review.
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
        </section>

        {/* =================================================================
    5. THE EIGHT PILLARS — 3D Container + Animated Blue Corridor Line
================================================================= */}
        <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="js-reveal lg:col-span-5">
              <SectionHeading
                kicker="Strategic Framework"
                title="The Eight Pillars"
                subtitle="Eight strategic pillars guiding exporter readiness, global market access, infrastructure, investment and district-level trade across Madhya Pradesh."
              />

              {/* Smooth cross-fading active pillar brief */}
              <div className="mt-7 min-h-[132px] rounded-xl border border-slate-200 border-l-[4px] border-l-[#1D5FA7] bg-[#F8FAFC] p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPillar.num}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1D5FA7]">
                      <span className="inline-flex items-center gap-2">
                        <CurrentPillarIcon className="h-4 w-4" />
                        <span>Active Pillar {currentPillar.num}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                        {activePillar + 1} / {EIGHT_PILLARS.length}
                      </span>
                    </div>
                    <h3 className="font-serif-gov mt-1.5 text-[20px] font-bold text-[#0B2545]">
                      {currentPillar.num}. {currentPillar.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-slate-600">
                      {currentPillar.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Quick Pillar Step Selector Pills */}
              <div
                className="mt-4 flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Select Mission Pillar"
              >
                {EIGHT_PILLARS.map((p, idx) => (
                  <button
                    key={p.num}
                    type="button"
                    role="tab"
                    aria-selected={activePillar === idx}
                    onClick={() => setActivePillar(idx)}
                    className={`rounded-md px-2.5 py-1 text-[11.5px] font-bold tabular-nums transition-colors cursor-pointer ${
                      activePillar === idx
                        ? "bg-[#0B2545] text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#1D5FA7] hover:text-[#0B2545]"
                    }`}
                  >
                    {p.num}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <motion.div
                  className="inline-block"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to="/pillars"
                    className="group inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#154378]"
                  >
                    <span>Explore All Pillars &amp; Programmes</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              </div>
            </div>

            <div className="js-reveal lg:col-span-7">
              <InstitutionalContainer3D
                pillarAngle={currentPillar.angle}
                activeNum={currentPillar.num}
              />
            </div>
          </div>

          {/* 4x2 Photographic Pillar Cards connected by Animated Blue Line */}
          <div className="js-pillars-grid relative mt-14">
            <svg
              viewBox="0 0 1200 48"
              fill="none"
              className="mb-3 hidden h-12 w-full pointer-events-none lg:block"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M140 30 C 280 4, 340 44, 480 22 C 620 2, 710 42, 860 20 C 960 6, 1020 38, 1070 24"
                stroke="#1D5FA7"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="js-route-line"
                opacity="0.72"
              />
              <circle cx="140" cy="30" r="5" fill="#0B2545" />
              <circle cx="450" cy="24" r="5" fill="#1D5FA7" />
              <circle cx="755" cy="28" r="5" fill="#1D5FA7" />
              <circle cx="1070" cy="24" r="5" fill="#0B2545" />
            </svg>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {EIGHT_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = activePillar === idx;
                return (
                  <div key={pillar.num} className="js-reveal h-full">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="h-full"
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActivePillar(idx)}
                        onMouseEnter={() => setActivePillar(idx)}
                        className={`group flex h-full w-full flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#1D5FA7] bg-[#F2F7FC] shadow-md ring-1 ring-[#1D5FA7]/25"
                            : "border-slate-200 bg-white shadow-[0_2px_10px_-6px_rgba(11,37,69,0.08)] hover:border-[#1D5FA7]/55"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F2F57]">
                          <SmartPhoto
                            src={pillar.image}
                            alt={pillar.alt}
                            label={`Pillar ${pillar.num}`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                          <span
                            className={`absolute top-3 right-3 rounded-md px-2.5 py-0.5 text-[11px] font-bold tabular-nums backdrop-blur-sm ${
                              isSelected
                                ? "bg-[#1D5FA7] text-white"
                                : "bg-[#0B2545]/85 text-white"
                            }`}
                          >
                            {pillar.num}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-center gap-2 text-[#154378]">
                              <Icon className="h-4 w-4 shrink-0" />
                              <h3 className="text-[15.5px] font-bold leading-[1.3] text-[#0B2545] group-hover:text-[#1D5FA7]">
                                {pillar.num}. {pillar.title}
                              </h3>
                            </div>
                            <p className="mt-2 text-[13px] leading-[1.6] text-slate-600">
                              {pillar.desc}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] font-semibold text-[#154378]">
                            <span>
                              {isSelected
                                ? "Active on preview"
                                : "Preview pillar"}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            6. KEY EXPORT SECTORS – 2025-26 (Modern Swiss Report + Ring Gauge)
        ================================================================= */}
        <section className="js-sector-section border-y border-slate-200/80 bg-[#F8FAFC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="Sector Composition"
                title="Key Export Sectors – 2025-26"
                subtitle="Madhya Pradesh has a diverse export base across engineering, pharmaceuticals, agriculture, textiles and other industries."
              />
              <p className="shrink-0 text-[12px] font-medium text-slate-500">
                Source: DGCI&amp;S, 2025-26 · Department of Commerce
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
              {/* Left: Airy Hairline Horizontal Bar Chart */}
              <div className="js-reveal flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#0B2545]">
                    Share of Goods Exports
                  </h3>
                  <span className="rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11.5px] font-bold text-[#1D5FA7]">
                    Top 4 ≈ 84%
                  </span>
                </div>

                <div className="mt-4 divide-y divide-slate-100">
                  {EXPORT_SECTORS.map((sec) => {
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
                          <span className="flex items-center gap-2.5 font-semibold text-[#0B2545]">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: sec.color }}
                            />
                            {sec.name}
                          </span>
                          <span className="font-bold text-[#0B2545] tabular-nums">
                            {sec.share.toFixed(1)}%
                          </span>
                        </div>

                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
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

              {/* Right: Authoritative Navy Highlight Panel with Animated Ring */}
              <div className="js-reveal flex lg:col-span-5">
                <div className="flex w-full flex-col justify-between rounded-xl border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-7 sm:p-9 text-white shadow-sm">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#93C5FD]">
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
                            viewport={{ once: true, amount: 0.35 }}
                            transition={{
                              duration: 1.15,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-serif-gov text-[20px] font-bold tabular-nums text-white">
                            ~84%
                          </span>
                        </div>
                      </div>

                      <div>
                        <p className="font-serif-gov text-[22px] font-bold leading-[1.2] text-white">
                          Top Four Export Sectors
                        </p>
                        <p className="mt-1 text-[13px] text-slate-300">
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
                    <div className="mt-2 flex justify-between text-[11.5px] text-slate-300">
                      <span>Top 4 Sectors (~84%)</span>
                      <span>Others (~16%)</span>
                    </div>

                    <p className="mt-6 text-[14.5px] leading-[1.72] text-slate-200">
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
                        to="/districts"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-[13.5px] font-bold text-[#0B2545] transition-colors hover:bg-[#EFF6FF]"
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
            7. RESOURCES FOR EXPORTERS & LATEST UPDATES
        ================================================================= */}
        <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="js-reveal flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Resources & Latest Updates"
              title="Resources for Exporters"
              subtitle="Explore important mission documents, policies and resources to understand export opportunities and available support."
            />

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/resources"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#154378]"
                >
                  <span>View All Resources</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/resources"
                  className="group inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0B2545] transition-colors hover:border-[#0B2545] hover:bg-[#F8FAFC]"
                >
                  <span>View All Updates</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Modern Open Document Ledger */}
            <div className="js-reveal lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 bg-[#F8FAFC] px-6 py-4">
                  <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#0B2545]">
                    Official Documents &amp; Policies
                  </h3>
                  <span className="text-[12px] font-medium text-slate-500 tabular-nums">
                    05 Listed
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {EXPORTER_RESOURCES.map((res) => (
                    <Link
                      key={res.num}
                      to={res.to}
                      className="group flex items-center justify-between gap-4 px-6 py-[18px] transition-colors hover:bg-[#F4F8FC]"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                          <FileText className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="text-[14.5px] font-semibold leading-[1.42] text-[#0B2545] transition-colors group-hover:text-[#1D5FA7]">
                            <span className="mr-1.5 text-[#1D5FA7] tabular-nums">
                              {res.num}.
                            </span>
                            {res.title}
                          </h4>
                          <span className="mt-1 inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                            {res.category}
                          </span>
                        </div>
                      </div>
                      <Download className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0B2545]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Clean Latest Updates + MPIDC Helpline Card */}
            <div className="js-reveal flex flex-col gap-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#0B2545]">
                    Latest Updates
                  </h3>
                  <span className="text-[12px] font-medium text-[#1D5FA7]">
                    Official Releases
                  </span>
                </div>

                {LATEST_UPDATES.map((item) => (
                  <Link
                    key={item.date}
                    to={item.to}
                    className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_2px_10px_-6px_rgba(11,37,69,0.08)] transition-all hover:border-[#1D5FA7]/55 hover:shadow-md"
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
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1D5FA7]">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.date}
                        </span>
                        <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#154378]">
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13.5px] font-semibold leading-[1.48] text-[#0B2545] transition-colors group-hover:text-[#1D5FA7]">
                        {item.text}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Official MPIDC Helpline Card */}
              <div className="rounded-xl border border-slate-200 border-l-[4px] border-l-[#0B2545] bg-[#F4F7FB] p-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0B2545] border border-slate-200">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div className="space-y-1.5 text-[13px]">
                    <p className="font-bold text-[#0B2545]">
                      MPIDC Export Cell &amp; Helpline
                    </p>
                    <p className="flex items-center gap-2 text-slate-700">
                      <Phone className="h-3.5 w-3.5 text-[#1D5FA7]" />
                      <a
                        href="tel:07552577145"
                        className="font-semibold hover:text-[#1D5FA7]"
                      >
                        0755-2577145
                      </a>
                    </p>
                    <p className="flex items-center gap-2 text-slate-700 break-all">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#1D5FA7]" />
                      <a
                        href="mailto:export.investment@mpidc.co.in"
                        className="font-semibold hover:text-[#1D5FA7]"
                      >
                        export.investment@mpidc.co.in
                      </a>
                    </p>
                    <p className="flex items-start gap-2 text-slate-600">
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
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Institutional Framework &amp; Implementing Agencies
            </p>
            <div className="mt-7 grid grid-cols-2 gap-y-6 gap-x-4 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200">
              {INSTITUTIONAL_BODIES.map((org) => (
                <div
                  key={org.abbr}
                  className="js-reveal flex flex-col items-center justify-center px-5 py-2 text-center"
                >
                  <span className="font-serif-gov text-[17px] font-bold tracking-[0.06em] text-[#0B2545]">
                    {org.abbr}
                  </span>
                  <span className="mt-1 max-w-[230px] text-[12px] leading-[1.45] text-slate-600">
                    {org.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
