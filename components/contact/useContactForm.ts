"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { ContactFormData, ContactFormLabels } from "./contactFormTypes";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xyewbjdl";

export default function useContactForm(labels: ContactFormLabels) {
  const [formData, setFormData] = useState<ContactFormData>({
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
    event: ChangeEvent<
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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

  return {
    formData,
    errors,
    status,
    isSubmitting,
    handleChange,
    handleSubmit,
    inputClass,
  };
}
