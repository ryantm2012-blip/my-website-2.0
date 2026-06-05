/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Award, MapPin, CheckSquare } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const stats = [
    { value: "50+", label: "Residential Projects Completed", description: "From full structural additions to master bathroom overhauls." },
    { value: "100%", label: "SANS Regulation Compliant", description: "Strict adherence to South African Building Standards (SANS 10400)." },
    { value: "R2M+", label: "Public Liability Cover", description: "Full structural protection insurance on every site we operate." },
    { value: "Roodepoort", label: "Local Homeground Focus", description: "Direct oversight in Ruimsig, Helderkruin, Constantia Kloof, & surrounding suburbs." }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="about">
      {/* Background Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Bento Grid for Stats (Credibility Booster) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-brand-blue text-white p-8 rounded shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8" />
              <Award className="w-10 h-10 text-brand-orange mb-4" />
              <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">100%</h3>
              <p className="text-brand-orange font-mono text-xs uppercase tracking-wider font-bold mt-1">
                Owner-Managed Excellence
              </p>
              <p className="text-gray-300 text-sm mt-2 leading-relaxed font-light">
                Our founders are on-site daily, verifying brickwork heights, structural damp-proofing, and pristine finishing trims.
              </p>
            </div>

            <div className="bg-brand-light border border-gray-200 p-6 rounded shadow-sm text-left">
              <span className="block text-3xl font-display font-extrabold text-brand-blue">50+</span>
              <span className="block text-xs font-mono font-semibold text-gray-500 mt-1 uppercase">
                Projects Completed
              </span>
            </div>

            <div className="bg-brand-orange/5 border border-brand-orange/20 p-6 rounded shadow-sm text-left relative overflow-hidden">
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-brand-orange/10 rounded-full" />
              <span className="block text-3xl font-display font-extrabold text-brand-orange">10Y+</span>
              <span className="block text-xs font-mono font-semibold text-gray-600 mt-1 uppercase">
                Trade Experience
              </span>
            </div>
          </div>

          {/* Right Column: Strong Credibility Copywriting */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-brand-blue tracking-tight leading-tight">
                Hands-On Construction Built To Last For Generations.
              </h2>
            </div>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-light">
              Tyramo Projects is a hands-on construction and renovation company dedicated to delivering high-quality residential building solutions. From home extensions to detailed finishing work, we take pride in craftsmanship, reliability, and clear communication throughout every project. Our goal is to make home improvement simple, stress-free, and built to last.
            </p>

            {/* Core Values Bullets */}
            <div className="grid sm:grid-cols-2 gap-5 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center mt-1 shrink-0">
                  <CheckSquare className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-blue text-sm">Owner-Administered Sites</h4>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5 font-light">Direct engineering alignment and daily updates.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center mt-1 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-blue text-sm">Absolute Insurance Security</h4>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5 font-light">Full third-party public liability coverage.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center mt-1 shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-blue text-sm">Deep Roodepoort Knowledge</h4>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5 font-light">Familiarity with local clay soil foundations & storms.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-orange/10 flex items-center justify-center mt-1 shrink-0">
                  <Award className="w-3.5 h-3.5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-blue text-sm">Trained Artisan Teams</h4>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5 font-light">Dedicated plumbers, plasterers, and bricklayers.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-6 items-left sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-brand-blue text-white flex items-center justify-center text-[10px] font-bold border border-white">T1</div>
                  <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center text-[10px] font-bold border border-white">T2</div>
                  <div className="w-8 h-8 rounded-full bg-brand-charcoal text-white flex items-center justify-center text-[10px] font-bold border border-white">T3</div>
                </div>
                <div className="text-left">
                  <span className="block text-xs font-semibold text-gray-800 leading-tight">5-Star Verified Contractor</span>
                  <span className="block text-[10px] text-gray-500 font-mono">Based on 40+ local citations</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
