import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { MISSION_META } from "../data/missionData";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#d4b46a] bg-[#210409] text-[#efe9dd]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        {/* Column 1: Logo & Brand */}
        <div>
         

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4b46a]/90">
            {MISSION_META.subtitle}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#e6dfd2]/75">
            {MISSION_META.heroDescription}
          </p>
        </div>

        {/* Column 2: Quick Navigation */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
            Quick Navigation
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#e6dfd2]/85">
            <li>
              <Link to="/" className="transition-colors hover:text-[#d4b46a]">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/mission"
                className="transition-colors hover:text-[#d4b46a]"
              >
                The Mission
              </Link>
            </li>
            <li>
              <Link
                to="/pillars"
                className="transition-colors hover:text-[#d4b46a]"
              >
                Pillars and Programmes
              </Link>
            </li>
            <li>
              <Link
                to="/exporters"
                className="transition-colors hover:text-[#d4b46a]"
              >
                For Exporters
              </Link>
            </li>
            <li>
              <Link
                to="/documents"
                className="transition-colors hover:text-[#d4b46a]"
              >
                Documents
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Export Cell Details */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
            Export Cell
          </p>

          <div className="mt-4 space-y-4 text-sm">
            {/* Address */}
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4b46a]/90">
                <MapPin className="h-3.5 w-3.5" /> Address
              </p>
              <p className="mt-1 leading-relaxed text-[#e6dfd2]/85">
                M.P. Industrial Development Corporation, 21 Arera Hills, Bhopal
                462011
              </p>
            </div>

            {/* Contact Number */}
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4b46a]/90">
                <Phone className="h-3.5 w-3.5" /> Contact Number
              </p>
              <div className="mt-1 flex flex-col gap-1 text-[#e6dfd2]/85">
                <a
                  href="tel:+917552577145"
                  className="w-fit transition-colors hover:text-[#d4b46a]"
                >
                  +91-755-257-7145
                </a>
               
              </div>
            </div>

            {/* Email */}
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4b46a]/90">
                <Mail className="h-3.5 w-3.5" /> Email
              </p>
              <a
                href="mailto:export.investment@mpidc.co.in"
                className="mt-1 inline-block break-all text-[#e6dfd2]/85 transition-colors hover:text-[#d4b46a]"
              >
                export.investment@mpidc.co.in
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-[#cbbda4]/70">
        © {new Date().getFullYear()} Mission Export from Madhya Pradesh
      </div>
    </footer>
  );
}