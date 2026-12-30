"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, Globe, MapPin } from "lucide-react";
import InternalPageBanner from "@/components/layout/InternalPageBanner";
import { SITE } from "@/lib/site";

const SECTIONS = [
  { id: "introduction", number: "01", title: "Introduction" },
  { id: "information-we-collect", number: "02", title: "Information We Collect" },
  { id: "how-we-use", number: "03", title: "How We Use Your Information" },
  { id: "sharing-of-information", number: "04", title: "Sharing of Information" },
  { id: "cookies-and-tracking", number: "05", title: "Cookies and Website Tracking" },
  { id: "data-security", number: "06", title: "Data Security" },
  { id: "data-retention", number: "07", title: "Data Retention" },
  { id: "international-transfers", number: "08", title: "International Data Transfers" },
  { id: "third-party-websites", number: "09", title: "Third-Party Websites" },
  { id: "your-privacy-rights", number: "10", title: "Your Privacy Rights" },
  { id: "childrens-privacy", number: "11", title: "Children's Privacy" },
  { id: "changes-to-policy", number: "12", title: "Changes to This Privacy Policy" },
] as const;

export default function PrivacyContent() {
  return (
    <>
      <InternalPageBanner
        eyebrow="Vihani Transoceanic Pvt. Ltd."
        title="Privacy Policy"
        description="How we collect, use, store, protect, and disclose personal and business information when you visit our website or communicate with us."
      />

      <section className="bg-white border-t border-slate-200 py-[clamp(48px,7vh,96px)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sidebar: Document Info & Quick Navigation */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[calc(clamp(4rem,4.5vw,5.5rem)+24px)] space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#005B7F] font-semibold mb-3">
                  Policy Details
                </p>
                <dl className="space-y-2.5 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Company</dt>
                    <dd className="font-medium text-slate-900">
                      Vihani Transoceanic Pvt. Ltd.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Effective Date</dt>
                    <dd className="font-medium text-slate-900">
                      26 December 2026
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Website</dt>
                    <dd>
                      <a
                        href="https://www.vihanitransoceanic.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#005B7F] hover:underline break-all"
                      >
                        www.vihanitransoceanic.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <nav
                aria-label="Privacy policy sections"
                className="hidden lg:block rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold mb-3">
                  Contents
                </p>
                <ol className="space-y-1.5 text-sm">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex items-baseline gap-2.5 py-1 text-slate-600 hover:text-[#005B7F] transition-colors"
                      >
                        <span className="font-mono text-[11px] text-slate-400">
                          {s.number}
                        </span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            {/* Main Policy Content */}
            <article className="lg:col-span-8 max-w-[72ch] space-y-10 text-[16px] leading-[1.7] text-slate-600">
              {/* 1. Introduction */}
              <section id="introduction" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  1. Introduction
                </h2>
                <div className="space-y-3">
                  <p>
                    Vihani Transoceanic Pvt. Ltd. (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or
                    &ldquo;us&rdquo;) respects the privacy of visitors, customers, suppliers,
                    business partners and other individuals who interact with our
                    website.
                  </p>
                  <p>
                    This Privacy Policy explains how we collect, use, store,
                    protect and disclose personal information when you visit our
                    website or communicate with us through our online platforms.
                  </p>
                  <p>
                    By using our website, you acknowledge that you have read and
                    understood this Privacy Policy.
                  </p>
                </div>
              </section>

              <hr className="border-slate-200" />

              {/* 2. Information We Collect */}
              <section id="information-we-collect" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  2. Information We Collect
                </h2>
                <p className="mb-5">
                  We may collect the following categories of information:
                </p>

                <div className="space-y-6">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                    <h3 className="text-base font-semibold text-slate-900 mb-2.5">
                      A. Personal Information
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>Name and designation.</li>
                      <li>Company or organisation name.</li>
                      <li>Email address.</li>
                      <li>Contact number and WhatsApp number.</li>
                      <li>Business address and country.</li>
                      <li>
                        Other information voluntarily submitted through our
                        contact or enquiry forms.
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">
                      B. Business Information
                    </h3>
                    <p className="mb-2.5">
                      When you contact us regarding our products or services, we
                      may collect:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>Product requirements and specifications.</li>
                      <li>Purchase enquiries and quotation requests.</li>
                      <li>Business and shipping details.</li>
                      <li>Communication and transaction-related information.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                    <h3 className="text-base font-semibold text-slate-900 mb-2">
                      C. Technical Information
                    </h3>
                    <p className="mb-2.5">
                      When you visit our website, certain technical information
                      may be collected automatically, including:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>IP address.</li>
                      <li>Browser type and version.</li>
                      <li>Device information.</li>
                      <li>Website usage and browsing activity.</li>
                      <li>Cookies and similar technologies.</li>
                    </ul>
                  </div>
                </div>
              </section>

              <hr className="border-slate-200" />

              {/* 3. How We Use Your Information */}
              <section id="how-we-use" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  3. How We Use Your Information
                </h2>
                <p className="mb-3">
                  We may use the information collected for the following
                  purposes:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>To respond to business enquiries and customer requests.</li>
                  <li>
                    To provide product information, quotations and commercial
                    proposals.
                  </li>
                  <li>
                    To communicate regarding PP woven bags, FIBC bags, BOPP bags
                    and related products.
                  </li>
                  <li>To process and manage business transactions.</li>
                  <li>
                    To improve our website, products and customer experience.
                  </li>
                  <li>
                    To share relevant business updates and company information.
                  </li>
                  <li>
                    To maintain business, legal and regulatory records.
                  </li>
                  <li>
                    To prevent fraud, misuse and unauthorised activities.
                  </li>
                </ul>
              </section>

              <hr className="border-slate-200" />

              {/* 4. Sharing of Information */}
              <section id="sharing-of-information" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  4. Sharing of Information
                </h2>
                <p className="mb-3 font-medium text-slate-800">
                  Vihani Transoceanic Pvt. Ltd. does not sell, rent or trade
                  personal information to third parties.
                </p>
                <p className="mb-3">
                  However, we may share relevant information with:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 mb-3">
                  <li>
                    Service providers supporting our website, hosting and IT
                    infrastructure.
                  </li>
                  <li>
                    Logistics, shipping and freight service providers when
                    required for business transactions.
                  </li>
                  <li>
                    Banks, financial institutions and professional advisers
                    where necessary.
                  </li>
                  <li>
                    Government authorities and regulatory bodies when required by
                    applicable law.
                  </li>
                  <li>
                    Business partners and other parties where necessary to
                    fulfil your request or complete a transaction.
                  </li>
                </ul>
                <p>
                  We take reasonable steps to ensure that such parties handle
                  information responsibly.
                </p>
              </section>

              <hr className="border-slate-200" />

              {/* 5. Cookies and Website Tracking */}
              <section id="cookies-and-tracking" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  5. Cookies and Website Tracking
                </h2>
                <p className="mb-3">
                  Our website may use cookies and similar technologies to
                  improve website functionality and user experience.
                </p>
                <p className="mb-2.5">Cookies may help us:</p>
                <ul className="list-disc pl-5 space-y-1.5 mb-3">
                  <li>Understand website visitor activity.</li>
                  <li>Improve website performance.</li>
                  <li>Remember certain website preferences.</li>
                  <li>Analyse website traffic and usage patterns.</li>
                </ul>
                <p>
                  You may manage or disable cookies through your browser
                  settings. Please note that disabling certain cookies may
                  affect website functionality.
                </p>
              </section>

              <hr className="border-slate-200" />

              {/* 6. Data Security */}
              <section id="data-security" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  6. Data Security
                </h2>
                <div className="space-y-3">
                  <p>
                    We take reasonable technical and organisational measures to
                    protect personal information against unauthorised access,
                    disclosure, alteration, loss or misuse.
                  </p>
                  <p>
                    Although we strive to protect your information, no method of
                    electronic transmission or storage is completely secure.
                    Therefore, we cannot guarantee absolute security.
                  </p>
                </div>
              </section>

              <hr className="border-slate-200" />

              {/* 7. Data Retention */}
              <section id="data-retention" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  7. Data Retention
                </h2>
                <div className="space-y-3">
                  <p>
                    We retain personal information only for as long as
                    reasonably necessary to fulfil the purposes described in
                    this Privacy Policy, including business requirements,
                    contractual obligations, legal compliance and dispute
                    resolution.
                  </p>
                  <p>
                    When information is no longer required, we take reasonable
                    steps to delete or securely dispose of it, subject to
                    applicable legal requirements.
                  </p>
                </div>
              </section>

              <hr className="border-slate-200" />

              {/* 8. International Data Transfers */}
              <section id="international-transfers" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  8. International Data Transfers
                </h2>
                <div className="space-y-3">
                  <p>
                    As an export-oriented company dealing with customers and
                    business partners across different countries, certain
                    business-related information may be transferred or accessed
                    internationally where necessary to fulfil business
                    requirements.
                  </p>
                  <p>
                    We take reasonable steps to ensure that such transfers are
                    handled in accordance with applicable data protection laws.
                  </p>
                </div>
              </section>

              <hr className="border-slate-200" />

              {/* 9. Third-Party Websites */}
              <section id="third-party-websites" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  9. Third-Party Websites
                </h2>
                <div className="space-y-3">
                  <p>
                    Our website may contain links to third-party websites,
                    platforms or services.
                  </p>
                  <p>
                    Vihani Transoceanic Pvt. Ltd. is not responsible for the
                    privacy policies, content or security practices of external
                    websites. Visitors are encouraged to review the privacy
                    policies of those websites before sharing personal
                    information.
                  </p>
                </div>
              </section>

              <hr className="border-slate-200" />

              {/* 10. Your Privacy Rights */}
              <section id="your-privacy-rights" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  10. Your Privacy Rights
                </h2>
                <p className="mb-3">
                  Subject to applicable laws, you may have the right to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 mb-3">
                  <li>
                    Request information about personal data collected by us.
                  </li>
                  <li>
                    Request correction of inaccurate or incomplete information.
                  </li>
                  <li>
                    Request deletion of personal information where legally
                    permissible.
                  </li>
                  <li>
                    Withdraw consent where processing is based on consent.
                  </li>
                  <li>
                    Raise concerns or complaints regarding the handling of your
                    personal information.
                  </li>
                </ul>
                <p>
                  To exercise any applicable privacy rights, please contact us
                  using the details provided below.
                </p>
              </section>

              <hr className="border-slate-200" />

              {/* 11. Children's Privacy */}
              <section id="childrens-privacy" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  11. Children&apos;s Privacy
                </h2>
                <p>
                  Our website and business services are intended for business
                  and professional use. We do not knowingly collect personal
                  information from children in connection with our business
                  activities.
                </p>
              </section>

              <hr className="border-slate-200" />

              {/* 12. Changes to This Privacy Policy */}
              <section id="changes-to-policy" className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-[-0.02em] mb-3">
                  12. Changes to This Privacy Policy
                </h2>
                <div className="space-y-3">
                  <p>
                    We reserve the right to update or modify this Privacy Policy
                    from time to time to reflect changes in our business
                    practices, technology or applicable laws.
                  </p>
                  <p>
                    Any updates will be published on this page along with the
                    revised effective date.
                  </p>
                </div>
              </section>

              {/* Contact Box */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">
                  Contact Us
                </h3>
                <p className="text-sm text-slate-600">
                  If you have any questions about this Privacy Policy or wish to
                  exercise your privacy rights, please reach out to us:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <a
                    href={`mailto:${SITE.contactEmail}`}
                    className="inline-flex items-center gap-2 text-slate-800 hover:text-[#005B7F] transition-colors"
                  >
                    <Mail size={15} className="text-[#005B7F] shrink-0" />
                    <span>{SITE.contactEmail}</span>
                  </a>
                  <a
                    href={SITE.contactPhoneHref}
                    className="inline-flex items-center gap-2 text-slate-800 hover:text-[#005B7F] transition-colors"
                  >
                    <Phone size={15} className="text-[#005B7F] shrink-0" />
                    <span>{SITE.contactPhone}</span>
                  </a>
                  <a
                    href="https://www.vihanitransoceanic.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-800 hover:text-[#005B7F] transition-colors"
                  >
                    <Globe size={15} className="text-[#005B7F] shrink-0" />
                    <span>www.vihanitransoceanic.com</span>
                  </a>
                  <div className="inline-flex items-start gap-2 text-slate-700">
                    <MapPin size={15} className="text-[#005B7F] shrink-0 mt-0.5" />
                    <span>{SITE.formattedAddress}</span>
                  </div>
                </div>
                <div className="pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-sm font-medium text-[#005B7F] hover:underline"
                  >
                    Go to Contact Page &rarr;
                  </Link>
                </div>
              </div>

              <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                &copy; 2026 Vihani Transoceanic Pvt. Ltd. All Rights Reserved.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
