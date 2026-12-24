import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CircleDot, LayoutGrid, Moon, RotateCcw, Sun } from "lucide-react";
import Pillars3DScene from "../components/three/Pillars3DScene";
import { PILLARS, PROGRAMMES } from "../data/missionData";

export default function PillarsPage() {
  const [selectedPillar, setSelectedPillar] = useState(PILLARS[0]);
  const [layout, setLayout] = useState("arc");
  const [stageTheme, setStageTheme] = useState("navy");

  const activeProgrammes = selectedPillar
    ? PROGRAMMES.filter((pr) => pr.pillarId === selectedPillar.id)
    : [];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a6a1f]">
            Interactive Exhibition Hall
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#0b1f3a] sm:text-5xl">
            The Eight Strategic Pillars
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setLayout("arc")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
              layout === "arc" ? "bg-[#0b1f3a] text-[#faf9f5]" : "border border-[#dfd9c9] bg-white text-[#334155]"
            }`}
          >
            <CircleDot className="h-3.5 w-3.5" /> Colonnade Arc
          </button>
          <button
            onClick={() => setLayout("grid")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
              layout === "grid" ? "bg-[#0b1f3a] text-[#faf9f5]" : "border border-[#dfd9c9] bg-white text-[#334155]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> 4×2 Grid
          </button>
          <button
            onClick={() => setStageTheme((t) => (t === "navy" ? "cream" : "navy"))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd9c9] bg-white px-4 py-2 text-xs font-semibold text-[#0b1f3a]"
          >
            {stageTheme === "navy" ? <Sun className="h-3.5 w-3.5 text-[#c59b38]" /> : <Moon className="h-3.5 w-3.5" />}
            {stageTheme === "navy" ? "Cream Stage" : "Navy Stage"}
          </button>
          <button
            onClick={() => setSelectedPillar(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Overview
          </button>
        </div>
      </div>

      {/* Quick Pillar Selector Chips */}
      <div className="mt-6 flex gap-2.5 overflow-x-auto pb-2 custom-scroll">
        {PILLARS.map((pillar) => {
          const active = selectedPillar?.id === pillar.id;
          return (
            <button
              key={pillar.id}
              onClick={() => setSelectedPillar(pillar)}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition ${
                active
                  ? "border-[#c59b38] bg-[#0b1f3a] text-[#faf9f5]"
                  : "border-[#dfd9c9] bg-white/80 text-[#334155] hover:border-[#0b1f3a]"
              }`}
            >
              {pillar.number} · {pillar.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Full-Height 3D Scene */}
      <div className="mt-5">
        <Pillars3DScene
          pillars={PILLARS}
          programmes={PROGRAMMES}
          selectedPillar={selectedPillar}
          onSelectPillar={setSelectedPillar}
          layout={layout}
          stageTheme={stageTheme}
          heightClass="h-[520px] md:h-[600px]"
        />
      </div>

      {/* Selected Pillar Focus Breakdown */}
      {selectedPillar && (
        <div className="mt-8 grid gap-8 rounded-3xl border border-[#dfd9c9] bg-white/80 p-7 md:grid-cols-12 md:p-9">
          <div className="md:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6a1f]">
              Selected Pillar · {selectedPillar.number}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#0b1f3a]">
              {selectedPillar.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {selectedPillar.summary}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#334155]">
              {selectedPillar.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: selectedPillar.accent }} />
                  {area}
                </li>
              ))}
            </ul>
            <Link
              to={`/pillars/${selectedPillar.slug}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0b1f3a] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#faf9f5]"
            >
              Open Pillar Page <ArrowRight className="h-3.5 w-3.5 text-[#e6cd86]" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
            {activeProgrammes.map((prog) => (
              <div
                key={prog.id}
                className="rounded-2xl border border-[#dfd9c9] bg-[#faf9f5] p-5 transition hover:border-[#c59b38]"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
                  <span className="text-[#8a6a1f]">{prog.code}</span>
                  <span className="rounded-full bg-[#0b1f3a]/8 px-2.5 py-0.5 text-[#0b1f3a]">{prog.mode}</span>
                </div>
                <h3 className="font-editorial mt-3 text-xl font-medium text-[#0b1f3a]">
                  {prog.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {prog.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}