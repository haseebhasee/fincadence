export interface PageSection {
  title: string;
  paragraphs: string[];
}

export interface InstitutionalPageData {
  id: string;
  title: string;
  subtitle: string;
  updatedDate: string;
  sections: PageSection[];
}

export const institutionalPages: Record<string, InstitutionalPageData> = {
  "about-us": {
    id: "about-us",
    title: "About Fincadence",
    subtitle: "Empirical financial modeling, independent analytics, and clear quantitative guidance.",
    updatedDate: "June 25, 2026",
    sections: [
      {
        title: "Our Mission",
        paragraphs: [
          "At Fincadence, we believe that personal finance is fundamentally a math problem—not a marketing one. Founded in 2024 by a team of quantitative analysts, financial engineers, and veteran economic journalists, we are dedicated to providing clear, independent, and empirical insights into banking, investing, and debt management.",
          "We do not sell financial products, we do not accept back-room referral fees, and we do not participate in predatory credit card lead-generation schemes. Our work is driven entirely by cold, hard numbers, helping self-directed individuals model compound growth and maximize capital yield with flawless technical accuracy."
        ]
      },
      {
        title: "The Quantitative Edge",
        paragraphs: [
          "Standard personal finance publications frequently recycle generic advice: save 10%, buy a home, avoid credit cards. Fincadence rejects these oversimplifications. We provide dynamic, interactive compound growth modelers, deep interest rate arbitrage comparisons, and analytical reviews of high-yield digital banking.",
          "By employing advanced statistical tools and interactive data visualizations (built with D3 and Recharts), we bring institutional-grade portfolio analysis to the individual level."
        ]
      },
      {
        title: "Our Editorial Autonomy",
        paragraphs: [
          "Our research team operates with complete structural autonomy. No advertiser, corporate partner, or investment sponsor has any input or influence over our analytical methodologies or published ratings. We believe that complete transparency is the only path to fiduciary trust."
        ]
      }
    ]
  },
  "privacy-policy": {
    id: "privacy-policy",
    title: "Privacy Policy",
    subtitle: "Your data security and personal privacy are built into our system architecture.",
    updatedDate: "June 25, 2026",
    sections: [
      {
        title: "Information Collection & Consent",
        paragraphs: [
          "Fincadence operates with a philosophy of minimal data footprint. We do not track your browsing history across third-party websites, nor do we sell, rent, or trade your personal email addresses with brokers or marketing companies.",
          "When you subscribe to Fincadence Weekly, we collect only your primary email address. This data is securely stored using enterprise-grade encryption protocols and is used exclusively to dispatch our weekly financial analysis newsletters."
        ]
      },
      {
        title: "Cookies and Client-Side Storage",
        paragraphs: [
          "We utilize lightweight, local storage (such as standard browser cookies and key-value states) strictly to improve application performance—such as saving your preferred category configurations, interactive calculator variables, and bookmarking preferences. These files never track your behavior outside the fincadence.com domain."
        ]
      },
      {
        title: "Compliance and Fiduciary Safeguards",
        paragraphs: [
          "We adhere to rigorous standards of digital security, including GDPR and CCPA guidelines. Any user has the absolute right to request immediate erasure of their email subscription details by reaching out through our secure communications portal."
        ]
      }
    ]
  },
  "editorial-guidelines": {
    id: "editorial-guidelines",
    title: "Editorial Guidelines",
    subtitle: "Empirical verification, fact-based reporting, and mathematical proof.",
    updatedDate: "June 25, 2026",
    sections: [
      {
        title: "The Fincadence Standard",
        paragraphs: [
          "Every article, chart, and guide published on Fincadence undergoes a strict multi-stage verification pipeline. Unlike legacy media networks that rely on sensationalism, our reporting is grounded in peer-reviewed economic research, historical market data, and mathematical proofs.",
          "Our writers are required to disclose any potential conflict of interest. Fincadence editors inspect every spreadsheet, model, and chart before publishing to confirm there are no mathematical inconsistencies or misleading scales."
        ]
      },
      {
        title: "Primary Source Directives",
        paragraphs: [
          "We rely exclusively on primary sources: official Federal Reserve economic database (FRED) indicators, SEC regulatory filings, corporate balance sheets, FDIC registration records, and academic research papers. We do not report on rumors, hearsay, or unverified claims by financial promoters."
        ]
      },
      {
        title: "Corrections and Transparency",
        paragraphs: [
          "If a statistical error is identified, we commit to immediate, public rectification. A clear log of any corrections is attached directly to the corrected document to maintain complete transparency with our readership."
        ]
      }
    ]
  },
  "terms-of-service": {
    id: "terms-of-service",
    title: "Terms of Service",
    subtitle: "Understanding our educational intent, software use, and legal parameters.",
    updatedDate: "June 25, 2026",
    sections: [
      {
        title: "Acceptance of Terms",
        paragraphs: [
          "By accessing fincadence.com, you agree to comply with and be bound by these standard Terms of Service. If you do not agree to these terms, please cease use of our interactive calculators, modelers, and analytical tools immediately.",
          "All code, tools, calculators, and articles are intellectual property of Fincadence and may not be scraped, re-sold, or redistributed without express written consent."
        ]
      },
      {
        title: "No Fiduciary Advisory Relationship",
        paragraphs: [
          "Fincadence is an independent educational publisher. The calculations produced by our compound interest modelers, portfolio allocations, and APY calculators are estimates based on user-provided inputs and historical interest rates. They are not direct personal financial advice or certified fiduciary recommendations.",
          "You must perform your own independent due diligence or consult with a licensed, certified financial planner (CFP) before executing major capital transfers, refinancing loans, or acquiring financial securities."
        ]
      },
      {
        title: "Limitation of Liability",
        paragraphs: [
          "Under no legal framework shall Fincadence or its partners be held liable for any direct, indirect, or incidental capital losses incurred as a result of using the information or software provided on this platform."
        ]
      }
    ]
  }
};
