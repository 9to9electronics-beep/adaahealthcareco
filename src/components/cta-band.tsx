import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(13,148,136,0.35),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 className="mx-auto max-w-3xl text-2xl font-bold tracking-tight text-balance text-white sm:text-4xl">
          We are dedicated to delivering top-tier healthcare solutions
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Tell us what you need and our team will curate the right products,
          pricing and logistics for your business.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 min-h-11 rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
          >
            Let&apos;s connect with our team <ArrowRight className="size-4" />
          </Link>
          <a
            href={`tel:${site.phoneRaw}`}
            className="inline-flex items-center gap-2 min-h-11 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="size-4" /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
