/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hammer, Facebook, Instagram, Linkedin, ArrowUp, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue text-white border-t border-white/5 relative" id="footer">
      
      {/* Top action footer layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-12 gap-12 text-left">
          
          {/* Brand block inside footer */}
          <div className="md:col-span-4 space-y-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToTop();
              }}
              className="flex items-center gap-3 group"
              id="footer-logo"
            >
              <div className="w-10 h-10 rounded bg-brand-orange text-white flex items-center justify-center shadow">
                <Hammer className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-display font-bold tracking-tight text-white block leading-none">
                  TYRAMO
                </span>
                <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block mt-0.5">
                  PROJECTS
                </span>
              </div>
            </a>

            <p className="text-gray-400 text-xs font-light leading-relaxed">
              Tyramo Projects delivers market-leading residential building solutions, extensions, professional skimming, and water seal membranes in Roodepoort and throughout Gauteng.
            </p>

            {/* Social handles */}
            <div className="flex gap-4.5 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-orange transition-colors flex items-center justify-center text-gray-300 hover:text-white" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-orange transition-colors flex items-center justify-center text-gray-300 hover:text-white" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-orange transition-colors flex items-center justify-center text-gray-300 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-orange">
              Quick Navigation
            </h4>
            <ul className="text-xs space-y-3 font-light text-gray-300">
              <li>
                <button onClick={() => onScrollToSection("services")} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Our Building Solutions
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("why-us")} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Why Customers Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("showcase")} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Completed Extensions Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("estimator")} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Dynamic Quote Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("contact")} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  Book Structural Inspection
                </button>
              </li>
            </ul>
          </div>

          {/* Contact coordinates */}
          <div className="md:col-span-4 space-y-4 text-xs font-light text-gray-300">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-orange">
              Operational Office
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>Roodepoort, Gauteng, South Africa</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="tel:+27835100654" className="hover:text-brand-orange transition-colors">+27 83 510 0654</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="mailto:info@tyramoprojects.co.za" className="hover:text-brand-orange transition-colors">info@tyramoprojects.co.za</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom micro panel and copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <span className="block text-[11px] text-gray-400 font-light font-mono">
              &copy; {currentYear} Tyramo Projects (Pty) Ltd. All Rights Reserved.
            </span>
            <span className="block text-[9px] text-gray-500 font-light font-mono mt-1">
              Building Compliance certified in strict adherence to SANS 10400 standards.
            </span>
          </div>

          <button
            onClick={handleScrollToTop}
            className="p-3 bg-white/5 hover:bg-brand-orange text-white hover:text-white rounded-lg transition-colors cursor-pointer flex items-center justify-center"
            title="Scroll back to top"
            id="footer-scroll-top-btn"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
