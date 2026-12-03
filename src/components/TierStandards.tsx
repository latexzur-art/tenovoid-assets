import React from "react";
import { Layers, ShieldCheck, Cpu, Boxes, Sparkles } from "lucide-react";
import { STORE_DATA } from "@/data/store";

const QUALITY_STANDARDS = [
  {
    code: "STD // 01",
    title: "True Tiered Silhouettes",
    description:
      "Each material tier upgrades the actual 3D geometry—adding bindings, runes, bevels, and floating cores rather than reusing flat color swaps.",
    icon: Layers,
  },
  {
    code: "STD // 02",
    title: "Game-Ready Topology",
    description:
      "Clean low-poly flat-shaded facets with zero stray cameras, lights, or hidden helper meshes. Lightweight enough for mobile, WebGL, and VR.",
    icon: Cpu,
  },
  {
    code: "STD // 03",
    title: "Consistent Pivots & Scale",
    description:
      "Weapons and tools share clean grip/base origins with consistent forward/cutting axes so swapping gear tiers at runtime needs zero offset tweaks.",
    icon: Boxes,
  },
  {
    code: "STD // 04",
    title: "Unity Pipeline Ready",
    description:
      "Standard PBR material parameters designed for Built-in RP, URP, and HDRP with clear documentation and direct 24–48 hour publisher support.",
    icon: ShieldCheck,
  },
];

export default function TierStandards() {
  const { tierSystem, publisher } = STORE_DATA;

  return (
    <section
      id="standards"
      className="py-24 sm:py-32 bg-[#0a0b0e] border-b border-white/10 relative overflow-hidden"
    >
      {/* Distinctive Studio Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-studio-grid opacity-80"
        aria-hidden="true"
      />

      {/* Restrained Top Border Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Framed Architectural Header */}
        <div className="bg-[#111111] border border-sky-400/25 p-8 sm:p-12 relative">
          <span
            aria-hidden="true"
            className="absolute -top-2 -left-1.5 text-xs font-mono text-sky-400 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-1.5 text-xs font-mono text-sky-400 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -left-1.5 text-xs font-mono text-sky-400 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -right-1.5 text-xs font-mono text-sky-400 select-none"
          >
            +
          </span>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-sky-400">
              <span>02 //</span>
              <span>COHESIVE PROGRESSION ARCHITECTURE</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#080808] border border-white/10 text-[11px] font-mono text-slate-300">
              <Sparkles className="w-3 h-3 text-sky-400" />
              <span>PUBLISHED BY {publisher.nameUppercase} · {publisher.parentLabel.toUpperCase()}</span>
            </div>
          </div>

          <div className="max-w-3xl space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              The 7-Tier RPG Material Matrix
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Every TenoVoid weapon, axe, pickaxe, and ore vein follows the same
              seven-stage progression ladder—making it effortless to build
              crafting trees, mining tiers, and equipment upgrades in Unity.
            </p>
          </div>

          {/* 7-Tier Matrix Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {tierSystem.map((tier) => (
              <div
                key={tier.code}
                className="bg-[#080808] border border-white/10 hover:border-sky-400/40 transition-colors p-4 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">
                      {tier.code}
                    </span>
                    <span
                      className="w-3 h-3 border border-white/20"
                      style={{ backgroundColor: tier.color }}
                    />
                  </div>
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                    {tier.name}
                  </h3>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    {tier.materialStyle}
                  </p>
                </div>

                <span className="pt-3 border-t border-white/[0.08] text-[10px] font-mono text-sky-400/90 uppercase tracking-wider block">
                  {tier.gameplayRole}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Publisher Quality Guarantees */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {QUALITY_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="bg-[#111111] border border-white/10 hover:border-sky-400/35 transition-colors p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <span className="text-[11px] font-mono text-sky-400 uppercase tracking-widest">
                      {item.code}
                    </span>
                    <div className="w-8 h-8 bg-[#080808] border border-white/10 flex items-center justify-center text-sky-400">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
