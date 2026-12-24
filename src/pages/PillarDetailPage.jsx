import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SinglePillarHero3D } from "../components/three/Pillars3DScene";
import { PILLARS, PROGRAMMES } from "../data/missionData";

export default function PillarDetailPage() {
  const { slug } = useParams();
  const idx = PILLARS.findIndex((p) => p.slug === slug);
  const safeIdx = idx >= 0 ? idx : 0;
  const pillar = PILLARS[safeIdx];

  const prev = PILLARS[(safeIdx - 1 + PILLARS.length) % PILLARS.length];
  const next = PILLARS[(safeIdx + 1) % PILLARS.length];
  const linked = PROGRAMMES.filter((pr) => pr.pillarId === pillar.id);

  return (
    <div className="bg-[#faf7f2] text-[#1b0e10]">
      {/* Deep Wine Hero Banner */}
      <section className="hero-wine-bg relative border-b-[3px] border-[#d4b46a] py-12 text-white">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
          <Link
            to="/pillars"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4b46a] hover:text-[#f4da90]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Pillars and Programmes
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-sm border border-[#d4b46a]/55 bg-[#3a0b13] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f4da90]">
                Pillar {pillar.number} of 08
              </span>
              <h1 className="font-editorial mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl">
                {pillar.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#f2ece2]/88">
                {pillar.summary}
              </p>

              <div className="mt-7 space-y-3 border-t border-[#d4b46a]/25 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4b46a]">
                  Key Focus Areas
                </p>
                {pillar.focusAreas.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#f2ece2]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b46a]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SinglePillarHero3D pillar={pillar} />
            </div>
          </div>
        </div>
      </section>

      {/* Linked Programmes */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#721420]">
          Execution Tracks
        </p>
        <h2 className="font-editorial mt-1 text-3xl font-medium text-[#1b0e10]">
          Programmes Under Pillar {pillar.number}
        </h2>

        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {linked.map((prog) => (
            <div
              key={prog.id}
              className="pillar-card-3d border border-[#e6decd] border-t-2 border-t-[#721420] bg-white p-6"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
                <span className="text-[#721420]">{prog.code}</span>
                <span className="rounded-sm bg-[#f3ede1] px-2.5 py-0.5 text-[#5c4e50]">
                  {prog.status}
                </span>
              </div>
              <h3 className="font-editorial mt-3 text-2xl font-medium text-[#1b0e10]">
                {prog.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c4e50]">
                {prog.description}
              </p>
            </div>
          ))}
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#e6decd] pt-8 sm:flex-row">
          <Link
            to={`/pillars/${prev.slug}`}
            className="inline-flex items-center gap-3 border border-[#e6decd] bg-white px-5 py-4 transition hover:border-[#d4b46a]"
          >
            <ArrowLeft className="h-4 w-4 text-[#721420]" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#5c4e50]">
                Previous Pillar
              </p>
              <p className="font-editorial text-lg text-[#1b0e10]">
                {prev.number} · {prev.title}
              </p>
            </div>
          </Link>
          <Link
            to={`/pillars/${next.slug}`}
            className="inline-flex items-center justify-end gap-3 border border-[#e6decd] bg-white px-5 py-4 text-right transition hover:border-[#d4b46a]"
          >
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#5c4e50]">
                Next Pillar
              </p>
              <p className="font-editorial text-lg text-[#1b0e10]">
                {next.number} · {next.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#721420]" />
          </Link>
        </div>
      </section>
    </div>
  );
}