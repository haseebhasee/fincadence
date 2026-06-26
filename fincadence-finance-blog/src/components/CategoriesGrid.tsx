import { useState } from "react";
import { ArrowRight, ChevronDown, CheckCircle2, Award, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { categoriesData } from "../data/blogData";
import { FadeIn } from "./MotionComponents";

interface CategoriesGridProps {
  onSelectCategory: (category: string) => void;
}

export default function CategoriesGrid({ onSelectCategory }: CategoriesGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(0); // Default open the first one for high-end preview

  const handleRowClick = (categoryName: string) => {
    onSelectCategory(categoryName);
    const insightsEl = document.getElementById("featured-insights");
    if (insightsEl) {
      insightsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="categories-grid" className="relative bg-[#0C0C0C] py-24 px-6 md:px-12 border-b border-white/5">
      {/* Background decoration elements */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-radial from-[#FFD700]/2 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-radial from-[#00C853]/2 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16">
          {/* Sticky Left Column Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FFD700] mb-3 block">
              Core Verticals
            </span>
            <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-tight font-extrabold text-white tracking-tight font-sans mb-6">
              Fincadence Sectors<span className="text-[#FFD700]">.</span>
            </h2>
            <p className="text-[#D7E2EA]/70 max-w-md font-sans text-base leading-relaxed mb-8">
              Explore our core segments. Every vertical has been structured by financial analysts to isolate high-yield variables and mitigate transactional friction.
            </p>
            
            {/* Trust Indicators */}
            <div className="space-y-4 max-w-sm">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#00C853] mt-0.5 shrink-0" />
                <p className="text-xs text-[#D7E2EA]/60 font-sans">
                  <span className="font-bold text-[#D7E2EA]">100% Fiduciary Responsibility:</span> No sponsor payouts influence our yield calculations or recommendations.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Zap className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                <p className="text-xs text-[#D7E2EA]/60 font-sans">
                  <span className="font-bold text-[#D7E2EA]">Mathematical Backtesting:</span> Every optimal card stack or refi calculator is empirically audited weekly.
                </p>
              </div>
            </div>
          </div>

          {/* Expandable Premium Vertical List */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {categoriesData.map((cat, index) => {
              const isOpen = activeIndex === index;
              const isHovered = hoveredIndex === index;

              return (
                <div
                  key={cat.id}
                  className="relative transition-all duration-300 overflow-hidden"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Subtle hover background highlight */}
                  <div className={`absolute inset-0 bg-white/[0.01] transition-opacity duration-300 pointer-events-none ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`} />

                  {/* Main Row Header */}
                  <div
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    className="flex items-center justify-between py-8 px-4 cursor-pointer relative z-10 group"
                  >
                    <div className="flex items-center space-x-6 md:space-x-8">
                      {/* Big elegant number */}
                      <span className={`text-sm md:text-base font-mono transition-colors duration-300 ${
                        isOpen || isHovered ? "text-[#00C853]" : "text-[#D7E2EA]/30"
                      }`}>
                        {cat.id}
                      </span>

                      {/* Title */}
                      <h3 className={`text-xl md:text-2xl font-bold font-sans tracking-tight transition-colors duration-300 ${
                        isOpen || isHovered ? "text-white" : "text-[#D7E2EA]/65"
                      }`}>
                        {cat.name}
                      </h3>
                    </div>

                    {/* Right Metrics and Chevron */}
                    <div className="flex items-center space-x-6 md:space-x-12">
                      {/* Metric Accent Badge (Requested: Money Green / Gold) */}
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-[9px] font-mono tracking-widest text-[#D7E2EA]/30 uppercase mb-0.5">
                          {cat.metricsLabel}
                        </span>
                        <span className={`text-sm font-bold font-mono ${
                          index % 2 === 0 ? "text-[#00C853]" : "text-[#FFD700]"
                        }`}>
                          {cat.metricsValue}
                        </span>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-[#D7E2EA]/40 group-hover:text-white"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Expandable Sub-panel containing bullet items and click-to-filter CTA */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10"
                      >
                        <div className="pb-8 px-4 pl-12 md:pl-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-center">
                          
                          {/* Left bullet items */}
                          <div className="md:col-span-8 flex flex-col space-y-3.5">
                            <p className="text-sm text-[#D7E2EA]/85 font-sans leading-relaxed mb-1">
                              {cat.description}
                            </p>
                            <div className="space-y-2">
                              {cat.detailedPoints.map((point, pIdx) => (
                                <div key={pIdx} className="flex items-start space-x-2.5">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#00C853] mt-1.5 shrink-0" />
                                  <span className="text-xs font-sans text-[#D7E2EA]/60 leading-relaxed">
                                    {point}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Right filter action button */}
                          <div className="md:col-span-4 flex justify-start md:justify-end">
                            <button
                              onClick={() => handleRowClick(cat.name)}
                              className="px-5 py-3 rounded-xl border border-[#00C853]/25 bg-[#00C853]/5 hover:bg-[#00C853] hover:text-[#0C0C0C] text-[#00C853] text-xs font-mono uppercase font-bold tracking-wider transition-all duration-300 flex items-center space-x-2.5 group cursor-pointer"
                            >
                              <span>Enter Vertical Vault</span>
                              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                            </button>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
