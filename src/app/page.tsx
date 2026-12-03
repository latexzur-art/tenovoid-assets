import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AssetCatalog from "@/components/AssetCatalog";
import TierStandards from "@/components/TierStandards";
import UnityDocs from "@/components/UnityDocs";
import Support from "@/components/Support";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AssetCatalog />
        <TierStandards />
        <UnityDocs />
        <Support />
      </main>
      <Footer />
    </>
  );
}
