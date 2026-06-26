import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDown, TrendingUp, Shield, HelpCircle, Activity } from "lucide-react";
import { AnimatedText, FadeIn, Magnet } from "./MotionComponents";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse coordinates for 3D card tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-300, 300], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-300, 300], [-15, 15]), springConfig);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const scrollToInsights = () => {
    const el = document.getElementById("featured-insights");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCalc = () => {
    const el = document.getElementById("calculator-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-[#0C0C0C] flex items-center justify-center pt-24 pb-16 overflow-hidden px-6 md:px-12"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-radial from-[#00C853]/5 to-transparent blur-3xl" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-radial from-[#FFD700]/3 to-transparent blur-3xl" />
        {/* Fine grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: "radial-gradient(#D7E2EA 1px, transparent 1px)", 
            backgroundSize: "24px 24px" 
          }} 
        />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Subtle Pill */}
          <div className="inline-flex self-start items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-[#00C853] animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-[#D7E2EA]/60 uppercase">
              Fiduciary Editorial Standards • Live APY Tracking
            </span>
          </div>

          {/* Main Title Heading using Fluid Typography and custom gradient */}
          <h1 className="text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[1.05] font-extrabold tracking-tight font-sans text-transparent bg-clip-text bg-linear-to-b from-[#BBCCD7] via-[#D7E2EA] to-[#646973] mb-4">
            fincadence<span className="text-[#00C853]">.</span>
          </h1>

          {/* AnimatedText Applied to Financial Clarity Sub-Header */}
          <AnimatedText 
            text="Your Path to Financial Clarity"
            className="text-[clamp(1.5rem,3.2vw,2.6rem)] font-bold font-sans text-white tracking-tight mb-6"
            delay={0.15}
          />

          <p className="text-base md:text-lg font-sans font-normal leading-relaxed text-[#D7E2EA]/85 max-w-xl mb-10">
            Empirical financial analysis for modern investors. We demystify 
            banking interest topology, portfolio asset optimization, and reward architectures 
            with high-fidelity mathematical modeling. No sales pitches. Just code, graphs, and wealth growth.
          </p>

          {/* Call To Actions with Magnetic wrapper */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Magnet range={50}>
              <button 
                onClick={scrollToInsights}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#00C853] to-[#00E676] text-[#0C0C0C] font-bold text-sm tracking-wider uppercase shadow-[0_4px_30px_rgba(0,200,83,0.15)] hover:shadow-[0_4px_30px_rgba(0,200,83,0.35)] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Latest Insights</span>
                <TrendingUp className="w-4 h-4" />
              </button>
            </Magnet>

            <Magnet range={45}>
              <button 
                onClick={scrollToCalc}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm tracking-wide transition-all duration-300 flex items-center justify-center space-x-2 backdrop-blur-md cursor-pointer"
              >
                <span>Interactive Growth Modeler</span>
              </button>
            </Magnet>
          </div>

          {/* Live Micro-Metrics Widget */}
          <div className="grid grid-cols-3 gap-6 pt-12 border-t border-white/5 mt-12 max-w-lg">
            <div>
              <p className="text-xs font-mono text-[#D7E2EA]/40 uppercase tracking-widest mb-1">US Fed Funds Rate</p>
              <p className="text-lg font-bold font-sans text-white">5.25% - 5.50%</p>
            </div>
            <div>
              <p className="text-xs font-mono text-[#D7E2EA]/40 uppercase tracking-widest mb-1">SPX 10Y CAGR</p>
              <p className="text-lg font-bold font-sans text-[#00C853] flex items-center">
                +11.4%
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-[#D7E2EA]/40 uppercase tracking-widest mb-1">Max HYSA APY</p>
              <p className="text-lg font-bold font-sans text-[#FFD700]">5.15% APY</p>
            </div>
          </div>

        </div>

        {/* Right Column: High-End Animated 3D Glass Hologram Coin & Chart SVG */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-radial from-white/5 to-white/[0.01] border border-white/10 p-8 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md group"
          >
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#00C853]/10 via-transparent to-[#FFD700]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Depth elements */}
            <div 
              style={{ transform: "translateZ(30px)" }}
              className="absolute text-xs font-mono text-[#D7E2EA]/30 top-6 left-6"
            >
              [SECURE FIDUCIARY LAYER]
            </div>
            <div 
              style={{ transform: "translateZ(40px)" }}
              className="absolute text-xs font-mono text-right bottom-6 right-6 flex items-center space-x-1.5"
            >
              <Activity className="w-3.5 h-3.5 text-[#00C853] animate-pulse" />
              <span className="text-[#00C853]">COMPUNDING_LIVE</span>
            </div>

            {/* Glowing Orbits and SVG representation of 3D coin and chart */}
            <div style={{ transform: "translateZ(60px)" }} className="w-full h-full flex items-center justify-center">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  {/* Gradients */}
                  <linearGradient id="coinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD700" />
                    <stop offset="50%" stopColor="#FFA000" />
                    <stop offset="100%" stopColor="#FFD700" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="chartGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00C853" stopOpacity="0" />
                    <stop offset="50%" stopColor="#00C853" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00E676" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="strongGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="14" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Grid line backdrop */}
                <g stroke="white" strokeWidth="0.5" strokeOpacity="0.08" strokeDasharray="3 3">
                  <line x1="50" y1="100" x2="350" y2="100" />
                  <line x1="50" y1="200" x2="350" y2="200" />
                  <line x1="50" y1="300" x2="350" y2="300" />
                  <line x1="100" y1="50" x2="100" y2="350" />
                  <line x1="200" y1="50" x2="200" y2="350" />
                  <line x1="300" y1="50" x2="300" y2="350" />
                </g>

                {/* Glowing Green Orbit Rings */}
                <motion.ellipse 
                  cx="200" cy="220" rx="140" ry="45"
                  fill="none" stroke="#00C853" strokeWidth="1.5" strokeOpacity="0.4"
                  filter="url(#glow)"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                  style={{ originX: "200px", originY: "220px" }}
                />
                
                {/* Glowing Gold Orbit Rings */}
                <motion.ellipse 
                  cx="200" cy="220" rx="110" ry="35"
                  fill="none" stroke="#FFD700" strokeWidth="1" strokeOpacity="0.3"
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                  style={{ originX: "200px", originY: "220px" }}
                />

                {/* Floating 3D Holographic Coin (Centered Glass Cylinder with custom vector elements) */}
                <g transform="translate(0, -10)">
                  {/* Floating animation */}
                  <motion.g
                    animate={{ y: [0, -12, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  >
                    {/* Inner glowing core */}
                    <circle cx="200" cy="180" r="45" fill="none" stroke="#FFD700" strokeWidth="0.5" strokeOpacity="0.3" />
                    
                    {/* Main holographic coin body */}
                    <motion.ellipse 
                      cx="200" cy="180" rx="55" ry="55"
                      fill="#0C0C0C" fillOpacity="0.75"
                      stroke="url(#coinGrad)" strokeWidth="3"
                      filter="url(#glow)"
                      whileHover={{ scale: 1.05 }}
                    />

                    {/* Fincadence Stylized 'F' logo inside Coin */}
                    <path 
                      d="M190 152H215V164H190V176H210V188H190V210H176V138H215V152H190Z" 
                      fill="none" 
                      stroke="#FFD700" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />

                    {/* Secondary glow ring */}
                    <ellipse cx="200" cy="180" rx="63" ry="63" fill="none" stroke="#00C853" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="5 10" />
                  </motion.g>
                </g>

                {/* Glowing Upward Trend Graph Overlay */}
                <g>
                  {/* Shading Area under Curve */}
                  <motion.path
                    d="M 60 320 Q 130 290 190 200 T 340 100 L 340 320 Z"
                    fill="url(#chartGrad)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.25 }}
                    transition={{ delay: 0.5, duration: 1.5 }}
                  />

                  {/* Main Trend Line */}
                  <motion.path
                    d="M 60 320 Q 130 290 190 200 T 340 100"
                    fill="none"
                    stroke="#00C853"
                    strokeWidth="4"
                    strokeLinecap="round"
                    filter="url(#strongGlow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
                  />

                  {/* Highlighted key nodes */}
                  <motion.circle 
                    cx="190" cy="200" r="5" 
                    fill="#FFD700" 
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                  />
                  <motion.circle 
                    cx="340" cy="100" r="6" 
                    fill="#00E676" 
                    filter="url(#strongGlow)"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.8, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: 1.5 }}
                  />
                </g>
              </svg>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Decorative scroll arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 z-10">
        <span className="text-[10px] font-mono tracking-widest text-[#D7E2EA]/30 uppercase">Scroll to Investigate</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="cursor-pointer"
          onClick={scrollToInsights}
        >
          <ArrowDown className="w-4 h-4 text-[#00C853]" />
        </motion.div>
      </div>
    </section>
  );
}
