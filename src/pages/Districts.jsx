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
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Download,
  Factory,
  FileCheck2,
  FileText,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Phone,
  Pill,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  Users,
  Wheat,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   MEDIA CONFIG
   Production mein local/official MPIDC photos src/assets/* se replace karein.
-------------------------------------------------------------------------- */
const DISTRICTS_HERO_BG = "/hero-export.png";

/* --------------------------------------------------------------------------
   PAGE 04 CONTENT DATA
-------------------------------------------------------------------------- */
const DISTRICT_MISSION_STATS = [
  {
    index: "01",
    target: 55,
    title: "Districts",
    desc: "District-level export promotion",
  },
  {
    index: "02",
    target: 55,
    title: "Export Promotion Centres",
    desc: "Planned across all districts",
  },
];

const EPC_SUPPORT_AREAS = [
  {
    num: "01",
    icon: FileCheck2,
    text: "Export registration and documentation guidance.",
  },
  {
    num: "02",
    icon: FileText,
    text: "Information on export procedures and government schemes.",
  },
  {
    num: "03",
    icon: CheckCircle2,
    text: "Guidance on international quality and certification requirements.",
  },
  {
    num: "04",
    icon: Compass,
    text: "Support for identifying export opportunities and markets.",
  },
  {
    num: "05",
    icon: Users,
    text: "Assistance in connecting with buyers and relevant institutions.",
  },
];

const PLANNING_INITIATIVES = [
  {
    num: "01",
    icon: Target,
    title: "District Export Targets",
    desc: "Distribution of the State's export target among all 55 districts.",
  },
  {
    num: "02",
    icon: Building2,
    title: "District Export Promotion Committees",
    desc: "Committees under the Collector to oversee district-level export development.",
  },
  {
    num: "03",
    icon: Calendar,
    title: "Monthly Reviews",
    desc: "Regular review of district export progress and implementation.",
  },
  {
    num: "04",
    icon: GraduationCap,
    title: "Export Training",
    desc: "Training district officials in export procedures and government schemes.",
  },
  {
    num: "05",
    icon: Layers,
    title: "District Export Action Plans",
    desc: "Use of district-specific plans to identify products and export opportunities.",
  },
];

const LOCAL_PRODUCT_SECTORS = [
  {
    num: "01",
    icon: Wheat,
    title: "Agriculture & Food Processing",
    desc: "Agricultural produce, processed food and value-added products.",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80",
    alt: "Agricultural fields and food processing produce in Madhya Pradesh",
  },
  {
    num: "02",
    icon: Sparkles,
    title: "Textiles & Handicrafts",
    desc: "Traditional textiles, handloom products and handicrafts.",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
    alt: "Traditional handloom textiles and artisanal fabrics",
  },
  {
    num: "03",
    icon: Factory,
    title: "Engineering & Auto Components",
    desc: "Industrial products, engineering goods and automotive components.",
    image:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80",
    alt: "Modern industrial engineering and automotive manufacturing facility",
  },
  {
    num: "04",
    icon: Pill,
    title: "Pharmaceuticals",
    desc: "Pharmaceutical products and healthcare manufacturing.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    alt: "Pharmaceutical testing and healthcare manufacturing laboratory",
  },
];

const ECOMMERCE_POINTS = [
  "Connect 100 MSMEs and artisans in each district to e-commerce export platforms.",
  "Promote online selling and international market access.",
  "Enable local producers and artisans to reach global customers.",
];

/* All 55 Official Districts of Madhya Pradesh grouped by 10 Divisions */
const MP_DIVISIONS = [
  "All",
  "Bhopal",
  "Chambal",
  "Gwalior",
  "Indore",
  "Jabalpur",
  "Narmadapuram",
  "Rewa",
  "Sagar",
  "Shahdol",
  "Ujjain",
];

const MP_DISTRICTS_55 = [
  { name: "Agar Malwa", division: "Ujjain" },
  { name: "Alirajpur", division: "Indore" },
  { name: "Anuppur", division: "Shahdol" },
  { name: "Ashoknagar", division: "Gwalior" },
  { name: "Balaghat", division: "Jabalpur" },
  { name: "Barwani", division: "Indore" },
  { name: "Betul", division: "Narmadapuram" },
  { name: "Bhind", division: "Chambal" },
  { name: "Bhopal", division: "Bhopal" },
  { name: "Burhanpur", division: "Indore" },
  { name: "Chhatarpur", division: "Sagar" },
  { name: "Chhindwara", division: "Jabalpur" },
  { name: "Damoh", division: "Sagar" },
  { name: "Datia", division: "Gwalior" },
  { name: "Dewas", division: "Ujjain" },
  { name: "Dhar", division: "Indore" },
  { name: "Dindori", division: "Jabalpur" },
  { name: "Guna", division: "Gwalior" },
  { name: "Gwalior", division: "Gwalior" },
  { name: "Harda", division: "Narmadapuram" },
  { name: "Indore", division: "Indore" },
  { name: "Jabalpur", division: "Jabalpur" },
  { name: "Jhabua", division: "Indore" },
  { name: "Katni", division: "Jabalpur" },
  { name: "Khandwa", division: "Indore" },
  { name: "Khargone", division: "Indore" },
  { name: "Maihar", division: "Rewa" },
  { name: "Mandla", division: "Jabalpur" },
  { name: "Mandsaur", division: "Ujjain" },
  { name: "Mauganj", division: "Rewa" },
  { name: "Morena", division: "Chambal" },
  { name: "Narmadapuram", division: "Narmadapuram" },
  { name: "Narsinghpur", division: "Jabalpur" },
  { name: "Neemuch", division: "Ujjain" },
  { name: "Niwari", division: "Sagar" },
  { name: "Pandhurna", division: "Jabalpur" },
  { name: "Panna", division: "Sagar" },
  { name: "Raisen", division: "Bhopal" },
  { name: "Rajgarh", division: "Bhopal" },
  { name: "Ratlam", division: "Ujjain" },
  { name: "Rewa", division: "Rewa" },
  { name: "Sagar", division: "Sagar" },
  { name: "Satna", division: "Rewa" },
  { name: "Sehore", division: "Bhopal" },
  { name: "Seoni", division: "Jabalpur" },
  { name: "Shahdol", division: "Shahdol" },
  { name: "Shajapur", division: "Ujjain" },
  { name: "Sheopur", division: "Chambal" },
  { name: "Shivpuri", division: "Gwalior" },
  { name: "Sidhi", division: "Rewa" },
  { name: "Singrauli", division: "Rewa" },
  { name: "Tikamgarh", division: "Sagar" },
  { name: "Ujjain", division: "Ujjain" },
  { name: "Umaria", division: "Shahdol" },
  { name: "Vidisha", division: "Bhopal" },
];

/* Stylized division coordinates for the interactive MP regional selector */
const DIVISION_NODES = [
  { id: "Chambal", label: "Chambal (3)", x: 255, y: 54 },
  { id: "Gwalior", label: "Gwalior (5)", x: 248, y: 112 },
  { id: "Sagar", label: "Sagar (6)", x: 355, y: 152 },
  { id: "Rewa", label: "Rewa (6)", x: 470, y: 145 },
  { id: "Ujjain", label: "Ujjain (7)", x: 138, y: 185 },
  { id: "Bhopal", label: "Bhopal (5)", x: 242, y: 192 },
  { id: "Indore", label: "Indore (8)", x: 128, y: 256 },
  { id: "Narmadapuram", label: "Narmadapuram (3)", x: 248, y: 264 },
  { id: "Jabalpur", label: "Jabalpur (9)", x: 375, y: 242 },
  { id: "Shahdol", label: "Shahdol (3)", x: 472, y: 214 },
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

function CountUp({ target, suffix = "", comma, active }) {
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

  return (
    <>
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
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#DBEAFE]">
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

/* Interactive Stylized MP Division Map */
function MPDivisionMap({ activeDivision, onSelectDivision }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <span className="text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#0B2545]">
          Madhya Pradesh · 10 Divisions
        </span>
        {activeDivision !== "All" && (
          <button
            type="button"
            onClick={() => onSelectDivision("All")}
            className="text-[11.5px] font-bold text-[#1D5FA7] hover:text-[#0B2545] cursor-pointer"
          >
            Show All 55
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 580 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mt-3 h-auto w-full select-none"
        role="img"
        aria-label="Interactive regional map of Madhya Pradesh divisions"
      >
        {/* Stylized State Silhouette */}
        <path
          d="M210 38 L286 32 L322 68 L296 112 L348 122 L416 118 L496 112 L542 152 L526 218 L472 252 L428 286 L342 294 L276 284 L218 298 L142 292 L82 268 L54 224 L84 166 L128 134 L182 126 L204 82 Z"
          fill="#E2ECF7"
          stroke="#154378"
          strokeWidth="2"
        />

        {/* Inter-division trade corridors */}
        <g
          stroke="#1D5FA7"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        >
          <line x1="242" y1="192" x2="128" y2="256" />
          <line x1="242" y1="192" x2="138" y2="185" />
          <line x1="242" y1="192" x2="248" y2="112" />
          <line x1="242" y1="192" x2="355" y2="152" />
          <line x1="242" y1="192" x2="375" y2="242" />
          <line x1="242" y1="192" x2="248" y2="264" />
          <line x1="355" y1="152" x2="470" y2="145" />
          <line x1="375" y1="242" x2="472" y2="214" />
          <line x1="248" y1="112" x2="255" y2="54" />
        </g>

        {/* Interactive Division Pins */}
        {DIVISION_NODES.map((node) => {
          const isSelected = activeDivision === node.id;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              onClick={() =>
                onSelectDivision(isSelected ? "All" : node.id)
              }
              className="cursor-pointer group"
            >
              {isSelected && (
                <circle r="18" fill="#1D5FA7" fillOpacity="0.22" />
              )}
              <circle
                r={isSelected ? "9" : "6.5"}
                fill={isSelected ? "#0B2545" : "#1D5FA7"}
                stroke="#FFFFFF"
                strokeWidth="2.2"
              />
              <text
                y={isSelected ? "-15" : "-12"}
                textAnchor="middle"
                fill={isSelected ? "#051324" : "#154378"}
                fontSize={isSelected ? "11.5" : "10.5"}
                fontWeight={isSelected ? "800" : "700"}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-2 text-center text-[11.5px] font-semibold text-[#475569]">
        Select any division on the map to filter districts
      </p>
    </div>
  );
}

/* --------------------------------------------------------------------------
   MAIN COMPONENT
-------------------------------------------------------------------------- */
export default function Districts() {
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const explorerRef = useRef(null);
  const productsRef = useRef(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeDivision, setActiveDivision] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState(MP_DISTRICTS_55[8]); // Bhopal default

  const [missionStatsRef, missionStatsIn] = useInViewOnce(0.2);
  const [ecomStatsRef, ecomStatsIn] = useInViewOnce(0.2);

  // Smooth top scroll-progress indicator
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
        ".js-d-hero",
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
            trigger: ".js-d-hero-wrap",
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

      // Vertical spine draw in Section 4 (District-Level Export Planning)
      gsap.fromTo(
        ".js-planning-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".js-planning-wrap",
            start: "top 80%",
            once: true,
          },
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Filtered 55 districts list
  const filteredDistricts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MP_DISTRICTS_55.filter((d) => {
      if (activeDivision !== "All" && d.division !== activeDivision) {
        return false;
      }
      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.division.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeDivision, searchQuery]);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={pageRef}
        className="w-full overflow-x-clip bg-white text-[#0F172A]"
      >
        {/* Top reading-progress bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#1D5FA7]"
          aria-hidden="true"
        />

        {/* =================================================================
            1. PAGE HERO — PAGE 04 · DISTRICT EXPORT DEVELOPMENT
        ================================================================= */}
        <div className="mp-tricolor-bar h-[3px] w-full" aria-hidden="true" />
        <section className="js-d-hero-wrap relative overflow-hidden bg-[#0B2545] text-white">
          {!heroImgFailed && (
            <div
              ref={heroBgRef}
              className="absolute -inset-y-12 inset-x-0 pointer-events-none"
            >
              <img
                src={DISTRICTS_HERO_BG}
                alt="Madhya Pradesh district export and logistics corridors"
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
              className="js-d-hero flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#BFDBFE]"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="text-white">Districts</span>
              <span className="ml-2 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#DBEAFE]">
                Page 04 · District Export Development
              </span>
            </nav>

            <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="js-d-hero font-serif-gov text-[34px] sm:text-[46px] lg:text-[54px] font-black leading-[1.1] tracking-[-0.015em] text-white">
                  Every District. A Global Opportunity.
                </h1>

                <div
                  className="js-d-hero mt-4 flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-16 bg-white" />
                  <span className="h-[3px] w-10 bg-[#3B82C4]" />
                </div>

                <p className="js-d-hero mt-5 text-[18px] sm:text-[21px] font-bold leading-[1.38] text-[#F8FAFC]">
                  Taking Local Products from Madhya Pradesh to International
                  Markets.
                </p>

                <p className="js-d-hero mt-4 max-w-[680px] text-[15px] font-medium leading-[1.74] text-slate-200">
                  Every district of Madhya Pradesh has unique products,
                  industries, agricultural strengths and entrepreneurial
                  potential. Mission Export from Madhya Pradesh aims to unlock
                  this potential by promoting district-level exports, supporting
                  local businesses and connecting producers with global markets.
                </p>

                <div className="js-d-hero mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollToSection(explorerRef)}
                    className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-extrabold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    <span>Explore Districts</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollToSection(productsRef)}
                    className="group inline-flex items-center gap-2 rounded-md border border-white/55 bg-[#154378]/70 px-6 py-3 text-[14px] font-bold text-white transition-colors hover:border-white hover:bg-[#1D5FA7] cursor-pointer"
                  >
                    <span>Discover Export Opportunities</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </div>

              {/* Right Quick Mandate Box */}
              <div className="js-d-hero lg:col-span-4">
                <div className="rounded-xl border border-white/20 border-t-[4px] border-t-[#3B82C4] bg-white/10 p-6 backdrop-blur-md">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#BFDBFE]">
                    District Coverage
                  </p>
                  <p className="font-serif-gov mt-2 text-[32px] font-black leading-none text-white tabular-nums">
                    55 Districts
                  </p>
                  <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-[13px] text-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <span>Export Promotion Centres</span>
                      <span className="font-bold text-white">By Mar 2028</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>E-commerce Onboarding</span>
                      <span className="font-bold text-white">
                        100 / District
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>E-commerce Target</span>
                      <span className="font-bold text-white">By Mar 2029</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[3px] w-full bg-[#1D5FA7]" aria-hidden="true" />
        </section>

        {/* =================================================================
            2. DISTRICT EXPORT MISSION
        ================================================================= */}
        <section
          ref={missionStatsRef}
          className="border-b border-slate-200/80 bg-white py-16 lg:py-22"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="js-reveal lg:col-span-7">
                <SectionHeading
                  kicker="District Export Mission"
                  title="Making Every District a Part of Global Trade"
                />

                <div className="mt-5 space-y-4 text-[15.5px] font-medium leading-[1.78] text-[#1E293B]">
                  <p>
                    The Mission aims to create a district-focused export
                    ecosystem across all 55 districts of Madhya Pradesh.
                  </p>
                  <p>
                    Under this initiative, every district will have an export
                    target, a District Export Promotion Committee and an Export
                    Promotion Centre to support local exporters and export-ready
                    businesses.
                  </p>
                </div>
              </div>

              <div className="js-reveal grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5">
                {DISTRICT_MISSION_STATS.map((stat) => (
                  <motion.div
                    key={stat.title}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="relative overflow-hidden rounded-xl border border-slate-200 border-t-[4px] border-t-[#0B2545] bg-[#F8FAFC] p-6 shadow-sm transition-colors hover:border-t-[#1D5FA7] hover:bg-white"
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400 tabular-nums">
                      {stat.index}
                    </span>
                    <p className="font-serif-gov mt-3 text-[44px] font-black leading-none text-[#051324] tabular-nums">
                      <CountUp target={stat.target} active={missionStatsIn} />
                    </p>
                    <h3 className="mt-3 text-[16px] font-extrabold text-[#154378]">
                      {stat.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] font-medium text-[#334155]">
                      {stat.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            3. DISTRICT EXPORT PROMOTION CENTRES
        ================================================================= */}
        <section className="border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="js-reveal lg:col-span-5">
                <SectionHeading
                  kicker="District Export Promotion Centres"
                  title="Export Support at Your Doorstep"
                  subtitle="Export Promotion Centres will be established within District Industries Centres to help businesses understand and access export opportunities."
                />

                {/* Implementation Target Box */}
                <div className="mt-7 rounded-xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-6 text-white shadow-md">
                  <div className="flex items-center gap-2 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                    <Calendar className="h-4 w-4" />
                    <span>Implementation Target</span>
                  </div>
                  <p className="font-serif-gov mt-3 text-[22px] font-black leading-[1.3] text-white">
                    Export Promotion Centres in all 55 districts by March 2028.
                  </p>
                  <p className="mt-2.5 text-[13px] font-medium text-slate-300">
                    Co-located within District Industries Centres (DICs) for
                    single-point local facilitation.
                  </p>
                </div>
              </div>

              <div className="js-reveal lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b-2 border-[#1D5FA7] bg-[#0B2545] px-6 py-4 text-white">
                    <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.12em]">
                      Key Support Areas
                    </h3>
                    <span className="text-[12px] font-semibold text-[#BFDBFE]">
                      05 Core Services
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200/80">
                    {EPC_SUPPORT_AREAS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={item.num}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.18 }}
                          className="group flex items-center gap-4 px-6 py-4.5 transition-colors hover:bg-[#F8FAFC]"
                        >
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F4F7FB] text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <p className="flex-1 text-[15px] font-bold leading-[1.5] text-[#051324]">
                            {item.text}
                          </p>
                          <span className="font-serif-gov text-[16px] font-black text-slate-300 tabular-nums group-hover:text-[#1D5FA7]">
                            {item.num}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            4. DISTRICT-LEVEL EXPORT PLANNING (Animated Governance Timeline)
        ================================================================= */}
        <section className="js-planning-wrap border-b border-slate-200/80 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="District-Level Export Planning"
                title="A Dedicated Export Roadmap for Every District"
                subtitle="Each district will have a defined export target and a structured review mechanism to strengthen local export performance."
              />
            </div>

            <div className="relative mt-11">
              {/* Vertical GSAP animated connector line on md+ */}
              <div
                className="js-planning-line hidden md:block absolute top-6 bottom-6 left-[27px] w-[3px] origin-top bg-gradient-to-b from-[#0B2545] via-[#1D5FA7] to-[#0B2545]"
                aria-hidden="true"
              />

              <div className="space-y-5">
                {PLANNING_INITIATIVES.map((init) => {
                  const Icon = init.icon;
                  return (
                    <div key={init.num} className="js-reveal relative md:pl-16">
                      {/* Timeline Node */}
                      <span className="hidden md:inline-flex absolute left-0 top-5 h-14 w-14 items-center justify-center rounded-full border-2 border-[#1D5FA7] bg-white font-serif-gov text-[16px] font-black text-[#0B2545] shadow-sm">
                        {init.num}
                      </span>

                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="group flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#1D5FA7]/60 hover:bg-white hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-4">
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B2545] transition-colors group-hover:border-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <div>
                            <h3 className="text-[17px] font-extrabold text-[#051324] group-hover:text-[#154378]">
                              <span className="mr-2 text-[#1D5FA7] md:hidden tabular-nums">
                                {init.num}.
                              </span>
                              {init.title}
                            </h3>
                            <p className="mt-1 text-[14.5px] font-medium leading-[1.6] text-[#334155]">
                              {init.desc}
                            </p>
                          </div>
                        </div>

                        <span className="hidden sm:inline-flex shrink-0 rounded-md bg-white border border-slate-200 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#154378]">
                          Initiative {init.num}
                        </span>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. LOCAL PRODUCTS, GLOBAL MARKETS
        ================================================================= */}
        <section
          ref={productsRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal">
              <SectionHeading
                kicker="Local Products, Global Markets"
                title="Discover the Export Potential of Madhya Pradesh"
                subtitle="Madhya Pradesh has diverse products and industries with opportunities in international markets."
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LOCAL_PRODUCT_SECTORS.map((sector) => {
                const Icon = sector.icon;
                return (
                  <div key={sector.num} className="js-reveal h-full">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.22 }}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_4px_20px_-10px_rgba(11,37,69,0.12)] transition-colors hover:border-[#1D5FA7]/60"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B2545]">
                        <SmartPhoto
                          src={sector.image}
                          alt={sector.alt}
                          label={sector.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                        <span className="absolute top-3 right-3 rounded-md bg-[#0B2545]/90 px-2.5 py-0.5 text-[11px] font-extrabold text-white tabular-nums backdrop-blur-sm">
                          {sector.num}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center gap-2 text-[#154378]">
                            <Icon className="h-4 w-4 shrink-0" />
                            <h3 className="text-[16px] font-extrabold leading-[1.3] text-[#051324] group-hover:text-[#1D5FA7]">
                              {sector.title}
                            </h3>
                          </div>
                          <p className="mt-2.5 text-[13.5px] font-medium leading-[1.62] text-[#334155]">
                            {sector.desc}
                          </p>
                        </div>

                        <div className="mt-4 border-t border-slate-100 pt-3 text-[12px] font-bold text-[#154378]">
                          Priority Export Sector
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
            6. E-COMMERCE EXPORT OPPORTUNITIES
        ================================================================= */}
        <section
          ref={ecomStatsRef}
          className="border-b border-slate-200/80 bg-white py-16 lg:py-22"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Narrative + Bullets */}
                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <SectionHeading
                    kicker="E-commerce Export Opportunities"
                    title="Taking Local Businesses to Digital Global Markets"
                    subtitle="The Mission aims to connect micro, small and medium enterprises and artisans with international e-commerce platforms."
                  />

                  <div className="mt-7 space-y-3.5">
                    {ECOMMERCE_POINTS.map((point, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4"
                      >
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0B2545] text-white">
                          <ShoppingBag className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-[14.5px] font-bold leading-[1.55] text-[#051324]">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right High-Impact Target Panel */}
                <div className="flex flex-col justify-between bg-[#0B2545] p-7 sm:p-10 text-white lg:col-span-5 lg:p-12">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#154378] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#BFDBFE]">
                      <Store className="h-3.5 w-3.5" />
                      Digital Onboarding Target
                    </span>

                    <div className="mt-7 space-y-6">
                      <div>
                        <p className="font-serif-gov text-[44px] sm:text-[50px] font-black leading-none text-white tabular-nums">
                          <CountUp target={100} active={ecomStatsIn} />
                        </p>
                        <p className="mt-2 text-[14.5px] font-bold text-[#BFDBFE]">
                          MSMEs &amp; Artisans per District
                        </p>
                      </div>

                      <div className="border-t border-white/15 pt-5">
                        <p className="font-serif-gov text-[34px] font-black leading-none text-white tabular-nums">
                          <CountUp
                            target={5500}
                            comma
                            active={ecomStatsIn}
                          />
                        </p>
                        <p className="mt-1.5 text-[13.5px] font-semibold text-slate-300">
                          Total state-wide onboarding across 55 districts
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-[13.5px]">
                    <span className="font-semibold text-slate-300">
                      Target Timeline
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1 font-extrabold text-[#0B2545]">
                      <Calendar className="h-3.5 w-3.5 text-[#1D5FA7]" />
                      By March 2029
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            7. DISTRICT EXPORT ACTION PLANS — Interactive 55-District Explorer
        ================================================================= */}
        <section
          ref={explorerRef}
          className="scroll-mt-10 border-b border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                kicker="District Export Action Plans"
                title="Explore District-Wise Export Opportunities"
                subtitle="Madhya Pradesh has prepared District Export Action Plans for all 55 districts. These plans provide a foundation for identifying district-level products and strengthening export potential."
              />

              {/* District Search Input */}
              <div className="relative w-full sm:w-[310px]">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search district or division..."
                  aria-label="Search Madhya Pradesh districts"
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-[13.5px] font-semibold text-[#051324] placeholder:font-medium placeholder:text-slate-400 focus:border-[#1D5FA7] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear district search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-[#0B2545] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Division Filter Pills */}
            <div className="js-reveal mt-8 flex flex-wrap gap-2">
              {MP_DIVISIONS.map((div) => {
                const isActive = activeDivision === div;
                return (
                  <button
                    key={div}
                    type="button"
                    onClick={() => setActiveDivision(div)}
                    className={`rounded-md px-3.5 py-1.5 text-[12.5px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#0B2545] text-white shadow-sm"
                        : "border border-slate-200 bg-white text-[#1E293B] hover:border-[#1D5FA7] hover:text-[#0B2545]"
                    }`}
                  >
                    {div === "All" ? "All 55 Districts" : div}
                  </button>
                );
              })}
            </div>

            {/* Interactive Map + Selected District Dossier + 55-District Grid */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Column: Stylized Division Map + Selected District Card */}
              <div className="js-reveal flex flex-col gap-6 lg:col-span-5">
                <MPDivisionMap
                  activeDivision={activeDivision}
                  onSelectDivision={setActiveDivision}
                />

                {/* Active District Dossier (Strict Official Data — No Unverified Figures) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDistrict.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-slate-200 border-t-[4px] border-t-[#1D5FA7] bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1D5FA7]">
                          {selectedDistrict.division} Division
                        </p>
                        <h3 className="font-serif-gov mt-1 text-[24px] font-black text-[#051324]">
                          {selectedDistrict.name} District
                        </h3>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B2545]">
                        <MapPin className="h-5 w-5" />
                      </span>
                    </div>

                    <dl className="mt-4 space-y-3 text-[13.5px]">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-semibold text-slate-600">
                          Export Promotion Centre
                        </dt>
                        <dd className="font-extrabold text-[#051324]">
                          DIC · Target Mar 2028
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-semibold text-slate-600">
                          Governance Committee
                        </dt>
                        <dd className="font-extrabold text-[#051324]">
                          DEPC (Collector)
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-semibold text-slate-600">
                          E-commerce Onboarding
                        </dt>
                        <dd className="font-extrabold text-[#051324]">
                          100 MSMEs &amp; Artisans
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 rounded-lg bg-[#F4F7FB] p-3.5 text-[12px] font-semibold leading-[1.55] text-[#334155]">
                      District-wise export products, local industries and ODOP
                      profiles are referenced directly from the official{" "}
                      <span className="text-[#051324]">
                        {selectedDistrict.name} District Export Action Plan
                      </span>
                      .
                    </div>

                    <div className="mt-5">
                      <Link
                        to="/resources"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2545] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#154378]"
                      >
                        <Download className="h-4 w-4" />
                        <span>View District Export Action Plan (PDF)</span>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Column: Interactive 55-District Directory */}
              <div className="js-reveal flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                    <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#051324]">
                      District Directory ({filteredDistricts.length} of 55)
                    </h3>
                    <span className="text-[12px] font-semibold text-[#154378]">
                      Click any district to inspect
                    </span>
                  </div>

                  {filteredDistricts.length === 0 ? (
                    <div className="py-14 text-center">
                      <p className="text-[15px] font-bold text-[#051324]">
                        No district matched &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setActiveDivision("All");
                        }}
                        className="mt-3 rounded-md bg-[#0B2545] px-4 py-2 text-[12.5px] font-bold text-white hover:bg-[#154378] cursor-pointer"
                      >
                        Reset Directory
                      </button>
                    </div>
                  ) : (
                    <div className="mt-5 grid max-h-[430px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3">
                      {filteredDistricts.map((dist) => {
                        const isPicked = selectedDistrict.name === dist.name;
                        return (
                          <button
                            key={dist.name}
                            type="button"
                            onClick={() => setSelectedDistrict(dist)}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-bold transition-all cursor-pointer ${
                              isPicked
                                ? "border-[#0B2545] bg-[#0B2545] text-white shadow-sm"
                                : "border-slate-200 bg-[#F8FAFC] text-[#051324] hover:border-[#1D5FA7] hover:bg-[#EFF6FF]"
                            }`}
                          >
                            <span className="truncate">{dist.name}</span>
                            <ChevronRight
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isPicked ? "text-[#93C5FD]" : "text-slate-400"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <p className="text-[12px] font-semibold text-[#475569]">
                    Official District Export Action Plans prepared for all 55
                    districts.
                  </p>
                  <Link
                    to="/resources"
                    className="group inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#154378]"
                  >
                    <span>Explore All 55 Districts</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            8. CALL TO ACTION
        ================================================================= */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="js-reveal overflow-hidden rounded-2xl border border-[#0B2545] border-t-[4px] border-t-[#3B82C4] bg-[#0B2545] p-8 sm:p-12 text-white shadow-xl">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#93C5FD]">
                    District to Global
                  </p>
                  <h2 className="font-serif-gov mt-2.5 text-[28px] sm:text-[36px] font-black leading-[1.18] text-white">
                    Your District Can Reach the World.
                  </h2>
                  <p className="mt-4 max-w-[600px] text-[15.5px] font-medium leading-[1.72] text-slate-200">
                    Be a part of Madhya Pradesh&apos;s export journey. Explore
                    opportunities, access support and take your products to
                    international markets.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/pillars"
                      className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14px] font-extrabold text-[#0B2545] shadow-md transition-colors hover:bg-[#EFF6FF]"
                    >
                      <span>Explore Export Support</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <a
                      href="tel:07552577145"
                      className="group inline-flex items-center gap-2 rounded-md border border-white/50 bg-[#154378]/70 px-6 py-3.5 text-[14px] font-bold text-white transition-colors hover:border-white hover:bg-[#1D5FA7]"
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