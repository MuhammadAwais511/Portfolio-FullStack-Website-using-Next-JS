"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      let result: { error?: string } = {};

      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(result?.error || "Failed to send message.");
      }

      setSubmitted(true);
      reset();
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to submit form."
      );
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading title="Contact" subtitle="Let's build together" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.9fr] items-stretch">
          
          {/* LEFT SIDE */}
          <div className="rounded-3xl border border-(--border) bg-(--surface) p-8 shadow-2xl shadow-(color:--border) min-w-0">
            <p className="text-lg leading-8 text-(--muted)">
              Have a project idea or need a developer to bring it to life?
              Send a message and I’ll connect with you soon.
            </p>

            <div className="mt-10 space-y-4 text-(--muted)">
  <p className="flex items-center gap-2">
    <span className="font-medium text-gray-500">GitHub:</span>
    <a
      href="https://github.com/MuhammadAwais511"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 transition-colors hover:text-green-300 hover:underline"
    >
      github.com/MuhammadAwais511
    </a>
  </p>

  <p className="flex items-center gap-2">
    <span className="font-medium text-gray-500">LinkedIn:</span>
    <a
      href="https://www.linkedin.com/in/awais-developer-683489372/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-400 transition-colors hover:text-green-300 hover:underline"
    >
      linkedin.com/in/awais-developer-683489372
    </a>
  </p>
</div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl border border-(--border) bg-(--surface) p-8 shadow-2xl shadow-(color:--border) min-w-0"
          >
            <div className="grid gap-6">

              {/* NAME */}
              <label className="space-y-2 text-sm text-(--muted)">
                <span>Name</span>
                <input
                  type="text"
                  {...register("name", {
                    required: "Please enter your name.",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters.",
                    },
                  })}
                  className="w-full rounded-3xl border border-(--border) bg-(--surface) px-4 py-3 text-(--text) outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.name && (
                  <p className="text-sm text-rose-400">
                    {errors.name.message}
                  </p>
                )}
              </label>

              {/* EMAIL */}
              <label className="space-y-2 text-sm text-(--muted)">
                <span>Email</span>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email.",
                    },
                  })}
                  className="w-full rounded-3xl border border-(--border) bg-(--surface) px-4 py-3 text-(--text) outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.email && (
                  <p className="text-sm text-rose-400">
                    {errors.email.message}
                  </p>
                )}
              </label>

              {/* MESSAGE */}
              <label className="space-y-2 text-sm text-(--muted)">
                <span>Message</span>
                <textarea
                  rows={6}
                  {...register("message", {
                    required: "Message is required.",
                    minLength: {
                      value: 10,
                      message: "Message should be at least 10 characters.",
                    },
                  })}
                  className="w-full rounded-3xl border border-(--border) bg-(--surface) px-4 py-3 text-(--text) outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.message && (
                  <p className="text-sm text-rose-400">
                    {errors.message.message}
                  </p>
                )}
              </label>

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>

              {submitted && (
                <p className="text-sm text-emerald-300">
                  Thank you! Your message has been received. I will reply shortly.
                </p>
              )}

              {serverError && (
                <p className="text-sm text-rose-400">{serverError}</p>
              )}
            </div>
          </form>

        </div>
      </div>
    </section>
  );
}