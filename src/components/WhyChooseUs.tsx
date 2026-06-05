/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, ShieldCheck, Map, Users, Percent, Calendar, Quote, ChevronLeft, ChevronRight, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhyChooseUs() {
  const [activeIdx, setActiveIdx] = useState(0);

  const pillars = [
    {
      title: "Local Roodepoort Expertise",
      description: "Deeply familiar with West Rand clay soil profiles requiring wider foundation reinforcements and Gauteng’s severe summer storms.",
      icon: <Map className="w-5 h-5 text-brand-orange" />
    },
    {
      title: "Skilled Artisan Craftsmanship",
      description: "No unskilled labor crews. Our core teams are highly trained specialists with decades of combined experience in brickwork, skimming, plumbing, and torch-on membrane applications.",
      icon: <Award className="w-5 h-5 text-brand-orange" />
    },
    {
      title: "Transparent, Zero-Markup Pricing",
      description: "Our quotes are fully itemized down to the specific tile cement and load-bearing steel specifications. Renting skips, scaffolding, and purchasing materials is fully transparent.",
      icon: <Percent className="w-5 h-5 text-brand-orange" />
    },
    {
      title: "Strict Timeline Compliance",
      description: "We provide an explicit project schedule on day #1. If water levels pause outdoor plastering, extra shifts are rostered to secure original key handovers.",
      icon: <Calendar className="w-5 h-5 text-brand-orange" />
    }
  ];

  const handleNextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 bg-brand-light relative" id="why-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
            THE TYRAMO STANDARD
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-blue tracking-tight">
            Why Discerning Homeowners Choose Us
          </h2>
          <p className="text-gray-600 font-light text-base sm:text-lg">
            We operate with the absolute security and timeline precision of a heavy commercial firm, customized explicitly for luxury residential properties.
          </p>
        </div>

        {/* Content Split Grid */}
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Premium Value Pillars */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="grid sm:grid-cols-2 gap-8">
              {pillars.map((p, idx) => (
                <div key={idx} className="bg-white border border-gray-100 p-6 rounded-lg shadow-sm space-y-4 relative hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded bg-brand-orange/10 flex items-center justify-center">
                    {p.icon}
                  </div>
                  <h3 className="text-lg font-display font-extrabold text-brand-blue leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-gray-500 text-xs font-light leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Interactive Review Slider */}
          <div className="lg:col-span-5 bg-brand-blue text-white rounded-lg p-8 sm:p-10 shadow-xl relative overflow-hidden flex flex-col justify-between h-full min-h-[400px]">
            {/* Background branding shape */}
            <Quote className="absolute -top-6 -right-6 w-32 h-32 text-white/5 pointer-events-none" />

            <div className="space-y-6 text-left">
              <span className="inline-flex items-center gap-1.5 bg-brand-orange/15 border border-brand-orange/20 px-3 py-1 rounded text-[10px] font-mono tracking-widest uppercase text-brand-orange">
                Verified Gauteng Client Reviews
              </span>

              {/* Staggered ratings stars */}
              <div className="flex items-center gap-1">
                {[...Array(TESTIMONIALS[activeIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand-orange fill-brand-orange" />
                ))}
              </div>

              {/* Animated text section */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={TESTIMONIALS[activeIdx].id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <p className="text-gray-200 text-sm sm:text-base font-light italic leading-relaxed">
                    &ldquo;{TESTIMONIALS[activeIdx].quote}&rdquo;
                  </p>

                  <div className="pt-2">
                    <span className="block font-display font-bold text-base text-white">
                      {TESTIMONIALS[activeIdx].author}
                    </span>
                    <span className="block text-[11px] text-gray-400 font-mono mt-0.5">
                      {TESTIMONIALS[activeIdx].projectType} &bull; {TESTIMONIALS[activeIdx].location}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Controls */}
            <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between">
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      activeIdx === idx ? "w-6 bg-brand-orange" : "bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-2 text-white">
                <button
                  onClick={handlePrevTestimonial}
                  className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextTestimonial}
                  className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Stats Row at bottom of section */}
        <div className="mt-20 pt-12 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-left space-y-1">
            <span className="block text-3xl sm:text-4xl font-display font-extrabold text-brand-blue">50+</span>
            <span className="block text-xs font-semibold text-gray-800 uppercase tracking-wide">Projects Complete</span>
            <span className="block text-[10px] text-gray-400 font-mono">100% Gauteng properties</span>
          </div>

          <div className="text-left space-y-1">
            <span className="block text-3xl sm:text-4xl font-display font-extrabold text-brand-blue">10+ Years</span>
            <span className="block text-xs font-semibold text-gray-800 uppercase tracking-wide">Trades Experience</span>
            <span className="block text-[10px] text-gray-400 font-mono">Licensed bricklayers & plumbers</span>
          </div>

          <div className="text-left space-y-1">
            <span className="block text-3xl sm:text-4xl font-display font-extrabold text-brand-blue">R2M+ Cover</span>
            <span className="block text-xs font-semibold text-gray-800 uppercase tracking-wide">Public Liability</span>
            <span className="block text-[10px] text-gray-400 font-mono">Maximum property protection</span>
          </div>

          <div className="text-left space-y-1">
            <span className="block text-3xl sm:text-4xl font-display font-extrabold text-brand-blue">0</span>
            <span className="block text-xs font-semibold text-gray-800 uppercase tracking-wide">Hidden Fees</span>
            <span className="block text-[10px] text-gray-400 font-mono">Fully itemized contracts</span>
          </div>
        </div>

      </div>
    </section>
  );
}
