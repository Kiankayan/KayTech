"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useContactForm from "@/components/contact/useContactForm";
import type { ContactFormProps } from "@/components/contact/contactFormTypes";

export default function ContactForm({ labels }: ContactFormProps) {
  const {
    formData,
    errors,
    status,
    isSubmitting,
    handleChange,
    handleSubmit,
    inputClass,
  } = useContactForm(labels);

  const shouldReduceMotion = useReducedMotion();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input
          id="_gotcha"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            {labels.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={labels.namePlaceholder}
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-2 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            {labels.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="mb-2 block text-sm font-semibold">
          {labels.company}
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder={labels.companyPlaceholder}
          value={formData.company}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-sm font-semibold">
          {labels.service}
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="">{labels.servicePlaceholder}</option>
          <option value="web-development">{labels.webDevelopment}</option>
          <option value="system-development">{labels.systemDevelopment}</option>
          <option value="it-consulting">{labels.itConsulting}</option>
          <option value="other">{labels.other}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={labels.messagePlaceholder}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-y`}
        />
        {errors.message && (
          <p className="mt-2 text-sm text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mx-auto block cursor-pointer rounded-full bg-coral px-8 py-4 font-semibold text-white transition hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? labels.sending : labels.submit}
      </button>

      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.div
            key="success"
            role="status"
            aria-live="polite"
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.45,
              ease: "easeOut",
            }}
            className="rounded-xl bg-green-50 p-5 text-green-800"
          >
            <div className="flex items-start gap-3">
              <motion.svg
                viewBox="0 0 24 24"
                fill="none"
                className="mt-0.5 h-6 w-6 shrink-0"
                aria-hidden="true"
              >
                <motion.path
                  d="M5 12.5L10 17L19 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : 0.2,
                    ease: "easeOut",
                  }}
                />
              </motion.svg>

              <div>
                <p className="font-semibold">{labels.successTitle}</p>
                <p className="mt-1 text-sm">{labels.successMessage}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {status === "error" && (
        <div role="alert" className="rounded-xl bg-red-50 p-5 text-red-800">
          <p className="font-semibold">{labels.errorTitle}</p>
          <p className="mt-1 text-sm">{labels.errorMessage}</p>
        </div>
      )}
    </form>
  );
}
