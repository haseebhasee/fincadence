import { motion } from "motion/react";

export default function CategoryMarquee() {
  const marqueeItems = [
    { text: "Market Trends", type: "gold" },
    { text: "✦", type: "accent" },
    { text: "Wealth Management", type: "green" },
    { text: "♦", type: "accent" },
    { text: "Tax Optimization", type: "gold" },
    { text: "✦", type: "accent" },
    { text: "High-Yield APY", type: "green" },
    { text: "♦", type: "accent" },
    { text: "ETF Indexing", type: "gold" },
    { text: "✦", type: "accent" },
    { text: "APR Hacking", type: "green" },
    { text: "♦", type: "accent" },
    { text: "Mortgage Refi", type: "gold" },
    { text: "✦", type: "accent" },
    { text: "Compound Interest", type: "green" },
    { text: "♦", type: "accent" },
    { text: "Sinking Funds", type: "gold" },
    { text: "✦", type: "accent" },
    { text: "Asset Arbitrage", type: "green" }
  ];

  // Double the array to ensure seamless infinite looping
  const doubledItems = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full bg-[#0C0C0C] py-8 overflow-hidden border-y border-white/5">
      {/* Absolute overlay fade left and right for high-end cinematic blend */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10 pointer-events-none" />

      {/* Marquee Container */}
      <div className="flex w-max items-center">
        <motion.div
          animate={{ x: [0, "-33.333%"] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: "linear",
          }}
          className="flex space-x-6 md:space-x-10 pr-6 md:pr-10 items-center whitespace-nowrap"
        >
          {doubledItems.map((item, index) => {
            if (item.type === "accent") {
              return (
                <span 
                  key={index} 
                  className={`text-lg md:text-xl font-mono select-none ${
                    item.text === "✦" ? "text-[#FFD700]" : "text-[#00C853]"
                  } opacity-65 animate-pulse`}
                >
                  {item.text}
                </span>
              );
            }

            return (
              <div
                key={index}
                className={`inline-flex items-center space-x-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full border bg-white/[0.02] backdrop-blur-md transition-all duration-300 ${
                  item.type === "green"
                    ? "border-[#00C853]/15 text-[#00C853] hover:border-[#00C853]/40 hover:bg-[#00C853]/5"
                    : "border-[#FFD700]/15 text-[#FFD700] hover:border-[#FFD700]/40 hover:bg-[#FFD700]/5"
                }`}
              >
                {/* Micro trend indicator */}
                <span className={`w-1.5 h-1.5 rounded-full ${
                  item.type === "green" ? "bg-[#00C853]" : "bg-[#FFD700]"
                }`} />
                <span className="text-xs md:text-sm font-sans font-medium tracking-wider uppercase">
                  {item.text}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
