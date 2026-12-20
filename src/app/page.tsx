import { assetUrl } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Lock,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Tag,
} from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { CategoryCard, SectionHeading } from "@/components/marketing";
import { categories, site } from "@/lib/site";

const usps = [
  {
    icon: Globe2,
    title: "Worldwide Shipping",
    text: "Global convenience with worldwide shipping, delivering your products safely to any destination.",
  },
  {
    icon: Sparkles,
    title: "Best Quality",
    text: "Discover excellence with products crafted to deliver the best quality and performance.",
  },
  {
    icon: Tag,
    title: "Best Offers",
    text: "Best price guarantee on top-quality health and wellness products.",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    text: "100% safe and secure payment system, ensuring your transactions are safe and protected.",
  },
];

const stats = [
  { value: "500+", label: "Product SKUs" },
  { value: "20+", label: "Countries served" },
  { value: site.established, label: "Established in Qatar" },
  { value: "98%", label: "Client satisfaction" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <Image
            src={assetUrl("/images/hero.jpg")}
            alt="Healthcare professionals"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
              We are here for your care
            </span>
            <h1 className="mt-6 text-[2rem] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
              Your Partner in Health, Wellness &amp; Innovation
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Discover a diverse selection of high-quality medical devices,
              skincare products, nutritional supplements and more.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 min-h-11 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                Explore Products <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 min-h-11 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-slate-950 px-4 py-6 sm:px-6 sm:py-8">
                <p className="text-2xl font-bold text-cyan-400 sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-sm text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src={assetUrl("/images/about.jpg")}
                alt="ADAA Healthcare Co team"
                width={1024}
                height={682}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-blue-600 p-6 text-white shadow-xl sm:block">
              <p className="text-2xl font-bold">{site.registration}</p>
              <p className="mt-1 text-xs text-cyan-100">Registered in Qatar</p>
            </div>
          </div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About us"
              title="Dedicated to Your Health, Committed to Your Wellness"
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              ADAA Healthcare Co. is a leading provider of high-quality medical
              equipment and wellness products. With a strong commitment to
              innovation and customer satisfaction, we specialise in offering a
              wide range of reliable healthcare solutions.
            </p>
            <div className="mt-8 space-y-4">
              <p className="flex gap-3 text-slate-700 dark:text-slate-200">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-blue-600" />
                Quality-assured sourcing with documented batch and expiry
                traceability.
              </p>
              <p className="flex gap-3 text-slate-700 dark:text-slate-200">
                <Stethoscope className="mt-0.5 size-5 shrink-0 text-blue-600" />
                Dedicated account support to help you make informed decisions
                about your health and wellness.
              </p>
            </div>
            <Link
              href="/about-us"
              className="mt-9 inline-flex items-center gap-2 min-h-11 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-cyan-500"
            >
              Contact Us <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Products"
            title="Trust us to enhance your health and well-being"
            description="Our curated selection of products is chosen for quality, efficacy and reliability — for clinics, retailers and everyday wellness."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
            <Link
              href="/products"
              className="group flex flex-col justify-between rounded-3xl border border-dashed border-cyan-300 bg-blue-50 p-8 transition-colors hover:bg-cyan-100 dark:border-blue-800 dark:bg-blue-950/40 dark:hover:bg-blue-950/70"
            >
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  View all products
                </h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  Explore the complete catalogue across every range we
                  distribute.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-cyan-400">
                Browse catalogue
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why choose us"
            title="Healthcare partnerships built on reliability"
            description="We support our partners with global logistics, assured quality and transparent commercial terms."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {usps.map((u) => (
              <div
                key={u.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-7 transition-colors hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-blue-600/10 text-blue-600 dark:text-cyan-400">
                  <u.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">
                  {u.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {u.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
