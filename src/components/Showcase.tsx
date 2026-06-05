/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { MapPin, Calendar, CheckCircle2, ChevronRight, X, ArrowLeftRight, Eye, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Showcase() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showBefore, setShowBefore] = useState<boolean>(false);

  // Generate real before images dynamically for before/after comparison
  const getBeforeImage = (projectId: string) => {
    switch (projectId) {
      case "project-1": // Modern Home Extension
        return "https://picsum.photos/seed/emptyyard1/800/600";
      case "project-2": // Bathroom Renovation
        return "https://picsum.photos/seed/oldrustybath/800/600";
      case "project-3": // Boundary Wall
        return "https://picsum.photos/seed/brokenwall/800/600";
      default:
        return "https://picsum.photos/seed/defaultoldsite/800/600";
    }
  };

  const categories = ["All", "Building", "Renovations", "Waterproofing", "Painting"];

  const filteredProjects = activeFilter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section className="py-24 bg-white relative" id="showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div className="text-left max-w-2xl space-y-3">
            <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-brand-blue tracking-tight leading-tight">
              Featured Residential Projects
            </h2>
            <p className="text-gray-600 font-light text-base leading-relaxed">
              We believe in structural integrity. Review the impeccable masonry on our extension structures and the modern styling of our renovation projects across Roodepoort.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  activeFilter === cat
                    ? "bg-brand-orange text-white shadow-md"
                    : "bg-brand-light text-brand-blue border border-gray-200 hover:border-gray-400"
                }`}
                id={`filter-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with elegant hover overlay */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => {
              const hasBefore = p.id === "project-1" || p.id === "project-2" || p.id === "project-3";
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={p.id}
                  onClick={() => {
                    setSelectedProject(p);
                    setShowBefore(false);
                  }}
                  className="group bg-brand-light border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  id={`project-card-${p.id}`}
                >
                  <div className="relative overflow-hidden aspect-video bg-gray-100">
                    <img
                      src={p.afterImage}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient cover overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-brand-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                      <div className="text-left w-full flex items-center justify-between text-white">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-brand-orange font-bold block mb-1">
                            {p.category}
                          </span>
                          <span className="font-display font-bold text-lg leading-tight block">
                            {p.title}
                          </span>
                        </div>
                        <div className="w-9 h-9 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold shadow shrink-0">
                          <Eye className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Tag badge with Before & After text */}
                    {hasBefore && (
                      <span className="absolute top-3 left-3 bg-brand-blue/80 backdrop-blur-sm text-brand-orange font-mono text-[9px] uppercase font-bold tracking-widest px-2 py-1 rounded shadow flex items-center gap-1">
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                        Before / After Available
                      </span>
                    )}
                  </div>

                  <div className="p-5 text-left space-y-3.5">
                    <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                        {p.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                        {p.year}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-display font-extrabold text-brand-blue text-lg leading-xs group-hover:text-brand-orange transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-gray-500 text-xs font-light leading-relaxed line-clamp-2">
                        {p.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs uppercase font-mono tracking-widest font-semibold text-gray-400">
                        View Site Details
                      </span>
                      <ChevronRight className="w-4 h-4 text-brand-orange group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Detailed Before & After Slider Modal Popup */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue/90 backdrop-blur-md"
              id="showcase-modal"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto relative text-left shadow-2xl border border-gray-300"
              >
                {/* Header panel */}
                <div className="p-6 sm:p-8 border-b border-gray-100 flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono tracking-[4px] uppercase text-brand-orange font-bold block">
                      {selectedProject.category} / {selectedProject.location}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-brand-blue tracking-tight">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      setShowBefore(false);
                    }}
                    className="p-2 rounded bg-brand-light hover:bg-gray-200 text-gray-500 hover:text-brand-blue transition-colors cursor-pointer"
                    id="modal-close-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Main comparison viewer */}
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Photo with toggle */}
                  <div className="relative aspect-video rounded-lg overflow-hidden border border-gray-200 shadow-sm project-photo-comparison bg-brand-light">
                    <img
                      src={showBefore ? getBeforeImage(selectedProject.id) : selectedProject.afterImage}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />

                    {/* Left corner Badge */}
                    <span className={`absolute bottom-4 left-4 font-mono text-[10px] uppercase font-extrabold tracking-widest px-3 py-1.5 rounded shadow leading-none ${
                      showBefore 
                        ? "bg-amber-100 text-amber-800 border-amber-300 border" 
                        : "bg-emerald-100 text-emerald-800 border-emerald-300 border"
                    }`}>
                      {showBefore ? "Original Site Status (Before)" : "Pristine Finished State (After)"}
                    </span>

                    {/* Middle toggle button overlay */}
                    {(selectedProject.id === "project-1" || selectedProject.id === "project-2" || selectedProject.id === "project-3") && (
                      <div className="absolute top-4 right-4 flex bg-brand-blue/85 backdrop-blur-sm p-1 rounded-lg border border-white/10 gap-1">
                        <button
                          onClick={() => setShowBefore(true)}
                          className={`px-3 py-1.5 rounded font-mono text-[10px] uppercase font-bold tracking-widest cursor-pointer ${
                            showBefore ? "bg-brand-orange text-white shadow" : "text-gray-300 hover:text-white"
                          }`}
                        >
                          Before
                        </button>
                        <button
                          onClick={() => setShowBefore(false)}
                          className={`px-3 py-1.5 rounded font-mono text-[10px] uppercase font-bold tracking-widest cursor-pointer ${
                            !showBefore ? "bg-brand-orange text-white shadow" : "text-gray-300 hover:text-white"
                          }`}
                        >
                          After
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Summary Narrative */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-brand-blue block">
                      Scope of Building Works:
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed font-light">
                      {selectedProject.description}
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 text-xs">
                      <div className="flex items-center gap-2 text-gray-500 font-mono">
                        <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>{selectedProject.location}</span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-500 font-mono">
                        <Calendar className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>Completed {selectedProject.year}</span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-500 font-mono">
                        <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>SANS 10400 Compliant</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Quote Link banner */}
                <div className="p-6 bg-brand-light border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-2 text-xs">
                    <Sparkles className="w-4 h-4 text-brand-orange shrink-0" />
                    <span className="text-gray-500 font-semibold font-mono">Love this result? Get similar spec for your home!</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      // Custom delay to let modal close
                      setTimeout(() => {
                        const target = document.getElementById("estimator");
                        if (target) target.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }}
                    className="px-5 py-2.5 rounded bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                  >
                    Estimate Cost
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
