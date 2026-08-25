"use client";

import { useState, useRef } from "react";
import { Send, User, Mail, MessageSquare, FileText, CheckCircle, AlertCircle, Loader } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const data = new FormData(e.currentTarget);
    const payload = {
      name:    data.get("name") as string,
      email:   data.get("email") as string,
      subject: data.get("subject") as string,
      message: data.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Something went wrong sending the message.");
      }

      setStatus("success");
      formRef.current?.reset();
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send. Try again.");
    }
  }

  return (
    <div className="relative bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/80 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.07)] overflow-hidden">
      {/* Glow accents */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-brand-400/10 to-transparent rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-teal-400/10 to-transparent rounded-full blur-xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center gap-3 mb-8 relative z-10">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-teal-400 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Send className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">Send a Message</h3>
          <p className="text-[11px] text-slate-400 font-semibold mt-0.5 tracking-wide">I'll reply within 24 hours</p>
        </div>
      </div>

      {/* Success state */}
      {status === "success" && (
        <div className="relative z-10 flex flex-col items-center justify-center gap-4 py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border-2 border-emerald-200 dark:border-emerald-700 flex items-center justify-center animate-[badge-pop_0.5s_cubic-bezier(0.34,1.56,0.64,1)_forwards]">
            <CheckCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <p className="text-xl font-black text-slate-900 dark:text-white">Message Sent! 🎉</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">I'll get back to you soon.</p>
          </div>
          <button
            onClick={() => setStatus("idle")}
            className="mt-2 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline underline-offset-2"
          >
            Send another message
          </button>
        </div>
      )}

      {/* Form */}
      {status !== "success" && (
        <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 space-y-4">

          {/* Name + Email row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">
                <User className="w-3 h-3" /> Name
              </span>
              <input
                name="name"
                type="text"
                required
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:border-brand-400 dark:focus:border-brand-500 transition-all duration-200"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">
                <Mail className="w-3 h-3" /> Email
              </span>
              <input
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:border-brand-400 dark:focus:border-brand-500 transition-all duration-200"
              />
            </label>
          </div>

          {/* Subject */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">
              <FileText className="w-3 h-3" /> Subject <span className="normal-case font-medium text-slate-300">(optional)</span>
            </span>
            <input
              name="subject"
              type="text"
              placeholder="What's this about?"
              className="w-full px-4 py-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:border-brand-400 dark:focus:border-brand-500 transition-all duration-200"
            />
          </label>

          {/* Message */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">
              <MessageSquare className="w-3 h-3" /> Message
            </span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project, opportunity, or just say hi..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:border-brand-400 dark:focus:border-brand-500 transition-all duration-200 resize-none"
            />
          </label>

          {/* Error */}
          {status === "error" && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-red-600 dark:text-red-400 text-sm font-semibold">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-teal-500 text-white font-black text-sm shadow-[0_6px_24px_rgba(13,124,102,0.35)] hover:shadow-[0_10px_36px_rgba(13,124,102,0.5)] hover:-translate-y-0.5 disabled:opacity-70 disabled:pointer-events-none transition-all duration-300"
          >
            {status === "loading" ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
