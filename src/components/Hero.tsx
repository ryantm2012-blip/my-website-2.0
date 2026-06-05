/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hammer, CheckCircle, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onOpenEstimator: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onOpenEstimator, onScrollToSection }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <section className="relative min-h-screen bg-brand-blue flex items-center pt-24 pb-16 overflow-hidden md:mt-0" id="hero-section">
      {/* Background Graphic Asset */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/tyramo_hero_modern_home_1780600251459.png"
          alt="Luxury modern South African residential home by Tyramo Projects"
          className="w-full h-full object-cover object-center transform scale-102 filter brightness-[0.25] saturate-110"
          referrerPolicy="no-referrer"
          id="hero-img-bg"
        />
        {/* Gradients to merge image with layout dark theme */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/85 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/30 via-transparent to-brand-light" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 md:mt-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-12 gap-12 items-center"
        >
          {/* Main Copy Columns */}
          <div className="md:col-span-8 space-y-8 text-left">
            {/* Tagline / Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 px-3.5 py-1.5 rounded text-xs font-mono font-bold tracking-wider uppercase text-brand-orange">
              <Hammer className="w-3.5 h-3.5 animate-pulse" />
              Contracting Excellence in South Africa
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]"
              id="hero-headline"
            >
              Build With Confidence. <br className="hidden sm:inline" />
              <span className="text-brand-orange underline decoration-brand-orange/40 decoration-wavy underline-offset-8">
                Renovate With Precision.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-2xl font-light leading-relaxed"
              id="hero-subheadline"
            >
              Tyramo Projects delivers expert construction, renovations, and home maintenance services across <span className="font-medium text-white">Roodepoort</span> and surrounding areas. Quality workmanship. Reliable timelines. Stress-free project delivery.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenEstimator}
                className="group relative px-8 py-4 rounded bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-base transition-all duration-300 shadow-lg shadow-brand-orange/20 cursor-pointer flex items-center justify-center gap-2"
                id="hero-primary-cta"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onScrollToSection("showcase")}
                className="px-8 py-4 rounded border-2 border-white/40 hover:border-white text-white hover:bg-white/10 font-bold text-base transition-all duration-300 cursor-pointer flex items-center justify-center"
                id="hero-secondary-cta"
              >
                View Our Portfolio
              </button>
            </motion.div>

            {/* Trust Indicators below CTA */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-3xl"
              id="hero-trust-indicators"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-sm font-medium text-gray-200">Licensed & Insured Contractors</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-sm font-medium text-gray-200">Residential Construction Specialists</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-sm font-medium text-gray-200">Serving Roodepoort & Gauteng</span>
              </div>
            </motion.div>
          </div>

          {/* Side Floating Badge Badge/Stats Panel on right columns */}
          <div className="hidden md:block md:col-span-4 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
              className="bg-brand-blue/40 backdrop-blur-xl border border-white/10 p-6 rounded-lg shadow-2xl relative overflow-hidden"
              id="hero-badge-panel"
            >
              {/* Highlight background light */}
              <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-brand-orange/20 blur-2xl" />

              <div className="flex items-center gap-1 text-brand-orange mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-orange text-brand-orange" />
                ))}
              </div>

              <blockquote className="text-sm text-gray-200 italic mb-4 leading-relaxed font-light">
                &ldquo;Their attention to structural safety, clean brickwork, and tidy site work has made our home renovation look gorgeous. Beyond satisfied!&rdquo;
              </blockquote>

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-brand-orange font-bold block">
                  Cathy & David V.
                </span>
                <span className="text-[11px] text-gray-400 block font-light">
                  Homeowners in Constantia Kloof
                </span>
              </div>

              {/* Completeness bar */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="block text-3xl font-display font-extrabold text-white">50+</span>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Completed Projects</span>
                </div>
                <div className="text-right">
                  <span className="block text-3xl font-display font-extrabold text-white">100%</span>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">SANS Compliant</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Wave Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-brand-light transform translate-y-1/2 pointer-events-none z-10" style={{ clipPath: "ellipse(60% 80% at 50% 100%)" }} />
    </section>
  );
}
