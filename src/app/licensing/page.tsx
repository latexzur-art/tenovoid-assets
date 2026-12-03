import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STORE_DATA } from "@/data/store";

export const metadata = {
  title: "EULA & Licensing",
  description:
    "Licensing terms and Unity Asset Store EULA overview for TenoVoid 3D game asset packs.",
};

export default function LicensingPage() {
  const { publisher } = STORE_DATA;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-28 pb-24 bg-[#080808] bg-architectural-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to TenoVoid Home</span>
          </Link>

          <div className="bg-[#111111] border border-white/10 p-8 sm:p-10 space-y-6 relative">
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

            <div className="pb-6 border-b border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400">
                <ShieldCheck className="w-4 h-4" />
                <span>LEGAL // UNITY ASSET STORE EULA</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Asset Licensing &amp; Usage Rights
              </h1>
              <p className="text-sm text-neutral-400">
                All TenoVoid asset packs distributed through the Unity Asset
                Store are governed by the official Unity Asset Store End User
                License Agreement (EULA).
              </p>
            </div>

            <div className="space-y-6 text-sm text-neutral-300 leading-relaxed">
              <section className="space-y-3">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  1. What You Can Do
                </h2>
                <ul className="space-y-2">
                  {[
                    "Use TenoVoid 3D models, materials, prefabs, and animations in commercial and non-commercial games or interactive applications.",
                    "Modify, retexture, kitbash, or adapt models to match your project's art direction.",
                    "Ship compiled games across PC, Console, Mobile, WebGL, and VR with zero royalties.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2 pt-4 border-t border-white/10">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  2. Restrictions
                </h2>
                <p className="text-neutral-400">
                  In accordance with the Unity Asset Store EULA, you may not
                  redistribute, resell, or sublicense the raw 3D asset files
                  (FBX, GLB, Blend, Prefabs, or Textures) as standalone asset
                  packs, stock models, or marketplace templates.
                </p>
              </section>

              <section className="space-y-2 pt-4 border-t border-white/10">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  3. Official Unity EULA &amp; Inquiries
                </h2>
                <p className="text-neutral-400">
                  For complete legal terms, refer directly to the Unity Asset
                  Store EULA. For custom studio licensing questions, contact{" "}
                  <a
                    href={`mailto:${publisher.supportEmail}`}
                    className="text-sky-400 hover:text-white font-mono transition-colors"
                  >
                    {publisher.supportEmail}
                  </a>
                  .
                </p>
                <div className="pt-2">
                  <a
                    href="https://unity.com/legal/as-terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#080808] hover:bg-white text-white hover:text-[#080808] border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <span>Read Official Unity Asset Store EULA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
