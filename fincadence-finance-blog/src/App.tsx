import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CategoryMarquee from "./components/CategoryMarquee";
import FeaturedPosts from "./components/FeaturedPosts";
import CategoriesGrid from "./components/CategoriesGrid";
import FinanceCalculator from "./components/FinanceCalculator";
import Newsletter from "./components/Newsletter";
import InstitutionalPage from "./components/InstitutionalPage";
import { TrendingUp, ShieldAlert, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  const [activePage, setActivePage] = useState<string | null>(null);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory("All");
    setActivePage(null);
  };

  const handleSelectSubcategory = (cat: string, sub: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory(sub);
    setActivePage(null);
  };

  const handleOpenPage = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans selection:bg-[#00C853]/25 selection:text-[#00C853] overflow-x-hidden antialiased flex flex-col justify-between">
      <div>
        {/* Premium Top Navigation */}
        <Navbar 
          activeCategory={selectedCategory} 
          activeSubcategory={selectedSubcategory}
          onSelectCategory={handleSelectCategory} 
          onSelectSubcategory={handleSelectSubcategory}
        />

        {/* Multi-view Router using AnimatePresence */}
        <AnimatePresence mode="wait">
          {activePage ? (
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <InstitutionalPage 
                pageId={activePage} 
                onClose={() => setActivePage(null)} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="homepage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Section */}
              <HeroSection />

              {/* Infinite scrolling horizontal marquee */}
              <CategoryMarquee />

              {/* Grid of latest financial insights, filterable and searchable */}
              <FeaturedPosts 
                selectedCategory={selectedCategory} 
                onSelectCategory={handleSelectCategory}
                selectedSubcategory={selectedSubcategory}
                onSelectSubcategory={setSelectedSubcategory}
              />

              {/* Core Sectors vertical list accordion */}
              <CategoriesGrid 
                onSelectCategory={handleSelectCategory} 
              />

              {/* Interactive Compound growth modeller with Recharts */}
              <FinanceCalculator />

              {/* Stacking newsletter form container */}
              <Newsletter />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Institutional Financial Footer & Regulatory Disclosures */}
      <footer className="relative bg-[#080808] border-t border-white/5 pt-16 pb-12 px-6 md:px-12 w-full mt-auto">
        <div className="max-w-7xl mx-auto">
          
          {/* Top Row: Brand & Quick Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 mb-12 items-start">
            
            {/* Column 1: Brand Info */}
            <div className="sm:col-span-2 md:col-span-4 space-y-4">
              <div className="flex items-center space-x-2">
                <div className="relative w-7 h-7 rounded-lg bg-gradient-to-tr from-[#00C853] to-[#FFD700] p-[1px] flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-[#080808] rounded-[6px] flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-[#00C853]" />
                  </div>
                </div>
                <span className="text-lg font-bold tracking-wider font-sans text-white">
                  fincadence<span className="text-[#00C853]">.</span>
                </span>
              </div>
              <p className="text-xs text-[#D7E2EA]/40 font-sans max-w-sm leading-relaxed">
                Empirical quantitative analysis and independent yield modeling. Fincadence is designed for the modern self-directed investor who prioritizes structural integrity over corporate promotion.
              </p>
            </div>

            {/* Column 2: Sectors */}
            <div className="col-span-1 md:col-span-2 space-y-3.5">
              <h5 className="text-xs font-mono uppercase tracking-widest text-white/90">Sectors</h5>
              <div className="flex flex-col space-y-2 text-xs font-sans text-[#D7E2EA]/50">
                <button onClick={() => { handleSelectCategory("Banking"); document.getElementById("featured-insights")?.scrollIntoView({ behavior: "smooth" }); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Banking & Savings</button>
                <button onClick={() => { handleSelectCategory("Investing"); document.getElementById("featured-insights")?.scrollIntoView({ behavior: "smooth" }); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Portfolios & Indices</button>
                <button onClick={() => { handleSelectCategory("Credit Cards"); document.getElementById("featured-insights")?.scrollIntoView({ behavior: "smooth" }); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Card Arbitrage Stacks</button>
                <button onClick={() => { handleSelectCategory("Loans"); document.getElementById("featured-insights")?.scrollIntoView({ behavior: "smooth" }); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Mortgages & Refi</button>
                <button onClick={() => { handleSelectCategory("Insurance & Budgeting"); document.getElementById("featured-insights")?.scrollIntoView({ behavior: "smooth" }); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Insurance & Budget</button>
              </div>
            </div>

            {/* Column 3: Resources */}
            <div className="col-span-1 md:col-span-2 space-y-3.5">
              <h5 className="text-xs font-mono uppercase tracking-widest text-white/90">Resources</h5>
              <div className="flex flex-col space-y-2 text-xs font-sans text-[#D7E2EA]/50">
                <button onClick={() => { setActivePage(null); setTimeout(() => document.getElementById("calculator-section")?.scrollIntoView({ behavior: "smooth" }), 100); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Compound Modeler</button>
                <button onClick={() => { setActivePage(null); setTimeout(() => document.getElementById("newsletter-section")?.scrollIntoView({ behavior: "smooth" }), 100); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Weekly Digest</button>
                <button onClick={() => { setActivePage(null); setTimeout(() => document.getElementById("categories-grid")?.scrollIntoView({ behavior: "smooth" }), 100); }} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Sector Mapping</button>
              </div>
            </div>

            {/* Column 4: Institutional */}
            <div className="col-span-1 md:col-span-2 space-y-3.5">
              <h5 className="text-xs font-mono uppercase tracking-widest text-white/90">Institutional</h5>
              <div className="flex flex-col space-y-2 text-xs font-sans text-[#D7E2EA]/50">
                <button onClick={() => handleOpenPage("about-us")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">About Us</button>
                <button onClick={() => handleOpenPage("editorial-guidelines")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Editorial Guidelines</button>
                <button onClick={() => handleOpenPage("careers")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Careers</button>
                <button onClick={() => handleOpenPage("advertise")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Advertise</button>
              </div>
            </div>

            {/* Column 5: Trust & Support */}
            <div className="col-span-1 md:col-span-2 space-y-3.5">
              <h5 className="text-xs font-mono uppercase tracking-widest text-white/90">Legal & Support</h5>
              <div className="flex flex-col space-y-2 text-xs font-sans text-[#D7E2EA]/50">
                <button onClick={() => handleOpenPage("privacy-policy")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Privacy Policy</button>
                <button onClick={() => handleOpenPage("terms-of-service")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Terms of Service</button>
                <button onClick={() => handleOpenPage("contact")} className="text-left hover:text-[#00C853] transition-colors cursor-pointer">Contact Us</button>
              </div>
            </div>

          </div>

          {/* Middle Row: Legal Regulatory Disclosure Panel (Crucial for high financial trust) */}
          <div className="p-6 rounded-xl bg-white/[0.01] border border-white/5 space-y-4 mb-10">
            <div className="flex items-center space-x-2 text-[#FFD700] text-xs font-bold font-mono uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Fiduciary Disclaimer & Regulatory Statement</span>
            </div>
            <p className="text-[10px] md:text-xs leading-relaxed font-sans text-[#D7E2EA]/35">
              fincadence.com is an independent digital publication and financial research agency. All content, interactive calculators, statistical analyses, and comparative charts published on this platform are provided strictly for general informational and educational purposes. Fincadence does not operate as a registered investment advisor, fiduciary broker-dealer, certified financial planner, or tax advisor. No content or calculation constitutes a direct personal recommendation to acquire, hold, or sell any financial asset, security, or leverage mortgage. Past performance metrics (such as index fund CAGR averages or bank yields) are strictly historical and do not offer guarantees of future compounding outcomes. Standard cash deposits are protected by third-party partner FDIC limits of up to $250,000, which remain subject to individual financial institution sweep parameters. Under no circumstances shall Fincadence be held liable for personal trading or allocation losses incurred based on information presented on this site.
            </p>
          </div>

          {/* Bottom Row: copyright, scroll to top */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/5 text-xs font-mono text-[#D7E2EA]/30 gap-4">
            <div>
              <span>© {currentYear} Fincadence. Independent Quantitative Publications. All Rights Reserved.</span>
            </div>

            <div className="flex items-center space-x-6">
              <button 
                onClick={scrollToTop}
                className="flex items-center space-x-1.5 hover:text-white transition-colors cursor-pointer"
              >
                <span>Return to Top</span>
                <ChevronUp className="w-4 h-4 text-[#00C853]" />
              </button>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
