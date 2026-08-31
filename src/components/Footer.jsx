import React from 'react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { Phone, Mail, MapPin, MessageSquare, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenQuote }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      {/* Top subtle white hairline divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Atelier Monogram (2 Cols on lg) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <div className="flex items-center space-x-3.5 group select-none">
              {/* Architectural Monogram Emblem */}
              <div className="relative w-11 h-11 rounded-xl bg-white text-black p-[1.5px] shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center relative overflow-hidden">
                  <div className="flex items-baseline leading-none font-serif">
                    <span className="text-2xl font-black text-black tracking-tight">L</span>
                    <span className="text-2xl font-black text-zinc-500 -ml-1">E</span>
                  </div>
                </div>
              </div>

              {/* Typography Lockup */}
              <div className="flex flex-col text-left">
                <div className="flex items-center space-x-2">
                  <span className="font-serif text-xl font-extrabold tracking-wider text-white leading-none">
                    LAKHERA
                  </span>
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-zinc-400 uppercase leading-none">
                    ENTERPRISES
                  </span>
                </div>
                
                <div className="flex items-center space-x-1.5 mt-1">
                  <span className="text-[9px] font-sans font-medium tracking-[0.2em] text-zinc-400 uppercase leading-none">
                    Architectural Steel & Automation
                  </span>
                  <span className="text-white/30 text-[9px]">•</span>
                  <span className="text-[9px] font-sans font-bold tracking-[0.18em] text-zinc-300 uppercase leading-none">
                    Bhopal
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm font-light">
              Bhopal's premier architectural metal fabrication studio for high-tensile Automatic Rolling Shutters, genuine Maxwell Motor Drives, GI Door Frames, and bespoke CNC Fiber Laser Cut Luxury Gates.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappDefaultMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-700/60 hover:bg-emerald-600 border border-emerald-500/40 transition-all flex items-center shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                WhatsApp Desk
              </a>

              <button
                onClick={onOpenQuote}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-zinc-200 transition-all cursor-pointer"
              >
                Get Quote
              </button>
            </div>
          </div>

          {/* Col 2: Services Catalog */}
          <div className="text-left">
            <h5 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4">
              Disciplines
            </h5>
            <ul className="space-y-2 text-xs text-zinc-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="text-left">
            <h5 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4">
              Navigation
            </h5>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home Atelier</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Story</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services & Products</a></li>
              <li><a href="#estimator" className="hover:text-white transition-colors">Shutter Estimator</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Project Portfolio</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Workshop</a></li>
            </ul>
          </div>

          {/* Col 4: Direct Contact Info */}
          <div className="text-left space-y-3">
            <h5 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4">
              Workshop Contact
            </h5>
            <div className="space-y-2.5 text-xs text-zinc-400">
              <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="flex items-start hover:text-white transition-colors group">
                <Phone className="w-3.5 h-3.5 mr-2 text-zinc-300 mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-start hover:text-white transition-colors group">
                <Mail className="w-3.5 h-3.5 mr-2 text-zinc-300 mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start">
                <MapPin className="w-3.5 h-3.5 mr-2 text-zinc-300 mt-0.5 shrink-0" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Back to Top Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            © {new Date().getFullYear()} Lakhera Enterprises. All Rights Reserved. Bhopal, MP.
          </div>

          <div className="flex items-center space-x-6">
            <span>IS 4351 Quality Compliant</span>
            <span>•</span>
            <span>Maxwell Certified Partner</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
