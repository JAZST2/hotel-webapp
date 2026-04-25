"use client";

import { useState } from "react";
import { ContactInquirySchema } from "@/lib/schemas/contact.schema";
import type { ContactInquiry, InquiryTopic } from "@/lib/schemas/contact.schema";
import { submitInquiry } from "../api/submitInquiry";

type FormState = Partial<ContactInquiry>;
type FormErrors = Partial<Record<keyof ContactInquiry, string>>;

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  topic: "reservation",
  message: "",
};

export function useInquiryForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const result = ContactInquirySchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactInquiry;
        if (key) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      await submitInquiry(result.data);
      setIsSuccess(true);
      setForm(INITIAL_STATE);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    errors,
    isLoading,
    isSuccess,
    serverError,
    updateField,
    handleSubmit,
    setForm,
  };
}
