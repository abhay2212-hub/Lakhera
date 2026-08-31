import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/content';
import { Sparkles } from 'lucide-react';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';

export default function ServicesSection({ onSelectService, onOpenQuote }) {
  // Map Lakhera Enterprise services to 3D Coverflow Carousel items
  const carouselItems = SERVICES.map((service) => {
    let line1 = service.title.toUpperCase();
    let line2 = `– ${service.subtitle.toUpperCase()}`;

    if (service.title.includes('&')) {
      const parts = service.title.split('&');
      line1 = parts[0].trim().toUpperCase();
      line2 = `– ${parts[1].trim().toUpperCase()}`;
    } else if (service.title.includes('(')) {
      const parts = service.title.split('(');
      line1 = parts[0].trim().toUpperCase();
      line2 = `– ${parts[1].replace(')', '').trim().toUpperCase()}`;
    }

    return {
      tag: `#${service.id.toUpperCase()}`,
      titleLine1: line1,
      titleLine2: line2,
      desc: service.shortDesc,
      img: service.image,
      ctaText: "View Specs",
      ctaUrl: "#",
      service: service,
    };
  });

  const handleCtaClick = (item) => {
    if (item.service) {
      onSelectService(item.service);
    }
  };

  return (
    <section id="services" className="w-full bg-[#0c0a09] text-white relative overflow-hidden py-16 border-t border-white/10">
      
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 text-center mb-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md shadow-sm mb-4">
          <Sparkles className="w-3.5 h-3.5 text-gold-light" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
            Engineering Disciplines & Product Catalog
          </span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.06]">
          Architectural Fabrication <br className="hidden sm:inline" />
          <span className="font-serif italic font-normal text-gold-light">& Automation Systems</span>
        </h2>
        
        <p className="mt-4 text-base sm:text-lg text-cream-300/85 font-normal max-w-2xl mx-auto leading-relaxed">
          Precision roll-formed security shutters, high-torque European motor automation, and bespoke laser-crafted gates forged in Bhopal.
        </p>
      </div>

      {/* 3D Coverflow Carousel Showcase - Full Width Edge to Edge */}
      <div className="w-full relative">
        <CoverFlowCarousel
          items={carouselItems}
          sectionLabel="3D PRODUCT CATALOG SHOWCASE"
          autoplay={true}
          autoplayDelay={4500}
          onCtaClick={handleCtaClick}
          className="w-full"
        />
      </div>

      {/* Custom Architectural CAD Callout Banner */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#170C06] via-burgundy to-[#170C06] text-cream shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-left border border-gold/30"
        >
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light">
              Bespoke Architectural Engineering
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              Need custom CAD drafting or non-standard openings?
            </h3>
            <p className="text-xs sm:text-sm text-cream-300 font-light leading-relaxed">
              Send us your architectural drawings (AutoCAD DWG, DXF, or PDF) for precision laser nesting, structural load calculations, and turnkey factory estimates.
            </p>
          </div>

          <button
            onClick={() => onOpenQuote("Custom Architectural Drawing")}
            className="px-8 py-4 rounded-3xl font-serif text-xs uppercase tracking-widest font-extrabold text-cream-50 bg-deep-red hover:bg-deep-red-hover shadow-red-glow border border-gold/30 transition-all shrink-0 active:scale-98 cursor-pointer"
          >
            Upload CAD Drawings →
          </button>
        </motion.div>
      </div>

    </section>
  );
}
