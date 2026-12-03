import React from "react";
import Link from "next/link";
import { Mail, ArrowUp, ExternalLink, FileText, Shield } from "lucide-react";
import { STORE_DATA } from "@/data/store";

export default function Footer() {
  const { publisher, navigation } = STORE_DATA;
  const hasStoreUrl = publisher.unityPublisherUrl.startsWith("http");

  return (
    <footer className="bg-[#080808] text-neutral-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 flex items-center justify-center bg-[#111111] border border-white/15 text-xs font-mono font-semibold text-white">
                {publisher.monogram}
              </span>
              <span className="text-sm font-mono tracking-[0.18em] text-white font-semibold">
                {publisher.nameUppercase}
              </span>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {publisher.aboutSummary}
            </p>
            <p className="text-xs font-mono text-neutral-500">
              Official Unity Asset Store Publisher · {publisher.orgName}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 block">
              Navigation &amp; Legal
            </span>
            <ul className="grid grid-cols-2 gap-2 text-xs font-mono">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/licensing"
                  className="text-neutral-400 hover:text-sky-400 transition-colors"
                >
                  EULA &amp; Licensing
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-neutral-400 hover:text-sky-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Back to Top */}
          <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 block mb-3">
                Publisher Links
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${publisher.supportEmail}`}
                  aria-label="Support Email"
                  title={`Support: ${publisher.supportEmail}`}
                  className="p-2.5 bg-[#111111] hover:bg-white text-neutral-300 hover:text-[#080808] border border-white/10 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <Link
                  href="/licensing"
                  aria-label="Licensing & EULA"
                  title="Unity Asset Store EULA & Licensing"
                  className="p-2.5 bg-[#111111] hover:bg-white text-neutral-300 hover:text-[#080808] border border-white/10 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                </Link>
                <Link
                  href="/privacy"
                  aria-label="Privacy Policy"
                  title="Privacy Policy"
                  className="p-2.5 bg-[#111111] hover:bg-white text-neutral-300 hover:text-[#080808] border border-white/10 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                </Link>
                {hasStoreUrl && (
                  <a
                    href={publisher.unityPublisherUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Unity Asset Store Profile"
                    title="Unity Asset Store Publisher Profile"
                    className="p-2.5 bg-[#111111] hover:bg-sky-400 text-sky-400 hover:text-[#080808] border border-sky-400/30 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="pt-4">
              <a
                href="/#home"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-sky-400 transition-colors"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Unity EULA Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div className="space-y-1">
            <p className="text-neutral-300">
              &copy; {new Date().getFullYear()} {publisher.name} ·{" "}
              {publisher.orgName}
            </p>
            <p className="text-neutral-500">
              All assets distributed on the Unity Asset Store are licensed under
              the Unity Asset Store EULA. Unity is a trademark of Unity
              Technologies.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
