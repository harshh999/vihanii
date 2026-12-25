"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, Check, FileText } from "lucide-react";
import {
  BAG_SELECTION_OPTIONS,
  COLOUR_OPTIONS,
  CONSTRUCTION_OPTIONS,
  DEFAULT_FIBC_CONFIG,
  DISCHARGE_OPTIONS,
  FILLING_OPTIONS,
  getAllowedLiftingOptions,
  isDischargeAllowedForFeature,
  isFillingAllowedForFeature,
  isLiftingAllowedForFeature,
  LAMINATION_OPTIONS,
  LINER_OPTIONS,
  PRINTING_OPTIONS,
  sanitizeConfigForSpecialFeature,
  SF_OPTIONS,
  STAGE_METADATA,
  SWL_OPTIONS,
  UV_OPTIONS,
  type BagConstruction,
  type BagSelectionType,
  type FibcConfiguration,
  type FibcSpecs,
} from "./fibcConfig";
import type { FibcViewportHandle } from "./FibcViewport3D";
import FibcQuoteModal from "./FibcQuoteModal";

const FibcViewport3D = dynamic(() => import("./FibcViewport3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[460px] lg:h-[572px] rounded-2xl border border-border bg-[#F8FAFC] flex items-center justify-center text-xs font-mono text-secondary-text">
      Loading 3D FIBC Studio...
    </div>
  ),
});

function OptionCard({
  title,
  desc,
  selected,
  disabled = false,
  onClick,
}: {
  title: string;
  desc: string;
  selected: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-start justify-between gap-3 ${
        disabled
          ? "border-border/60 bg-slate-50/70 opacity-50 cursor-not-allowed"
          : selected
          ? "border-[#005B7F] bg-[#F1F6F8] shadow-sm"
          : "border-border bg-white hover:border-[#005B7F]/45"
      }`}
    >
      <div>
        <p className={`text-sm font-semibold ${selected && !disabled ? "text-[#005B7F]" : "text-primary-text"}`}>
          {title}
        </p>
        <p className="text-xs text-secondary-text mt-0.5 leading-relaxed">{desc}</p>
      </div>
      <span
        className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
          selected && !disabled ? "border-[#005B7F] bg-[#005B7F] text-white" : "border-border bg-white"
        }`}
      >
        {selected && !disabled && <Check size={12} strokeWidth={2.5} />}
      </span>
    </button>
  );
}

const fieldInputClass =
  "w-full px-3 py-2 text-sm bg-white border border-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-[#005B7F]/20 focus:border-[#005B7F]";

export default function FibcConfigurator() {
  const [stage, setStage] = useState(1);
  const [config, setConfig] = useState<FibcConfiguration>(DEFAULT_FIBC_CONFIG);
  const [specErrors, setSpecErrors] = useState<Record<string, string>>({});
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const viewportRef = useRef<FibcViewportHandle>(null);

  const allowedLiftingOptions = getAllowedLiftingOptions(config.construction);
  const liftingAllowed = isLiftingAllowedForFeature(config.specialFeature);
  const fillingAllowed = isFillingAllowedForFeature(config.specialFeature);
  const dischargeAllowed = isDischargeAllowedForFeature(config.specialFeature);

  const handleSelectBagSelection = (value: BagSelectionType) => {
    setConfig((prev) => {
      const nextSelection = prev.bagSelection === value ? null : value;
      return sanitizeConfigForSpecialFeature({
        ...prev,
        bagSelection: nextSelection,
      });
    });
    if (
      (value === "Container Bag" || value === "Platen Bag") &&
      config.bagSelection !== value
    ) {
      setStage(6);
    }
  };

  const handleSelectConstruction = (value: BagConstruction) => {
    setConfig((prev) => {
      const nextConstruction = prev.construction === value ? null : value;
      const validLoops = getAllowedLiftingOptions(nextConstruction).map((o) => o.value);
      const nextLifting =
        prev.lifting && validLoops.includes(prev.lifting) ? prev.lifting : null;
      return {
        ...prev,
        construction: nextConstruction,
        lifting: nextLifting,
      };
    });
  };

  const updateSpec = <K extends keyof FibcSpecs>(key: K, value: FibcSpecs[K]) => {
    setConfig((prev) => ({
      ...prev,
      specs: { ...prev.specs, [key]: value },
    }));
    if (specErrors[key]) {
      setSpecErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStage6 = () => {
    const errs: Record<string, string> = {};
    const { lengthCm, widthCm, heightCm, fabricGsm, quantity } = config.specs;
    if (!lengthCm || Number(lengthCm) <= 0) errs.lengthCm = "Required";
    if (!widthCm || Number(widthCm) <= 0) errs.widthCm = "Required";
    if (!heightCm || Number(heightCm) <= 0) errs.heightCm = "Required";
    if (!fabricGsm || Number(fabricGsm) < 90 || Number(fabricGsm) > 240) {
      errs.fabricGsm = "Enter 90–240 GSM";
    }
    if (!quantity || Number(quantity) <= 0) errs.quantity = "Required";
    setSpecErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleOpenQuote = async () => {
    if (isCapturing) return;
    if (stage === 6 && !validateStage6()) return;
    setIsCapturing(true);
    try {
      const img = (await viewportRef.current?.captureDesignJpg()) ?? null;
      setSnapshot(img);
      setQuoteOpen(true);
    } finally {
      setIsCapturing(false);
    }
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_FIBC_CONFIG);
    setSpecErrors({});
    setStage(1);
  };

  return (
    <section
      id="fibc-configurator"
      className="section-padding bg-white border-t border-border scroll-mt-24"
    >
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label mb-2">Interactive Engineering Studio</p>
            <h2 className="heading-2 text-primary-text">Design Your Own FIBC / Jumbo Bag</h2>
          </div>
          <p className="text-sm text-secondary-text max-w-md">
            Start with an empty bag and configure body construction, lifting loops,
            filling &amp; discharge geometry, special features, and printing in real time.
          </p>
        </div>

        <div className="mb-6 overflow-x-auto pb-1">
          <div className="flex items-center gap-2 min-w-[600px]">
            {STAGE_METADATA.map((s) => {
              const active = stage === s.id;
              const completed = s.id < stage;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStage(s.id)}
                  className={`flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                    active
                      ? "border-[#005B7F] bg-[#005B7F] text-white"
                      : completed
                      ? "border-[#005B7F]/35 bg-[#F1F6F8] text-[#005B7F]"
                      : "border-border bg-white text-secondary-text hover:border-[#005B7F]/40"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-mono font-semibold flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-white text-[#005B7F]"
                        : completed
                        ? "bg-[#005B7F] text-white"
                        : "bg-[#F1F6F8] text-secondary-text"
                    }`}
                  >
                    {s.id}
                  </span>
                  <span className="text-xs font-medium truncate">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="order-2 lg:order-1 lg:col-span-5 rounded-2xl border border-border bg-[#FAFBFC] p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#005B7F] font-semibold">
                  Stage {stage} of 6
                </p>
                <h3 className="font-display font-semibold text-lg text-primary-text">
                  {STAGE_METADATA[stage - 1].title}
                </h3>
              </div>
              <span className="font-mono text-xs text-secondary-text">
                {Math.round((stage / 6) * 100)}%
              </span>
            </div>

            <div
              data-lenis-prevent
              className="space-y-2.5 max-h-[430px] overflow-y-auto overscroll-contain pr-1"
            >
              {stage === 1 &&
                BAG_SELECTION_OPTIONS.map((opt) => (
                  <OptionCard
                    key={opt.id}
                    title={opt.value}
                    desc={opt.desc}
                    selected={config.bagSelection === opt.value}
                    onClick={() => handleSelectBagSelection(opt.value)}
                  />
                ))}

              {stage === 2 && (
                <>
                  {(config.bagSelection === "Container Bag" ||
                    config.bagSelection === "Platen Bag") && (
                    <p className="text-xs text-[#005B7F] bg-[#F1F6F8] border border-[#005B7F]/25 rounded-lg px-3 py-2">
                      {config.bagSelection} uses a standard rectangular cuboid with no additional construction steps.
                    </p>
                  )}
                  {CONSTRUCTION_OPTIONS.map((opt) => (
                    <OptionCard
                      key={opt.value}
                      title={opt.value}
                      desc={opt.desc}
                      selected={config.construction === opt.value}
                      disabled={
                        config.bagSelection === "Container Bag" ||
                        config.bagSelection === "Platen Bag"
                      }
                      onClick={() => handleSelectConstruction(opt.value)}
                    />
                  ))}
                </>
              )}

              {stage === 3 && (
                <>
                  {!liftingAllowed && (
                    <p className="text-xs text-[#005B7F] bg-[#F1F6F8] border border-[#005B7F]/25 rounded-lg px-3 py-2">
                      Platen Bag uses integrated length-oriented webbing loops. Separate lifting options are disabled.
                    </p>
                  )}
                  {allowedLiftingOptions.map((opt) => (
                    <OptionCard
                      key={opt.value}
                      title={opt.value}
                      desc={opt.desc}
                      selected={config.lifting === opt.value}
                      disabled={!liftingAllowed || config.bagSelection === "Container Bag"}
                      onClick={() => {
                        if (!liftingAllowed || config.bagSelection === "Container Bag") return;
                        setConfig((p) => ({
                          ...p,
                          lifting: p.lifting === opt.value ? null : opt.value,
                        }));
                      }}
                    />
                  ))}
                </>
              )}

              {stage === 4 && (
                <>
                  {!fillingAllowed && (
                    <p className="text-xs text-[#005B7F] bg-[#F1F6F8] border border-[#005B7F]/25 rounded-lg px-3 py-2">
                      {config.specialFeature === "Container Bag"
                        ? "Container Bags use a full right-side flap opening instead of top filling options."
                        : "Platen Bags do not support separate top filling options."}
                    </p>
                  )}
                  {FILLING_OPTIONS.map((opt) => (
                    <OptionCard
                      key={opt.value}
                      title={opt.value}
                      desc={opt.desc}
                      selected={config.filling === opt.value}
                      disabled={!fillingAllowed}
                      onClick={() => {
                        if (!fillingAllowed) return;
                        setConfig((p) => ({
                          ...p,
                          filling: p.filling === opt.value ? null : opt.value,
                        }));
                      }}
                    />
                  ))}
                </>
              )}

              {stage === 5 && (
                <>
                  {!dischargeAllowed && (
                    <p className="text-xs text-[#005B7F] bg-[#F1F6F8] border border-[#005B7F]/25 rounded-lg px-3 py-2">
                      {config.specialFeature === "Container Bag"
                        ? "Container Bags use a full right-side flap opening and closed base; discharge options are disabled."
                        : "Platen Bags do not support separate bottom discharge options."}
                    </p>
                  )}
                  {DISCHARGE_OPTIONS.map((opt) => (
                    <OptionCard
                      key={opt.value}
                      title={opt.value}
                      desc={opt.desc}
                      selected={config.discharge === opt.value}
                      disabled={!dischargeAllowed}
                      onClick={() => {
                        if (!dischargeAllowed) return;
                        setConfig((p) => ({
                          ...p,
                          discharge: p.discharge === opt.value ? null : opt.value,
                        }));
                      }}
                    />
                  ))}
                </>
              )}

              {stage === 6 && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">
                        Safe Working Load
                      </label>
                      <select
                        value={config.specs.safeWorkingLoad}
                        onChange={(e) =>
                          updateSpec("safeWorkingLoad", e.target.value as FibcSpecs["safeWorkingLoad"])
                        }
                        className={fieldInputClass}
                      >
                        {SWL_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">
                        Safety Factor
                      </label>
                      <select
                        value={config.specs.safetyFactor}
                        onChange={(e) =>
                          updateSpec("safetyFactor", e.target.value as FibcSpecs["safetyFactor"])
                        }
                        className={fieldInputClass}
                      >
                        {SF_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Length (cm)</label>
                      <input type="number" value={config.specs.lengthCm} onChange={(e) => updateSpec("lengthCm", e.target.value)} className={fieldInputClass} />
                      {specErrors.lengthCm && <p className="text-[11px] text-red-600 mt-0.5">{specErrors.lengthCm}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Width (cm)</label>
                      <input type="number" value={config.specs.widthCm} onChange={(e) => updateSpec("widthCm", e.target.value)} className={fieldInputClass} />
                      {specErrors.widthCm && <p className="text-[11px] text-red-600 mt-0.5">{specErrors.widthCm}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Height (cm)</label>
                      <input type="number" value={config.specs.heightCm} onChange={(e) => updateSpec("heightCm", e.target.value)} className={fieldInputClass} />
                      {specErrors.heightCm && <p className="text-[11px] text-red-600 mt-0.5">{specErrors.heightCm}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Fabric GSM (90–240)</label>
                      <input type="number" value={config.specs.fabricGsm} onChange={(e) => updateSpec("fabricGsm", e.target.value)} className={fieldInputClass} />
                      {specErrors.fabricGsm && <p className="text-[11px] text-red-600 mt-0.5">{specErrors.fabricGsm}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Fabric Colour</label>
                      <select
                        value={config.specs.fabricColour}
                        onChange={(e) => updateSpec("fabricColour", e.target.value as FibcSpecs["fabricColour"])}
                        className={fieldInputClass}
                      >
                        {COLOUR_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {config.specs.fabricColour === "Custom" && (
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Custom Fabric Colour</label>
                      <div className="flex items-center gap-2">
                        <input type="color" value={config.specs.customColourHex} onChange={(e) => updateSpec("customColourHex", e.target.value)} className="h-9 w-12 rounded border border-border cursor-pointer" />
                        <input type="text" value={config.specs.customColourHex} onChange={(e) => updateSpec("customColourHex", e.target.value)} className={fieldInputClass} />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Lamination</label>
                      <select value={config.specs.lamination} onChange={(e) => updateSpec("lamination", e.target.value as FibcSpecs["lamination"])} className={fieldInputClass}>
                        {LAMINATION_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-primary-text mb-1">Inner Liner</label>
                      <select value={config.specs.innerLiner} onChange={(e) => updateSpec("innerLiner", e.target.value as FibcSpecs["innerLiner"])} className={fieldInputClass}>
                        {LINER_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Printing / Branding */}
                  <div>
                    <label className="block text-xs font-medium text-primary-text mb-1.5">
                      Printing / Branding
                    </label>
                    <div className="space-y-2">
                      {PRINTING_OPTIONS.map((opt) => (
                        <OptionCard
                          key={opt.id}
                          title={opt.value}
                          desc={opt.desc}
                          selected={config.specs.printing === opt.value}
                          onClick={() =>
                            updateSpec(
                              "printing",
                              config.specs.printing === opt.value ? null : opt.value
                            )
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-primary-text mb-1">UV Stabilisation</label>
                    <select value={config.specs.uvStabilisation} onChange={(e) => updateSpec("uvStabilisation", e.target.value as FibcSpecs["uvStabilisation"])} className={fieldInputClass}>
                      {UV_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-primary-text mb-1">Order Quantity (bags)</label>
                    <input type="number" value={config.specs.quantity} onChange={(e) => updateSpec("quantity", e.target.value)} className={fieldInputClass} />
                    {specErrors.quantity && <p className="text-[11px] text-red-600 mt-0.5">{specErrors.quantity}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-primary-text mb-1">Additional Instructions</label>
                    <textarea
                      rows={2}
                      value={config.specs.additionalInstructions}
                      onChange={(e) => updateSpec("additionalInstructions", e.target.value)}
                      placeholder="Loop length, document pouch, food-grade / UN requirements..."
                      className={`${fieldInputClass} resize-none`}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={stage === 1}
                onClick={() =>
                  setStage((s) =>
                    s === 6 &&
                    (config.bagSelection === "Container Bag" ||
                      config.bagSelection === "Platen Bag")
                      ? 1
                      : Math.max(1, s - 1)
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-white text-xs font-medium text-primary-text hover:border-[#005B7F] disabled:opacity-40 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Previous</span>
              </button>

              <div className="h-1.5 flex-1 bg-[#E5ECEF] rounded-full overflow-hidden max-w-[140px]">
                <div className="h-full bg-[#005B7F] transition-all duration-300" style={{ width: `${(stage / 6) * 100}%` }} />
              </div>

              {stage < 6 ? (
                <button
                  type="button"
                  onClick={() => setStage((s) => Math.min(6, s + 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#005B7F] hover:bg-[#004763] text-white text-xs font-medium transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isCapturing}
                  onClick={handleOpenQuote}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#005B7F] hover:bg-[#004763] text-white text-xs font-medium transition-colors disabled:opacity-60"
                >
                  <span>{isCapturing ? "Preparing Render..." : "Request a Quote for This Bag"}</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7 space-y-4">
            <FibcViewport3D
              ref={viewportRef}
              config={config}
              onResetConfig={handleResetConfig}
              showDimensions={stage === 6}
            />

            <div className="rounded-2xl border border-border bg-[#FAFBFC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-xs flex-1">
                <div>
                  <span className="text-secondary-text block">Construction</span>
                  <span className="font-semibold text-primary-text">
                    {config.construction ?? "Not selected"}
                  </span>
                </div>
                <div>
                  <span className="text-secondary-text block">Lifting</span>
                  <span className="font-semibold text-primary-text">
                    {config.lifting ?? "Not selected"}
                  </span>
                </div>
                <div>
                  <span className="text-secondary-text block">Top / Bottom</span>
                  <span className="font-semibold text-primary-text">
                    {config.filling ?? "Open"} / {config.discharge ?? "Open"}
                  </span>
                </div>
                <div>
                  <span className="text-secondary-text block">Printing</span>
                  <span className="font-semibold text-primary-text">
                    {config.specs.printing ?? "Not selected"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={isCapturing}
                onClick={handleOpenQuote}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#005B7F] hover:bg-[#004763] text-white text-xs font-medium transition-colors shrink-0 disabled:opacity-60"
              >
                <FileText size={14} />
                <span>{isCapturing ? "Preparing Render..." : "Request a Quote for This Bag"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <FibcQuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} config={config} previewImage={snapshot} />
    </section>
  );
}
