import React, { useState } from "react";
import { Mail, CheckCircle, ArrowRight, ShieldCheck, Database, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Magnet } from "./MotionComponents";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);

    // Simulate clean server communication
    setTimeout(() => {
      // Persist locally
      const existingSubscribers = JSON.parse(localStorage.getItem("fincadence_subscribers") || "[]");
      existingSubscribers.push({ email, name, date: new Date().toISOString() });
      localStorage.setItem("fincadence_subscribers", JSON.stringify(existingSubscribers));

      setIsLoading(false);
      setIsSubmitted(true);
      setEmail("");
      setName("");
    }, 1200);
  };

  return (
    <section 
      id="newsletter-section" 
      className="relative bg-[#0C0C0C] min-h-[85vh] flex items-center justify-center px-6 md:px-12 py-24 overflow-hidden border-b border-white/5"
    >
      {/* Decorative vector background */}
      <div className="absolute inset-0 pointer-events-none opacity-45">
        <div className="absolute top-[40%] right-[20%] w-[500px] h-[500px] rounded-full bg-radial from-[#00C853]/5 to-transparent blur-3xl" />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-radial from-[#FFD700]/3 to-transparent blur-3xl" />
      </div>

      <div className="max-w-4xl w-full mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00C853] mb-4.5 block">
            Independent Research Distribution
          </span>
          <h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.1] font-extrabold text-white font-sans tracking-tight mb-4">
            The Financial Weekly Digest<span className="text-[#00C853]">.</span>
          </h2>
          <p className="text-base md:text-lg text-[#D7E2EA]/70 max-w-xl mx-auto font-sans leading-relaxed">
            Fiducially clean. Pure analytics. We never accept corporate sponsorships. Directly to your inbox every Sunday morning.
          </p>
        </div>

        {/* Minimalist Glass Form Container */}
        <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl shadow-[0_30px_70px_rgba(0,0,0,0.6)] relative overflow-hidden">
          {/* Subtle accent corner highlights */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00C853]/15 to-transparent blur-xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#FFD700]/5 to-transparent blur-xl" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#D7E2EA]/40">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Dr. John Nash"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/[0.03] hover:bg-white/[0.05] focus:bg-white/[0.06] border border-white/10 rounded-xl py-4 px-5 text-sm text-white placeholder-[#D7E2EA]/30 outline-hidden focus:border-[#00C853]/40 focus:ring-1 focus:ring-[#00C853]/10 transition-all font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#D7E2EA]/40">
                      Corporate / Personal Email <span className="text-[#00C853]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#D7E2EA]/30" />
                      <input
                        type="email"
                        required
                        placeholder="john@fincadence.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/[0.03] hover:bg-white/[0.05] focus:bg-white/[0.06] border border-white/10 rounded-xl py-4 pl-12 pr-5 text-sm text-white placeholder-[#D7E2EA]/30 outline-hidden focus:border-[#00C853]/40 focus:ring-1 focus:ring-[#00C853]/10 transition-all font-sans"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  {/* Security Compliance line */}
                  <div className="flex items-center space-x-3 text-left">
                    <div className="p-2.5 rounded-lg bg-[#00C853]/5 border border-[#00C853]/15">
                      <ShieldCheck className="w-5 h-5 text-[#00C853]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Fiduciary Data Shield</p>
                      <p className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase tracking-widest mt-0.5">Zero Spam • Unsubscribe in 1-Click</p>
                    </div>
                  </div>

                  {/* Magnetic Submit Button */}
                  <Magnet range={50} className="w-full md:w-auto">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full md:w-auto px-10 py-4.5 rounded-xl bg-gradient-to-r from-[#00C853] to-[#00E676] text-[#0C0C0C] font-extrabold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(0,200,83,0.35)] transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer disabled:opacity-50"
                    >
                      <span>{isLoading ? "Synchronizing..." : "Initiate Subscription"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Magnet>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 space-y-6 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#00C853]/15 border border-[#00C853]/35 flex items-center justify-center mb-2">
                  <CheckCircle className="w-8 h-8 text-[#00C853]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-sans text-white mb-2">Compounding Initiated!</h3>
                  <p className="text-[#D7E2EA]/70 text-sm font-sans max-w-md mx-auto leading-relaxed">
                    Thank you for subscribing. Your analytics transmission stack is now active. We have successfully registered your credential. Prepare for your first Sunday morning intelligence file.
                  </p>
                </div>

                <div className="pt-4 flex items-center space-x-2 text-[#D7E2EA]/30 font-mono text-xs uppercase tracking-widest">
                  <Calendar className="w-4 h-4" />
                  <span>Next transmission: Sunday 06:00 EST</span>
                </div>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-xs font-mono text-[#00C853] hover:underline"
                >
                  Register another corporate credential
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Subscriber Stats Widget */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-12 border-t border-white/5 mt-16 text-center">
          <div>
            <p className="text-[10px] font-mono text-[#D7E2EA]/30 uppercase tracking-widest mb-1">Active Subscribers</p>
            <p className="text-xl md:text-2xl font-bold font-sans text-white">14,821</p>
          </div>
          <div>
            <p className="text-[10px] font-mono text-[#D7E2EA]/30 uppercase tracking-widest mb-1">Verification Standard</p>
            <p className="text-xl md:text-2xl font-bold font-sans text-[#00C853]">Fiduciary Audited</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-[10px] font-mono text-[#D7E2EA]/30 uppercase tracking-widest mb-1">Frequency</p>
            <p className="text-xl md:text-2xl font-bold font-sans text-[#FFD700]">Weekly / Sunday</p>
          </div>
        </div>
      </div>
    </section>
  );
}
