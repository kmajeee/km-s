"use client";

import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
} from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { cinematicAudio } from "@/lib/audio";

export function ContactScene() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [receiptId, setReceiptId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    cinematicAudio.playPortal();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    try {
      // 1. Save submission to MongoDB Atlas (and send via Gmail SMTP if GMAIL_APP_PASSWORD is set)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        receiptId?: string;
        emailSent?: boolean;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Could not send your message right now. Please email directly below."
        );
        return;
      }

      // 2. If server Gmail SMTP isn't configured yet, deliver directly to kmmajeee@gmail.com via FormSubmit
      let deliveredToInbox = Boolean(data.emailSent);
      let activationNeeded = false;
      if (!deliveredToInbox) {
        try {
          const mailRes = await fetch(
            `https://formsubmit.co/ajax/${SITE_META.email}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                name: trimmedName,
                email: trimmedEmail,
                _subject:
                  trimmedSubject || `Portfolio Message from ${trimmedName}`,
                message: `${trimmedMessage}\n\nReceipt ID: ${data.receiptId || ""}`,
                _template: "table",
                _captcha: "false",
              }),
            }
          );
          const mailData = (await mailRes.json()) as {
            success?: string | boolean;
            message?: string;
          };
          if (
            mailRes.ok &&
            (mailData.success === true || mailData.success === "true")
          ) {
            deliveredToInbox = true;
            const info = (mailData.message || "").toLowerCase();
            activationNeeded =
              info.includes("confirm") || info.includes("activat");
          }
        } catch {
          // MongoDB copy is already safely stored
        }
      }

      setStatus("sent");
      if (activationNeeded) {
        setFeedback(
          `Saved to database! One-time step: check ${SITE_META.email} and click the FormSubmit activation link so all future messages arrive in your inbox.`
        );
      } else if (deliveredToInbox) {
        setFeedback(
          `Message sent directly to ${SITE_META.email} and saved to database!`
        );
      } else {
        setFeedback(
          data.message ||
            "Message saved successfully! Majeeth will get back to you soon."
        );
      }
      setReceiptId(data.receiptId || "");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to send right now. Please check your connection or email kmmajeee@gmail.com directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative lg:min-h-[100svh] flex items-center bg-transparent pt-20 sm:pt-24 pb-8 px-5 sm:px-8 overflow-hidden"
    >

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-8">
          <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.28em] uppercase text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            LET&apos;S CONNECT
          </span>

          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-tight text-white max-w-3xl">
            LET&apos;S CREATE{" "}
            <span className="text-gradient-electric">SOMETHING AMAZING.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl">
            Have an idea? Let&apos;s transform it into something meaningful.
          </p>
        </div>

        {/* Contact Grid: Direct Channels + Working Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Links */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href={`mailto:${SITE_META.email}`}
              onMouseEnter={() => cinematicAudio.playHover()}
              className="group holo-glass rounded-2xl p-3.5 flex items-center gap-3.5 border border-white/10 hover:border-cyan-400/60 transition-all hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-cyan-300" />
              </div>
              <div className="min-w-0">
                <p className="font-mono-tech text-[9px] tracking-[0.24em] uppercase text-cyan-300">
                  EMAIL
                </p>
                <p className="font-display font-semibold text-sm sm:text-base text-white truncate">
                  {SITE_META.email}
                </p>
              </div>
            </a>

            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => cinematicAudio.playHover()}
              className="group holo-glass rounded-2xl p-3.5 flex items-center gap-3.5 border border-white/10 hover:border-blue-400/60 transition-all hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/40 flex items-center justify-center shrink-0">
                <Linkedin className="w-4 h-4 text-blue-300" />
              </div>
              <div>
                <p className="font-mono-tech text-[9px] tracking-[0.24em] uppercase text-blue-300">
                  LINKEDIN
                </p>
                <p className="font-display font-semibold text-sm sm:text-base text-white">
                  Connect on LinkedIn
                </p>
              </div>
            </a>

            <a
              href={SITE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => cinematicAudio.playHover()}
              className="group holo-glass rounded-2xl p-3.5 flex items-center gap-3.5 border border-white/10 hover:border-violet-400/60 transition-all hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/40 flex items-center justify-center shrink-0">
                <Github className="w-4 h-4 text-violet-300" />
              </div>
              <div>
                <p className="font-mono-tech text-[9px] tracking-[0.24em] uppercase text-violet-300">
                  GITHUB
                </p>
                <p className="font-display font-semibold text-sm sm:text-base text-white">
                  Explore Code &amp; Projects
                </p>
              </div>
            </a>

            <a
              href={SITE_META.resumePath}
              download="Sheik_Abdul_Majeeth_Resume.pdf"
              onMouseEnter={() => cinematicAudio.playHover()}
              className="w-full holo-glass rounded-2xl p-3.5 flex items-center justify-between gap-3.5 border border-cyan-400/35 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-violet-500/15 hover:border-cyan-300/75 transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                  <Download className="w-4 h-4 text-slate-950" />
                </div>
                <div>
                  <p className="font-mono-tech text-[9px] tracking-[0.24em] uppercase text-cyan-200">
                    RESUME · PDF
                  </p>
                  <p className="font-display font-bold text-sm sm:text-base text-white">
                    Download Resume
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Working Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="holo-glass holo-card-glow rounded-[1.75rem] p-5 sm:p-6 space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[10px] tracking-[0.24em] uppercase text-cyan-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl bg-[#040a1a]/85 border border-sky-300/20 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[10px] tracking-[0.24em] uppercase text-cyan-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl bg-[#040a1a]/85 border border-sky-300/20 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-[10px] tracking-[0.24em] uppercase text-cyan-300 mb-2"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Collaboration, internship, or product idea"
                  className="w-full rounded-xl bg-[#040a1a]/85 border border-sky-300/20 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[10px] tracking-[0.24em] uppercase text-cyan-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building..."
                  className="w-full rounded-xl bg-[#040a1a]/85 border border-sky-300/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors resize-none"
                />
              </div>

              {status === "sent" && (
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 p-4 flex items-start gap-3 text-emerald-200 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-300" />
                  <div>
                    <p>{feedback}</p>
                    {receiptId && (
                      <p className="mt-1 font-mono-tech text-[11px] text-emerald-300/80">
                        Receipt ID: {receiptId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-400/40 p-4 flex flex-col gap-2 text-rose-200 text-sm">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-300" />
                    <p>{feedback}</p>
                  </div>
                  <a
                    href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(
                      subject || `Portfolio Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\n\n${message}`
                    )}`}
                    className="self-start ml-8 text-xs font-semibold underline text-cyan-300 hover:text-cyan-200"
                  >
                    Open in Mail App instead →
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 shadow-[0_0_32px_rgba(34,211,238,0.42)] hover:shadow-[0_0_46px_rgba(168,85,247,0.5)] hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Transmission...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Cinematic Footer (solid frosted deep navy background on mobile for crisp contrast) */}
        <footer className="mt-8 px-5 py-4 rounded-2xl bg-[#040a1c]/92 border border-sky-300/25 backdrop-blur-md md:bg-transparent md:border-0 md:backdrop-blur-none md:rounded-none md:px-0 md:pt-5 md:pb-0 md:border-t md:border-white/10 flex flex-col items-center text-center shadow-[0_12px_36px_rgba(0,0,0,0.45)] md:shadow-none">
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-3 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
          <p className="font-display font-bold tracking-[0.22em] sm:tracking-[0.26em] text-xs sm:text-sm text-white">
            DESIGNED &amp; BUILT BY{" "}
            <span className="text-gradient-electric">MAJEETH.</span>
          </p>
          <p className="mt-1 font-mono-tech text-[10px] tracking-widest uppercase text-slate-300 md:text-slate-400">
            © {new Date().getFullYear()} {SITE_META.fullName} · All Rights Reserved
          </p>
        </footer>
      </div>
    </section>
  );
}
