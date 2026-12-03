import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PackDetailView from "@/components/PackDetailView";
import { STORE_DATA } from "@/data/store";

export function generateStaticParams() {
  return STORE_DATA.packs.map((pack) => ({ id: pack.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const pack = STORE_DATA.packs.find((p) => p.id === id);
  if (!pack) return { title: "Pack Not Found" };

  return {
    title: pack.title,
    description: pack.description,
    openGraph: {
      title: `${pack.title} — TenoVoid`,
      description: pack.description,
    },
  };
}

export default async function PackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pack = STORE_DATA.packs.find((p) => p.id === id);
  if (!pack) notFound();

  return (
    <>
      <Navbar />
      <PackDetailView pack={pack} />
      <Footer />
    </>
  );
}
