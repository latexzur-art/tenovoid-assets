"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  LifeBuoy,
  Box,
  Layers,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { STORE_DATA } from "@/data/store";

const BINARY_COLUMNS = [
  "01010100 01000101 01001110 01001111 01010110",
  "01001111 01001001 01000100 00100000 01000001",
  "01010011 01010011 01000101 01010100 01010011",
  "01010101 01001110 01001001 01010100 01011001",
];

export default function Hero() {
  const { publisher, packs, developerPillars } = STORE_DATA;
  const totalModels = packs.reduce((sum, p) => sum + p.modelCount, 0);
  const hasStoreUrl = publisher.unityPublisherUrl.startsWith("http");

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-between border-b border-white/10 overflow-hidden bg-[#080808]"
    >
      {/* Subtle Architectural Technical Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-80"
        aria-hidden="true"
      />

      {/* Restrained radial vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,0.055),transparent_65%)]"
        aria-hidden="true"
      />

      {/* Subtle animated scanline / technical horizon */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.15, y: "15%" }}
        animate={{ opacity: [0.1, 0.25, 0.1], y: ["15%", "82%", "15%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/30 to-transparent"
      />

      {/* Subtle Binary Watermark Details */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex flex-col gap-1.5 absolute top-28 right-8 text-[10px] font-mono text-white/[0.07] select-none tracking-widest text-right"
      >
        {BINARY_COLUMNS.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
        <span className="text-sky-400/20 mt-1">
          PUB.ID // TENOVOID // UNITY ASSET STORE
        </span>
      </div>

      {/* Top Technical Coordinate Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.07] text-[11px] font-mono text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="text-sky-400">00 //</span>
            <span className="uppercase tracking-widest text-neutral-400">
              UNITY ASSET STORE PUBLISHER INDEX
            </span>
          </div>
          <span className="uppercase tracking-widest text-neutral-600 hidden sm:inline">
            URP · BUILT-IN RP · HDRP COMPATIBLE
          </span>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-8">
            {/* Publisher Status Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#111111] border border-white/10"
            >
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="text-xs font-mono tracking-wide text-neutral-300">
                {publisher.statusLabel}
              </span>
            </motion.div>

            {/* Primary Identity Heading */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
                {publisher.nameUppercase}
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light text-slate-300 tracking-wide">
                {publisher.headline}
              </p>
            </motion.div>

            {/* Tagline Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="border-l-2 border-sky-400/70 pl-4 sm:pl-6 py-1 max-w-2xl"
            >
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
                &ldquo;{publisher.tagline}&rdquo;
              </p>
            </motion.blockquote>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#catalog"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-white text-[#080808] hover:bg-sky-400 hover:text-[#080808] text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
              >
                <span>Explore 3D Asset Catalog</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {hasStoreUrl ? (
                <a
                  href={publisher.unityPublisherUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#111111] hover:bg-white/[0.06] text-white border border-white/15 hover:border-sky-400/50 text-xs font-mono uppercase tracking-widest transition-colors"
                >
                  <Box className="w-4 h-4 text-sky-400" />
                  <span>Unity Asset Store</span>
                </a>
              ) : (
                <a
                  href="#docs"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#111111] hover:bg-white/[0.06] text-white border border-white/15 hover:border-white/35 text-xs font-mono uppercase tracking-widest transition-colors"
                >
                  <Box className="w-4 h-4 text-sky-400" />
                  <span>Unity Setup Docs</span>
                </a>
              )}

              <a
                href="#support"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#0c0c0c] hover:bg-white/[0.05] text-neutral-300 hover:text-white border border-white/10 hover:border-white/25 text-xs font-mono uppercase tracking-widest transition-colors"
              >
                <LifeBuoy className="w-4 h-4 text-sky-400" />
                <span>Support</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Architectural Publisher Blueprint Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="lg:col-span-4"
          >
            <div className="bg-[#111111] border border-white/10 p-6 relative">
              {/* Corner technical crosshairs */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -left-1.5 text-[10px] font-mono text-sky-400/60 select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 text-[10px] font-mono text-sky-400/60 select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -left-1.5 text-[10px] font-mono text-sky-400/60 select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 text-[10px] font-mono text-sky-400/60 select-none"
              >
                +
              </span>

              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                  PUBLISHER // SPECIFICATION
                </span>
                <span className="text-[10px] font-mono text-neutral-500">
                  REV 1.0
                </span>
              </div>

              <dl className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Box className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-mono uppercase text-[10px] tracking-wider text-neutral-500">
                      Catalog Library
                    </dt>
                    <dd className="text-neutral-200 font-medium mt-0.5">
                      {totalModels} Game-Ready 3D Models
                    </dd>
                    <dd className="text-neutral-400 text-[11px]">
                      {packs.length} Cohesive Packs · Interactive WebGL Previews
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Layers className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-mono uppercase text-[10px] tracking-wider text-neutral-500">
                      Progression Architecture
                    </dt>
                    <dd className="text-neutral-200 font-medium mt-0.5">
                      7-Tier RPG Material System
                    </dd>
                    <dd className="text-neutral-400 text-[11px]">
                      Wood → Stone → Bronze → Iron → Titanium → Mythril → Aetherium
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-mono uppercase text-[10px] tracking-wider text-neutral-500">
                      Unity Compatibility
                    </dt>
                    <dd className="text-neutral-200 font-medium mt-0.5">
                      Built-in RP · URP · HDRP
                    </dd>
                    <dd className="text-neutral-400 text-[11px]">
                      Unity 2021.3 LTS, 2022.3 LTS &amp; Unity 6+
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-mono uppercase text-[10px] tracking-wider text-neutral-500">
                      Support &amp; Licensing
                    </dt>
                    <dd className="text-white font-mono tracking-wider font-semibold mt-0.5">
                      Unity Standard EULA
                    </dd>
                    <dd className="text-neutral-400 text-[11px]">
                      Direct response within {publisher.responseSla}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {["Low-Poly PBR", "FBX / Prefabs", "Mobile & VR Ready"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider bg-[#080808] text-neutral-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Unity Developer Pillars Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-white/10 pt-6 gap-4">
          {developerPillars.map((item, index) => (
            <div key={item} className="flex items-center gap-2.5">
              <span className="text-[10px] font-mono text-sky-400/80">
                0{index + 1}
              </span>
              <span className="text-xs font-mono text-neutral-400 truncate">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
