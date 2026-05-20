/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import FeatureSync from "./components/FeatureSync";
import BentoFeatures from "./components/BentoFeatures";
import FinanceCalculator from "./components/FinanceCalculator";
import Pricing from "./components/Pricing";
import TestimonialsFAQ from "./components/TestimonialsFAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans antialiased selection:bg-brand-500/10 selection:text-brand-700">
      {/* Scroll to Top helper on branding click */}
      <Header />
      
      <main>
        {/* Hero Section & Interactive Project Management Dashboard */}
        <Hero />
        
        {/* Device Sync Showcase & Social Proof */}
        <FeatureSync />
        
        {/* Bento grid containing Client Portal brand sandbox, app connections, and contract checklists */}
        <BentoFeatures />
        
        {/* Interactive Earnings Optimizer & comparative cashflow simulator */}
        <FinanceCalculator />
        
        {/* Monthly/Annual scale billing cards */}
        <Pricing />
        
        {/* Testimonial filtering grids and Collapsible FAQ accordions */}
        <TestimonialsFAQ />
      </main>

      {/* Cloud-accented CTA newsletter card and structured links */}
      <Footer />
    </div>
  );
}

