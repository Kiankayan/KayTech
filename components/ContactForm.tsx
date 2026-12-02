"use client";

import { useState } from "react";

type ContactFormProps = {
  labels: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    company: string;
    companyPlaceholder: string;
    service: string;
    servicePlaceholder: string;
    webDevelopment: string;
    systemDevelopment: string;
    itConsulting: string;
    other: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successTitle: string;
    successMessage: string;
    errorTitle: string;
    errorMessage: string;
    required: string;
  };
};

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xyewbjdl";

export default function ContactForm({ labels }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setStatus("idle");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = labels.required;
    }

    if (!formData.email.trim()) {
      newErrors.email = labels.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = labels.errorMessage;
    }

    if (!formData.message.trim()) {
      newErrors.message = labels.required;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");

    try {
      const submissionData = new FormData(event.currentTarget);

      const serviceLabels: Record<string, string> = {
        "web-development": labels.webDevelopment,
        "system-development": labels.systemDevelopment,
        "it-consulting": labels.itConsulting,
        other: labels.other,
      };

      submissionData.set(
        "service",
        serviceLabels[formData.service] ?? formData.service,
      );

      if (!formData.company.trim()) {
        submissionData.delete("company");
      }

      submissionData.append("_subject", "New contact request - KAY TECH");

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: submissionData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-charcoal/15 bg-white px-5 py-4 text-charcoal outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/20";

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
        className="cursor-pointer rounded-full bg-coral px-8 py-4 font-semibold text-white transition hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? labels.sending : labels.submit}
      </button>

      {status === "success" && (
        <div
          role="status"
          className="rounded-xl bg-green-50 p-5 text-green-800"
        >
          <p className="font-semibold">{labels.successTitle}</p>
          <p className="mt-1 text-sm">{labels.successMessage}</p>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="rounded-xl bg-red-50 p-5 text-red-800">
          <p className="font-semibold">{labels.errorTitle}</p>
          <p className="mt-1 text-sm">{labels.errorMessage}</p>
        </div>
      )}
    </form>
  );
}
