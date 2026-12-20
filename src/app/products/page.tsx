import { assetUrl } from "@/lib/assets";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { CategoryCard, SectionHeading } from "@/components/marketing";
import { categories, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Products",
  description: `Browse ${site.name} product ranges: medical devices, medicine, nutritional supplements, skincare and derma cosmetics.`,
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Your Trusted Source for Premium Medical Equipment & Wellness Products"
        description="Discover our premium range of products designed to meet diverse needs in skincare and cosmetics. From advanced derma solutions to innovative beauty essentials, our offerings combine quality and efficacy."
        crumbs={[{ href: "/", label: "Home" }, { href: "/products", label: "Products" }]}
      />

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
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
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Quality assurance"
              title="Every range, one standard of care"
              description="From calibration records to batch documentation and expiry tracking, quality control runs through everything we distribute."
            />
            <ul className="mt-8 space-y-3">
              {[
                "Verified suppliers and manufacturer documentation",
                "Batch-level traceability for every consignment",
                "Temperature-controlled handling where required",
                "Dedicated account managers for ongoing orders",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-600" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/contact-us"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 sm:px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Request a catalogue <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="order-1 overflow-hidden rounded-3xl lg:order-2">
            <Image
              src={assetUrl("/images/quality.jpg")}
              alt="Quality control"
              width={1024}
              height={682}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
