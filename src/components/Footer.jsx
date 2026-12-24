import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { MISSION_META } from "../data/missionData";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#d4b46a] bg-[#210409] text-[#efe9dd]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-editorial text-2xl font-medium text-white">
            {MISSION_META.brandMain}{" "}
            <span className="text-[#d4b46a]">{MISSION_META.brandHighlight}</span>
          </p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4b46a]/90">
            {MISSION_META.subtitle}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#e6dfd2]/75">
            {MISSION_META.heroDescription}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
            Quick Navigation
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#e6dfd2]/85">
            <li><Link to="/" className="hover:text-[#d4b46a]">Home</Link></li>
            <li><Link to="/mission" className="hover:text-[#d4b46a]">The Mission</Link></li>
            <li><Link to="/pillars" className="hover:text-[#d4b46a]">Pillars and Programmes</Link></li>
            <li><Link to="/exporters" className="hover:text-[#d4b46a]">For Exporters</Link></li>
            <li><Link to="/documents" className="hover:text-[#d4b46a]">Documents</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
            Export Cell
          </p>
          <p className="mt-4 text-sm text-[#e6dfd2]/85">{MISSION_META.address}</p>
          <p className="mt-1 text-sm text-[#e6dfd2]/75">{MISSION_META.email}</p>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#d4b46a] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1b0e10] transition hover:bg-[#c6a352]"
          >
            {MISSION_META.contactCta} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-[#cbbda4]/70">
        © {new Date().getFullYear()} Mission Export from Madhya Pradesh · Update official data in{" "}
        <code>src/data/missionData.js</code>
      </div>
    </footer>
  );
}