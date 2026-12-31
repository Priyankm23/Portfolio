"use client";

import { useState } from "react";
import { Check, CornerDownLeft, Loader2, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useSound } from "@/components/sound-provider";

const INPUT_BASE =
  "w-full rounded-lg border border-[var(--border)]/80 bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-[13px] text-[var(--heading)] placeholder:text-[var(--subtle)] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_1px_2px_rgba(15,23,42,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_1px_2px_rgba(0,0,0,0.2)] hover:border-[var(--border)] focus:outline-none focus:border-[var(--accent)] focus:bg-white/75 dark:focus:bg-white/[0.07] focus:ring-2 focus:ring-[var(--accent)]/15 transition-all duration-150";
const INPUT_CLS = `${INPUT_BASE} h-9 px-3`;

export function ContactForm() {
  const { playClick, playToggle } = useSound();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const submitForm = async () => {
    if (status === "sending") return;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    playClick();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          company: honeypot,
        }),
      });

      const data = (await res.json()) as { error?: string; ok?: boolean };
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            `Could not deliver message. You can reach me at ${PROFILE.email}.`
        );
        return;
      }

      playToggle(true);
      setStatus("success");
      setFeedback("Message sent — I'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. You can email me directly at ${PROFILE.email}.`
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitForm();
  };

  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void submitForm();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 w-full space-y-3"
      noValidate
    >
      {/* Hidden honeypot input for automated spam */}
      <input
        type="text"
        name="company"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            className={INPUT_CLS}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="sr-only">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className={INPUT_CLS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleTextareaKeyDown}
          placeholder="Enter your message"
          required
          data-lenis-prevent=""
          className={`${INPUT_BASE} px-3 py-2.5 resize-y min-h-[92px] overflow-y-auto overscroll-contain`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-lg bg-[var(--heading)] text-[var(--bg)] text-[12.5px] sm:text-[13px] font-medium shadow-sm hover:opacity-90 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : status === "success" ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Sent</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Send message</span>
            </>
          )}
        </button>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px] text-[var(--subtle)]">
          <span>or</span>
          <kbd className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[var(--border)]/80 bg-white/55 dark:bg-white/[0.04] backdrop-blur-sm text-[11px] font-sans text-[var(--muted)]">
            Ctrl <CornerDownLeft className="w-2.5 h-2.5" />
          </kbd>
          <span>to send</span>
        </span>
      </div>

      {feedback && (
        <p
          role="status"
          className={`text-[12.5px] sm:text-[13px] pt-1 ${
            status === "success"
              ? "text-[var(--accent)]"
              : "text-red-500 dark:text-red-400"
          }`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
