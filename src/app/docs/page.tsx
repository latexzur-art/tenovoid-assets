import React from "react";
import Navbar from "@/components/Navbar";
import UnityDocs from "@/components/UnityDocs";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Unity Setup Documentation & FAQ",
  description:
    "Step-by-step Unity setup guides for Built-in RP, URP, and HDRP, prefab conventions, animations, and EULA FAQ for TenoVoid 3D asset packs.",
};

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-12">
        <UnityDocs />
      </main>
      <Footer />
    </>
  );
}
