"use client";

import React, { useState } from "react";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Bug,
  Sliders,
  Sparkles,
  ShieldCheck,
  Clock,
  MapPin,
  ExternalLink,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { STORE_DATA } from "@/data/store";

const SUPPORT_TOPICS = [
  {
    id: "bug",
    code: "SUP // 01",
    title: "Bug Report / Import Issue",
    subjectPrefix: "[Bug Report]",
    description:
      "Report a prefab error, missing texture, shader issue, or FBX import problem.",
    icon: Bug,
  },
  {
    id: "pipeline",
    code: "SUP // 02",
    title: "URP / HDRP Setup Assistance",
    subjectPrefix: "[Pipeline Support]",
    description:
      "Need help configuring materials, lighting, or bloom for your Unity Render Pipeline.",
    icon: Sliders,
  },
  {
    id: "custom",
    code: "SUP // 03",
    title: "Feature Request / Bundle / Licensing",
    subjectPrefix: "[Asset Inquiry]",
    description:
      "Request new weapon classes, ask about pack bundles, or clarify commercial EULA usage.",
    icon: Sparkles,
  },
];

const UNITY_VERSIONS = [
  "Unity 6 (6000.x)",
  "Unity 2022.3 LTS",
  "Unity 2021.3 LTS",
  "Other / Pre-Purchase",
];

const PIPELINES = ["URP", "Built-in RP", "HDRP", "Not Applicable"];

export default function Support() {
  const { publisher, packs } = STORE_DATA;
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string>("bug");
  const [senderName, setSenderName] = useState<string>("");
  const [senderEmail, setSenderEmail] = useState<string>("");
  const [selectedPack, setSelectedPack] = useState<string>(packs[0].title);
  const [unityVersion, setUnityVersion] = useState<string>(UNITY_VERSIONS[0]);
  const [pipeline, setPipeline] = useState<string>(PIPELINES[0]);
  const [message, setMessage] = useState<string>("");
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");

  const hasFormEndpoint = publisher.formEndpoint.startsWith("http");

  const selectedTopic =
    SUPPORT_TOPICS.find((t) => t.id === selectedTopicId) || SUPPORT_TOPICS[0];

  const subjectLine = `${selectedTopic.subjectPrefix} ${selectedPack} — TenoVoid Support`;
  const ticketBody = [
    senderName.trim() ? `From: ${senderName.trim()}` : null,
    senderEmail.trim() ? `Reply Email: ${senderEmail.trim()}` : null,
    `Asset Pack: ${selectedPack}`,
    `Unity Version: ${unityVersion}`,
    `Render Pipeline: ${pipeline}`,
    `Unity Invoice # (optional): `,
    ``,
    `Issue / Message:`,
    message.trim() || "(Describe your issue or question here)",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const encodedSubject = encodeURIComponent(subjectLine);
  const encodedBody = encodeURIComponent(ticketBody);
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    publisher.supportEmail
  )}&su=${encodedSubject}&body=${encodedBody}`;
  const mailtoUrl = `mailto:${publisher.supportEmail}?subject=${encodedSubject}&body=${encodedBody}`;

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore if clipboard API is restricted
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasFormEndpoint) {
      window.location.href = mailtoUrl;
      return;
    }

    setSubmitState("submitting");
    try {
      const res = await fetch(publisher.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          topic: selectedTopic.title,
          assetPack: selectedPack,
          unityVersion,
          renderPipeline: pipeline,
          subject: subjectLine,
          message,
        }),
      });
      if (res.ok) {
        setSubmitState("sent");
        setMessage("");
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <section
      id="support"
      className="py-24 sm:py-28 bg-[#080808] border-b border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-10 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-400 mb-3">
              <span>04 //</span>
              <span>CUSTOMER SUPPORT &amp; DISPATCH</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Developer Support
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
            TECHNICAL SUPPORT // BUG REPORTS // LICENSE INQUIRIES
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Official Support Channels & SLA */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Direct Publisher Support
              </h3>
              <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
                Need help importing a TenoVoid asset pack, upgrading materials
                for URP/HDRP, or reporting a bug? Reach out directly and include
                your Unity version so we can resolve it quickly.
              </p>
            </div>

            <div className="space-y-3">
              {/* Support Email Card */}
              <div className="p-5 bg-[#111111] border border-white/10 hover:border-white/25 transition-colors flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-9 h-9 bg-[#080808] border border-white/10 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                      Official Support Email
                    </span>
                    <a
                      href={mailtoUrl}
                      className="text-xs sm:text-sm font-mono text-white hover:text-sky-400 break-all mt-1 block transition-colors"
                    >
                      {publisher.supportEmail}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(publisher.supportEmail, "email")}
                  className="p-2 text-neutral-400 hover:text-white bg-[#080808] border border-white/10 transition-colors shrink-0"
                  title="Copy Support Email"
                  aria-label="Copy Support Email"
                >
                  {copiedField === "email" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Unity Asset Store Publisher Card */}
              <div className="p-5 bg-[#111111] border border-white/10 hover:border-white/25 transition-colors flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-9 h-9 bg-[#080808] border border-white/10 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                      Unity Asset Store Publisher
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-white mt-1 block">
                      {publisher.name} ({publisher.orgName})
                    </span>
                    {publisher.unityPublisherUrl.startsWith("http") ? (
                      <a
                        href={publisher.unityPublisherUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-sky-400 hover:text-white inline-flex items-center gap-1 mt-1 transition-colors"
                      >
                        <span>Visit Publisher Storefront</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-neutral-500 mt-1 block">
                        Governed by Unity Asset Store Standard EULA
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SLA & Timezone Info Strip */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-4 bg-[#111111] border border-white/10 flex items-center gap-3">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-neutral-500 block">
                    Response SLA
                  </span>
                  <span className="text-xs font-mono text-white">
                    {publisher.responseSla}
                  </span>
                </div>
              </div>
              <div className="p-4 bg-[#111111] border border-white/10 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-neutral-500 block">
                    Timezone
                  </span>
                  <span className="text-xs font-mono text-white">
                    {publisher.timezone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Static-Friendly Support Ticket Form & Dispatch */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleFormSubmit}
              className="bg-[#111111] border border-white/10 p-6 sm:p-8 flex flex-col justify-between h-full space-y-6"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <span className="text-xs font-mono uppercase tracking-widest text-white">
                    SUPPORT TICKET DISPATCH
                  </span>
                  <span className="text-[11px] font-mono text-sky-400">
                    {hasFormEndpoint
                      ? "DIRECT FORM + EMAIL FALLBACK"
                      : "PRE-FILLS UNITY ENVIRONMENT DETAILS"}
                  </span>
                </div>

                {/* Topic Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SUPPORT_TOPICS.map((topic) => {
                    const Icon = topic.icon;
                    const isSelected = topic.id === selectedTopicId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`text-left p-3.5 border transition-colors space-y-2 ${
                          isSelected
                            ? "bg-[#080808] border-sky-400/60"
                            : "bg-[#0c0c0c] border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Icon
                            className={`w-4 h-4 ${
                              isSelected ? "text-sky-400" : "text-neutral-500"
                            }`}
                          />
                          <span
                            className={`text-[10px] font-mono ${
                              isSelected ? "text-sky-400" : "text-neutral-600"
                            }`}
                          >
                            {topic.code}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-white block">
                          {topic.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="support-name"
                      className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      required={hasFormEndpoint}
                      placeholder="Alex / Studio Name"
                      className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs font-mono text-white placeholder:text-neutral-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="support-email"
                      className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      required={hasFormEndpoint}
                      placeholder="you@studio.com"
                      className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs font-mono text-white placeholder:text-neutral-600"
                    />
                  </div>
                </div>

                {/* Environment Dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="support-pack"
                      className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1.5"
                    >
                      Asset Pack
                    </label>
                    <select
                      id="support-pack"
                      value={selectedPack}
                      onChange={(e) => setSelectedPack(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs font-mono text-white"
                    >
                      {packs.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="Complete Weapons & Tools Bundle">
                        Complete Bundle / General
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="support-unity"
                      className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1.5"
                    >
                      Unity Version
                    </label>
                    <select
                      id="support-unity"
                      value={unityVersion}
                      onChange={(e) => setUnityVersion(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs font-mono text-white"
                    >
                      {UNITY_VERSIONS.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="support-rp"
                      className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1.5"
                    >
                      Render Pipeline
                    </label>
                    <select
                      id="support-rp"
                      value={pipeline}
                      onChange={(e) => setPipeline(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs font-mono text-white"
                    >
                      {PIPELINES.map((rp) => (
                        <option key={rp} value={rp}>
                          {rp}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label
                    htmlFor="support-message"
                    className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1.5"
                  >
                    Issue Summary or Question
                  </label>
                  <textarea
                    id="support-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required={hasFormEndpoint}
                    placeholder="Describe the issue, console error, or feature request..."
                    className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 focus:border-sky-400 focus:outline-none text-xs sm:text-sm text-white placeholder:text-neutral-600 resize-none"
                  />
                </div>

                {/* Form Endpoint Feedback */}
                {submitState === "sent" && (
                  <div className="p-3 bg-emerald-400/10 border border-emerald-400/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Ticket received! We&apos;ll reply within{" "}
                      {publisher.responseSla}.
                    </span>
                  </div>
                )}
                {submitState === "error" && (
                  <div className="p-3 bg-red-400/10 border border-red-400/30 text-xs font-mono text-red-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>
                      Could not send via form endpoint—please use Compose in
                      Gmail or Open Mail App below.
                    </span>
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="pt-5 border-t border-white/10 space-y-4">
                <div className="px-3.5 py-2.5 bg-[#080808] border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-neutral-500">SUBJECT:</span>
                  <span className="text-sky-400 truncate">
                    &ldquo;{subjectLine}&rdquo;
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {hasFormEndpoint ? (
                    <button
                      type="submit"
                      disabled={submitState === "submitting"}
                      className="inline-flex items-center gap-2.5 px-5 py-3 bg-white hover:bg-sky-400 disabled:opacity-60 text-[#080808] text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
                    >
                      {submitState === "submitting" ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {submitState === "submitting"
                          ? "Sending..."
                          : "Send Support Ticket"}
                      </span>
                    </button>
                  ) : (
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-5 py-3 bg-white hover:bg-sky-400 text-[#080808] text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Compose in Gmail</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-4 py-3 bg-[#080808] hover:bg-white/[0.06] text-white border border-white/15 hover:border-white/35 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <span>Open Mail App</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `To: ${publisher.supportEmail}\nSubject: ${subjectLine}\n\n${ticketBody}`,
                        "ticket"
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-3 bg-[#080808] hover:bg-white/[0.06] text-neutral-300 hover:text-white border border-white/10 hover:border-white/30 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    {copiedField === "ticket" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Ticket Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-sky-400" />
                        <span>Copy Ticket</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
