"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Box,
  Images,
  ChevronLeft,
  ChevronRight,
  Cpu,
  CheckCircle2,
  ExternalLink,
  History,
  ChevronDown,
  ChevronUp,
  LifeBuoy,
  Layers,
} from "lucide-react";
import { AssetPackItem, STORE_DATA } from "@/data/store";
import ModelViewer3D from "./ModelViewer3D";

export default function PackDetailView({ pack }: { pack: AssetPackItem }) {
  const showcase = pack.modelShowcase;
  const defaultGroup =
    showcase.groups.find((g) => g.id === showcase.defaultGroupId) ||
    showcase.groups[0];
  const defaultModel =
    defaultGroup.models.find((m) => m.id === showcase.defaultModelId) ||
    defaultGroup.models[defaultGroup.models.length - 1];

  const [viewMode, setViewMode] = useState<"3d" | "gallery">("3d");
  const [selectedGroupId, setSelectedGroupId] = useState<string>(defaultGroup.id);
  const [selectedTier, setSelectedTier] = useState<string>(defaultModel.tier);
  const [galleryIndex, setGalleryIndex] = useState<number>(0);
  const [changelogOpen, setChangelogOpen] = useState<boolean>(true);

  const activeGroup =
    showcase.groups.find((g) => g.id === selectedGroupId) || showcase.groups[0];
  const activeModel =
    activeGroup.models.find((m) => m.tier === selectedTier) ||
    activeGroup.models[0];

  const slides = pack.gallery;
  const activeSlide = slides[galleryIndex] || slides[0];
  const otherPacks = STORE_DATA.packs.filter((p) => p.id !== pack.id);

  const handlePrevSlide = () =>
    setGalleryIndex((i) => (i - 1 + slides.length) % slides.length);
  const handleNextSlide = () =>
    setGalleryIndex((i) => (i + 1) % slides.length);

  return (
    <main className="flex-1 pt-24 pb-24 bg-[#080808] bg-architectural-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Asset Catalog</span>
          </Link>

          <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500">
            <span className="text-sky-400">{pack.code}</span>
            <span>//</span>
            <span className="uppercase">{pack.category}</span>
            <span>·</span>
            <span className="text-white">{pack.priceLabel}</span>
          </div>
        </div>

        {/* Title Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-sky-400/10 text-sky-300 border border-sky-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                {pack.status}
              </span>
              <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-[#111111] text-neutral-300 border border-white/10">
                {pack.modelCount} Models Included
              </span>
              <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-[#111111] text-neutral-300 border border-white/10">
                {pack.polycountRange}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {pack.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {pack.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {pack.assetStoreUrl ? (
              <a
                href={pack.assetStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-sky-400 text-[#080808] text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
              >
                <span>Buy on Unity Asset Store ({pack.priceLabel})</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-sky-300 border border-sky-400/35 text-xs font-mono uppercase tracking-widest">
                Unity Asset Store · {pack.priceLabel}
              </span>
            )}

            <Link
              href="/support"
              className="inline-flex items-center gap-2 px-4 py-3 bg-[#111111] hover:bg-white/[0.06] text-neutral-200 hover:text-white border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <LifeBuoy className="w-4 h-4 text-sky-400" />
              <span>Support</span>
            </Link>
          </div>
        </div>

        {/* Split Interactive Viewer / Gallery + Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: 3D Viewer & Image Gallery Carousel */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 overflow-hidden">
            {/* Mode Switcher Bar */}
            <div className="px-4 py-3 bg-[#0a0a0a] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode("3d")}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${
                    viewMode === "3d"
                      ? "bg-white text-[#080808] border-white font-semibold"
                      : "bg-[#111111] text-neutral-400 border-white/10 hover:text-white"
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Interactive 3D Viewer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("gallery")}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${
                    viewMode === "gallery"
                      ? "bg-white text-[#080808] border-white font-semibold"
                      : "bg-[#111111] text-neutral-400 border-white/10 hover:text-white"
                  }`}
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>Gallery ({slides.length})</span>
                </button>
              </div>

              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                {viewMode === "3d" ? "THREE.JS WEBGL · LIVE GLB" : "SCREENSHOT CAROUSEL"}
              </span>
            </div>

            {viewMode === "3d" ? (
              <>
                <div className="h-[380px] sm:h-[480px] w-full border-b border-white/10">
                  <ModelViewer3D
                    modelUrl={activeModel.path}
                    modelName={activeModel.name}
                    accentColor={activeModel.accentColor}
                  />
                </div>

                {/* Model Selectors */}
                <div className="p-5 space-y-4 bg-[#0b0b0d]">
                  {showcase.groups.length > 1 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                        <span>
                          {showcase.groupSelectorLabel || "Class"} (
                          {showcase.groups.length})
                        </span>
                        <span className="text-sky-400">{activeGroup.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {showcase.groups.map((group) => {
                          const isActive = group.id === activeGroup.id;
                          return (
                            <button
                              key={group.id}
                              type="button"
                              onClick={() => setSelectedGroupId(group.id)}
                              className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                                isActive
                                  ? "bg-white text-[#080808] border-white font-semibold"
                                  : "bg-[#111111] text-neutral-400 border-white/10 hover:border-white/25 hover:text-white"
                              }`}
                            >
                              {group.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                      <span>
                        {showcase.variantSelectorLabel || "Material Tier"} (
                        {activeGroup.models.length})
                      </span>
                      <span className="text-white">
                        {activeModel.tierCode} // {activeModel.tier}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.models.map((model) => {
                        const isSelected = model.tier === activeModel.tier;
                        return (
                          <button
                            key={model.id}
                            type="button"
                            onClick={() => setSelectedTier(model.tier)}
                            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono border transition-colors ${
                              isSelected
                                ? "bg-[#16181f] text-white border-sky-400/70"
                                : "bg-[#111111] text-neutral-400 border-white/10 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: model.accentColor }}
                            />
                            <span>{model.tier}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-[#080808]">
                <div className="relative h-[380px] sm:h-[480px] w-full border-b border-white/10 flex flex-col items-center justify-center p-6 overflow-hidden">
                  {activeSlide.src ? (
                    <Image
                      src={activeSlide.src}
                      alt={activeSlide.label}
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <div className="relative w-full h-full bg-[#0a0a0c] border border-white/10 flex flex-col justify-between p-6">
                      <div
                        className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                        <span className="text-sky-400">
                          SLIDE 0{galleryIndex + 1} / 0{slides.length}
                        </span>
                        <span>1920×1080 SCREENSHOT SLOT</span>
                      </div>

                      <div className="relative z-10 text-center space-y-3 max-w-md mx-auto">
                        <div className="w-12 h-12 mx-auto border border-sky-400/40 bg-sky-400/5 flex items-center justify-center">
                          <Images className="w-5 h-5 text-sky-400" />
                        </div>
                        <h3 className="text-base font-mono font-semibold text-white">
                          {activeSlide.label}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          {activeSlide.caption}
                        </p>
                        <p className="text-[10px] font-mono text-neutral-500 pt-1">
                          Drop render PNG into{" "}
                          <code className="text-sky-300">/public/images/</code>{" "}
                          and set <code className="text-sky-300">src</code> in{" "}
                          <code className="text-neutral-300">src/data/store.ts</code>.
                        </p>
                      </div>

                      <div className="relative z-10 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setViewMode("3d")}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider bg-sky-400/15 hover:bg-sky-400 text-sky-300 hover:text-[#080808] border border-sky-400/40 transition-colors"
                        >
                          <Box className="w-3.5 h-3.5" />
                          <span>Inspect Live 3D Mesh Instead</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Carousel Prev / Next */}
                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Previous screenshot"
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#080808]/90 border border-white/20 text-neutral-300 hover:text-white hover:border-sky-400 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Next screenshot"
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#080808]/90 border border-white/20 text-neutral-300 hover:text-white hover:border-sky-400 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Slide Selector Strip */}
                <div className="p-4 bg-[#0b0b0d] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-neutral-300">
                    {activeSlide.caption}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        className={`px-2.5 py-1 text-[10px] font-mono border transition-colors ${
                          idx === galleryIndex
                            ? "bg-white text-[#080808] border-white font-semibold"
                            : "bg-[#111111] text-neutral-400 border-white/10 hover:text-white"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Columns: Technical Specs, Pipelines, Highlights & Changelog */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111111] border border-white/10 p-6 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-sky-400">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Overview</span>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {showcase.detailsSummary}
                </p>
              </div>

              {/* Specs Table */}
              <div className="bg-[#080808] border border-white/10 divide-y divide-white/[0.08]">
                <div className="px-4 py-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-neutral-400 bg-[#0b0b0b]">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="w-3 h-3 text-sky-400" />
                    Technical Specifications
                  </span>
                  <span>{showcase.unityVersions.split(",")[0]}+</span>
                </div>
                {showcase.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-start justify-between gap-1 text-xs"
                  >
                    <span className="font-mono text-neutral-500 shrink-0">
                      {spec.label}
                    </span>
                    <span className="text-neutral-200 sm:text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Formats & Render Pipelines */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                    Included Formats
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {showcase.formats.map((fmt) => (
                      <span
                        key={fmt}
                        className="px-2 py-1 text-[10px] font-mono bg-[#080808] text-neutral-300 border border-white/10"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                    Render Pipelines
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {showcase.pipelines.map((rp) => (
                      <span
                        key={rp}
                        className="px-2 py-1 text-[10px] font-mono bg-[#080808] text-sky-300 border border-sky-400/25"
                      >
                        {rp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2 pt-3 border-t border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                  Pack Highlights
                </span>
                <ul className="space-y-1.5">
                  {pack.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-neutral-300 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Changelog Accordion */}
              <div className="border border-white/10 bg-[#080808]">
                <button
                  type="button"
                  onClick={() => setChangelogOpen((v) => !v)}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <History className="w-3.5 h-3.5 text-sky-400" />
                    <span>Version History (v{pack.changelog[0]?.version})</span>
                  </span>
                  {changelogOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-neutral-500" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                  )}
                </button>
                {changelogOpen && (
                  <div className="px-4 pb-3.5 pt-2 border-t border-white/[0.08] space-y-3">
                    {pack.changelog.map((entry) => (
                      <div key={entry.version} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-sky-400">v{entry.version}</span>
                          <span className="text-neutral-500">{entry.date}</span>
                        </div>
                        <ul className="space-y-1">
                          {entry.notes.map((note, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-neutral-400 flex items-start gap-2"
                            >
                              <span className="text-sky-400/70">›</span>
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Companion Packs Strip */}
        <div className="pt-8 border-t border-white/10 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 block">
            COMPANION PACKS // SAME 7-TIER MATERIAL SYSTEM
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherPacks.map((other) => (
              <Link
                key={other.id}
                href={`/packs/${other.id}`}
                className="group p-5 bg-[#111111] border border-white/10 hover:border-sky-400/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
                    <span>{other.code}</span>
                    <span className="text-sky-400">{other.priceLabel}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-sky-400 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs text-neutral-400">{other.subtitle}</p>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 group-hover:text-white">
                  Inspect {other.modelCount} Models →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
