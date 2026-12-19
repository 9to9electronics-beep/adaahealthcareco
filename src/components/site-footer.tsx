import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { LogoFull } from "@/components/logo";
import { categories, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-16 lg:grid-cols-4">
        <div>
          <div className="inline-flex rounded-2xl bg-white p-3 shadow-lg shadow-black/20">
            <LogoFull className="w-40" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            We are committed to delivering innovative and reliable healthcare
            solutions, with a strong presence across medical devices,
            pharmaceuticals, nutritional supplements and skincare.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            {site.name} | {site.registration} | Est. {site.established} |{" "}
            {site.secondaryAddress}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid size-9 place-items-center rounded-full border border-slate-800 transition-colors hover:border-cyan-500 hover:text-cyan-400"
            >
              <Facebook className="size-4" />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid size-9 place-items-center rounded-full border border-slate-800 transition-colors hover:border-cyan-500 hover:text-cyan-400"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
            Useful Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link className="break-all hover:text-cyan-400" href="/about-us">About Us</Link></li>
            <li><Link className="break-all hover:text-cyan-400" href="/products">Products</Link></li>
            <li><Link className="break-all hover:text-cyan-400" href="/contact-us">Contact Us</Link></li>
            <li><Link className="break-all hover:text-cyan-400" href="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
            Our Ranges
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link className="break-all hover:text-cyan-400" href={`/products/${c.slug}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-widest text-white uppercase">
            Get In Touch
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-cyan-400" />
              <a href={`tel:${site.phoneRaw}`} className="break-all hover:text-cyan-400">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-cyan-400" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-cyan-400">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-cyan-400" />
              <span className="break-words">{site.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs sm:px-6 text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
          </p>
          <p>
            <a href={site.domain} className="break-all hover:text-cyan-400">
              {site.domain}
            </a>
          </p>
          <p>Photography via Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
