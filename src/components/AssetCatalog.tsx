"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  ExternalLink,
  CheckCircle2,
  Layers,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import {
  STORE_DATA,
  AssetCategory,
  PricingFilter,
  AssetPackItem,
} from "@/data/store";
import AssetDetailsModal from "./AssetDetailsModal";

function PackSchematicPreview({
  pack,
  onOpenDetails,
}: {
  pack: AssetPackItem;
  onOpenDetails: () => void;
}) {
  const tierColors =
    pack.modelShowcase.groups[0]?.models.map((m) => m.accentColor) || [];

  return (
    <button
      type="button"
      onClick={onOpenDetails}
      aria-label={`Inspect ${pack.title} in interactive 3D viewer`}
      className="w-full block focus:outline-none focus-visible:ring-1 focus-visible:ring-sky-400 text-left"
    >
      <div className="relative w-full h-52 bg-[#080808] border-b border-white/10 overflow-hidden flex flex-col justify-between p-4 select-none cursor-pointer group/preview">
        {/* Fine Architectural Grid Background */}
        <div
          className="absolute inset-0 bg-architectural-grid opacity-70"
          aria-hidden="true"
        />

        {/* Top Schematic Bar */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-sky-400/80 inline-block" />
            <span>{pack.code} // 3D ASSET PACK</span>
          </span>
          <span className="uppercase tracking-wider text-neutral-400">
            {pack.category}
          </span>
        </div>

        {/* Center Technical Wireframe Graphic */}
        <div className="relative z-10 my-auto flex items-center justify-center">
          <div className="w-full max-w-[290px] border border-white/15 group-hover/preview:border-sky-400/60 bg-[#111111]/90 p-3.5 flex items-center justify-between gap-3 transition-colors">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[9px] font-mono text-sky-400 uppercase block">
                UNITY READY // WEBGL 3D
              </span>
              <span className="text-xs font-mono text-white block truncate">
                {pack.title}
              </span>
              <span className="text-[9px] font-mono text-neutral-500 block truncate">
                {pack.modelShowcase.previewSpecLabel}
              </span>
              {tierColors.length > 0 && (
                <div className="flex items-center gap-1 pt-0.5">
                  {tierColors.map((hex, i) => (
                    <span
                      key={i}
                      className="w-2 h-2 border border-white/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              )}
            </div>
            <div className="w-11 h-11 shrink-0 border border-sky-400/40 bg-sky-400/5 flex items-center justify-center">
              <Box className="w-5 h-5 text-sky-400" />
            </div>
          </div>
        </div>

        {/* Bottom Schematic Metadata */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span>{pack.polycountRange}</span>
          <span className="text-sky-400/80 group-hover/preview:text-sky-300 transition-colors">
            CLICK FOR QUICK 3D VIEW
          </span>
        </div>
      </div>
    </button>
  );
}

export default function AssetCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<AssetCategory>("All");
  const [selectedPricing, setSelectedPricing] = useState<PricingFilter>("All");
  const [activePack, setActivePack] = useState<AssetPackItem | null>(null);

  const filteredPacks = STORE_DATA.packs.filter((pack) => {
    const matchesCat =
      selectedCategory === "All" || pack.category === selectedCategory;
    const matchesPrice =
      selectedPricing === "All" || pack.pricingType === selectedPricing;
    return matchesCat && matchesPrice;
  });

  const totalModels = STORE_DATA.packs.reduce(
    (sum, p) => sum + p.modelCount,
    0
  );

  return (
    <section
      id="catalog"
      className="py-24 sm:py-28 bg-[#0c0c0c] border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400 mb-3">
              <span>01 //</span>
              <span>INTERACTIVE 3D CATALOG</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Unity Asset Packs
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              Inspect every single model in real-time WebGL before downloading.
              All {totalModels} models share a unified low-poly style, scale,
              and 7-tier PBR material palette.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#111111] border border-white/10 text-xs font-mono text-neutral-300 shrink-0">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>{totalModels} INTERACTIVE GLB MODELS</span>
          </div>
        </div>

        {/* Category & Free/Paid Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter asset packs by category"
          >
            {STORE_DATA.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                    isActive
                      ? "bg-white text-[#080808] border-white font-semibold"
                      : "bg-[#111111] text-neutral-400 border-white/10 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mr-1">
              TIER:
            </span>
            {STORE_DATA.pricingFilters.map((priceOpt) => {
              const isActive = selectedPricing === priceOpt;
              return (
                <button
                  key={priceOpt}
                  type="button"
                  onClick={() => setSelectedPricing(priceOpt)}
                  className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                    isActive
                      ? "bg-sky-400/15 text-sky-300 border-sky-400/50 font-semibold"
                      : "bg-[#111111] text-neutral-400 border-white/10 hover:text-white"
                  }`}
                >
                  {priceOpt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Packs Grid */}
        {filteredPacks.length === 0 ? (
          <div className="mt-10 p-10 bg-[#111111] border border-white/10 text-center space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400">
              NO PACKS MATCH THIS FILTER COMBINATION
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedPricing("All");
              }}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#080808] hover:bg-white text-white hover:text-[#080808] border border-white/15 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPacks.map((pack) => (
              <article
                key={pack.id}
                className="group flex flex-col justify-between bg-[#111111] border border-white/10 hover:border-white/25 transition-colors"
              >
                <div>
                  <PackSchematicPreview
                    pack={pack}
                    onOpenDetails={() => setActivePack(pack)}
                  />

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    {/* Status, Price & Category Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border ${
                          pack.status === "Published"
                            ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/30"
                            : pack.status === "In Review"
                            ? "bg-amber-400/10 text-amber-300 border-amber-400/30"
                            : "bg-sky-400/10 text-sky-300 border-sky-400/30"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            pack.status === "Published"
                              ? "bg-emerald-400"
                              : pack.status === "In Review"
                              ? "bg-amber-400"
                              : "bg-sky-400"
                          }`}
                        />
                        {pack.status}
                      </span>

                      <span className="px-2.5 py-1 text-xs font-mono font-semibold bg-[#080808] text-white border border-white/15">
                        {pack.priceLabel}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <Link href={`/packs/${pack.id}`}>
                        <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                          {pack.title}
                        </h3>
                      </Link>
                      <p className="text-xs font-mono text-neutral-400 mt-1">
                        {pack.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {pack.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-1.5 pt-2 border-t border-white/[0.08]">
                      {pack.highlights.slice(0, 3).map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-neutral-400 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technical Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {pack.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider bg-[#080808] text-neutral-300 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 bg-[#0a0a0a] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActivePack(pack)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-wider bg-sky-400/15 hover:bg-sky-400 text-sky-300 hover:text-[#080808] border border-sky-400/40 font-semibold transition-colors"
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>Quick 3D</span>
                    </button>

                    <Link
                      href={`/packs/${pack.id}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider bg-[#111111] hover:bg-white text-neutral-200 hover:text-[#080808] border border-white/15 transition-colors"
                    >
                      <span>Pack Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {pack.assetStoreUrl ? (
                    <a
                      href={pack.assetStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider bg-white hover:bg-sky-400 text-[#080808] font-semibold transition-colors"
                    >
                      <span>Asset Store</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                      STORE PENDING
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Planned Complete Bundle Callout */}
        <div className="mt-10 bg-[#111111] border border-sky-400/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative">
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

          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UNIFIED SURVIVAL &amp; RPG BUNDLE</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Need Weapons, Tools &amp; Mining Nodes Together?
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Every TenoVoid pack shares exact material tiers, facet density,
              and real-world scale—letting you combine all 63 weapons &amp;
              tools (or all {totalModels} assets including Ore Veins) into a
              single consistent progression pipeline without art-style clash.
            </p>
          </div>

          <Link
            href="/support"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-sky-400 text-[#080808] text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
          >
            <span>Inquire About Bundle</span>
          </Link>
        </div>
      </div>

      {/* Quick 3D Modal */}
      <AssetDetailsModal
        pack={activePack}
        onClose={() => setActivePack(null)}
      />
    </section>
  );
}
