/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { SERVICES } from "../data";
import { Hammer, Paintbrush, Droplet, ShieldCheck, Sparkles, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";

interface ServicesProps {
  onSelectServiceForEstimate: (serviceId: string) => void;
}

export default function Services({ onSelectServiceForEstimate }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<string>(SERVICES[0].id);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Hammer":
        return <Hammer className="w-6 h-6 text-brand-orange" />;
      case "Paintbrush":
        return <Paintbrush className="w-6 h-6 text-brand-orange" />;
      case "Droplet":
        return <Droplet className="w-6 h-6 text-brand-orange" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-brand-orange" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-brand-orange" />;
      default:
        return <Hammer className="w-6 h-6 text-brand-orange" />;
    }
  };

  return (
    <section className="py-24 bg-brand-light relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
            CORE SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-blue tracking-tight">
            Our Building Solutions
          </h2>
          <p className="text-gray-600 font-light text-base sm:text-lg">
            We operate fully equipped professional crews tailored for structural integrity, water protection, and immaculate finishes. No shortcuts. Just solid engineering.
          </p>
        </div>

        {/* Desktop Layout: Split tab selection & feature detail pane */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Service Links List */}
          <div className="lg:col-span-5 space-y-3 flex flex-col justify-center">
            {SERVICES.map((s) => {
              const isSelected = activeTab === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveTab(s.id)}
                  className={`w-full text-left p-5 rounded-lg border transition-all duration-300 flex items-center gap-4 cursor-pointer group ${
                    isSelected
                      ? "bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/15"
                      : "bg-white border-gray-200 hover:border-brand-orange/40 text-brand-blue hover:shadow"
                  }`}
                  id={`service-tab-${s.id}`}
                >
                  <div className={`p-3 rounded-md transition-colors ${
                    isSelected ? "bg-white/10" : "bg-brand-orange/10 group-hover:bg-brand-orange/20"
                  }`}>
                    {getIconComponent(s.iconName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block font-semibold text-base leading-tight truncate">
                      {s.title}
                    </span>
                    <span className={`block text-xs truncate mt-1 ${
                      isSelected ? "text-gray-300" : "text-gray-500"
                    }`}>
                      {s.description}
                    </span>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform shrink-0 ${
                    isSelected ? "text-brand-orange translate-x-1" : "text-gray-400 group-hover:text-brand-orange group-hover:translate-x-1"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Service Feature Detail Pane */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-gray-200/80 shadow-md p-8 sm:p-10 flex flex-col justify-between text-left relative overflow-hidden" id="service-detail-pane">
            
            {/* Highlight Accent Top Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-orange" />

            {(() => {
              const currentService = SERVICES.find((s) => s.id === activeTab) || SERVICES[0];
              return (
                <div className="space-y-8 h-full flex flex-col justify-between">
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                      <div className="p-4 rounded-lg bg-brand-orange/10 shrink-0">
                        {getIconComponent(currentService.iconName)}
                      </div>
                      <div>
                        <h3 className="text-2xl font-display font-bold text-brand-blue leading-tight">
                          {currentService.title}
                        </h3>
                        <p className="text-xs text-gray-500 font-mono mt-1 uppercase">
                          SANS 10400 Certified Tradesmen
                        </p>
                      </div>
                    </div>

                    {/* Summary Description */}
                    <p className="text-gray-600 text-base leading-relaxed font-light">
                      {currentService.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-3.5">
                      <span className="text-xs font-mono font-bold tracking-wider text-brand-blue uppercase block">
                        Included Specialties:
                      </span>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {currentService.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 font-light leading-snug">
                            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Budget Rate Estimator & Quote Link Form */}
                  <div className="bg-brand-light border border-gray-100 p-5 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-wider text-gray-400 font-bold">
                        Average Gauteng Cost Rate
                      </span>
                      <span className="inline-flex items-baseline gap-1 mt-1">
                        <span className="text-2xl font-display font-extrabold text-brand-blue">
                          From R{currentService.basePricePerUnit.toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-500 font-light font-mono">
                          / {currentService.unitLabel}
                        </span>
                      </span>
                      <p className="text-[10px] text-gray-400 leading-normal mt-0.5 font-light max-w-sm">
                        *Estimates vary based on structural specifications, drawing details, and finishing levels.
                      </p>
                    </div>

                    <button
                      onClick={() => onSelectServiceForEstimate(currentService.id)}
                      className="px-6 py-3.5 rounded bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-bold shadow-md transition-colors w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Estimate Your Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Mobile View Service Cards (Fallback Grid in case of very narrow screens) */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:hidden">
          {SERVICES.map((s) => (
            <div key={s.id} className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col justify-between text-left shadow-sm">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded bg-brand-orange/15 flex items-center justify-center">
                  {getIconComponent(s.iconName)}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-brand-blue">{s.title}</h4>
                  <p className="text-gray-600 text-sm font-light mt-1.5 leading-relaxed line-clamp-3">
                    {s.description}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectServiceForEstimate(s.id)}
                className="mt-6 text-sm font-semibold text-brand-orange hover:text-brand-orange-hover text-left flex items-center gap-1 cursor-pointer"
              >
                <span>Calculate Rate Guide</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
