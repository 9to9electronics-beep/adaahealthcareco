"use client";

import { useState } from "react";
import { Loader2, Mail, Send } from "lucide-react";

import { categories, site } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: categories[0].name,
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (key: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const validate = () => {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10)
      next.message = "Tell us a little more about your enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "—"}`,
      `Company: ${values.company || "—"}`,
      `Interest: ${values.interest}`,
      "",
      values.message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Enquiry — ${values.interest} — ${values.name}`
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  const field =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base sm:text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white";

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-teal-200 bg-teal-50 p-10 text-center dark:border-teal-900 dark:bg-teal-950/40">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-teal-600 text-white">
          <Send className="size-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">
          Thank you, {values.name.split(" ")[0]} — your enquiry is ready
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300">
          We have opened your email client with the enquiry details. Our team
          responds within one business day at {site.email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setValues({
              name: "",
              email: "",
              phone: "",
              company: "",
              interest: categories[0].name,
              message: "",
            });
          }}
          className="mt-6 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9"
    >
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        Send us an enquiry
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Share your requirements and we will respond with pricing, availability
        and shipping options.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Full name *
          </label>
          <input
            id="name"
            value={values.name}
            onChange={set("name")}
            placeholder="Jane Doe"
            className={field}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Email *
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={set("email")}
            placeholder="jane@company.com"
            className={field}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Phone
          </label>
          <input
            id="phone"
            value={values.phone}
            onChange={set("phone")}
            placeholder="+974 ..."
            className={field}
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Company
          </label>
          <input
            id="company"
            value={values.company}
            onChange={set("company")}
            placeholder="Organisation name"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="interest" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
            I&apos;m interested in
          </label>
          <select
            id="interest"
            value={values.interest}
            onChange={set("interest")}
            className={field}
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value="General enquiry">General enquiry</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Message *
          </label>
          <textarea
            id="message"
            rows={5}
            value={values.message}
            onChange={set("message")}
            placeholder="Tell us about your products, quantities and timelines."
            className={field}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 min-h-12 rounded-full bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Mail className="size-4" /> Send enquiry
          </>
        )}
      </button>
    </form>
  );
}
