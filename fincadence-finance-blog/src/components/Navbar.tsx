import React, { useState, useEffect } from "react";
import { Menu, X, TrendingUp, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Magnet } from "./MotionComponents";
import { navigationCategories } from "../data/categoriesData";

interface NavbarProps {
  onSelectCategory: (category: string) => void;
  onSelectSubcategory: (category: string, subcategory: string) => void;
  activeCategory: string;
  activeSubcategory: string;
}

export default function Navbar({ 
  onSelectCategory, 
  onSelectSubcategory, 
  activeCategory, 
  activeSubcategory 
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (categoryVal: string) => {
    onSelectCategory(categoryVal);
    setIsOpen(false);
    setExpandedCategory(null);
    const element = document.getElementById("featured-insights");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubcategoryClick = (categoryVal: string, subcategoryVal: string) => {
    onSelectSubcategory(categoryVal, subcategoryVal);
    setIsOpen(false);
    setExpandedCategory(null);
    const element = document.getElementById("featured-insights");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-[#0C0C0C]/85 backdrop-blur-md border-b border-white/5 py-4" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => {
              onSelectCategory("All");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00C853] to-[#FFD700] p-[1.5px] flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-[#0C0C0C] rounded-[7px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                <TrendingUp className="w-4 h-4 text-[#00C853] group-hover:text-[#0C0C0C] transition-colors duration-300" />
              </div>
            </div>
            <span className="text-xl font-bold tracking-wider font-sans text-white">
              fincadence<span className="text-[#00C853]">.</span>
            </span>
          </button>

          {/* Desktop Links with Hover Dropdowns */}
          <div className="hidden lg:flex items-center space-x-6">
            {navigationCategories.map((link) => (
              <div key={link.value} className="relative group py-4">
                <button
                  onClick={() => handleLinkClick(link.value)}
                  className={`text-sm tracking-wide font-sans cursor-pointer transition-colors duration-300 relative py-1 flex items-center space-x-1 ${
                    activeCategory === link.value 
                      ? "text-[#00C853]" 
                      : "text-[#D7E2EA]/70 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-300" />
                  {activeCategory === link.value && (
                    <motion.div 
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#00C853] to-[#FFD700]"
                    />
                  )}
                </button>

                {/* Subcategory Dropdown Panel */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-56 rounded-xl bg-[#121212]/95 backdrop-blur-md border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50 p-2">
                  <div className="text-[9px] font-mono text-white/30 px-3 py-1.5 uppercase tracking-widest border-b border-white/5 mb-1.5">
                    {link.name} Verticals
                  </div>
                  <button
                    onClick={() => handleSubcategoryClick(link.value, "All")}
                    className={`w-full text-left text-xs font-sans px-3 py-2 rounded-lg transition-all ${
                      activeCategory === link.value && activeSubcategory === "All"
                        ? "text-[#00C853] bg-white/[0.02]"
                        : "text-[#D7E2EA]/70 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    All {link.name}
                  </button>
                  {link.subcategories.map((sub) => (
                    <button
                      key={sub.value}
                      onClick={() => handleSubcategoryClick(link.value, sub.value)}
                      className={`w-full text-left text-xs font-sans px-3 py-2 rounded-lg transition-all ${
                        activeCategory === link.value && activeSubcategory === sub.value
                          ? "text-[#00C853] bg-white/[0.02]"
                          : "text-[#D7E2EA]/70 hover:text-white hover:bg-white/[0.04]"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection("calculator-section")}
              className="text-sm font-sans text-[#D7E2EA]/70 hover:text-white transition-colors cursor-pointer"
            >
              Calculator
            </button>
            
            <Magnet range={40}>
              <button
                onClick={() => scrollToSection("newsletter-section")}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#00C853] to-[#00E676] text-[#0C0C0C] font-semibold font-sans text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(0,200,83,0.3)] transition-shadow duration-300 cursor-pointer"
              >
                Subscribe
              </button>
            </Magnet>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#D7E2EA] p-2 hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] z-40 bg-[#0C0C0C]/98 backdrop-blur-lg lg:hidden px-6 py-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-mono">
                Sectors & Verticals
              </span>
              <div className="flex flex-col space-y-3">
                {navigationCategories.map((link) => {
                  const isExpanded = expandedCategory === link.value;
                  return (
                    <div key={link.value} className="flex flex-col">
                      <button
                        onClick={() => setExpandedCategory(isExpanded ? null : link.value)}
                        className={`text-xl font-bold font-sans text-left transition-colors flex items-center justify-between py-1 ${
                          activeCategory === link.value ? "text-[#00C853]" : "text-[#D7E2EA] hover:text-white"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? "rotate-180 text-[#00C853]" : "opacity-50"}`} />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 flex flex-col space-y-2 mt-2 border-l border-white/5 overflow-hidden"
                          >
                            <button
                              onClick={() => handleSubcategoryClick(link.value, "All")}
                              className={`text-left text-sm font-sans py-1 ${
                                activeCategory === link.value && activeSubcategory === "All"
                                  ? "text-[#00C853] font-medium"
                                  : "text-[#D7E2EA]/60"
                              }`}
                            >
                              All {link.name}
                            </button>
                            {link.subcategories.map((sub) => (
                              <button
                                key={sub.value}
                                onClick={() => handleSubcategoryClick(link.value, sub.value)}
                                className={`text-left text-sm font-sans py-1 ${
                                  activeCategory === link.value && activeSubcategory === sub.value
                                    ? "text-[#00C853] font-medium"
                                    : "text-[#D7E2EA]/60"
                                }`}
                              >
                                {sub.name}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="h-[1px] bg-white/5 my-2" />

              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => scrollToSection("calculator-section")}
                  className="text-base font-sans text-left text-[#D7E2EA]/70 hover:text-white"
                >
                  Interactive Calculator
                </button>
                <button
                  onClick={() => scrollToSection("categories-grid")}
                  className="text-base font-sans text-left text-[#D7E2EA]/70 hover:text-white"
                >
                  Fincadence Verticals
                </button>
              </div>
            </div>

            <div className="pt-8 pb-4">
              <button
                onClick={() => scrollToSection("newsletter-section")}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00C853] to-[#FFD700] text-[#0C0C0C] font-bold text-center font-sans tracking-wide uppercase text-xs"
              >
                Join Fincadence Weekly
              </button>
              <p className="text-center text-[10px] text-[#D7E2EA]/30 mt-4 font-mono">
                fincadence.com © 2026 • Secure Fiduciary Authority
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
