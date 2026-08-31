import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calculator } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 1,
    title: "Motorized Rolling Shutters & Maxwell Drives",
    subtitle: "Engineered with 18–22 gauge Tata galvanized steel, whisper-quiet Maxwell high-torque automation, and emergency manual overrides for commercial complexes and industrial warehouses across Central India.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=85",
  },
  {
    id: 2,
    title: "Bespoke CNC Laser Cut Gates & Railings",
    subtitle: "Precision German fiber laser cutting up to 12mm plate thickness. Mastercrafted with seamless argon TIG welding, heavy-duty pivot bearings, and marine-grade polyurethane antique bronze finishes.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
  },
  {
    id: 3,
    title: "Industrial PEB Sheds & GI Door Frames",
    subtitle: "Complete structural steel fabrication, 100% termite-proof Dewas GI chaukhats, and PEB portal trusses trusted by Dilip Buildcon, Asnani Builders, and leading Bhopal developers.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85",
  }
];

export default function Hero({ onOpenQuote, onNavigateToEstimator }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-black text-white pt-28 sm:pt-36 pb-12">
      
      {/* Cinematic Full-Screen Carousel Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.1]"
          />
          {/* Subtle directional scrim to ensure text legibility on the left while keeping media clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
          
          {/* Fine architectural grid overlay */}
          <div 
            className="absolute inset-0 opacity-[0.025] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
              backgroundSize: '48px 48px'
            }}
          ></div>
        </motion.div>
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full my-auto">
        <div className="max-w-3xl text-left space-y-7">
          
          {/* Headline in Playfair Display serif font */}
          <motion.h1
            key={`heading-${slide.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold tracking-tight text-white leading-[1.06]"
          >
            {slide.title.split('&').map((part, i) => (
              <span key={i} className="block">
                {i > 0 && <span className="font-serif italic font-normal text-zinc-400 mr-2">&</span>}
                <span className={i === 1 ? 'shimmer-text' : 'text-white'}>
                  {part.trim()}
                </span>
              </span>
            ))}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            key={`sub-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-[19px] text-zinc-300 max-w-2xl font-light leading-relaxed tracking-wide"
          >
            {slide.subtitle}
          </motion.p>

          {/* Slide Navigation Dots */}
          <div className="flex items-center space-x-2 pt-1">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  currentSlide === idx
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {/* Primary & Secondary Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3.5 sm:space-y-0 sm:space-x-4"
          >
            {/* Primary Solid Button */}
            <button
              onClick={onOpenQuote}
              className="group relative px-8 py-4 rounded-2xl font-serif text-sm uppercase tracking-widest font-extrabold text-black bg-white hover:bg-zinc-200 shadow-xl transition-all duration-300 flex items-center justify-center overflow-hidden active:scale-98 cursor-pointer"
            >
              <span className="relative z-10 flex items-center">
                Request Consultation & Quote
                <ArrowRight className="w-4 h-4 ml-2.5 group-hover:translate-x-1.5 transition-transform" />
              </span>
            </button>

            {/* Secondary Outlined Button */}
            <button
              onClick={onNavigateToEstimator}
              className="px-7 py-4 rounded-2xl font-serif text-sm uppercase tracking-widest font-bold text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-zinc-300" />
              <span>Calculate Shutter Cost</span>
            </button>
          </motion.div>

        </div>
      </div>

      {/* 4-Column Architectural Trust Strip */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-5 rounded-3xl bg-black/85 backdrop-blur-md border border-white/15 shadow-luxury-dark">
          <div className="p-3 border-r border-white/10 last:border-0 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-white">1,400+</div>
            <div className="text-[11px] text-zinc-400 font-medium uppercase tracking-wider mt-0.5">
              Projects Completed
            </div>
          </div>

          <div className="p-3 border-r border-white/10 last:border-0 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-zinc-200">Maxwell</div>
            <div className="text-[11px] text-zinc-400 font-medium uppercase tracking-wider mt-0.5">
              Certified Automation
            </div>
          </div>

          <div className="p-3 border-r border-white/10 last:border-0 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-white">±0.05 mm</div>
            <div className="text-[11px] text-zinc-400 font-medium uppercase tracking-wider mt-0.5">
              CNC Fiber Laser
            </div>
          </div>

          <div className="p-3 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-white">5-Year</div>
            <div className="text-[11px] text-zinc-400 font-medium uppercase tracking-wider mt-0.5">
              Structural Warranty
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
