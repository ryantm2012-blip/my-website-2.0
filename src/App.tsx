/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Estimator from "./components/Estimator";
import Showcase from "./components/Showcase";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { FAQS } from "./data";
import { ChevronDown, HelpCircle, Hammer, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("building-extensions");
  const [prefilledEstimate, setPrefilledEstimate] = useState<{
    service: string;
    scopeSize: number;
    estimatedMin: number;
    estimatedMax: number;
    customNote: string;
  } | null>(null);

  // FAQ Expanded index list state
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);

  const handleScrollToSection = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenEstimator = () => {
    handleScrollToSection("estimator");
  };

  const handleSelectServiceForEstimate = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    handleScrollToSection("estimator");
  };

  const handleSubmitEstimateDetails = (details: {
    service: string;
    scopeSize: number;
    estimatedMin: number;
    estimatedMax: number;
    customNote: string;
  }) => {
    setPrefilledEstimate(details);
    // Form component useEffect automatically triggers scroll to contact and formats input details!
  };

  const handleClearPrefilledEstimate = () => {
    setPrefilledEstimate(null);
  };

  const toggleFaq = (idx: number) => {
    setExpandedFaqIdx(expandedFaqIdx === idx ? null : idx);
  };

  return (
    <div className="relative min-h-screen bg-brand-light font-sans text-brand-text flex flex-col justify-between selection:bg-brand-orange selection:text-white" id="main-layout">
      
      {/* Premium Sticky Navigation */}
      <Navigation
        onOpenEstimator={handleOpenEstimator}
        onScrollToSection={handleScrollToSection}
      />

      {/* Hero Header with Trust Badges */}
      <Hero
        onOpenEstimator={handleOpenEstimator}
        onScrollToSection={handleScrollToSection}
      />

      {/* Credibility Profile About Segment */}
      <About />

      {/* Services Listing & Specialties panel */}
      <Services
        onSelectServiceForEstimate={handleSelectServiceForEstimate}
      />

      {/* Real-time Project Cost Range Estimator */}
      <Estimator
        selectedServiceId={selectedServiceId}
        onSetSelectedServiceId={setSelectedServiceId}
        onSubmitEstimateDetails={handleSubmitEstimateDetails}
      />

      {/* Project Showcase Before/After Gallery filter tabs */}
      <Showcase />

      {/* Value pillars & Client testimonials carousel */}
      <WhyChooseUs />

      {/* Credibility reinforcement FAQ (Handles common sales objections) */}
      <section className="py-20 bg-white relative" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
              HAVE QUESTIONS?
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-brand-blue tracking-tight">
              Building & Licensing FAQs
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-light">
              Understand our building methodology, insurance compliance, and drawing approval alignment before we start.
            </p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto text-left">
            {FAQS.map((faq, idx) => {
              const isOpen = expandedFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-brand-light border border-gray-200 rounded-lg overflow-hidden transition-all shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-brand-blue hover:text-brand-orange transition-colors cursor-pointer"
                    id={`faq-btn-${idx}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-brand-orange shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="p-5 pt-0 border-t border-gray-200/60 text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Prompt banner to contact */}
          <div className="mt-12 bg-orange-50 border border-brand-orange/20 p-5 rounded-lg max-w-xl mx-auto flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-brand-orange" />
            </div>
            <div>
              <span className="block font-bold text-brand-blue text-xs sm:text-sm leading-tight">Need specific structural advice?</span>
              <span className="block text-[11px] text-gray-600 mt-0.5 leading-normal font-light">
                Our lead inspector provides guidance on Gauteng municipal drawing bylaws for brand-new builds and extensions. Click below to request a site survey.
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Quote Generation Contact questionnaire form */}
      <ContactForm
        prefilledEstimate={prefilledEstimate}
        onClearPrefilledEstimate={handleClearPrefilledEstimate}
      />

      {/* Company Legal / Operational Coordinates Footer */}
      <Footer
        onScrollToSection={handleScrollToSection}
      />

    </div>
  );
}
