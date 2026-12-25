"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  Eye,
  Image as ImageIcon,
  Info,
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

function createDraftRef() {
  const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `VT-FIBC-${dateStamp}-${rand}`;
}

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
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "preview_mode" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [draftRef, setDraftRef] = useState<string>(() => createDraftRef());
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [activePreview, setActivePreview] = useState<
    "none" | "email" | "pdf" | "jpg"
  >("none");
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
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
    watch,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      additionalRequirements: config.specs.additionalInstructions || "",
    },
  });

  const watchedCustomer = watch();

  // Preload official white Vihani logo for client-side PDF generation
  useEffect(() => {
    let active = true;
    fetch("/vihani-logo-white.png")
      .then((r) => (r.ok ? r.blob() : null))
      .then((blob) => {
        if (!blob || !active) return;
        const reader = new FileReader();
        reader.onloadend = () => {
          if (active && typeof reader.result === "string") {
            setLogoDataUrl(reader.result);
          }
        };
        reader.readAsDataURL(blob);
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, []);

  const [openTop, setOpenTop] = useState<number>(32);

  useEffect(() => {
    if (open) {
      submittedRef.current = false;
      setDraftRef(createDraftRef());
      setValue("additionalRequirements", config.specs.additionalInstructions || "");
      setOpenTop(Math.max(24, window.scrollY + 24));
    }
  }, [open, config.specs.additionalInstructions, setValue]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
    };
  }, [pdfPreviewUrl]);

  const activeRequestId = submissionMeta?.inquiryRef ?? draftRef;
  const activeDate =
    submissionMeta?.submittedAt ?? new Date().toISOString().slice(0, 10);

  const isContainer = config.specialFeature === "Container Bag";
  const isPlaten = config.specialFeature === "Platen Bags";

  const constructionLabel = isContainer
    ? "Container Bag (Wide Rectangular Cuboid)"
    : isPlaten
      ? "Platen Bags (Rectangular Cuboid)"
      : config.construction ?? "Standard FIBC";
  const liftingLabel = isPlaten
    ? "Integrated Front & Back Vertical Webbing Loops"
    : config.lifting ?? "Not selected";
  const fillingLabel = isContainer
    ? "Full Right-Side Flap Opening (Closed Top)"
    : isPlaten
      ? "Closed Top Panel"
      : config.filling ?? "Open Top";
  const dischargeLabel =
    isContainer || isPlaten
      ? "Closed Base"
      : config.discharge ?? "Open Bottom";
  const specialLabel = config.specialFeature ?? "None";
  const printingLabel = config.specs.printing ?? "Unprinted";

  const summaryText = useMemo(
    () =>
      [
        `Bag Construction: ${constructionLabel}`,
        `Lifting Configuration: ${liftingLabel}`,
        `Top / Filling Option: ${fillingLabel}`,
        `Bottom / Discharge Option: ${dischargeLabel}`,
        `Special Features: ${specialLabel}`,
        `Printing / Branding: ${printingLabel}`,
        `SWL: ${config.specs.safeWorkingLoad} | SF: ${config.specs.safetyFactor}`,
        `Dimensions: ${config.specs.lengthCm} × ${config.specs.widthCm} × ${config.specs.heightCm} cm`,
        `GSM: ${config.specs.fabricGsm} | Colour: ${config.specs.fabricColour}`,
        `Lamination: ${config.specs.lamination} | Liner: ${config.specs.innerLiner}`,
        `UV Stabilisation: ${config.specs.uvStabilisation}`,
      ].join("\n"),
    [
      constructionLabel,
      liftingLabel,
      fillingLabel,
      dischargeLabel,
      specialLabel,
      printingLabel,
      config.specs,
    ]
  );

  if (!open) return null;

  const currentCustomerForDocs = submissionMeta?.customer ?? {
    name: watchedCustomer.name?.trim() || "Prospective Customer",
    company: watchedCustomer.company?.trim() || "—",
    email: watchedCustomer.email?.trim() || "—",
    phone: watchedCustomer.phone?.trim() || "—",
    country: watchedCustomer.country?.trim() || "—",
    additionalRequirements: watchedCustomer.additionalRequirements?.trim() || "",
  };

  const buildPdfDoc = () => {
    setPdfError(null);
    return generateFibcSpecPdf({
      inquiryRef: activeRequestId,
      submittedAt: activeDate,
      customer: currentCustomerForDocs,
      config,
      previewImageJpg: previewImage,
      logoBase64: logoDataUrl,
    });
  };

  const handleDownloadJpg = () => {
    if (!previewImage) return;
    const link = document.createElement("a");
    link.href = previewImage;
    link.download = `Vihani_Bag_Design_${activeRequestId}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPdf = () => {
    try {
      const doc = buildPdfDoc();
      doc.save(`Vihani_FIBC_Quote_${activeRequestId}.pdf`);
    } catch {
      setPdfError("Unable to generate PDF. Please check your configuration.");
    }
  };

  const handlePreviewPdf = () => {
    try {
      const doc = buildPdfDoc();
      const blob = doc.output("blob");
      if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
      const url = URL.createObjectURL(blob);
      setPdfPreviewUrl(url);
      setActivePreview("pdf");
    } catch {
      setPdfError("Unable to generate PDF preview. Please try again.");
    }
  };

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
        mode?: string;
        error?: string;
      };

      if (res.ok && json.success) {
        setSubmissionMeta({
          inquiryRef: json.inquiryRef || draftRef,
          submittedAt: json.submittedAt || activeDate,
          customer: data,
        });
        setStatus("success");
        reset();
      } else if (res.status === 503 || json.mode === "preview_only") {
        // Email delivery not configured: switch to Preview Mode without losing form data
        submittedRef.current = false;
        setSubmissionMeta({
          inquiryRef: draftRef,
          submittedAt: activeDate,
          customer: data,
        });
        setStatus("preview_mode");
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

  const previewToolbar = (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <button
        type="button"
        onClick={() => setActivePreview("email")}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-white hover:border-[#005B7F] text-xs font-medium text-primary-text hover:text-[#005B7F] transition-colors"
      >
        <Mail size={13} className="text-[#005B7F]" />
        <span>Preview Email</span>
      </button>
      <button
        type="button"
        onClick={handlePreviewPdf}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-white hover:border-[#005B7F] text-xs font-medium text-primary-text hover:text-[#005B7F] transition-colors"
      >
        <Eye size={13} className="text-[#005B7F]" />
        <span>Preview PDF</span>
      </button>
      <button
        type="button"
        onClick={handleDownloadPdf}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#005B7F] bg-[#F1F6F8] hover:bg-[#E4EFF4] text-xs font-medium text-[#005B7F] transition-colors"
      >
        <FileText size={13} />
        <span>Download PDF</span>
      </button>
      {previewImage && (
        <button
          type="button"
          onClick={handleDownloadJpg}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#005B7F] bg-white hover:bg-[#F1F6F8] text-xs font-medium text-[#005B7F] transition-colors"
        >
          <Download size={13} />
          <span>Download Design JPG</span>
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Non-scroll-locking backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Page-flow positioned popup card (scrolls naturally with the webpage) */}
      <div
        style={{ top: `${openTop}px` }}
        className="absolute inset-x-0 z-50 flex justify-center px-3 sm:px-5 pb-10 pointer-events-none"
      >
        <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-border shadow-2xl overflow-hidden pointer-events-auto">
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-border bg-[#FAFBFC]">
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

          <div className="p-5 sm:p-6">
          {/* Email Preview Overlay */}
          {activePreview === "email" && (
            <div className="mb-5 rounded-xl border border-[#005B7F]/35 bg-white shadow-md overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#005B7F] text-white text-xs">
                <span className="font-semibold">Email Preview (Vihani Quote Request)</span>
                <button
                  type="button"
                  onClick={() => setActivePreview("none")}
                  className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-[11px]"
                >
                  Close Preview
                </button>
              </div>
              <div className="p-4 text-xs space-y-2.5 bg-[#FAFBFC] border-b border-border">
                <div>
                  <span className="text-secondary-text font-medium">To:</span>{" "}
                  <span className="text-primary-text font-semibold">{ENQUIRY_RECIPIENT_EMAIL}</span>
                </div>
                <div>
                  <span className="text-secondary-text font-medium">Reply-To:</span>{" "}
                  <span className="text-primary-text">{currentCustomerForDocs.email}</span>
                </div>
                <div>
                  <span className="text-secondary-text font-medium">Subject:</span>{" "}
                  <span className="text-primary-text font-semibold">
                    New FIBC Bag Design Quote Request - Vihani Transoceanic
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-secondary-text font-medium">Attachments:</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-border text-[#005B7F] font-mono text-[11px]">
                    <FileText size={11} />
                    Vihani_FIBC_Quote_{activeRequestId}.pdf
                  </span>
                  {previewImage && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-border text-[#005B7F] font-mono text-[11px]">
                      <ImageIcon size={11} />
                      Vihani_Bag_Design_{activeRequestId}.jpg
                    </span>
                  )}
                </div>
              </div>
              <div className="p-4 text-xs text-primary-text space-y-3 leading-relaxed">
                <p>Dear Dhrutika,</p>
                <p>
                  A new FIBC / Jumbo Bag quote request (Ref: <strong>{activeRequestId}</strong>) has
                  been submitted through the Vihani Transoceanic website.
                </p>
                <div className="rounded-lg border border-border bg-[#FAFBFC] p-3 grid sm:grid-cols-2 gap-1.5 text-[11px]">
                  <div><strong>Customer:</strong> {currentCustomerForDocs.name}</div>
                  <div><strong>Company:</strong> {currentCustomerForDocs.company}</div>
                  <div><strong>Email:</strong> {currentCustomerForDocs.email}</div>
                  <div><strong>Phone:</strong> {currentCustomerForDocs.phone}</div>
                  <div><strong>Destination:</strong> {currentCustomerForDocs.country}</div>
                  <div><strong>Quantity:</strong> {config.specs.quantity} bags</div>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-[11px] bg-white border border-border rounded-lg p-3 text-secondary-text">
                  {summaryText}
                </pre>
                {currentCustomerForDocs.additionalRequirements && (
                  <p className="text-[11px]">
                    <strong>Additional Requirements:</strong>{" "}
                    {currentCustomerForDocs.additionalRequirements}
                  </p>
                )}
                <p>
                  Regards,
                  <br />
                  Vihani Transoceanic Website - Automated Quote System
                </p>
              </div>
            </div>
          )}

          {/* PDF Preview Overlay */}
          {activePreview === "pdf" && pdfPreviewUrl && (
            <div className="mb-5 rounded-xl border border-[#005B7F]/35 bg-white shadow-md overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#005B7F] text-white text-xs">
                <span className="font-semibold">
                  PDF Preview — Vihani_FIBC_Quote_{activeRequestId}.pdf
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="px-2.5 py-0.5 rounded bg-white text-[#005B7F] font-semibold text-[11px]"
                  >
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePreview("none")}
                    className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-[11px]"
                  >
                    Close
                  </button>
                </div>
              </div>
              <iframe
                src={pdfPreviewUrl}
                title="Vihani FIBC Quote PDF Preview"
                className="w-full h-[380px] border-0 bg-slate-100"
              />
            </div>
          )}

          {/* JPG Preview Overlay */}
          {activePreview === "jpg" && previewImage && (
            <div className="mb-5 rounded-xl border border-[#005B7F]/35 bg-white shadow-md overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#005B7F] text-white text-xs">
                <span className="font-semibold">
                  3D Design Preview — Vihani_Bag_Design_{activeRequestId}.jpg
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadJpg}
                    className="px-2.5 py-0.5 rounded bg-white text-[#005B7F] font-semibold text-[11px]"
                  >
                    Download JPG
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePreview("none")}
                    className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-[11px]"
                  >
                    Close
                  </button>
                </div>
              </div>
              <div className="p-4 bg-white flex justify-center">
                <img
                  src={previewImage}
                  alt="Configured 3D FIBC bag design"
                  className="max-h-[300px] w-auto object-contain rounded-lg border border-border"
                />
              </div>
            </div>
          )}

          {pdfError && (
            <div className="mb-4 p-3 bg-red-50 rounded-xl border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle size={14} className="shrink-0" />
              <span>{pdfError}</span>
            </div>
          )}

          {status === "success" && submissionMeta ? (
            <div className="py-6 text-center">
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
                Your bag design and quotation request have been submitted successfully. Our team
                will contact you shortly.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
                <button
                  type="button"
                  onClick={() => setActivePreview("email")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-primary-text hover:border-[#005B7F] hover:text-[#005B7F] text-xs font-medium transition-colors"
                >
                  <Mail size={14} />
                  <span>Preview Email</span>
                </button>
                <button
                  type="button"
                  onClick={handlePreviewPdf}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-primary-text hover:border-[#005B7F] hover:text-[#005B7F] text-xs font-medium transition-colors"
                >
                  <Eye size={14} />
                  <span>Preview PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#005B7F] text-[#005B7F] hover:bg-[#F1F6F8] text-xs font-medium transition-colors"
                >
                  <FileText size={14} />
                  <span>Download PDF</span>
                </button>
                {previewImage && (
                  <button
                    type="button"
                    onClick={handleDownloadJpg}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#005B7F] text-[#005B7F] hover:bg-[#F1F6F8] text-xs font-medium transition-colors"
                  >
                    <Download size={14} />
                    <span>Download Design JPG</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#005B7F] text-white text-sm font-medium hover:bg-[#004763] transition-colors"
              >
                Return to Configurator
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {status === "preview_mode" && (
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs space-y-2">
                  <div className="flex items-start gap-2.5">
                    <Info size={16} className="shrink-0 mt-0.5 text-amber-700" />
                    <div>
                      <p className="font-semibold">Preview Mode</p>
                      <p className="mt-0.5 leading-relaxed">
                        Email delivery is not configured yet. You can preview your quote and
                        download the bag design PDF or JPG.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bag render & configuration summary + local preview/download actions */}
              <div className="p-4 rounded-xl border border-border bg-[#FAFBFC] space-y-3">
                <div className="grid sm:grid-cols-[140px_1fr] gap-4 items-center">
                  {previewImage ? (
                    <button
                      type="button"
                      onClick={() => setActivePreview("jpg")}
                      className="group relative aspect-[4/3] rounded-lg border border-border bg-white overflow-hidden"
                      title="Click to preview full-size 3D bag JPG"
                    >
                      <img
                        src={previewImage}
                        alt="Configured 3D FIBC bag"
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-white/90 border border-border text-[9px] font-medium text-[#005B7F]">
                        Preview JPG
                      </span>
                    </button>
                  ) : (
                    <div className="aspect-[4/3] rounded-lg border border-border bg-white flex items-center justify-center text-[11px] text-secondary-text">
                      3D Render Ready
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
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
                      <span className="text-secondary-text">Bottom:</span>{" "}
                      <span className="font-medium text-primary-text">{dischargeLabel}</span>
                    </div>
                    <div>
                      <span className="text-secondary-text">Dimensions:</span>{" "}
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

                {previewToolbar}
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
                    {errorMessage ||
                      "We could not submit your quotation request. Please try again."}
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
    </>
  );
}
