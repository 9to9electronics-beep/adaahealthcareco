import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} — Doha, Qatar. Phone ${site.phone}, email ${site.email}.`,
};

const details = [
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phoneRaw}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Head Office", value: site.address, href: undefined },
  { icon: Clock, label: "Working Hours", value: "Sunday – Friday, 9:00 – 18:00 (GMT+3)", href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s connect with our team"
        description="We are here to support your health journey. Partner with us for a healthier tomorrow."
        crumbs={[{ href: "/", label: "Home" }, { href: "/contact-us", label: "Contact Us" }]}
      />

      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Get in touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Don&apos;t miss our future updates. Our team is ready to assist
              you with product sourcing, quotations and shipping to any
              destination.
            </p>

            <ul className="mt-8 space-y-4">
              {details.map((d) => (
                <li
                  key={d.label}
                  className="flex gap-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-600/10 text-teal-600 dark:text-teal-400">
                    <d.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
                      {d.label}
                    </p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="mt-1 block text-sm font-medium text-slate-900 hover:text-teal-600 dark:text-white dark:hover:text-teal-400"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                        {d.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-600/30 bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-100 dark:bg-teal-950/40 dark:text-teal-400"
            >
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
              <Image
                src="/images/address-card.jpg"
                alt={`ADAA Healthcare Co. address card — ${site.address}`}
                width={1384}
                height={853}
                className="h-auto w-full object-cover"
              />
              <figcaption className="px-5 py-3 text-xs text-slate-500 dark:text-slate-400">
                Address card — {site.address}
              </figcaption>
            </figure>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
