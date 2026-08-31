import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutPreview from './components/AboutPreview';
import ServicesSection from './components/ServicesSection';
import IndustrialCapability from './components/IndustrialCapability';
import CostEstimator from './components/CostEstimator';
import ProjectsGallery from './components/ProjectsGallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import ServiceDetailModal from './components/ServiceDetailModal';
import { COMPANY_INFO } from './data/content';
import { MessageSquare, Phone, Calculator } from 'lucide-react';

import ScrollExpand from './components/ScrollExpand';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedServiceDetail, setSelectedServiceDetail] = useState(null);
  const [preselectedService, setPreselectedService] = useState('Rolling Shutters');

  const handleOpenQuote = (serviceName) => {
    if (typeof serviceName === 'string') {
      setPreselectedService(serviceName);
    }
    setIsQuoteOpen(true);
  };

  const handleNavigateToEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black relative">
      
      {/* 1. Sticky Navigation Bar with Marquee & Mega Menu */}
      <Navbar 
        onOpenQuote={() => handleOpenQuote('General Enquiry')}
      />

      {/* Main Page Flow */}
      <main>
        {/* 2. Full-Screen Cinematic Hero */}
        <Hero 
          onOpenQuote={() => handleOpenQuote('General Enquiry')}
          onNavigateToEstimator={handleNavigateToEstimator}
        />

        {/* 3. About Atelier & Bhopal Heritage */}
        <AboutPreview 
          onOpenQuote={() => handleOpenQuote('Site Visit Request')}
        />

        {/* Cinematic ScrollExpand Transition: Heritage -> Services */}
        <ScrollExpand
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85"
          alt="Architectural Laser Fabrication"
          title="Architectural Precision"
          scrollHint="Scroll to Reveal Disciplines"
          useWindowScroll
          scrollDistance={0.8}
          startWidth={48}
          startHeight={55}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.3}
          overlayScrim={0.6}
        >
          <div className="max-w-2xl text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-300 font-bold">
              Engineering Disciplines
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
              Bespoke Fabrication & Smart Automation
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light">
              Tata Prime Galvanized Steel • German CNC Fiber Lasers • Maxwell Automation Drives
            </p>
          </div>
        </ScrollExpand>

        {/* 5. 6 Product Disciplines & 3D Coverflow Cards */}
        <ServicesSection 
          onSelectService={(service) => setSelectedServiceDetail(service)}
          onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle || 'Rolling Shutters')}
        />

        {/* Cinematic ScrollExpand Transition: Services -> Workshop Capabilities */}
        <ScrollExpand
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=85"
          alt="Govindpura Plant Machinery"
          title="Govindpura Plant"
          scrollHint="Scroll to Explore Workshop"
          useWindowScroll
          scrollDistance={0.8}
          startWidth={48}
          startHeight={55}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.3}
          overlayScrim={0.6}
        >
          <div className="max-w-2xl text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-300 font-bold">
              Precision Workshop
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
              Industrial Manufacturing Standards
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light">
              ±0.05 mm CNC Laser Accuracy • 2,000 kg Heavy-Torque Motor Rigging • IS 4351 Compliance
            </p>
          </div>
        </ScrollExpand>

        {/* 6. Advanced Workshop Capabilities & Engineering Standards */}
        <IndustrialCapability 
          onOpenQuote={() => handleOpenQuote('Technical CAD Consultation')}
        />

        {/* 7. Interactive Rolling Shutter Cost Estimator */}
        <CostEstimator 
          onOpenQuote={() => handleOpenQuote('Rolling Shutter Custom Estimate')}
        />

        {/* Cinematic ScrollExpand Transition: Estimator -> Portfolio */}
        <ScrollExpand
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85"
          alt="Mastercrafted Projects Showcase"
          title="Mastercrafted Works"
          scrollHint="Scroll to View Portfolios"
          useWindowScroll
          scrollDistance={0.8}
          startWidth={48}
          startHeight={55}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.3}
          overlayScrim={0.6}
        >
          <div className="max-w-2xl text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-300 font-bold">
              Architectural Showcase
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
              1,400+ Installations in Central India
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light">
              Luxury Villa Gates • Commercial Motorized Shutters • Heavy PEB Industrial Sheds
            </p>
          </div>
        </ScrollExpand>

        {/* 8. High-End Masonry Portfolio & 3D DriftWall */}
        <ProjectsGallery 
          onOpenQuote={(projectTitle) => handleOpenQuote(`Inquiry for ${projectTitle || 'Custom Project'}`)}
        />

        {/* 9. Why Choose Us (Engineering Standards) */}
        <WhyChooseUs 
          onOpenQuote={() => handleOpenQuote('Quality Consultation')}
        />

        {/* 10. Architect & Client Testimonials */}
        <Testimonials />

        {/* Cinematic ScrollExpand Transition: Testimonials -> Contact */}
        <ScrollExpand
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=85"
          alt="Engineering Consultation"
          title="Build With Lakhera"
          scrollHint="Scroll to Connect With Us"
          useWindowScroll
          scrollDistance={0.8}
          startWidth={48}
          startHeight={55}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.3}
          overlayScrim={0.6}
        >
          <div className="max-w-2xl text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-300 font-bold">
              Engineering Desk
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
              Schedule Your Free Laser Site Survey
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light">
              Complimentary on-site measurements anywhere in Bhopal within 2 hours
            </p>
          </div>
        </ScrollExpand>

        {/* 11. Contact & Bhopal Workshop Section */}
        <ContactSection />
      </main>

      {/* 12. Luxury Multi-Column Footer */}
      <Footer 
        onOpenQuote={() => handleOpenQuote('General Enquiry')}
      />

      {/* Floating Action Buttons for Quick Access */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
        {/* Estimator Quick Pill */}
        <button
          onClick={handleNavigateToEstimator}
          className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-full bg-dark-brown text-cream border border-gold/40 shadow-lg hover:shadow-gold-glow hover:bg-dark-brown-light transition-all text-xs font-semibold"
          title="Open Shutter Cost Estimator"
        >
          <Calculator className="w-3.5 h-3.5 text-gold-light" />
          <span>Quick Cost Estimator</span>
        </button>

        {/* Floating WhatsApp Button */}
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappDefaultMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl hover:shadow-emerald-600/50 transition-all flex items-center justify-center transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </a>
      </div>

      {/* Quick Quote Modal */}
      <QuoteModal 
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialService={preselectedService}
      />

      {/* Service Detailed Specifications Modal */}
      <ServiceDetailModal 
        service={selectedServiceDetail}
        onClose={() => setSelectedServiceDetail(null)}
        onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle)}
      />

    </div>
  );
}
