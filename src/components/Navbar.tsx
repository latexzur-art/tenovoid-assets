"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ExternalLink, Terminal, Mail } from "lucide-react";
import { STORE_DATA } from "@/data/store";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { publisher, navigation } = STORE_DATA;
  const hasStoreUrl = publisher.unityPublisherUrl.startsWith("http");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (pathname !== "/") return;

      const sections = ["home", "catalog", "standards", "docs", "support"];
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isNavItemActive = (item: (typeof navigation)[number]) => {
    if (pathname === "/docs") return item.sectionId === "docs";
    if (pathname === "/support") return item.sectionId === "support";
    if (pathname.startsWith("/packs/")) return item.sectionId === "catalog";
    if (pathname === "/") return activeSection === item.sectionId;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-[#080808]/90 backdrop-blur-md border-b border-white/10"
          : "bg-[#080808]/70 backdrop-blur-sm border-b border-white/[0.06]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Monogram */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="TenoVoid — Home"
        >
          <span className="w-8 h-8 flex items-center justify-center bg-[#111111] border border-white/15 group-hover:border-sky-400/60 transition-colors text-xs font-mono font-semibold tracking-tighter text-white">
            {publisher.monogram}
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-mono tracking-[0.18em] text-white font-medium">
              {publisher.nameUppercase}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-neutral-500 group-hover:text-sky-400 transition-colors">
              UNITY ASSET PUBLISHER
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Primary Navigation"
        >
          {navigation.map((item) => {
            const isActive = isNavItemActive(item);
            const isCatalog = item.label === "Catalog";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 text-xs font-mono tracking-wider uppercase transition-colors ${
                  isActive
                    ? "text-white"
                    : isCatalog
                    ? "text-slate-300 hover:text-sky-400"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {isCatalog && (
                  <span className="inline-block w-1.5 h-1.5 bg-sky-400 mr-1.5 align-middle" />
                )}
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[1px] bg-sky-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Links */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/support"
            aria-label="Customer Support"
            title="Developer Support"
            className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] border border-transparent hover:border-white/10 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </Link>

          {hasStoreUrl ? (
            <a
              href={publisher.unityPublisherUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider bg-white hover:bg-sky-400 text-[#080808] font-semibold transition-colors"
            >
              <span>Asset Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              href="/#catalog"
              className="ml-1 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider bg-[#111111] hover:bg-white text-white hover:text-[#080808] border border-white/15 transition-colors"
            >
              Browse Packs
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-300 hover:text-white border border-white/10 bg-[#111111]"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080808] border-b border-white/15 px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-sky-400" />
              TENOVOID // NAVIGATION
            </span>
            <span className="text-[10px] font-mono text-neutral-600">01010100</span>
          </div>
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navigation.map((item, idx) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 text-xs font-mono uppercase tracking-wider border-l-2 transition-colors ${
                    isActive
                      ? "border-sky-400 bg-white/[0.04] text-white"
                      : "border-transparent text-neutral-400 hover:text-white hover:bg-white/[0.02]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-neutral-600">0{idx + 1}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <Link
              href="/licensing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-xs font-mono text-neutral-300 hover:text-white bg-[#111111] border border-white/10"
            >
              EULA &amp; Licensing
            </Link>
            <Link
              href="/support"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-white text-[#080808] font-medium"
            >
              Get Support
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
