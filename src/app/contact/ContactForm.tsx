"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Phone, Mail, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageContext";
import { ENQUIRY_RECIPIENT_EMAIL, SITE } from "@/lib/site";
import GsapScope from "@/components/motion/GsapScope";
import InternalPageBanner from "@/components/layout/InternalPageBanner";

const PRODUCT_CATEGORIES = [
  "FIBC / Jumbo Bags",
  "PP Woven Sacks and Bags",
  "PP Pouches & Flexible Packaging",
  "PP Fabric Rolls",
  "BOPP Bags",
  "Tarpaulins",
  "HDPE / LDPE Products",
  "Geotextiles",
  "Other / Multiple Products",
];

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  productCategory: z.string().min(1, "Please select a product category"),
  quantity: z.string().min(1, "Required quantity is needed for quotation"),
  specifications: z.string().optional(),
  deliveryDestination: z.string().min(1, "Delivery destination is required"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function InputField({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-primary-text mb-2">
        {label}
        {required && <span className="text-primary ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1.5">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full px-4 py-3 text-sm bg-white border border-border rounded-xl text-primary-text placeholder:text-secondary-text/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

export default function ContactPageClient() {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inquiryRef, setInquiryRef] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    if (submittingRef.current || status === "submitting") return;
    submittingRef.current = true;
    setStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
        inquiryRef?: string;
      };

      if (res.ok && json.success) {
        setInquiryRef(json.inquiryRef ?? null);
        setStatus("success");
        reset();
      } else {
        setErrorMessage(json.error || null);
        setStatus("error");
      }
    } catch {
      setErrorMessage(null);
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <GsapScope>
      <InternalPageBanner
        eyebrow={t("contact.eyebrow")}
        title={t("contact.heading")}
        description={t("contact.body")}
      />

      {/* Contact + Form */}
      <section className="section-padding bg-background">
        <div data-gsap="section" className="container-wide">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
            {/* Direct contact */}
            <div>
              <h2 className="heading-4 text-primary-text mb-8">{t("contact.direct.heading")}</h2>
              <div className="space-y-4">
                {/* Contact Sales (Dhrutika) */}
                <div className="p-5 bg-subtle-surface rounded-2xl border border-border">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white border border-border rounded-xl shrink-0 shadow-sm">
                      <Mail size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-secondary-text mb-1 uppercase tracking-wider font-semibold">
                        {t("contact.direct.contact_sales_label")}
                      </p>
                      <p className="font-medium text-primary-text text-sm sm:text-base mb-1">
                        {SITE.contactName}
                      </p>
                      <a
                        href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                        className="font-medium text-primary-text hover:text-primary transition-colors block text-sm sm:text-base"
                      >
                        {SITE.contactEmail}
                      </a>
                      <a
                        href={SITE.contactPhoneHref}
                        className="inline-flex items-center gap-1.5 font-medium text-primary-text hover:text-primary transition-colors text-sm sm:text-base mt-1.5"
                      >
                        <Phone size={14} className="text-primary shrink-0" />
                        <span dir="ltr">{SITE.contactPhone}</span>
                      </a>
                      <p className="text-xs text-secondary-text mt-1.5">
                        {t("contact.direct.contact_sales_note")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sales Email */}
                <div className="p-5 bg-subtle-surface rounded-2xl border border-border">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white border border-border rounded-xl shrink-0 shadow-sm">
                      <Mail size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-secondary-text mb-1 uppercase tracking-wider font-semibold">
                        {t("contact.direct.sales_label")}
                      </p>
                      <a
                        href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                        className="font-medium text-primary-text hover:text-primary transition-colors block text-sm sm:text-base"
                      >
                        {SITE.salesEmail}
                      </a>
                      <p className="text-xs text-secondary-text mt-1">
                        {t("contact.direct.sales_note")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Office Address */}
                <div className="p-5 bg-subtle-surface rounded-2xl border border-border">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white border border-border rounded-xl shrink-0 shadow-sm">
                      <MapPin size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-secondary-text mb-1 uppercase tracking-wider font-semibold">
                        {t("contact.direct.office_label")}
                      </p>
                      <address className="not-italic text-sm sm:text-base font-medium text-primary-text leading-relaxed">
                        {SITE.address.line1}
                        <br />
                        {SITE.address.line2}
                        <br />
                        {SITE.address.city}, {SITE.address.country}
                      </address>
                    </div>
                  </div>
                </div>

                {/* Supporting global supply visual with refined corners and soft shadow */}
                <div className="image-frame aspect-[16/10] mt-8">
                  <Image
                    src="/vihani-contact-global-supply.webp"
                    alt="Vihani international supply coordination and global packaging distribution"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Enquiry form */}
            <div>
              {status === "success" ? (
                <div className="p-10 bg-subtle-surface rounded-2xl border border-border text-center">
                  <div className="p-4 bg-green-50 rounded-full w-16 h-16 mx-auto mb-5 flex items-center justify-center">
                    <CheckCircle size={28} className="text-green-600" />
                  </div>
                  <h3 className="heading-4 text-primary-text mb-3">
                    {t("contact.form.success_heading")}
                  </h3>
                  {inquiryRef && (
                    <p className="font-mono text-xs text-primary font-semibold mb-2">
                      Reference: {inquiryRef}
                    </p>
                  )}
                  <p className="body-base text-secondary-text max-w-sm mx-auto">
                    {t("contact.form.success_body")}
                  </p>
                  <button
                    onClick={() => {
                      setInquiryRef(null);
                      setStatus("idle");
                    }}
                    className="mt-6 btn-secondary text-sm"
                  >
                    {t("contact.form.send_another")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-white p-8 sm:p-10 rounded-2xl border border-border shadow-[0_4px_24px_-4px_rgba(23,43,53,0.06)]" noValidate>
                  {status === "error" && (
                    <div className="p-4 bg-red-50 rounded-xl border border-red-200 flex items-center gap-3 text-red-700">
                      <AlertCircle size={16} className="shrink-0" />
                      <p className="text-sm">
                        {errorMessage || `${t("contact.form.error_heading")} ${t("contact.form.error_body")}`}
                      </p>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label={t("contact.form.name")}
                      error={errors.name?.message}
                      required
                    >
                      <input
                        {...register("name")}
                        type="text"
                        placeholder={t("contact.form.name_placeholder")}
                        className={inputClass}
                        autoComplete="name"
                      />
                    </InputField>

                    <InputField
                      label={t("contact.form.company")}
                      error={errors.company?.message}
                      required
                    >
                      <input
                        {...register("company")}
                        type="text"
                        placeholder={t("contact.form.company_placeholder")}
                        className={inputClass}
                        autoComplete="organization"
                      />
                    </InputField>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label={t("contact.form.email")}
                      error={errors.email?.message}
                      required
                    >
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="you@company.com"
                        className={inputClass}
                        autoComplete="email"
                      />
                    </InputField>

                    <InputField
                      label={t("contact.form.phone")}
                      error={errors.phone?.message}
                      required
                    >
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="+1 234 567 8900"
                        className={inputClass}
                        autoComplete="tel"
                      />
                    </InputField>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label={t("contact.form.product_category")}
                      error={errors.productCategory?.message}
                      required
                    >
                      <select {...register("productCategory")} className={inputClass}>
                        <option value="">{t("contact.form.select_product")}</option>
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </InputField>

                    <InputField
                      label={t("contact.form.quantity")}
                      error={errors.quantity?.message}
                      required
                    >
                      <input
                        {...register("quantity")}
                        type="text"
                        placeholder={t("contact.form.quantity_placeholder")}
                        className={inputClass}
                      />
                    </InputField>
                  </div>

                  <InputField
                    label={t("contact.form.specifications")}
                    error={errors.specifications?.message}
                  >
                    <textarea
                      {...register("specifications")}
                      rows={3}
                      placeholder={t("contact.form.specifications_placeholder")}
                      className={`${inputClass} resize-none`}
                    />
                  </InputField>

                  <InputField
                    label={t("contact.form.delivery")}
                    error={errors.deliveryDestination?.message}
                    required
                  >
                    <input
                      {...register("deliveryDestination")}
                      type="text"
                      placeholder={t("contact.form.delivery_placeholder")}
                      className={inputClass}
                    />
                  </InputField>

                  <InputField
                    label={t("contact.form.message")}
                    error={errors.message?.message}
                  >
                    <textarea
                      {...register("message")}
                      rows={3}
                      placeholder={t("contact.form.message_placeholder")}
                      className={`${inputClass} resize-none`}
                    />
                  </InputField>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {status === "submitting" ? t("contact.form.submitting") : t("contact.form.submit")}
                    {status !== "submitting" && <ArrowRight size={15} />}
                  </button>

                  <p className="text-xs text-secondary-text text-center">
                    {t("contact.form.footer_note")}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </GsapScope>
  );
}
