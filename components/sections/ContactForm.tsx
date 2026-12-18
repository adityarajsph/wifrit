"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { TRANSITION_EASE } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  company: z.string().optional(),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  service: z.string().min(1, "Please select or enter a service."),
  customService: z.string().optional(),
  budget: z.number().min(10000, "Minimum budget is ₹10,000").max(10000000, "Maximum budget is ₹1,00,00,000"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [budgetValue, setBudgetValue] = useState(500000); // Default ₹5,00,000
  const [showCustomService, setShowCustomService] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: "Custom Software Development",
      budget: 500000,
      message: "",
    },
  });

  const selectedService = watch("service");

  // Update budget in form when slider changes
  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setBudgetValue(value);
    setValue("budget", value);
  };

  // Format currency in Indian Rupee format
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    try {
      // Determine final service value
      const finalService = data.service === "Other (Custom)" && data.customService 
        ? data.customService 
        : data.service;

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "7ea1961a-0f8b-4dc8-bad4-46965982057e",
          name: data.name,
          company: data.company || "Not provided",
          email: data.email,
          phone: data.phone,
          service: finalService,
          budget: formatINR(data.budget),
          message: data.message || "No message provided",
          subject: `New Contact Form Submission from ${data.name}`,
          from_name: "WIFRIT Website",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        reset();
        setBudgetValue(500000);
        setShowCustomService(false);
        // Auto-hide success message after 5 seconds
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
      // Auto-hide error message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="contact-form border border-border2 rounded-3xl p-6 sm:p-10 space-y-6 bg-white shadow-xl shadow-slate-200/50"
      noValidate
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="cf-name" className="text-xs font-bold text-slate2 uppercase tracking-wide mb-1.5 block">
            Name *
          </label>
          <input
            id="cf-name"
            type="text"
            {...register("name")}
            placeholder="Jane Doe"
            className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2/50 focus:outline-brand transition-colors ${
              errors.name ? "border-red-400 bg-red-50/20" : "border-border2"
            }`}
          />
          {errors.name && (
            <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.name.message}</span>
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label htmlFor="cf-company" className="text-xs font-bold text-slate2 uppercase tracking-wide mb-1.5 block">
            Company
          </label>
          <input
            id="cf-company"
            type="text"
            {...register("company")}
            placeholder="Acme Corp"
            className="w-full px-4 py-3 rounded-xl border border-border2 text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2/50 focus:outline-brand transition-colors"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="cf-email" className="text-xs font-bold text-slate2 uppercase tracking-wide mb-1.5 block">
            Email *
          </label>
          <input
            id="cf-email"
            type="email"
            {...register("email")}
            placeholder="jane@example.com"
            className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2/50 focus:outline-brand transition-colors ${
              errors.email ? "border-red-400 bg-red-50/20" : "border-border2"
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.email.message}</span>
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="cf-phone" className="text-xs font-bold text-slate2 uppercase tracking-wide mb-1.5 block">
            Phone *
          </label>
          <input
            id="cf-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className={`w-full px-4 py-3 rounded-xl border text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2/50 focus:outline-brand transition-colors ${
              errors.phone ? "border-red-400 bg-red-50/20" : "border-border2"
            }`}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.phone.message}</span>
            </p>
          )}
        </div>

        {/* Service Required */}
        <div className="sm:col-span-2">
          <span className="text-xs font-bold text-slate2 uppercase tracking-wide mb-2 block">
            Service Required *
          </span>
          <div id="cf-service" className="contact-service-chips" role="radiogroup" aria-label="Service Required">
            {["Custom Software Development", "Web Development", "Mobile App Development", "UI/UX Design", "Cloud & DevOps", "AI & Automation", "Other (Custom)"].map((service) => (
              <label key={service} className="contact-service-chip">
                <input 
                  type="radio" 
                  value={service} 
                  {...register("service")} 
                  onChange={(e) => {
                    setValue("service", service);
                    setShowCustomService(service === "Other (Custom)");
                  }}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
          {errors.service && <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.service.message}</p>}
          
          {/* Custom Service Input */}
          {showCustomService && (
            <div className="mt-3">
              <input
                type="text"
                {...register("customService")}
                placeholder="Please specify your service requirement"
                className="w-full px-4 py-3 rounded-xl border border-border2 text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2/50 focus:outline-brand transition-colors"
              />
            </div>
          )}
        </div>

        {/* Budget Slider */}
        <div className="sm:col-span-2">
          <label htmlFor="cf-budget" className="text-xs font-bold text-slate2 uppercase tracking-wide mb-3 block">
            Budget * <span className="text-brand font-normal normal-case">({formatINR(budgetValue)})</span>
          </label>
          
          <div className="space-y-3">
            <input
              id="cf-budget"
              type="range"
              min="10000"
              max="10000000"
              step="10000"
              value={budgetValue}
              onChange={handleBudgetChange}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand"
              style={{
                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${((budgetValue - 10000) / (10000000 - 10000)) * 100}%, #e2e8f0 ${((budgetValue - 10000) / (10000000 - 10000)) * 100}%, #e2e8f0 100%)`
              }}
            />
            
            <div className="flex justify-between text-xs text-slate2">
              <span>₹10K</span>
              <span>₹25L</span>
              <span>₹50L</span>
              <span>₹75L</span>
              <span>₹1Cr</span>
            </div>
          </div>
          
          {errors.budget && (
            <p className="text-xs text-red-600 mt-1.5 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.budget.message}</span>
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cf-message" className="text-xs font-bold text-slate2 uppercase tracking-wide mb-1.5 block">
          Message (Optional)
        </label>
        <textarea
          id="cf-message"
          rows={5}
          {...register("message")}
          placeholder="Briefly describe your objectives, timelines, and technical requirements..."
          className="w-full px-4 py-3 rounded-xl border border-border2 text-base sm:text-sm text-ink-950 bg-white placeholder:text-slate2/50 focus:outline-brand resize-none transition-colors"
        />
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-brand hover:bg-brand-700 shadow-md shadow-brand/20 transition-all disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Success Notification Banner */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: TRANSITION_EASE }}
            className="flex items-start gap-3 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-4 shadow-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Message delivered successfully.</p>
              <p className="text-emerald-700 text-xs mt-0.5">
                Thanks — your message has been sent. We&apos;ll reply within one business day.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Notification Banner */}
      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: TRANSITION_EASE }}
            className="flex items-center gap-2.5 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-xl p-4 shadow-sm"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>Something went wrong. Please try again or email us directly at hello@wifrit.com.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
