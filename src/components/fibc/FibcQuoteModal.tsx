"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  X,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  Download,
  FileText,
} from "lucide-react";
import { CONFIGURATOR_CONTACT, type FibcConfiguration } from "./fibcConfig";
import { generateFibcSpecPdf } from "@/lib/fibc/generateSpecPdf";
import { ENQUIRY_RECIPIENT_EMAIL } from "@/lib/site";

const quoteSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  country: z.string().min(2, "Country is required"),
  additionalRequirements: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

const inputClass =
  "w-full px-3.5 py-2.5 text-sm bg-white border border-border rounded-xl text-primary-text placeholder:text-secondary-text/50 focus:outline-none focus:ring-2 focus:ring-[#005B7F]/20 focus:border-[#005B7F] transition-all";

export default function FibcQuoteModal({
  open,
  onClose,
  config,
  previewImage,
}: {
  open: boolean;
  onClose: () => void;
  config: FibcConfiguration;
  previewImage: string | null;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionMeta, setSubmissionMeta] = useState<{
    inquiryRef: string;
    submittedAt: string;
    customer: QuoteFormData;
  } | null>(null);
  const submittedRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      additionalRequirements: config.specs.additionalInstructions || "",
    },
  });

  useEffect(() => {
    if (open) {
      submittedRef.current = false;
      setValue("additionalRequirements", config.specs.additionalInstructions || "");
    }
  }, [open, config.specs.additionalInstructions, setValue]);

  if (!open) return null;

  const constructionLabel = config.construction ?? "Not selected";
  const liftingLabel = config.lifting ?? "Not selected";
  const bottomRunningLabel =
    config.lifting === "Bottom Running Loop" ? "Yes (4 sides)" : "Not selected";
  const fillingLabel = config.filling ?? "Not selected";
  const dischargeLabel = config.discharge ?? "Not selected";
  const specialLabel = config.specialFeature ?? "Not selected";
  const printingLabel = config.specs.printing ?? "Not selected";

  const summaryText = [
    `Bag Construction: ${constructionLabel}`,
    `Loop Configuration: ${liftingLabel}`,
    `Bottom Running Loop: ${bottomRunningLabel}`,
    `Top Construction: ${fillingLabel}`,
    `Bottom / Discharge Configuration: ${dischargeLabel}`,
    `Special Features: ${specialLabel}${
      config.specialFeature === "Container Bag"
        ? ` (${config.containerSpouts} left-side open top spout${config.containerSpouts > 1 ? "s" : ""})`
        : ""
    }`,
    `Printing / Branding: ${printingLabel}`,
    `SWL: ${config.specs.safeWorkingLoad} | SF: ${config.specs.safetyFactor}`,
    `Dimensions: ${config.specs.lengthCm} × ${config.specs.widthCm} × ${config.specs.heightCm} cm`,
    `GSM: ${config.specs.fabricGsm} | Colour: ${config.specs.fabricColour}`,
    `Lamination: ${config.specs.lamination} | Liner: ${config.specs.innerLiner}`,
    `UV Stabilisation: ${config.specs.uvStabilisation}`,
  ].join("\n");

  const onSubmit = async (data: QuoteFormData) => {
    if (submittedRef.current || status === "submitting") return;
    submittedRef.current = true;
    setStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          company: data.company,
          email: data.email,
          phone: data.phone,
          productCategory: "FIBC / Jumbo Bags (Custom Configuration)",
          quantity: config.specs.quantity || "On request",
          deliveryDestination: data.country,
          specifications: summaryText,
          message: data.additionalRequirements || undefined,
          fibcConfig: config,
          previewImage: previewImage || undefined,
        }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        inquiryRef?: string;
        submittedAt?: string;
        error?: string;
      };

      if (res.ok && json.success) {
        setSubmissionMeta({
          inquiryRef: json.inquiryRef || `VT-FIBC-${Date.now()}`,
          submittedAt: json.submittedAt || new Date().toISOString().slice(0, 10),
          customer: data,
        });
        setStatus("success");
        reset();
      } else {
        submittedRef.current = false;
        setErrorMessage(json.error || null);
        setStatus("error");
      }
    } catch {
      submittedRef.current = false;
      setErrorMessage(null);
      setStatus("error");
    }
  };

  const handleDownloadJpg = () => {
    if (!previewImage) return;
    const link = document.createElement("a");
    link.href = previewImage;
    link.download = "final-bag-design.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleDownloadPdf = () => {
    if (!submissionMeta) return;
    const doc = generateFibcSpecPdf({
      inquiryRef: submissionMeta.inquiryRef,
      submittedAt: submissionMeta.submittedAt,
      customer: {
        name: submissionMeta.customer.name,
        company: submissionMeta.customer.company,
        email: submissionMeta.customer.email,
        phone: submissionMeta.customer.phone,
        country: submissionMeta.customer.country,
        additionalRequirements: submissionMeta.customer.additionalRequirements,
      },
      config,
      previewImageJpg: previewImage,
    });
    doc.save("bag-specifications.pdf");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-border shadow-2xl overflow-hidden my-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-[#FAFBFC]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#005B7F] font-semibold">
              Custom FIBC Quotation
            </p>
            <h3 className="font-display font-semibold text-lg text-primary-text">
              Request a Quote for This Bag
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full border border-border bg-white text-secondary-text hover:text-primary-text transition-colors"
            aria-label="Close quotation modal"
          >
            <X size={16} />
          </button>
        </div>

        <div data-lenis-prevent className="p-6 max-h-[82vh] overflow-y-auto overscroll-contain">
          {status === "success" && submissionMeta ? (
            <div className="py-8 text-center">
              <div className="p-4 bg-green-50 rounded-full w-14 h-14 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle size={26} className="text-green-600" />
              </div>
              <h4 className="heading-4 text-primary-text mb-2">
                Quote request submitted successfully.
              </h4>
              <p className="font-mono text-xs text-[#005B7F] font-semibold mb-2">
                Inquiry Reference: {submissionMeta.inquiryRef}
              </p>
              <p className="text-sm text-secondary-text max-w-md mx-auto mb-6">
                Your quotation request has been successfully submitted. Our team will review your
                requirements and get back to you.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                {previewImage && (
                  <button
                    type="button"
                    onClick={handleDownloadJpg}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#005B7F] text-[#005B7F] hover:bg-[#F1F6F8] text-xs font-medium transition-colors"
                  >
                    <Download size={14} />
                    <span>Download Design (JPG)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#005B7F] text-[#005B7F] hover:bg-[#F1F6F8] text-xs font-medium transition-colors"
                >
                  <FileText size={14} />
                  <span>Download Specifications (PDF)</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setSubmissionMeta(null);
                  submittedRef.current = false;
                  onClose();
                }}
                className="btn-primary text-sm"
              >
                Return to Configurator
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="rounded-xl border border-border bg-[#F8FAFC] p-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {previewImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={previewImage}
                      alt="3/4 perspective FIBC configuration render"
                      className="w-28 h-24 object-contain rounded-lg border border-border bg-white shrink-0"
                    />
                  )}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs flex-1 w-full">
                    <div>
                      <span className="text-secondary-text">Construction:</span>{" "}
                      <span className="font-medium text-primary-text">{constructionLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Lifting:</span>{" "}
                      <span className="font-medium text-primary-text">{liftingLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Top:</span>{" "}
                      <span className="font-medium text-primary-text">{fillingLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Discharge:</span>{" "}
                      <span className="font-medium text-primary-text">{dischargeLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Feature:</span>{" "}
                      <span className="font-medium text-primary-text">{specialLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Printing:</span>{" "}
                      <span className="font-medium text-primary-text">{printingLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Size:</span>{" "}
                      <span className="font-medium text-primary-text">
                        {config.specs.lengthCm} × {config.specs.widthCm} × {config.specs.heightCm} cm
                      </span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Qty:</span>{" "}
                      <span className="font-medium text-[#005B7F]">{config.specs.quantity}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-border bg-white text-xs">
                <a
                  href={`mailto:${ENQUIRY_RECIPIENT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-primary-text hover:text-[#005B7F] font-medium"
                >
                  <Mail size={13} className="text-[#005B7F]" />
                  <span>{CONFIGURATOR_CONTACT.email}</span>
                </a>
                <a
                  href={`tel:${CONFIGURATOR_CONTACT.phone}`}
                  className="inline-flex items-center gap-1.5 text-primary-text hover:text-[#005B7F] font-medium"
                >
                  <Phone size={13} className="text-[#005B7F]" />
                  <span>{CONFIGURATOR_CONTACT.phone}</span>
                </a>
              </div>

              {status === "error" && (
                <div className="p-3.5 bg-red-50 rounded-xl border border-red-200 flex items-center gap-2.5 text-red-700 text-xs">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>
                    {errorMessage
                      ? `${errorMessage} You can also email ${ENQUIRY_RECIPIENT_EMAIL}.`
                      : `Submission failed. Please try again or email ${ENQUIRY_RECIPIENT_EMAIL}.`}
                  </span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-primary-text mb-1.5">
                    Full Name <span className="text-[#005B7F]">*</span>
                  </label>
                  <input {...register("name")} type="text" placeholder="Your name" className={inputClass} />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-primary-text mb-1.5">
                    Company Name <span className="text-[#005B7F]">*</span>
                  </label>
                  <input {...register("company")} type="text" placeholder="Your company" className={inputClass} />
                  {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-primary-text mb-1.5">
                    Email Address <span className="text-[#005B7F]">*</span>
                  </label>
                  <input {...register("email")} type="email" placeholder="you@company.com" className={inputClass} />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-primary-text mb-1.5">
                    Phone Number <span className="text-[#005B7F]">*</span>
                  </label>
                  <input {...register("phone")} type="tel" placeholder={CONFIGURATOR_CONTACT.phone} className={inputClass} />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-primary-text mb-1.5">
                  Country / Destination <span className="text-[#005B7F]">*</span>
                </label>
                <input {...register("country")} type="text" placeholder="e.g. Germany, UAE, USA" className={inputClass} />
                {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-primary-text mb-1.5">
                  Additional Requirements
                </label>
                <textarea
                  {...register("additionalRequirements")}
                  rows={2}
                  placeholder="Special handling, certifications, packing, or delivery requirements..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#005B7F] hover:bg-[#004763] text-white px-6 py-3 rounded-full text-sm font-medium transition-colors disabled:opacity-60"
              >
                <span>{status === "submitting" ? "Submitting..." : "Submit Quotation Request"}</span>
                {status !== "submitting" && <ArrowRight size={15} />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
