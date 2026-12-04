import React from "react";
import { ProjectItem } from "@/data/portfolio";

export function ProjectPreviewBanner({
  previewType,
  gradient,
}: {
  previewType: ProjectItem["previewType"];
  gradient: string;
}) {
  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br ${gradient} border-b border-border-subtle p-4 flex items-center justify-center`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern bg-[size:24px_24px] opacity-30"
      />

      {previewType === "cricket-dls" && (
        <div className="relative z-10 w-full max-w-sm rounded-xl bg-[#0b1120]/95 border border-slate-700/80 p-3.5 shadow-xl text-slate-100 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2.5">
            <span className="text-sky-400 font-semibold">ODI · DLS PAR ENGINE</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
              NRR +1.42
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center mb-2.5">
            <div className="rounded-lg bg-slate-900/90 p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">OVERS</div>
              <div className="text-sm font-bold text-white">34.2 / 40</div>
            </div>
            <div className="rounded-lg bg-slate-900/90 p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">PAR SCORE</div>
              <div className="text-sm font-bold text-sky-400">214</div>
            </div>
            <div className="rounded-lg bg-slate-900/90 p-2 border border-slate-800">
              <div className="text-[10px] text-slate-400">RESOURCE</div>
              <div className="text-sm font-bold text-emerald-400">28.7%</div>
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full w-[72%] bg-gradient-to-r from-sky-400 to-indigo-400 rounded-full" />
          </div>
        </div>
      )}

      {previewType === "ai-ecommerce" && (
        <div className="relative z-10 w-full max-w-sm rounded-xl bg-[#0b1120]/95 border border-slate-700/80 p-3.5 shadow-xl text-slate-100 text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2.5">
            <span className="font-mono text-indigo-300 font-semibold">
              AI STOREFRONT · COSINE TOP-K
            </span>
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px]">
              0.94 sim
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-slate-900/90 p-2.5 border border-slate-800 space-y-1.5">
              <div className="h-8 rounded bg-gradient-to-r from-indigo-500/30 to-violet-500/30 border border-indigo-400/20" />
              <div className="font-semibold text-white truncate">
                Neural Audio Pro
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-emerald-400">$149</span>
                <span className="text-slate-400">Match 94%</span>
              </div>
            </div>
            <div className="rounded-lg bg-slate-900/90 p-2.5 border border-slate-800 space-y-1.5">
              <div className="h-8 rounded bg-gradient-to-r from-sky-500/30 to-fuchsia-500/30 border border-sky-400/20" />
              <div className="font-semibold text-white truncate">
                Studio DAC Mini
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-emerald-400">$89</span>
                <span className="text-slate-400">Match 89%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {previewType === "algo-studio" && (
        <div className="relative z-10 w-full max-w-sm rounded-xl bg-[#0b1120]/95 border border-slate-700/80 p-3.5 shadow-xl text-slate-100 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2.5">
            <span className="text-emerald-400 font-semibold">
              ALPHA-BETA PRUNING · IDDFS
            </span>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">
              -68% nodes
            </span>
          </div>
          <svg
            viewBox="0 0 280 86"
            className="w-full h-20"
            fill="none"
            aria-hidden="true"
          >
            <line x1="140" y1="16" x2="72" y2="44" stroke="#38bdf8" strokeWidth="1.6" />
            <line x1="140" y1="16" x2="208" y2="44" stroke="#38bdf8" strokeWidth="1.6" />
            <line x1="72" y1="44" x2="40" y2="72" stroke="#10b981" strokeWidth="1.6" />
            <line x1="72" y1="44" x2="104" y2="72" stroke="#10b981" strokeWidth="1.6" />
            <line x1="208" y1="44" x2="176" y2="72" stroke="#10b981" strokeWidth="1.6" />
            <line
              x1="208"
              y1="44"
              x2="240"
              y2="72"
              stroke="#f43f5e"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <circle cx="140" cy="16" r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="72" cy="44" r="8" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <circle cx="208" cy="44" r="8" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <circle cx="40" cy="72" r="7" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <circle cx="104" cy="72" r="7" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <circle cx="176" cy="72" r="7" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <circle cx="240" cy="72" r="7" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
            <text x="135" y="19" fill="#f8fafc" fontSize="9">
              α
            </text>
            <text x="236" y="75" fill="#fda4af" fontSize="9">
              ✕
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}
