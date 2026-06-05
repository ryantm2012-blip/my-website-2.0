/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent } from "react";
import { SERVICES } from "../data";
import { Calculator, ArrowRight, Check, Hammer, HelpCircle, ArrowLeft, RefreshCw, Sparkles, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EstimatorProps {
  selectedServiceId: string;
  onSetSelectedServiceId: (id: string) => void;
  onSubmitEstimateDetails: (details: {
    service: string;
    scopeSize: number;
    estimatedMin: number;
    estimatedMax: number;
    customNote: string;
  }) => void;
}

export default function Estimator({ selectedServiceId, onSetSelectedServiceId, onSubmitEstimateDetails }: EstimatorProps) {
  const [scopeSize, setScopeSize] = useState<number>(30); // Default sqm size
  const [plumbingPoints, setPlumbingPoints] = useState<number>(3); // Default plumbing points
  const [customNote, setCustomNote] = useState<string>("");
  const [step, setStep] = useState<number>(1); // 1 = Selection/Inputs, 2 = Results

  const currentService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const handleServiceChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onSetSelectedServiceId(e.target.value);
    // Reset sizes to typical defaults based on type
    if (e.target.value === "building-extensions") {
      setScopeSize(40);
    } else if (e.target.value === "plastering" || e.target.value === "painting-finishing") {
      setScopeSize(120);
    } else if (e.target.value === "waterproofing") {
      setScopeSize(50);
    }
  };

  // Perform premium calculation using real-world Gauteng, SA builders averages
  const calculateEstimate = () => {
    let basePrice = currentService.basePricePerUnit;
    const factorNum = currentService.id === "plumbing" ? plumbingPoints : scopeSize;

    // Adjust multipliers based on service-specific variables
    let minRate = basePrice * 0.9;
    let maxRate = basePrice * 1.25;

    // Redundant checks for extremely small projects to account for overhead setup costs
    if (currentService.id === "building-extensions" && scopeSize < 25) {
      minRate *= 1.15; // Setup surcharge for smaller layouts
      maxRate *= 1.2;
    }

    const estimatedMin = Math.round(minRate * factorNum);
    const estimatedMax = Math.round(maxRate * factorNum);

    return {
      estimatedMin,
      estimatedMax,
      factorNum,
      label: currentService.unitLabel
    };
  };

  const { estimatedMin, estimatedMax, factorNum, label } = calculateEstimate();

  const handleBack = () => {
    setStep(1);
  };

  const handleProceedQuote = () => {
    onSubmitEstimateDetails({
      service: currentService.title,
      scopeSize: factorNum,
      estimatedMin,
      estimatedMax,
      customNote
    });
  };

  // Pre-configured slider range based on service
  const getSliderLimits = () => {
    switch (currentService.id) {
      case "building-extensions":
        return { min: 10, max: 200, step: 5, label: "Building Area (Sqm)" };
      case "plastering":
        return { min: 10, max: 500, step: 10, label: "Wall Surface (Sqm)" };
      case "waterproofing":
        return { min: 5, max: 300, step: 5, label: "Waterproofing Area (Sqm)" };
      case "painting-finishing":
        return { min: 20, max: 600, step: 10, label: "Coverage Area (Sqm)" };
      default:
        return { min: 5, max: 200, step: 5, label: "Area Size (Sqm)" };
    }
  };

  const limits = getSliderLimits();

  return (
    <section className="py-24 bg-brand-charcoal text-white relative overflow-hidden" id="estimator">
      
      {/* Decorative Blueprint Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(#F97316 1px, transparent 1px), radial-gradient(#F97316 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px"
        }} 
      />
      <div className="absolute top-2/3 right-1/4 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title */}
        <div className="mb-12 space-y-3">
          <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
            INSTANT ESTIMATOR
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Calculate Your Project Cost Range
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto font-light">
            Plan your renovations with honesty. Adjust the scope fields below to generate a transparent, professional price structure guide instantly.
          </p>
        </div>

        {/* Dynamic Multi-Step Wrapper */}
        <div className="bg-brand-blue/65 border border-white/10 rounded-xl shadow-2xl p-6 sm:p-10 text-left backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 bg-white/5 font-mono text-[9px] tracking-widest text-brand-orange font-bold uppercase rounded-bl">
            GAUTENG TARIFF METRIC V2.6
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  
                  {/* Select Service Component */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                      Step 1: Select Building Service
                    </label>
                    <select
                      value={selectedServiceId}
                      onChange={handleServiceChange}
                      className="w-full bg-brand-charcoal border border-white/20 rounded p-3.5 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange text-white font-semibold transition-colors cursor-pointer"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id} className="bg-brand-blue text-white">
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Service Specific Inputs */}
                  <div className="space-y-4">
                    {selectedServiceId === "plumbing" ? (
                      /* PLUMBING INPUT */
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                          <label>Step 2: Plumbing Installations</label>
                          <span className="text-brand-orange font-bold">{plumbingPoints} Points</span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={15}
                          step={1}
                          value={plumbingPoints}
                          onChange={(e) => setPlumbingPoints(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-brand-charcoal rounded-lg appearance-none cursor-pointer accent-brand-orange focus:outline-none"
                        />
                        <p className="text-[10px] text-gray-400 font-light italic">
                          *Points include toilet fixtures, sinks, geysers, shower mains, sewer run extensions or drainage ties.
                        </p>
                      </div>
                    ) : (
                      /* AREA INPUTS FOR BRICKWORK/PLASTER/WATERPROOFING/PAINT */
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                          <label>Step 2: {limits.label}</label>
                          <span className="text-brand-orange font-bold font-display text-base">
                            {scopeSize} sqm
                          </span>
                        </div>
                        <input
                          type="range"
                          min={limits.min}
                          max={limits.max}
                          step={limits.step}
                          value={scopeSize}
                          onChange={(e) => setScopeSize(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-brand-charcoal rounded-lg appearance-none cursor-pointer accent-brand-orange focus:outline-none"
                        />
                        <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                          <span>{limits.min} {label}</span>
                          <span className="text-gray-400">Drag to adjust size</span>
                          <span>{limits.max} {label}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Scope Note Textarea */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                    Additional Project Context (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="E.g., Double story house, high heights skim, matching specific existing terracotta bricks, boundary wall requires electric fence preparation on top..."
                    className="w-full bg-brand-charcoal border border-white/10 rounded p-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange placeholder:text-gray-500 font-light resize-none"
                  />
                </div>

                {/* Core Calculate CTA */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-2.5 text-xs text-gray-400 font-mono">
                    <Check className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Real-time estimation based heavily on local SA standard costs.</span>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full sm:w-auto px-8 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold rounded flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-md cursor-pointer text-sm"
                  >
                    <span>Analyze Cost Estimate</span>
                    <Calculator className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                {/* Heading / Output Panel */}
                <div className="text-center p-6 bg-brand-charcoal border border-white/5 rounded-lg relative overflow-hidden">
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 text-brand-orange">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[9px] uppercase font-mono tracking-widest font-bold">Recommended Range</span>
                  </div>

                  <span className="text-xs text-gray-400 font-mono uppercase tracking-wider block mt-2">
                    {currentService.title} Estimate For {factorNum} {label}
                  </span>

                  <div className="my-4 inline-flex flex-col sm:flex-row items-baseline justify-center gap-2">
                    <span className="text-4xl sm:text-5xl font-display font-extrabold text-white">
                      R{estimatedMin.toLocaleString()}
                    </span>
                    <span className="text-gray-400 font-display font-semibold text-lg sm:text-xl">to</span>
                    <span className="text-4xl sm:text-5xl font-display font-extrabold text-brand-orange">
                      R{estimatedMax.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">ZAR</span>
                  </div>

                  <p className="text-xs text-gray-400 font-light max-w-lg mx-auto">
                    *Typical billing bracket including high-build structural materials, on-site skip, specialist trade labor, and professional supervisory oversight.
                  </p>
                </div>

                {/* Estimate Breakdown details */}
                <div className="grid sm:grid-cols-2 gap-6">
                  
                  {/* Left inclusions column */}
                  <div className="bg-brand-charcoal/50 border border-white/5 p-5 rounded space-y-4">
                    <span className="block text-xs font-mono font-bold tracking-wider text-brand-orange uppercase">
                      What's Included at this Bracket:
                    </span>
                    <ul className="text-xs text-gray-300 space-y-2.5 font-light">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                        <span>Artisan specialist labor & master supervisor verification.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                        <span>SANS 10400 regulation brickwork tolerances & cement mixtures.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                        <span>Damp course installation & waterproofing concrete additives.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                        <span>Skip hire, rubbles clearing, and site clean-up before keys hand over.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Right warnings / options column */}
                  <div className="bg-brand-charcoal/50 border border-white/5 p-5 rounded flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="block text-xs font-mono font-bold tracking-wider text-gray-400 uppercase">
                        Gauteng Soil & Engineering Notes:
                      </span>
                      <p className="text-xs text-gray-400 leading-relaxed font-light">
                        Roodepoort clay soils require robust concrete footings and steel-reinforced boundary wall foundations. If your home has highly expansive clay, our engineers might recommend engineered rafts.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex gap-2.5 items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
                      <span className="text-[10px] text-gray-300 font-mono tracking-wide">
                        Slight discount applies for multi-service bundles!
                      </span>
                    </div>
                  </div>
                </div>

                {/* Back & Next Actions */}
                <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={handleBack}
                    className="w-full sm:w-auto px-5 py-3 text-xs font-mono tracking-wider font-semibold text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Adjust Specs</span>
                  </button>

                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <button
                      onClick={handleProceedQuote}
                      className="px-8 py-4 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold rounded shadow-lg shadow-brand-orange/20 transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-sm"
                    >
                      <span>Lock In Free Quote / Survey</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
