"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    setError(false);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "7ea1961a-0f8b-4dc8-bad4-46965982057e",
          email: email,
          subject: "New Newsletter Subscription",
          from_name: "WIFRIT Newsletter",
          message: `New newsletter subscription from: ${email}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setEmail("");
      } else {
        throw new Error("Subscription failed");
      }
    } catch (err) {
      console.error("Newsletter subscription error:", err);
      setError(true);
      setTimeout(() => setError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center gap-2 text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 rounded-xl px-5 py-3 text-sm">
        <CheckCircle2 className="w-4 h-4" />
        <span>Thank you for subscribing! Check your inbox soon.</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center gap-2 text-red-300 bg-red-950/60 border border-red-500/30 rounded-xl px-5 py-3 text-sm">
        <span>⚠️ Subscription failed. Please try again.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        disabled={isSubmitting}
        className="flex-1 px-4 py-3 rounded-xl text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2 focus:outline-brand disabled:opacity-60 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-3 rounded-xl text-sm font-semibold bg-brand hover:bg-brand-700 text-white shadow-md transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Subscribing..." : "Subscribe"}
      </button>
    </form>
  );
}
