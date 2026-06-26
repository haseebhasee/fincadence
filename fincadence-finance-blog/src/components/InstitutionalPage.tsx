import React, { useState } from "react";
import { ArrowLeft, Send, CheckCircle, Mail, MapPin, Phone, Briefcase, FileText, BarChart3, Star, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { institutionalPages } from "../data/institutionalPages";

interface InstitutionalPageProps {
  pageId: string;
  onClose: () => void;
}

export default function InstitutionalPage({ pageId, onClose }: InstitutionalPageProps) {
  // Common states
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Contact Form States
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Careers Form States
  const [careersPosition, setCareersPosition] = useState("Senior Quantitative Financial Analyst");
  const [careersName, setCareersName] = useState("");
  const [careersEmail, setCareersEmail] = useState("");
  const [careersPitch, setCareersPitch] = useState("");
  const [careersLink, setCareersLink] = useState("");

  // Advertise Form States
  const [advCompany, setAdvCompany] = useState("");
  const [advName, setAdvName] = useState("");
  const [advBudget, setAdvBudget] = useState("$10,000 - $25,000");
  const [advDetails, setAdvDetails] = useState("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setIsSubmitted(true);
  };

  const handleCareersSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!careersName || !careersEmail || !careersPitch) return;
    setIsSubmitted(true);
  };

  const handleAdvertiseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advCompany || !advName || !advDetails) return;
    setIsSubmitted(true);
  };

  const pageData = institutionalPages[pageId];

  // Render content based on pageId
  const renderPageContent = () => {
    if (pageId === "contact") {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-2 font-sans">Get In Touch</h3>
              <p className="text-sm text-[#D7E2EA]/60 leading-relaxed font-sans">
                Have a general question, statistical correction, or feedback regarding our calculators? Reach out to our analytical team directly. We review all messages within 24 standard business hours.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <Mail className="w-5 h-5 text-[#00C853] shrink-0" />
                <div>
                  <h4 className="text-xs text-[#D7E2EA]/40 uppercase font-mono tracking-widest">Inquiries</h4>
                  <p className="text-sm text-white font-sans font-medium">analysis@fincadence.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <MapPin className="w-5 h-5 text-[#00C853] shrink-0" />
                <div>
                  <h4 className="text-xs text-[#D7E2EA]/40 uppercase font-mono tracking-widest">Office HQ</h4>
                  <p className="text-sm text-white font-sans font-medium">One World Trade, Suite 84A, New York, NY</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <Phone className="w-5 h-5 text-[#00C853] shrink-0" />
                <div>
                  <h4 className="text-xs text-[#D7E2EA]/40 uppercase font-mono tracking-widest">Phone Direct</h4>
                  <p className="text-sm text-white font-sans font-medium">+1 (212) 555-0182</p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#00C853]/5 border border-[#00C853]/20">
              <h4 className="text-xs font-mono text-[#00C853] uppercase tracking-wider mb-2">Fiduciary Response Protocol</h4>
              <p className="text-xs text-[#D7E2EA]/60 leading-relaxed font-sans">
                Fincadence guarantees no transactional pitch, advertising push, or unsolicited tracking from our response team. Communication is strictly technical and confidential.
              </p>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white/[0.01] border border-white/5 rounded-2xl p-6 md:p-8 relative overflow-hidden">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#00C853]/10 flex items-center justify-center border border-[#00C853]/20">
                  <CheckCircle className="w-8 h-8 text-[#00C853]" />
                </div>
                <h3 className="text-2xl font-bold text-white font-sans">Message Dispatched</h3>
                <p className="text-sm text-[#D7E2EA]/60 max-w-md leading-relaxed font-sans">
                  Thank you, <strong>{contactName}</strong>. Your inquiry has been cataloged under transmission ticket <span className="font-mono text-[#00C853]">#FIN-{Math.floor(1000 + Math.random() * 9000)}</span>. Our financial desk will reply shortly.
                </p>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setContactName("");
                    setContactEmail("");
                    setContactSubject("");
                    setContactMessage("");
                  }}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-sans text-xs uppercase tracking-wider font-semibold transition-colors mt-4"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Sarah Connor"
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. sarah@example.com"
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Subject / Topic *</label>
                  <input 
                    type="text" 
                    required
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    placeholder="e.g. Mortgage Calculator Inquiry or Article Clarification"
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Message Body *</label>
                  <textarea 
                    rows={5}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Please specify the details of your inquiry..."
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00C853] to-[#00E676] text-[#0C0C0C] font-bold text-center font-sans tracking-wide uppercase text-xs flex items-center justify-center space-x-2 shadow-lg shadow-[#00C853]/10 hover:shadow-[#00C853]/20 hover:scale-[1.01] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Secure Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      );
    }

    if (pageId === "careers") {
      const positions = [
        {
          title: "Senior Quantitative Financial Analyst",
          type: "Full-Time / Remote",
          salary: "$140,000 - $180,000",
          desc: "Lead the formulation of our compound modeling indices, digital banking comparison protocols, and verify numerical validation architectures."
        },
        {
          title: "Lead Personal Finance Editor - Budgeting & Banking",
          type: "Full-Time / Remote",
          salary: "$95,000 - $120,000",
          desc: "Own the editorial process for our core Budgeting Basics, Software, and Debt payoff guides. Turn advanced math into readable, practical roadmaps."
        },
        {
          title: "Lead Frontend Data-Viz Engineer",
          type: "Full-Time / Remote",
          salary: "$130,000 - $160,000",
          desc: "Design and implement responsive, high-performance charts, interactive compound estimators, and bento visual layout containers using React & Recharts."
        }
      ];

      return (
        <div className="space-y-12 mt-8">
          {/* Introduction */}
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <Briefcase className="w-6 h-6 text-[#00C853]" />
              <h4 className="font-bold text-white font-sans">Remote-First Culture</h4>
              <p className="text-xs text-[#D7E2EA]/55 leading-relaxed font-sans">
                Our team is distributed across five time zones. We prioritize deep, focused asynchronous workflows over unnecessary meetings.
              </p>
            </div>
            <div className="space-y-2">
              <BarChart3 className="w-6 h-6 text-[#FFD700]" />
              <h4 className="font-bold text-white font-sans">Equity & Growth</h4>
              <p className="text-xs text-[#D7E2EA]/55 leading-relaxed font-sans">
                Every full-time team member participates in our performance-based profit sharing and receives top-tier dental/health and 401(k) matching.
              </p>
            </div>
            <div className="space-y-2">
              <Star className="w-6 h-6 text-[#00E676]" />
              <h4 className="font-bold text-white font-sans">Radical Transparency</h4>
              <p className="text-xs text-[#D7E2EA]/55 leading-relaxed font-sans">
                We share company financials, goals, and salary formulas openly. We make decisions together, with zero internal politics.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Open Positions List */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xl font-bold text-white font-sans">Active Openings</h3>
              <div className="space-y-4">
                {positions.map((p) => (
                  <div 
                    key={p.title}
                    className="p-5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/10 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <h4 className="font-bold text-white group-hover:text-[#00C853] transition-colors font-sans text-sm md:text-base">
                        {p.title}
                      </h4>
                      <span className="text-[10px] font-mono uppercase bg-[#00C853]/10 text-[#00C853] px-2.5 py-1 rounded-full whitespace-nowrap">
                        {p.type}
                      </span>
                    </div>
                    <p className="text-xs text-[#D7E2EA]/50 mb-3 font-mono">Comp Range: {p.salary}</p>
                    <p className="text-xs text-[#D7E2EA]/60 leading-relaxed font-sans">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-6 bg-white/[0.01] border border-white/5 rounded-2xl p-6 md:p-8 relative">
              <h3 className="text-lg font-bold text-white mb-6 font-sans flex items-center space-x-2">
                <FileText className="w-5 h-5 text-[#00C853]" />
                <span>Submit Application Desk</span>
              </h3>

              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#00C853]/10 flex items-center justify-center border border-[#00C853]/20">
                    <CheckCircle className="w-8 h-8 text-[#00C853]" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-sans">Application Received</h3>
                  <p className="text-sm text-[#D7E2EA]/60 max-w-md leading-relaxed font-sans">
                    Thank you, <strong>{careersName}</strong>. Your profile for the <strong>{careersPosition}</strong> role has been successfully cataloged. Our recruitment team will review your pitch within 48 business hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleCareersSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Select Position *</label>
                    <select 
                      value={careersPosition}
                      onChange={(e) => setCareersPosition(e.target.value)}
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors cursor-pointer"
                    >
                      {positions.map((p) => (
                        <option key={p.title} value={p.title} className="bg-[#0C0C0C]">{p.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={careersName}
                        onChange={(e) => setCareersName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={careersEmail}
                        onChange={(e) => setCareersEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Link to Resume / Portfolio / LinkedIn *</label>
                    <input 
                      type="url" 
                      required
                      value={careersLink}
                      onChange={(e) => setCareersLink(e.target.value)}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Why Fincadence? (Elevator Pitch) *</label>
                    <textarea 
                      rows={4}
                      required
                      value={careersPitch}
                      onChange={(e) => setCareersPitch(e.target.value)}
                      placeholder="Briefly tell us how your background aligns with our quantitative core principles..."
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00C853] to-[#00E676] text-[#0C0C0C] font-bold text-center font-sans tracking-wide uppercase text-xs transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    Submit Application Packet
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (pageId === "advertise") {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
          {/* Audience Metrics */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-3 font-sans">Why Partner With Us?</h3>
              <p className="text-sm text-[#D7E2EA]/60 leading-relaxed font-sans">
                Fincadence offers premium placement opportunities to hand-selected financial institutions, high-yield digital banks, tax software platforms, and investment indices. We strictly screen all sponsors to protect our readers.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#00C853]">Monthly Audience</span>
                <div className="text-2xl font-bold text-white font-sans mt-1">450,000+</div>
                <p className="text-xs text-[#D7E2EA]/40 mt-1 font-sans">Self-directed active retail investors & depositors</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFD700]">Affluent Profile</span>
                <div className="text-2xl font-bold text-white font-sans mt-1">$180,000</div>
                <p className="text-xs text-[#D7E2EA]/40 mt-1 font-sans">Median household income of newsletter subscribers</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#00E676]">High Engagement</span>
                <div className="text-2xl font-bold text-white font-sans mt-1">54.2%</div>
                <p className="text-xs text-[#D7E2EA]/40 mt-1 font-sans">Average open rate of Fincadence Weekly digest emails</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/25 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p className="text-xs text-[#D7E2EA]/50 leading-relaxed font-sans">
                <strong>Anti-Spam Directive:</strong> We explicitly prohibit high-interest credit card marketing, CFD trading platforms, and uncollateralized loan schemes on our channels.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-white/[0.01] border border-white/5 rounded-2xl p-6 md:p-8">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#00C853]/10 flex items-center justify-center border border-[#00C853]/20">
                  <CheckCircle className="w-8 h-8 text-[#00C853]" />
                </div>
                <h3 className="text-xl font-bold text-white font-sans">Proposal Requested</h3>
                <p className="text-sm text-[#D7E2EA]/60 max-w-md leading-relaxed font-sans">
                  Thank you, <strong>{advName}</strong>. Your partner request for <strong>{advCompany}</strong> has been received. Our media outreach manager will follow up with our standard Media Kit & rate sheet.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleAdvertiseSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Company Name *</label>
                    <input 
                      type="text" 
                      required
                      value={advCompany}
                      onChange={(e) => setAdvCompany(e.target.value)}
                      placeholder="e.g. WealthFund Corp"
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Contact Name *</label>
                    <input 
                      type="text" 
                      required
                      value={advName}
                      onChange={(e) => setAdvName(e.target.value)}
                      placeholder="e.g. Richard Hendricks"
                      className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Expected Campaign Budget (Quarterly) *</label>
                  <select 
                    value={advBudget}
                    onChange={(e) => setAdvBudget(e.target.value)}
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors cursor-pointer"
                  >
                    <option value="$5,000 - $10,000" className="bg-[#0C0C0C]">$5,000 - $10,000</option>
                    <option value="$10,000 - $25,000" className="bg-[#0C0C0C]">$10,000 - $25,000</option>
                    <option value="$25,000 - $50,000" className="bg-[#0C0C0C]">$25,000 - $50,000</option>
                    <option value="$50,000+" className="bg-[#0C0C0C]">$50,000+</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/60">Partnership Proposal Details *</label>
                  <textarea 
                    rows={5}
                    required
                    value={advDetails}
                    onChange={(e) => setAdvDetails(e.target.value)}
                    placeholder="Describe your platform, target audence alignment, and desired placement channels (sponsored newsletter, contextual banner integration, custom widget sponsorship)..."
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00C853] transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00C853] to-[#00E676] text-[#0C0C0C] font-bold text-center font-sans tracking-wide uppercase text-xs hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  Send Partnership RFP
                </button>
              </form>
            )}
          </div>
        </div>
      );
    }

    // Default institutional markdown content
    if (!pageData) return null;

    return (
      <div className="mt-8 space-y-10 max-w-4xl">
        {pageData.sections.map((sec) => (
          <div key={sec.title} className="space-y-4">
            <h3 className="text-lg md:text-xl font-bold text-white font-sans border-l-2 border-[#00C853] pl-4">
              {sec.title}
            </h3>
            {sec.paragraphs.map((para, idx) => (
              <p key={idx} className="text-sm md:text-base text-[#D7E2EA]/75 leading-relaxed font-sans">
                {para}
              </p>
            ))}
          </div>
        ))}
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24 min-h-screen"
    >
      {/* Back button */}
      <button 
        onClick={onClose}
        className="flex items-center space-x-2 text-sm text-[#00C853] hover:text-white transition-colors cursor-pointer mb-8 group font-sans font-medium"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Return to Home</span>
      </button>

      {/* Header */}
      <div className="border-b border-white/5 pb-8 mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3 font-sans">
          {pageData?.title || (pageId === "contact" ? "Contact Team" : pageId === "careers" ? "Careers Desk" : "Advertise Partnerships")}
        </h1>
        <p className="text-base md:text-lg text-[#D7E2EA]/60 font-sans max-w-3xl leading-relaxed">
          {pageData?.subtitle || (pageId === "contact" ? "Establish direct secure contact with our quantitative analysts." : pageId === "careers" ? "Join our remote independent research and analysis platform." : "Promote your enterprise financial offerings to high-intent self-directed capital builders.")}
        </p>
        <div className="text-xs font-mono text-[#D7E2EA]/30 mt-4">
          Latest Audit: {pageData?.updatedDate || "June 25, 2026"} • Fincadence Regulatory Integrity Code
        </div>
      </div>

      {/* Main Content Area */}
      {renderPageContent()}
    </motion.div>
  );
}
