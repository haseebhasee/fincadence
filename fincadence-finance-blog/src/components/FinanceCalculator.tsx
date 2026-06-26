import { useState, useMemo } from "react";
import { DollarSign, Shield, Percent, CalendarRange, TrendingUp, Sparkles, Scale } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { FadeIn, Magnet } from "./MotionComponents";

export default function FinanceCalculator() {
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [apy, setApy] = useState(4.85);
  const [years, setYears] = useState(20);

  // Traditional retail bank APY for comparison
  const legacyApy = 0.01;

  // Compounding calculation logic
  const calculationResults = useMemo(() => {
    const optimalData = [];
    const legacyData = [];
    
    let optimalBalance = initialAmount;
    let legacyBalance = initialAmount;
    let totalInvested = initialAmount;

    // Monthly compound factors
    const optimalMonthlyRate = apy / 100 / 12;
    const legacyMonthlyRate = legacyApy / 100 / 12;

    // Push initial year
    optimalData.push({ year: "Yr 0", balance: Math.round(optimalBalance), invested: Math.round(totalInvested) });
    legacyData.push({ year: "Yr 0", balance: Math.round(legacyBalance) });

    for (let y = 1; y <= years; y++) {
      // 12 compounding cycles per year
      for (let m = 0; m < 12; m++) {
        optimalBalance = (optimalBalance + monthlyContribution) * (1 + optimalMonthlyRate);
        legacyBalance = (legacyBalance + monthlyContribution) * (1 + legacyMonthlyRate);
        totalInvested += monthlyContribution;
      }

      optimalData.push({
        year: `Yr ${y}`,
        Fincadence: Math.round(optimalBalance),
        Traditional: Math.round(legacyBalance),
        Invested: Math.round(totalInvested)
      });
    }

    const optimalFinal = optimalBalance;
    const legacyFinal = legacyBalance;
    const interestEarned = optimalFinal - totalInvested;
    const advantage = optimalFinal - legacyFinal;

    return {
      chartData: optimalData,
      finalBalance: Math.round(optimalFinal),
      totalInvested: Math.round(totalInvested),
      interestEarned: Math.round(interestEarned),
      advantage: Math.round(advantage)
    };
  }, [initialAmount, monthlyContribution, apy, years]);

  // Tooltip formatter
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0C0C0C]/95 border border-white/10 px-4 py-3 rounded-lg shadow-xl backdrop-blur-md text-left">
          <p className="text-xs font-mono text-[#D7E2EA]/40 mb-1">{label}</p>
          <p className="text-sm font-sans font-bold text-[#00C853] mb-1">
            Fincadence Core: ${payload[0].value.toLocaleString()}
          </p>
          {payload[1] && (
            <p className="text-sm font-sans font-medium text-[#FFD700] mb-1">
              Traditional: ${payload[1].value.toLocaleString()}
            </p>
          )}
          {payload[2] && (
            <p className="text-xs font-mono text-[#D7E2EA]/40">
              Cash Deposited: ${payload[2].value.toLocaleString()}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="calculator-section" className="relative bg-[#0C0C0C] py-24 px-6 md:px-12 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00C853] mb-3 block">
            Fincadence Asset Modeler
          </span>
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-tight font-extrabold text-white font-sans tracking-tight">
            Interactive Compound Growth Modeler<span className="text-[#00C853]">.</span>
          </h2>
          <p className="text-[#D7E2EA]/60 max-w-xl mx-auto mt-2 font-sans">
            Calculate the exact opportunity cost of legacy banking. Toggle interest parameters to visualize the compounding velocity of your capital.
          </p>
        </div>

        {/* Two-Column Grid: Left Controls, Right Recharts Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Glass Control panel */}
          <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
            <div className="space-y-6">
              
              {/* Initial Amount Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-sans font-medium text-[#D7E2EA]/70 flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-[#00C853]" />
                    Initial Principal
                  </span>
                  <span className="font-mono text-white font-bold">${initialAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#D7E2EA]/30">
                  <span>$1,000</span>
                  <span>$100,000</span>
                </div>
              </div>

              {/* Monthly Deposit Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-sans font-medium text-[#D7E2EA]/70 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#00C853]" />
                    Monthly Recurring Deposit
                  </span>
                  <span className="font-mono text-white font-bold">${monthlyContribution.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#D7E2EA]/30">
                  <span>$50</span>
                  <span>$5,000 / mo</span>
                </div>
              </div>

              {/* APY Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-sans font-medium text-[#D7E2EA]/70 flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-[#FFD700]" />
                    Expected Yield (APY)
                  </span>
                  <span className="font-mono text-[#FFD700] font-bold">{apy}% APY</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="15"
                  step="0.05"
                  value={apy}
                  onChange={(e) => setApy(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#FFD700]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#D7E2EA]/30">
                  <span>0.5% (High-Yield Cash)</span>
                  <span>15.0% (Aggressive Equities)</span>
                </div>
              </div>

              {/* Years Horizon Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-sans font-medium text-[#D7E2EA]/70 flex items-center gap-1.5">
                    <CalendarRange className="w-4 h-4 text-[#00C853]" />
                    Time Horizon
                  </span>
                  <span className="font-mono text-white font-bold">{years} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00C853]"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#D7E2EA]/30">
                  <span>1 Year</span>
                  <span>40 Years</span>
                </div>
              </div>

            </div>

            {/* Fincadence Edge / Advantage Counter */}
            <div className="pt-6 border-t border-white/5 mt-8 bg-black/30 p-5 rounded-xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 text-[#FFD700] opacity-15">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-[10px] font-mono tracking-wider text-[#D7E2EA]/50 uppercase mb-1 flex items-center gap-1">
                <Scale className="w-3.5 h-3.5 text-[#00C853]" />
                The Fincadence Advantage
              </p>
              <h4 className="text-3xl font-extrabold font-sans text-transparent bg-clip-text bg-gradient-to-r from-[#00C853] to-[#FFD700]">
                +${calculationResults.advantage.toLocaleString()}
              </h4>
              <p className="text-xs text-[#D7E2EA]/50 font-sans mt-1">
                Additional compound wealth generated over a traditional bank account earning legacy {legacyApy}% APY.
              </p>
            </div>

          </div>

          {/* Right Column: Comparative Compounding Chart (Recharts) */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold font-sans text-white">Compound Projection Curve</h3>
                  <p className="text-xs font-sans text-[#D7E2EA]/50">Primary scenario: ${apy}% APY vs Traditional bank savings.</p>
                </div>

                {/* Legend badges */}
                <div className="flex items-center space-x-4 text-[10px] font-mono">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00C853]" />
                    <span className="text-white">Fincadence Core</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700]" />
                    <span className="text-[#D7E2EA]/60">Traditional</span>
                  </div>
                </div>
              </div>

              {/* Chart Graphic Area */}
              <div className="w-full h-80 md:h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={calculationResults.chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="calcOptimal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00C853" stopOpacity={0.35}/>
                        <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="calcLegacy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD700" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="year" stroke="#D7E2EA" strokeOpacity={0.2} style={{ fontSize: 10, fontFamily: "monospace" }} />
                    <YAxis stroke="#D7E2EA" strokeOpacity={0.2} style={{ fontSize: 10, fontFamily: "monospace" }} tickFormatter={(tick) => `$${(tick / 1000)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="Fincadence" stroke="#00C853" strokeWidth={2.5} fillOpacity={1} fill="url(#calcOptimal)" name="Fincadence Core" />
                    <Area type="monotone" dataKey="Traditional" stroke="#FFD700" strokeWidth={1.5} strokeDasharray="4 4" fillOpacity={1} fill="url(#calcLegacy)" name="Traditional Retail Bank" />
                    <Area type="monotone" dataKey="Invested" stroke="#D7E2EA" strokeWidth={1} strokeOpacity={0.2} fill="none" name="Cash Deposited" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick stats grid footer */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 mt-6 text-center">
              <div>
                <p className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase mb-0.5">Total Contributions</p>
                <p className="text-sm md:text-base font-bold font-sans text-[#D7E2EA]">${calculationResults.totalInvested.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase mb-0.5">Interest Compounded</p>
                <p className="text-sm md:text-base font-bold font-sans text-[#00C853]">${calculationResults.interestEarned.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase mb-0.5">Projected Net Wealth</p>
                <p className="text-sm md:text-base font-bold font-sans text-white">${calculationResults.finalBalance.toLocaleString()}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
