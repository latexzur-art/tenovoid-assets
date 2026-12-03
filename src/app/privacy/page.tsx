import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STORE_DATA } from "@/data/store";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for TenoVoid, Unity Asset Store publisher website and developer support portal.",
};

export default function PrivacyPage() {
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
                <Shield className="w-4 h-4" />
                <span>LEGAL // PRIVACY POLICY</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Privacy Policy
              </h1>
              <p className="text-xs font-mono text-neutral-500">
                LAST UPDATED: 2026 · {publisher.orgName.toUpperCase()}
              </p>
            </div>

            <div className="space-y-6 text-sm text-neutral-300 leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  1. Overview
                </h2>
                <p className="text-neutral-400">
                  This website serves as the official catalog, documentation,
                  and support portal for <strong>{publisher.name}</strong> Unity
                  Asset Store packages. We respect developer privacy and keep
                  data collection to a strict minimum.
                </p>
              </section>

              <section className="space-y-2 pt-4 border-t border-white/10">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  2. Information We Collect
                </h2>
                <p className="text-neutral-400">
                  This site does not require user accounts, does not use
                  third-party advertising cookies, and does not process payments
                  directly. All asset purchases and billing are processed
                  exclusively by the Unity Asset Store under Unity Technologies’
                  privacy policy.
                </p>
              </section>

              <section className="space-y-2 pt-4 border-t border-white/10">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  3. Support Communications
                </h2>
                <p className="text-neutral-400">
                  When you send a support email to{" "}
                  <a
                    href={`mailto:${publisher.supportEmail}`}
                    className="text-sky-400 hover:text-white font-mono transition-colors"
                  >
                    {publisher.supportEmail}
                  </a>
                  , your email address and any technical details you include
                  (such as Unity version or invoice number) are used solely to
                  respond to and resolve your support request. We never sell or
                  share contact details with third parties.
                </p>
              </section>

              <section className="space-y-2 pt-4 border-t border-white/10">
                <h2 className="text-base font-mono uppercase tracking-wider text-white">
                  4. Contact
                </h2>
                <p className="text-neutral-400">
                  For privacy inquiries or to request deletion of prior support
                  correspondence, email{" "}
                  <a
                    href={`mailto:${publisher.supportEmail}`}
                    className="text-sky-400 hover:text-white font-mono transition-colors"
                  >
                    {publisher.supportEmail}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
