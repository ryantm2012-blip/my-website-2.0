/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone, Hammer, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavigationProps {
  onOpenEstimator: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Navigation({ onOpenEstimator, onScrollToSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", id: "services" },
    { name: "Why Choose Us", id: "why-us" },
    { name: "Project Showcase", id: "showcase" },
    { name: "Estimate Calculator", id: "estimator" },
    { name: "Contact", id: "contact" }
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-blue/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
            : "bg-gradient-to-b from-brand-blue/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3 group"
              id="nav-logo"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded bg-brand-orange text-white transform transition-transform group-hover:scale-105 duration-300 shadow-md">
                <Hammer className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-white animate-pulse" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white block leading-tight">
                  TYRAMO
                </span>
                <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block -mt-1">
                  PROJECTS
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-sm font-medium text-gray-200 hover:text-brand-orange transition-colors duration-200 cursor-pointer"
                  id={`nav-link-${link.id}`}
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Contact Callouts */}
            <div className="hidden lg:flex items-center gap-6">
              <a
                href="tel:+27835100654" // Made up highly realistic South Africa mobile format
                className="flex items-center gap-2 text-white hover:text-brand-orange transition-colors text-sm"
                id="nav-phone"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-brand-orange" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block -mb-0.5 uppercase tracking-wider font-mono">
                    Direct Line
                  </span>
                  <span className="font-semibold">+27 83 510 0654</span>
                </div>
              </a>

              <button
                onClick={onOpenEstimator}
                className="px-5 py-2.5 rounded bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-md cursor-pointer"
                id="nav-quote-btn"
              >
                Get a Free Quote
              </button>
            </div>

            {/* Mobile menu toggle */}
            <div className="flex md:hidden items-center gap-3">
              <button
                onClick={onOpenEstimator}
                className="px-3 py-1.5 rounded bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs transition-colors shadow-sm"
                id="nav-mobile-quote-btn"
              >
                Free Quote
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-200 hover:text-brand-orange focus:outline-none transition-colors"
                aria-label="Toggle menu"
                id="nav-burger-btn"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-brand-blue border-b border-white/10"
              id="mobile-nav-panel"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className="block w-full text-left py-3 px-4 rounded text-base font-semibold text-gray-200 hover:bg-white/5 hover:text-brand-orange transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-brand-orange" />
                  </button>
                ))}
                
                <div className="pt-4 border-t border-white/10 px-4 space-y-4">
                  <a
                    href="tel:+27835100654"
                    className="flex items-center gap-3 text-white py-2"
                  >
                    <Phone className="w-5 h-5 text-brand-orange" />
                    <div>
                      <span className="text-[10px] text-gray-400 block uppercase tracking-wider font-mono">
                        Call Our Project Estimator
                      </span>
                      <span className="font-semibold text-sm">+27 83 510 0654</span>
                    </div>
                  </a>
                  
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenEstimator();
                    }}
                    className="w-full py-3 rounded bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-center transition-colors block cursor-pointer shadow-md"
                  >
                    Calculate Interactive Quote
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
