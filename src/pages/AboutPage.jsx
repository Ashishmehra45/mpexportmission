import { Link } from "react-router-dom";
import { Building2, Globe, ShieldCheck, Ship, TrendingUp, ArrowRight } from "lucide-react";
import { MISSION_META } from "../data/missionData";

const PRINCIPLES = [
  { icon: Building2, title: "Cluster-First Scale", text: "District-level manufacturing and ODOP strengths ko export-ready clusters me consolidate karna." },
  { icon: Ship, title: "Multi-Modal Corridors", text: "Central India position ka fayda uthate hue ICD rail-to-port connectivity tez karna." },
  { icon: Globe, title: "Diversified Markets", text: "FTA corridors aur global buyer networks ke zariye naye export destinations kholna." },
  { icon: ShieldCheck, title: "Transparent Governance", text: "Single-window tracking aur real-time dashboards se exporters ko predictability dena." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a6a1f]">
            About The Initiative
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-medium leading-tight text-[#0b1f3a] sm:text-5xl">
            From the Heart of India to Global Trade Routes
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#475569]">
            {MISSION_META.tagline} Is 3D showcase ko isi institutional clarity ke saath design kiya gaya hai — jisme #faf9f5 ivory warmth, brushed steel precision, aur 8 strategic pillars ka cohesive interactive map milta hai.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/pillars"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b1f3a] px-6 py-3 text-sm font-semibold text-[#faf9f5]"
            >
              Explore 3D Pillars <ArrowRight className="h-4 w-4 text-[#e6cd86]" />
            </Link>
            <Link
              to="/programmes"
              className="inline-flex items-center gap-2 rounded-full border border-[#dfd9c9] bg-white px-6 py-3 text-sm font-semibold text-[#0b1f3a]"
            >
              Browse Programmes
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-[#dfd9c9] bg-[#0b1f3a] p-8 text-[#faf9f5] lg:col-span-5">
          <TrendingUp className="h-8 w-8 text-[#e6cd86]" />
          <p className="font-editorial mt-5 text-2xl font-medium">
            Built for Fast Navigation & Exact Data Swaps
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
            Is portal ka saara content ek single config file <code>src/data/missionData.js</code> se drive hota hai. Official department numbers, scheme URLs, aur district stats update karte hi 3D scenes aur pages automatically sync ho jaate hain.
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-[#dfd9c9] bg-white/80 p-6">
            <Icon className="h-6 w-6 text-[#c59b38]" />
            <h3 className="font-editorial mt-4 text-xl font-medium text-[#0b1f3a]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}