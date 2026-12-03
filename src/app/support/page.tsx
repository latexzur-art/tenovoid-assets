import React from "react";
import Navbar from "@/components/Navbar";
import Support from "@/components/Support";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Developer Support & Contact",
  description:
    "Contact TenoVoid for Unity Asset Store technical support, URP/HDRP setup help, bug reports, or licensing inquiries.",
};

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-12">
        <Support />
      </main>
      <Footer />
    </>
  );
}
