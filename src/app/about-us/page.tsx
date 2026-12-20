import { assetUrl } from "@/lib/assets";
import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Compass, Eye, Globe2, Lock, Sparkles, Tag } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/marketing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name} — our mission, vision and commitment to quality healthcare solutions in Qatar and beyond.`,
};

const usps = [
  { icon: Globe2, title: "Worldwide Shipping", text: "Global convenience with our worldwide shipping, delivering your products safely to any destination." },
  { icon: Sparkles, title: "Best Quality", text: "Discover excellence with our products, crafted to deliver the best quality and performance." },
  { icon: Tag, title: "Best Offers", text: "Best price guarantee on top-quality health and wellness products." },
  { icon: Lock, title: "Secure Payments", text: "100% safe & secure payment system, ensuring your transactions are safe and protected." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Dedicated to Your Health, Committed to Your Wellness"
        description="ADAA Healthcare Co. is a leading provider of high-quality medical equipment and wellness products, delivering reliable healthcare solutions across Qatar and beyond."
        crumbs={[{ href: "/", label: "Home" }, { href: "/about-us", label: "About Us" }]}
      />

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src={assetUrl("/images/lab.jpg")}
              alt="ADAA Healthcare Co."
              width={1024}
              height={682}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="Transforming Beauty, Empowering Excellence"
            />
            <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              We are dedicated to revolutionising the health and beauty
              industries through our premium range of medical devices,
              skincare products, nutritional supplements and derma cosmetics.
              With a commitment to quality and innovation, we source and
              distribute top-tier products that meet the highest standards. Our
              team of experts is passionate about providing exceptional service
              and tailored solutions to help our clients achieve their health and
              wellness goals.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Trust us to be your reliable partner in enhancing both personal and
              professional care.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-cyan-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-600 text-white">
                <BadgeCheck className="size-6" />
              </span>
              <div>
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  Established in {site.established}
                </p>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                  Registered in Qatar — {site.registration}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-9 dark:border-slate-800 dark:bg-slate-950">
            <span className="grid size-12 place-items-center rounded-2xl bg-blue-600/10 text-blue-600 dark:text-cyan-400">
              <Compass className="size-6" />
            </span>
            <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
              Our Mission
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Our mission is to deliver superior products and services that
              enhance health and beauty outcomes. Through continuous innovation
              and exceptional customer support, we strive to build lasting
              partnerships and positively impact the well-being of our customers
              worldwide.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-9 dark:border-slate-800 dark:bg-slate-950">
            <span className="grid size-12 place-items-center rounded-2xl bg-blue-600/10 text-blue-600 dark:text-cyan-400">
              <Eye className="size-6" />
            </span>
            <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
              Our Vision
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              To be the leading global provider of innovative and high-quality
              health and beauty solutions, empowering individuals and businesses
              to achieve their wellness and aesthetic aspirations with
              confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why ADAA"
            title="Built for clinics, retailers and everyday wellness"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {usps.map((u) => (
              <div
                key={u.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900"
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
