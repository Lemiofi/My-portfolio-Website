"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  MessageCircle,
  Video,
} from "lucide-react";
import { SERVICE_OPTIONS, SITE_IDENTITY, SOCIAL_LINKS } from "@/lib/portfolio";
import MagneticButton from "./MagneticButton";
import TiltCard from "./TiltCard";

const ContactScene3D = dynamic(() => import("./ContactScene3D"), {
  ssr: false,
});

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "linkedin":
      return <Linkedin className="w-5 h-5" />;
    case "github":
      return <Github className="w-5 h-5" />;
    case "instagram":
      return <Instagram className="w-5 h-5" />;
    case "tiktok":
      return <Video className="w-5 h-5" />;
    case "telegram":
      return <MessageCircle className="w-5 h-5" />;
    default:
      return <ArrowUpRight className="w-5 h-5" />;
  }
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SITE_IDENTITY.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${service} — ${name || "New Message"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`
    );
    return `mailto:${SITE_IDENTITY.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Please check your details and try again.",
        });
      } else {
        setStatus({
          type: "success",
          text: "Your inquiry has been prepared! You can also launch your email app below to send directly to leroylemi44@gmail.com.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Could not submit right now. You can send directly via email below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 md:py-36 bg-[#ececf1] dark:bg-[#070708] relative border-t border-black/10 dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      {/* Living 3D Sentinel Creature Stage */}
      <ContactScene3D />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="flex items-center gap-3 mb-5">
          <span className="text-xs uppercase font-mono tracking-[0.22em] text-zinc-500 dark:text-silver-400">
            06 — LET&apos;S CONNECT
          </span>
          <div className="h-[1px] w-12 sm:w-16 bg-black/20 dark:bg-white/20" />
        </div>

        <h2 className="font-display font-extrabold text-[clamp(1.85rem,5vw,4.5rem)] tracking-tight text-zinc-950 dark:text-white leading-[1.04] max-w-4xl mb-10 sm:mb-14">
          Have an idea?{" "}
          <span className="text-zinc-500 dark:text-silver-400">
            Let&apos;s build something meaningful.
          </span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard
              maxTilt={2.5}
              className="p-6 sm:p-8 md:p-10 rounded-3xl glass-surface silver-border-glow"
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-silver-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#050505]/90 border border-black/15 dark:border-white/10 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-silver-600 focus:outline-none focus:border-zinc-950 dark:focus:border-white/40 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-silver-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#050505]/90 border border-black/15 dark:border-white/10 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-silver-600 focus:outline-none focus:border-zinc-950 dark:focus:border-white/40 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-service"
                    className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-silver-400"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#050505]/90 border border-black/15 dark:border-white/10 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-zinc-950 dark:focus:border-white/40 transition-colors"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-white dark:bg-[#101010] text-zinc-950 dark:text-white"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-silver-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your idea, timeline, or how we can collaborate..."
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#050505]/90 border border-black/15 dark:border-white/10 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-silver-600 focus:outline-none focus:border-zinc-950 dark:focus:border-white/40 transition-colors resize-none"
                  />
                </div>

                {status.type !== "idle" && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-xl text-xs font-mono border ${
                      status.type === "success"
                        ? "bg-black/5 dark:bg-white/10 border-black/20 dark:border-white/25 text-zinc-950 dark:text-white"
                        : "bg-black/5 dark:bg-white/5 border-black/15 dark:border-white/20 text-zinc-700 dark:text-silver-300"
                    }`}
                  >
                    <p>{status.text}</p>
                    {status.type === "success" && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 mt-2 text-zinc-950 dark:text-white underline underline-offset-4 font-semibold"
                      >
                        <span>Send via Email App</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-[#050505] font-mono font-semibold text-xs uppercase tracking-wider hover:bg-zinc-800 dark:hover:bg-silver-200 active:scale-95 transition-all disabled:opacity-60"
                    >
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </MagneticButton>

                  <a
                    href={buildMailtoHref()}
                    className="text-xs font-mono text-zinc-600 dark:text-silver-400 hover:text-zinc-950 dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Or open email client directly</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>
            </TiltCard>
          </div>

          {/* Right Direct Email & All Social Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#101010]/90 border border-black/10 dark:border-white/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-4 shadow-sm dark:shadow-none">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-950 dark:text-white shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-silver-500 block">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${SITE_IDENTITY.email}`}
                    className="text-sm sm:text-base font-medium text-zinc-950 dark:text-white hover:text-zinc-600 dark:hover:text-silver-300 transition-colors truncate block"
                  >
                    {SITE_IDENTITY.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto lg:w-full xl:w-auto px-4 py-2.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 text-xs font-mono uppercase text-zinc-950 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-[#050505] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-2xl bg-white dark:bg-[#101010]/85 border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 hover:bg-zinc-50 dark:hover:bg-[#161618] transition-all duration-300 flex items-center justify-between gap-4 shadow-sm dark:shadow-none"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[#f4f4f7] dark:bg-[#050505] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-silver-300 group-hover:text-zinc-950 dark:group-hover:text-white group-hover:border-black/25 dark:group-hover:border-white/25 transition-colors shrink-0">
                      <SocialIcon platform={social.platform} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-silver-500 block">
                        {social.label}
                      </span>
                      <span className="text-sm font-medium text-zinc-950 dark:text-white truncate block">
                        {social.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 dark:text-silver-500 group-hover:text-zinc-950 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
