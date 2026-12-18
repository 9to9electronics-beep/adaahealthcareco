import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
};

const sections = [
  {
    title: "Information we collect",
    body: "When you contact us we collect the details you provide, such as your name, email address, phone number, organisation and the nature of your enquiry. We also collect basic technical information required to operate and secure this website.",
  },
  {
    title: "How we use your information",
    body: "Your information is used to respond to enquiries, prepare quotations, arrange shipments and fulfil orders. We may also use aggregated data to understand how the website is used so we can improve our products and services.",
  },
  {
    title: "Sharing and third parties",
    body: "We do not sell your personal information. We share it only with the logistics, payment and supplier partners required to deliver your order, and where required by law or to protect our legitimate business interests.",
  },
  {
    title: "Data retention and security",
    body: "We retain enquiry and order records only for as long as required for business, legal and regulatory purposes. All data is protected with appropriate technical and organisational safeguards.",
  },
  {
    title: "Your rights",
    body: "You may request access to, correction of, or deletion of the personal information we hold about you. Contact us using the details on this page and we will respond promptly.",
  },
  {
    title: "Cookies",
    body: "This website uses only the cookies necessary to run the site and understand usage. You can disable cookies in your browser, though some functionality may be limited.",
  },
  {
    title: "Updates to this policy",
    body: "We review this policy periodically. Any material changes will be reflected on this page, with the revision date shown below.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${site.name} collects, uses and protects your information.`}
        crumbs={[{ href: "/", label: "Home" }, { href: "/privacy-policy", label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="space-y-10">
            {sections.map((s, i) => (
              <section key={s.title}>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  <span className="mr-3 text-blue-600">{String(i + 1).padStart(2, "0")}.</span>
                  {s.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {s.body}
                </p>
              </section>
            ))}
          </div>
          <p className="mt-12 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800">
            Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {site.name} · {site.registration}
          </p>
        </div>
      </section>
    </>
  );
}
