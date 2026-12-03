"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Layers,
  Cpu,
  CheckCircle2,
  ExternalLink,
  History,
  ChevronDown,
  ChevronUp,
  LifeBuoy,
} from "lucide-react";
import { AssetPackItem } from "@/data/store";
import ModelViewer3D from "./ModelViewer3D";

interface AssetDetailsModalProps {
  pack: AssetPackItem | null;
  onClose: () => void;
}

export default function AssetDetailsModal({
  pack,
  onClose,
}: AssetDetailsModalProps) {
  const showcase = pack?.modelShowcase;

  const [selectedGroupId, setSelectedGroupId] = useState<string>("");
  const [selectedTier, setSelectedTier] = useState<string>("Aetherium");
  const [changelogOpen, setChangelogOpen] = useState(false);

  useEffect(() => {
    if (!showcase) return;
    setSelectedGroupId(showcase.defaultGroupId || showcase.groups[0]?.id || "");
    const defaultGroup =
      showcase.groups.find((g) => g.id === showcase.defaultGroupId) ||
      showcase.groups[0];
    const defaultModel =
      defaultGroup?.models.find((m) => m.id === showcase.defaultModelId) ||
      defaultGroup?.models[defaultGroup.models.length - 1];
    if (defaultModel) {
      setSelectedTier(defaultModel.tier);
    }
    setChangelogOpen(false);
  }, [pack?.id, showcase]);

  useEffect(() => {
    if (!pack) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [pack, onClose]);

  if (!pack || !showcase) return null;

  const activeGroup =
    showcase.groups.find((g) => g.id === selectedGroupId) ||
    showcase.groups[0];

  const activeModel =
    activeGroup.models.find((m) => m.tier === selectedTier) ||
    activeGroup.models[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-[#0d0d0f] border border-white/15 shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 py-4 bg-[#080808] border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-sky-400">
              <span>{pack.code} // UNITY 3D ASSET INSPECTOR</span>
              <span className="text-neutral-600">·</span>
              <span className="text-neutral-400">
                {showcase.totalAssets} MODELS INCLUDED
              </span>
              <span className="text-neutral-600">·</span>
              <span className="text-white">{pack.priceLabel}</span>
            </div>
            <h3
              id="asset-modal-title"
              className="text-lg sm:text-xl font-bold text-white mt-0.5 truncate"
            >
              {pack.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close 3D asset details modal"
            className="p-2 bg-[#111111] hover:bg-white text-neutral-300 hover:text-[#080808] border border-white/15 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: Split Viewport + Unity Specs */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Side: Interactive 3D Viewport + Selectors */}
          <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10 bg-[#080808]">
            <div className="h-[340px] sm:h-[430px] lg:h-[460px] w-full border-b border-white/10">
              <ModelViewer3D
                modelUrl={activeModel.path}
                modelName={activeModel.name}
                accentColor={activeModel.accentColor}
              />
            </div>

            {/* Interactive Asset Switcher Controls */}
            <div className="p-4 sm:p-5 space-y-4 bg-[#0b0b0d]">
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

              {/* Variant Selector */}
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
          </div>

          {/* Right Side: Unity Store Overview, Specs & Actions */}
          <div className="lg:col-span-5 p-5 sm:p-6 space-y-6 bg-[#111111]">
            {/* Action CTA Banner */}
            <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-white/10">
              {pack.assetStoreUrl ? (
                <a
                  href={pack.assetStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-sky-400 text-[#080808] text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Buy on Unity Asset Store ({pack.priceLabel})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <div className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#080808] text-sky-300 border border-sky-400/35 text-xs font-mono uppercase tracking-wider">
                  <span>{pack.status} · Target {pack.priceLabel}</span>
                </div>
              )}

              <a
                href="#support"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#080808] hover:bg-white/[0.06] text-neutral-300 hover:text-white border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <LifeBuoy className="w-3.5 h-3.5 text-sky-400" />
                <span>Support</span>
              </a>
            </div>

            {/* Pack Overview */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-sky-400">
                <Layers className="w-3.5 h-3.5" />
                <span>Asset Pack Overview</span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {showcase.detailsSummary}
              </p>
            </div>

            {/* Technical Specs List */}
            <div className="bg-[#080808] border border-white/10 divide-y divide-white/[0.08]">
              <div className="px-4 py-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-neutral-400 bg-[#0b0b0b]">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3 h-3 text-sky-400" />
                  Unity Technical Specs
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

            {/* Render Pipelines & Formats */}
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

            {/* Pack Highlights */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                Included Highlights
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

            {/* Version Changelog Accordion */}
            <div className="border border-white/10 bg-[#080808]">
              <button
                type="button"
                onClick={() => setChangelogOpen((v) => !v)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-300 hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  <History className="w-3.5 h-3.5 text-sky-400" />
                  <span>Version History ({pack.changelog[0]?.version})</span>
                </span>
                {changelogOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-neutral-500" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                )}
              </button>

              {changelogOpen && (
                <div className="px-4 pb-3 pt-1 border-t border-white/[0.08] space-y-3">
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
    </div>
  );
}
