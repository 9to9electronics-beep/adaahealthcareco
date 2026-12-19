"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";

import { LogoMark } from "@/components/logo";
import { categories, navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
    <div className="flex items-center justify-between gap-3 bg-slate-950 px-4 py-2 text-xs text-slate-300 md:hidden">
      <a
        href={`tel:${site.phoneRaw}`}
        className="flex min-h-8 items-center gap-1.5 font-semibold text-white"
      >
        <Phone className="size-3.5 text-cyan-400" />
        {site.phone}
      </a>
      <a
        href={`mailto:${site.email}`}
        className="flex min-h-8 items-center gap-1.5"
      >
        <Mail className="size-3.5 text-cyan-400" />
        Email us
      </a>
    </div>

    <header className="sticky top-0 z-50 w-full">
      <div className="hidden bg-slate-950 text-slate-300 md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 text-xs">
          <p className="flex items-center gap-2">
            <MapPin className="size-3.5 text-cyan-400" />
            {site.address}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${site.phoneRaw}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 text-cyan-400" />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="size-3.5 text-cyan-400" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:h-18 md:gap-6 md:px-6">
          <Link href="/" aria-label={site.name} className="group flex items-center gap-2.5">
            <LogoMark size={42} />
            <span className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                ADAA
              </span>
              <span className="text-[11px] font-bold tracking-[0.16em] text-blue-600 uppercase dark:text-cyan-400">
                Healthcare Trading
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.label === "Products" ? (
                <div key={link.href} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(link.href)
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-cyan-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    )}
                  >
                    {link.label}
                    <ChevronDown className="size-3.5" />
                  </Link>
                  {open && (
                    <div className="absolute top-full left-0 w-72 pt-2">
                      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
                        {categories.map((c) => (
                          <Link
                            key={c.slug}
                            href={`/products/${c.slug}`}
                            onMouseEnter={() => setOpen(true)}
                            onMouseLeave={() => setOpen(false)}
                            className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-blue-50 dark:hover:bg-slate-800"
                          >
                            <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                              {c.name}
                            </span>
                            <span className="block text-xs text-slate-500 dark:text-slate-400">
                              {c.tagline}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive(link.href)
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-cyan-300"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact-us"
              className="hidden min-h-11 items-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700 sm:inline-flex"
            >
              Enquire Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 lg:hidden dark:border-slate-800 dark:text-slate-200"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                <p className="mb-2 px-3 text-xs font-semibold tracking-widest text-slate-400 uppercase">
                  Product Ranges
                </p>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/products/${c.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block flex min-h-11 items-center rounded-xl px-3 py-3 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <a
                href={`tel:${site.phoneRaw}`}
                className="mt-3 flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-blue-700 dark:text-cyan-400"
              >
                <Phone className="size-4" /> {site.phone}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
    </>
  );
}
