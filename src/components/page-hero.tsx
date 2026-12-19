import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  crumbs = [],
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-950/60" />
        </div>
      )}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        {crumbs.length > 0 && (
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3" />}
                <Link href={c.href} className="transition-colors hover:text-cyan-400">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase">
          <span className="h-px w-6 bg-cyan-500" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
