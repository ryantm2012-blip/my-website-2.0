/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { MessageCircle, Phone, Mail, MapPin, Calendar, CheckSquare, Send, Sparkles, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactFormProps {
  prefilledEstimate: {
    service: string;
    scopeSize: number;
    estimatedMin: number;
    estimatedMax: number;
    customNote: string;
  } | null;
  onClearPrefilledEstimate: () => void;
}

export default function ContactForm({ prefilledEstimate, onClearPrefilledEstimate }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("building-extensions");
  const [projectDetails, setProjectDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    whatsappUrl: string;
    emailMailto: string;
  } | null>(null);

  // Sync pre-filled estimation values to details text formatting immediately
  useEffect(() => {
    if (prefilledEstimate) {
      setService(getServiceKeyFromTitle(prefilledEstimate.service));
      
      const formattedNote = `Estimator calculation applied:\n- Service: ${prefilledEstimate.service}\n- Scope Size: ${prefilledEstimate.scopeSize}\n- Baseline Budget Guide: R${prefilledEstimate.estimatedMin.toLocaleString()} to R${prefilledEstimate.estimatedMax.toLocaleString()}\n${
        prefilledEstimate.customNote ? `- Design Details: "${prefilledEstimate.customNote}"` : ""
      }`;
      setProjectDetails(formattedNote);
      
      // Auto scroll to contact form with brief delay to let state bind
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [prefilledEstimate]);

  const getServiceKeyFromTitle = (title: string) => {
    if (title.includes("Building")) return "building-extensions";
    if (title.includes("Plastering")) return "plastering";
    if (title.includes("Plumbing")) return "plumbing";
    if (title.includes("Waterproofing")) return "waterproofing";
    if (title.includes("Painting")) return "painting-finishing";
    return "building-extensions";
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    // Generate elite prefilled WhatsApp API link for direct conversion
    const message = `Hi Tyramo Projects, I'm requesting an inspection quote.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || "Not provided"}\n\nProject Details:\n${projectDetails}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/27835100654?text=${encodedMessage}`;

    // Standard mailto link
    const emailMailto = `mailto:info@tyramoprojects.co.za?subject=Tyramo Quote Request: ${name}&body=${encodedMessage}`;

    setSubmittedData({ whatsappUrl, emailMailto });
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setProjectDetails("");
    onClearPrefilledEstimate();
    setSubmitted(false);
    setSubmittedData(null);
  };

  return (
    <section className="py-24 bg-white relative" id="contact">
      
      {/* Decorative side shape */}
      <div className="absolute top-1/2 left-0 w-32 h-64 bg-brand-orange/5 rounded-r-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Agency Contact Channels */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
                GET IN TOUCH
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-brand-blue tracking-tight leading-tight">
                Let’s Build Your Next Project.
              </h2>
              <p className="text-gray-600 font-light text-sm sm:text-base leading-relaxed">
                Whether you need a structural property extension, a pristine skimmed plastering setup, or roof protection from severe Gauteng storms, we are ready to assist. Contact our estimator, or message on WhatsApp for instant booking.
              </p>
            </div>

            {/* Quick Channel Lists */}
            <div className="space-y-6">
              
              {/* WhatsApp direct block */}
              <a
                href="https://wa.me/27835100654?text=Hi%20Tyramo%20Projects%2C%20I%20would%20like%20to%20discuss%20a%20home%20renovation%20quote."
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors group cursor-pointer"
                id="contact-whatsapp-promo"
              >
                <div className="w-12 h-12 rounded bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 fill-white" />
                </div>
                <div>
                  <span className="block text-xs font-mono font-bold text-emerald-800 uppercase tracking-wide">
                    Fast Track Connection
                  </span>
                  <span className="block font-bold text-emerald-900 text-base leading-snug group-hover:text-emerald-800 transition-colors">
                    Chat with a Project Manager
                  </span>
                  <span className="block text-[11px] text-emerald-700 font-light">
                    Direct response within 15 minutes during business hours.
                  </span>
                </div>
              </a>

              {/* Classic contact records */}
              <div className="space-y-4 pt-4">
                
                <a href="tel:+27835100654" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center border border-gray-100 group-hover:border-brand-orange transition-colors">
                    <Phone className="w-4 h-4 text-brand-orange" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-mono uppercase tracking-widest leading-none">Direct Phone</span>
                    <span className="block text-sm font-semibold text-brand-blue font-display mt-0.5 group-hover:text-brand-orange transition-colors">+27 83 510 0654</span>
                  </div>
                </a>

                <a href="mailto:info@tyramoprojects.co.za" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center border border-gray-100 group-hover:border-brand-orange transition-colors">
                    <Mail className="w-4 h-4 text-brand-orange" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-mono uppercase tracking-widest leading-none">Email Services</span>
                    <span className="block text-sm font-semibold text-brand-blue font-display mt-0.5 group-hover:text-brand-orange transition-colors">info@tyramoprojects.co.za</span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center border border-gray-100">
                    <MapPin className="w-4 h-4 text-brand-orange" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-mono uppercase tracking-widest leading-none">Service Area Base</span>
                    <span className="block text-sm font-semibold text-brand-blue font-display mt-0.5">Roodepoort, Gauteng, South Africa</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Standard Service Policy assurances */}
            <div className="bg-brand-light border border-gray-200/60 p-5 rounded space-y-2 text-xs">
              <span className="block font-mono font-bold uppercase tracking-wider text-brand-blue">
                Site Inspection Policy:
              </span>
              <p className="text-gray-500 leading-relaxed font-light">
                We respect your time. Our Estimator team will verify site access details and email/WhatsApp you within 2 hours to confirm your scheduled appointment slot on our project calendar.
              </p>
            </div>

          </div>

          {/* Right Column: Premium High-Converting Card Form */}
          <div className="lg:col-span-7 bg-brand-light border border-gray-200/80 rounded-lg shadow-lg relative overflow-hidden" id="contact-form-card">
            
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-orange" />

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 sm:p-10 text-left"
                >
                  
                  {/* Floating Yellow Estimator notification banner */}
                  {prefilledEstimate && (
                    <div className="mb-6 bg-brand-orange/10 border border-brand-orange/30 p-4 rounded text-xs flex items-center justify-between text-brand-orange relative overflow-hidden animate-fade-in">
                      <div className="flex items-center gap-2.5">
                        <Sparkles className="w-4 h-4 text-brand-orange animate-bounce" />
                        <div>
                          <span className="font-semibold block text-brand-blue font-display">🔧 Calculation Pre-loaded Successfully</span>
                          <span className="font-light block text-gray-600 mt-0.5">
                            Estimate of <span className="font-semibold text-brand-orange">R{prefilledEstimate.estimatedMin.toLocaleString()} - R{prefilledEstimate.estimatedMax.toLocaleString()}</span> for {prefilledEstimate.scopeSize} sqm of {prefilledEstimate.service} is bound.
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={handleReset}
                        className="p-1 rounded hover:bg-black/5 text-gray-500 hover:text-brand-blue"
                        title="Clear estimate data"
                        id="clear-calc-btn"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <h3 className="text-xl font-display font-bold text-brand-blue mb-6">
                    Request a Professional Site Visit & Quote
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                          Your Full Name <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Hendrik Venter"
                          className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange placeholder:text-gray-400 font-light"
                          id="form-input-name"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                          Phone Number <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+27 82 123 4567"
                          className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange placeholder:text-gray-400 font-light"
                          id="form-input-phone"
                        />
                      </div>

                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      
                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="hendrik@gmail.com"
                          className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange placeholder:text-gray-400 font-light"
                          id="form-input-email"
                        />
                      </div>

                      {/* Service selector */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                          Primary Service Required
                        </label>
                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange font-semibold text-brand-blue cursor-pointer"
                          id="form-select-service"
                        >
                          <option value="building-extensions">Building & Home Extensions</option>
                          <option value="plastering">Professional Plastering</option>
                          <option value="plumbing">Plumbing Services</option>
                          <option value="waterproofing">Waterproofing Solutions</option>
                          <option value="painting-finishing">Painting & Finishing</option>
                        </select>
                      </div>

                    </div>

                    {/* Project Details */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                        Project Specifications & Details
                      </label>
                      <textarea
                        rows={4}
                        value={projectDetails}
                        onChange={(e) => setProjectDetails(e.target.value)}
                        placeholder="Please elaborate on layout dimensions, brick matching requirement, or leak details..."
                        className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange placeholder:text-gray-400 font-light resize-none"
                        id="form-textarea-details"
                      />
                    </div>

                    {/* CTA Actions */}
                    <div className="pt-4 flex flex-col sm:flex-row gap-4">
                      <button
                        type="submit"
                        className="flex-1 py-4 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm tracking-wider uppercase rounded shadow-lg shadow-brand-orange/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                        id="form-submit-btn"
                      >
                        <Send className="w-4 h-4" />
                        <span>Request Free Quote</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-mono text-center pt-2">
                      <CheckSquare className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Data protected. No spam. SANS compliant building advisors.</span>
                    </div>

                  </form>
                </motion.div>
              ) : (
                /* GORGEOUS ANIMATED SUCCESS STEP */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 sm:p-12 text-center space-y-8"
                  id="form-success-card"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl font-bold animate-bounce shadow">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>

                  <div className="space-y-3 font-light">
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-brand-blue tracking-tight">
                      Thank You, {name || "Client"}!
                    </h3>
                    <p className="text-gray-500 text-sm max-w-lg mx-auto">
                      Your project context has been registered under our estimator desk. To fast-track your booking or discuss structural specs immediately, choose a connection method below:
                    </p>
                  </div>

                  {/* Connect on WhatsApp immediately CTA card */}
                  <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto pt-4">
                    
                    <a
                      href={submittedData?.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-5 rounded-lg border-2 border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50 hover:scale-[1.01] transition-all flex flex-col text-left justify-between h-40 group cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded bg-emerald-500 text-white flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 fill-white" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono text-emerald-800 font-bold uppercase tracking-wider">Fastest Response</span>
                        <span className="block font-bold text-emerald-950 text-base leading-tight mt-1 group-hover:text-emerald-700 transition-colors">
                          Send WhatsApp Message
                        </span>
                        <span className="block text-[10px] text-emerald-700 font-light mt-1">
                          Prefills your project layout details straight to our on-duty manager.
                        </span>
                      </div>
                    </a>

                    <a
                      href={submittedData?.emailMailto}
                      className="p-5 rounded-lg border border-gray-300 bg-white hover:bg-brand-light hover:scale-[1.01] transition-all flex flex-col text-left justify-between h-40 group cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded bg-brand-orange text-white flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono text-gray-500 font-bold uppercase tracking-wider">Classic Email</span>
                        <span className="block font-bold text-brand-blue text-base leading-tight mt-1 group-hover:text-brand-orange transition-colors">
                          Open Email Client
                        </span>
                        <span className="block text-[10px] text-gray-500 font-light mt-1">
                          Sends formal record directly to desk inspectors.
                        </span>
                      </div>
                    </a>

                  </div>

                  <div className="pt-6 border-t border-gray-100 max-w-sm mx-auto">
                    <button
                      onClick={handleReset}
                      className="text-xs font-mono font-bold tracking-wider text-brand-orange hover:text-brand-orange-hover uppercase cursor-pointer"
                    >
                      &larr; Calculate Another Project Estimate
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
