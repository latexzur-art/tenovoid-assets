"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Sliders,
  Box,
  Sparkles,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Terminal,
  CheckCircle2,
  Search,
} from "lucide-react";
import { STORE_DATA } from "@/data/store";

type DocTabId = "pipelines" | "prefabs" | "animations" | "faq";

const DOC_TABS: {
  id: DocTabId;
  code: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "pipelines", code: "01", label: "Render Pipelines", icon: Sliders },
  { id: "prefabs", code: "02", label: "Prefabs & Pivots", icon: Box },
  { id: "animations", code: "03", label: "Animations & PBR", icon: Sparkles },
  { id: "faq", code: "04", label: "FAQ & Licensing", icon: HelpCircle },
];

export default function UnityDocs() {
  const [activeTab, setActiveTab] = useState<DocTabId>("pipelines");
  const [openFaqId, setOpenFaqId] = useState<string>(STORE_DATA.faq[0].id);
  const [faqQuery, setFaqQuery] = useState<string>("");

  const filteredFaq = STORE_DATA.faq.filter((item) => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

  return (
    <section
      id="docs"
      className="py-24 sm:py-28 bg-[#0c0c0c] border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400 mb-3">
              <span>03 //</span>
              <span>DEVELOPER DOCUMENTATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Unity Integration Guide
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              Quick-start setup instructions for Built-in RP, URP, and HDRP,
              plus prefab hierarchy conventions, animation notes, and licensing
              FAQ.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#111111] border border-white/10 text-xs font-mono text-neutral-300 shrink-0">
            <BookOpen className="w-3.5 h-3.5 text-sky-400" />
            <span>UNITY 2021.3 LTS · 2022.3 LTS · UNITY 6</span>
          </div>
        </div>

        {/* Documentation Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Tab Navigation */}
          <div className="lg:col-span-4 space-y-2">
            {DOC_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left p-4 border transition-colors flex items-center justify-between gap-3 ${
                    isActive
                      ? "bg-[#111111] border-sky-400/60 text-white"
                      : "bg-[#080808] border-white/10 text-neutral-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 border flex items-center justify-center ${
                        isActive
                          ? "bg-sky-400/10 border-sky-400/40 text-sky-400"
                          : "bg-[#111111] border-white/10 text-neutral-500"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-sky-400/80 block">
                        DOC // {tab.code}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                        {tab.label}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-600">→</span>
                </button>
              );
            })}

            {/* Folder Structure Quick Reference */}
            <div className="mt-4 p-5 bg-[#080808] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-sky-400">
                <Terminal className="w-3.5 h-3.5" />
                <span>PACKAGE FOLDER LAYOUT</span>
              </div>
              <pre className="text-[11px] font-mono text-neutral-400 leading-relaxed overflow-x-auto">
{`Assets/TenoVoid/<PackName>/
├── Demo/           (Showcase Scene)
├── Materials/      (PBR Materials)
├── Models/         (FBX Meshes)
├── Prefabs/        (Ready Prefabs)
├── Textures/       (Baked PBR Maps)
└── README.txt`}
              </pre>
            </div>
          </div>

          {/* Right: Active Documentation Panel */}
          <div className="lg:col-span-8 bg-[#111111] border border-white/10 p-6 sm:p-8">
            {activeTab === "pipelines" && (
              <div id="docs-urp" className="space-y-6">
                <div className="pb-4 border-b border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                    DOC // 01 · RENDER PIPELINE SETUP
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Built-in RP, URP &amp; HDRP Configuration
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                        Universal Render Pipeline (URP) — Recommended
                      </span>
                      <span className="px-2 py-0.5 text-[10px] font-mono bg-sky-400/15 text-sky-300 border border-sky-400/30">
                        URP 12+ / UNITY 6
                      </span>
                    </div>
                    <ol className="text-xs sm:text-sm text-neutral-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                      <li>Import the package via Unity Package Manager (My Assets).</li>
                      <li>
                        If a URP material `.unitypackage` is included in{" "}
                        <code className="font-mono text-sky-300">
                          Pipelines/URP_Materials.unitypackage
                        </code>
                        , double-click it to import URP Lit materials.
                      </li>
                      <li>
                        Alternatively, open{" "}
                        <code className="font-mono text-sky-300">
                          Window → Rendering → Render Pipeline Converter
                        </code>{" "}
                        and run <strong>Material Upgrade</strong> on the TenoVoid Materials folder.
                      </li>
                    </ol>
                  </div>

                  <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold block">
                      Built-in Render Pipeline &amp; HDRP
                    </span>
                    <ul className="text-xs sm:text-sm text-neutral-300 space-y-1.5 leading-relaxed">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-1" />
                        <span>
                          <strong>Built-in RP:</strong> Uses Unity’s Standard shader out of the box—just drag prefabs from <code className="font-mono text-neutral-200">Prefabs/</code> into your scene.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-1" />
                        <span>
                          <strong>HDRP:</strong> Run Unity’s HDRP Material Upgrader (<code className="font-mono text-neutral-200">Edit → Rendering → Materials → Convert Selected Built-in Materials to HDRP</code>). Enable Post-Processing Bloom for Mythril &amp; Aetherium emissive glow.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "prefabs" && (
              <div id="docs-prefabs" className="space-y-6">
                <div className="pb-4 border-b border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                    DOC // 02 · SCENE &amp; SOCKET CONVENTIONS
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Prefab Hierarchy, Pivots &amp; Scale
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                    <span className="text-xs font-mono uppercase text-sky-400 block">
                      Weapons &amp; Tools Pivots
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      Every sword, dagger, spear, pickaxe, and axe is authored
                      with a clean origin at the grip/pommel base and zero
                      unapplied rotation—making hand-socket attachment and
                      runtime tier swapping plug-and-play.
                    </p>
                  </div>

                  <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                    <span className="text-xs font-mono uppercase text-sky-400 block">
                      Ore Vein Node Swapping
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      All 3 depletion stages (Full 100%, Medium 50%, Low 20%)
                      share identical ground-level pivots and footprint bounds,
                      allowing instant mesh or prefab swapping when players mine
                      a node.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                  <span className="text-xs font-mono uppercase text-neutral-400 block">
                    Scale &amp; Naming Standard
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    All assets follow Unity’s <strong>1 unit = 1 meter</strong>{" "}
                    convention with consistent tier prefixes (
                    <code className="font-mono text-sky-300">01_Wood_</code>{" "}
                    through{" "}
                    <code className="font-mono text-sky-300">07_Aetherium_</code>
                    ) so Addressables, ScriptableObjects, and automated item
                    tables can load tiers predictably.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "animations" && (
              <div id="docs-animations" className="space-y-6">
                <div className="pb-4 border-b border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                    DOC // 03 · MATERIALS &amp; ANIMATION
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    PBR Shading &amp; Tier 7 Aetherium Animations
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                    <span className="text-xs font-mono uppercase text-sky-400 block">
                      Flat-Shaded Low-Poly PBR
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      Models use crisp hard-edged normals for stylized
                      low-poly facets combined with physically-based Metallic
                      and Roughness values—giving Wood and Stone a matte tactile
                      finish while Bronze, Iron, Titanium, and Celestial Gold
                      catch directional and environment reflections cleanly.
                    </p>
                  </div>

                  <div className="p-4 bg-[#080808] border border-white/10 space-y-2">
                    <span className="text-xs font-mono uppercase text-sky-400 block">
                      Tier 7 Aetherium Floating Core Animation
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      Tier 7 Aetherium weapons include looping idle transform
                      animation clips for their floating energy cores and outer
                      halo rings. Attach an{" "}
                      <code className="font-mono text-sky-300">Animator</code>{" "}
                      controller or play the clip directly on loop for an
                      instant mythic centerpiece effect. Pair with URP/HDRP
                      Bloom (Threshold ~1.0) for best visual results.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "faq" && (
              <div id="docs-faq" className="space-y-4">
                <div className="pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                      DOC // 04 · FREQUENTLY ASKED QUESTIONS
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">
                      Licensing, Pipelines &amp; Support FAQ
                    </h3>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={faqQuery}
                      onChange={(e) => setFaqQuery(e.target.value)}
                      placeholder="Search FAQ..."
                      aria-label="Search frequently asked questions"
                      className="w-full pl-9 pr-3 py-2 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs font-mono text-white placeholder:text-neutral-600"
                    />
                  </div>
                </div>

                {filteredFaq.length === 0 ? (
                  <div className="p-6 bg-[#080808] border border-white/10 text-xs font-mono text-neutral-400 text-center">
                    No FAQ entries match &ldquo;{faqQuery}&rdquo;.
                  </div>
                ) : (
                  <div className="divide-y divide-white/10 border border-white/10 bg-[#080808]">
                    {filteredFaq.map((item) => {
                      const isOpen = openFaqId === item.id;
                      return (
                        <div key={item.id}>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenFaqId(isOpen ? "" : item.id)
                            }
                            className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                          >
                            <span className="text-xs sm:text-sm font-medium text-white">
                              {item.question}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-sky-400 shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
