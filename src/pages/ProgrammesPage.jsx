import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import ProgrammesConstellation3D from "../components/three/ProgrammesConstellation3D";
import { PILLARS, PROGRAMMES } from "../data/missionData";

export default function ProgrammesPage() {
  const [activePillarId, setActivePillarId] = useState(null);
  const [selectedProgId, setSelectedProgId] = useState(null);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return PROGRAMMES.filter((pr) => {
      const matchesPillar = !activePillarId || pr.pillarId === activePillarId;
      const q = query.trim().toLowerCase();
      const matchesText =
        !q || pr.title.toLowerCase().includes(q) || pr.description.toLowerCase().includes(q) || pr.mode.toLowerCase().includes(q);
      return matchesPillar && matchesText;
    });
  }, [activePillarId, query]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a6a1f]">
            Connected Ecosystem
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#0b1f3a] sm:text-5xl">
            17 Export Programmes
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#475569]">
            Har programme node apni parent pillar cube se 3D me connected hai. Filter select kar ya directly sphere pe click karke highlight kar le.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programmes..."
            className="w-full rounded-full border border-[#dfd9c9] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0b1f3a] outline-none focus:border-[#c59b38]"
          />
        </div>
      </div>

      {/* 3D Constellation Map */}
      <div className="mt-8">
        <ProgrammesConstellation3D
          pillars={PILLARS}
          programmes={PROGRAMMES}
          activePillarId={activePillarId}
          selectedProgId={selectedProgId}
          onSelectProg={(prog) => {
            setSelectedProgId(prog.id);
            setActivePillarId(prog.pillarId);
          }}
        />
      </div>

      {/* Pillar Filter Bar */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setActivePillarId(null);
            setSelectedProgId(null);
          }}
          className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
            !activePillarId ? "border-[#0b1f3a] bg-[#0b1f3a] text-[#faf9f5]" : "border-[#dfd9c9] bg-white text-[#334155]"
          }`}
        >
          All (17)
        </button>
        {PILLARS.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePillarId(p.id)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              activePillarId === p.id ? "border-[#c59b38] bg-[#0b1f3a] text-[#faf9f5]" : "border-[#dfd9c9] bg-white text-[#334155]"
            }`}
          >
            {p.number} {p.shortTitle}
          </button>
        ))}
      </div>

      {/* Card Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((prog) => {
          const parent = PILLARS.find((p) => p.id === prog.pillarId);
          const highlighted = selectedProgId === prog.id;
          return (
            <div
              key={prog.id}
              onClick={() => setSelectedProgId(prog.id)}
              className={`cursor-pointer rounded-2xl border p-6 transition ${
                highlighted
                  ? "border-[#c59b38] bg-[#f4efe0] shadow-md"
                  : "border-[#dfd9c9] bg-white/80 hover:border-[#0b1f3a]/40"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
                <span className="text-[#8a6a1f]">{prog.code}</span>
                <span className="rounded-full bg-[#0b1f3a]/8 px-2.5 py-0.5 text-[#0b1f3a]">
                  {prog.mode}
                </span>
              </div>
              <h3 className="font-editorial mt-3 text-xl font-medium text-[#0b1f3a]">
                {prog.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {prog.description}
              </p>
              {parent && (
                <Link
                  to={`/pillars/${parent.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b1f3a] hover:text-[#8a6a1f]"
                >
                  Pillar {parent.number}: {parent.shortTitle} <ArrowRight className="h-3.5 w-3.5 text-[#c59b38]" />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}