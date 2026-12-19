import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { CategoryCard, SectionHeading } from "@/components/marketing";
import { categories, getCategory } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Product Range" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const others = categories.filter((c) => c.slug !== category.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={category.name}
        title={category.tagline}
        description={category.description}
        image={category.image}
        imageAlt={category.imageAlt}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Products" },
          { href: `/products/${category.slug}`, label: category.name },
        ]}
      />

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow={category.name}
              title={`Empowering health with ${category.name.toLowerCase()}`}
              description="We prioritise quality and reliability, ensuring each product meets rigorous standards so you can deliver superior care with confidence."
            />
            <ul className="mt-8 space-y-3">
              {category.features.map((f) => (
                <li
                  key={f}
                  className="flex gap-3 text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-600" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact-us"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 sm:px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Book Now <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <Image
              src={category.image}
              alt={category.imageAlt}
              width={1024}
              height={682}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Explore more"
            title="Other product ranges"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
