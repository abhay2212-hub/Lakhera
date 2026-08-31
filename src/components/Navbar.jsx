import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { Menu, X, Phone, MessageSquare, ArrowRight, ChevronDown, ShieldCheck, Cpu, DoorOpen, Sparkles, Grid, Hammer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Cpu: Cpu,
  DoorOpen: DoorOpen,
  Sparkles: Sparkles,
  Grid: Grid,
  Hammer: Hammer,
};

export default function Navbar({ onOpenQuote }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsMegaOpen, setProductsMegaOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setProductsMegaOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-2xl shadow-[0_1px_0_rgba(0,0,0,0.06)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">

          {/* ─── Brand Logo Lockup ─── */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center space-x-3 group select-none"
          >
            {/* Monogram */}
            <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
              isScrolled
                ? 'bg-black text-white shadow-md'
                : 'bg-white text-black shadow-lg'
            }`}>
              <div className="flex items-baseline leading-none font-serif">
                <span className="text-xl font-black tracking-tight">L</span>
                <span className="text-xl font-black opacity-50 -ml-0.5">E</span>
              </div>
            </div>

            {/* Wordmark */}
            <div className="flex flex-col">
              <span className={`font-serif text-[22px] font-extrabold tracking-[0.04em] leading-none transition-colors duration-500 ${
                isScrolled ? 'text-black' : 'text-white'
              }`}>
                LAKHERA
              </span>
              <span className={`text-[9px] font-sans font-medium tracking-[0.25em] uppercase leading-none mt-1 transition-colors duration-500 ${
                isScrolled ? 'text-zinc-500' : 'text-zinc-400'
              }`}>
                Enterprises · Bhopal
              </span>
            </div>
          </a>

          {/* ─── Desktop Navigation ─── */}
          <nav className={`hidden lg:flex items-center rounded-full px-1.5 py-1.5 transition-all duration-500 ${
            isScrolled
              ? 'bg-zinc-100 border border-zinc-200/80'
              : 'bg-white/[0.08] border border-white/[0.12] backdrop-blur-xl'
          }`}>
            {/* Home */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className={`px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${
                isScrolled
                  ? 'text-zinc-600 hover:text-black hover:bg-white'
                  : 'text-zinc-300 hover:text-white hover:bg-white/[0.1]'
              }`}
            >
              Home
            </a>

            {/* Services with Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsMegaOpen(true)}
              onMouseLeave={() => setProductsMegaOpen(false)}
            >
              <button
                onClick={(e) => handleNavClick(e, '#services')}
                className={`px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 flex items-center space-x-1 cursor-pointer ${
                  isScrolled
                    ? 'text-zinc-600 hover:text-black hover:bg-white'
                    : 'text-zinc-300 hover:text-white hover:bg-white/[0.1]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${productsMegaOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Dropdown */}
              <AnimatePresence>
                {productsMegaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[680px] p-5 rounded-2xl bg-black/95 border border-white/[0.1] shadow-[0_24px_80px_-12px_rgba(0,0,0,0.6)] backdrop-blur-2xl z-50 text-left"
                  >
                    {/* Dropdown Header */}
                    <div className="flex justify-between items-center pb-3 mb-3 border-b border-white/[0.08]">
                      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400">
                        Fabrication Disciplines
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        Prime Tata / Jindal Steel · Maxwell Drives
                      </span>
                    </div>

                    {/* Service Cards Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES.map((s) => {
                        const Icon = iconMap[s.icon] || ShieldCheck;
                        return (
                          <a
                            key={s.id}
                            href="#services"
                            onClick={(e) => handleNavClick(e, '#services')}
                            className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-transparent hover:border-white/[0.1] transition-all duration-200 flex items-start space-x-3 group/item"
                          >
                            <div className="p-2 rounded-lg bg-white/[0.08] text-zinc-400 group-hover/item:bg-white group-hover/item:text-black transition-all duration-200 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[13px] font-semibold text-white group-hover/item:text-white transition-colors truncate">
                                {s.title}
                              </div>
                              <div className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">
                                {s.subtitle}
                              </div>
                            </div>
                          </a>
                        );
                      })}
                    </div>

                    {/* Dropdown Footer */}
                    <div className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between">
                      <span className="text-[11px] text-zinc-500">
                        Custom fabrication for architects & builders
                      </span>
                      <button
                        onClick={onOpenQuote}
                        className="text-[11px] text-white hover:text-zinc-300 font-semibold flex items-center transition-colors cursor-pointer"
                      >
                        Request CAD Estimate
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Projects */}
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, '#projects')}
              className={`px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${
                isScrolled
                  ? 'text-zinc-600 hover:text-black hover:bg-white'
                  : 'text-zinc-300 hover:text-white hover:bg-white/[0.1]'
              }`}
            >
              Projects
            </a>

            {/* Cost Estimator — Accent Pill */}
            <a
              href="#estimator"
              onClick={(e) => handleNavClick(e, '#estimator')}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-all duration-300 ${
                isScrolled
                  ? 'text-black bg-zinc-200/80 hover:bg-zinc-300'
                  : 'text-white bg-white/[0.12] hover:bg-white/[0.18]'
              }`}
            >
              Estimator
            </a>

            {/* Why Us */}
            <a
              href="#why-us"
              onClick={(e) => handleNavClick(e, '#why-us')}
              className={`px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${
                isScrolled
                  ? 'text-zinc-600 hover:text-black hover:bg-white'
                  : 'text-zinc-300 hover:text-white hover:bg-white/[0.1]'
              }`}
            >
              Why Us
            </a>

            {/* Contact */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className={`px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${
                isScrolled
                  ? 'text-zinc-600 hover:text-black hover:bg-white'
                  : 'text-zinc-300 hover:text-white hover:bg-white/[0.1]'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* ─── Right CTA Actions ─── */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* WhatsApp Chat */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Lakhera Enterprises, I would like to inquire about automatic shutters and gates.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 rounded-xl transition-all duration-300 border ${
                isScrolled
                  ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-200'
                  : 'bg-white/[0.08] hover:bg-white/[0.14] text-white border-white/[0.1]'
              }`}
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            {/* Phone */}
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className={`p-2.5 rounded-xl transition-all duration-300 border hidden md:flex ${
                isScrolled
                  ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-200'
                  : 'bg-white/[0.08] hover:bg-white/[0.14] text-white border-white/[0.1]'
              }`}
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Primary CTA */}
            <button
              onClick={onOpenQuote}
              className={`group px-5 py-2.5 rounded-xl text-[13px] font-bold tracking-wide transition-all duration-300 flex items-center cursor-pointer ${
                isScrolled
                  ? 'bg-black text-white hover:bg-zinc-800 shadow-lg shadow-black/10'
                  : 'bg-white text-black hover:bg-zinc-200 shadow-lg shadow-white/10'
              }`}
            >
              Get Quote
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* ─── Mobile Menu Toggle ─── */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 rounded-xl border transition-all duration-300 focus:outline-none cursor-pointer ${
              isScrolled
                ? 'bg-zinc-100 text-black border-zinc-200'
                : 'bg-white/[0.08] text-white border-white/[0.1]'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* ─── Mobile Navigation Drawer ─── */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className={`px-5 py-6 space-y-3 border-t ${
                isScrolled
                  ? 'bg-white/95 backdrop-blur-2xl border-zinc-200 text-black'
                  : 'bg-black/95 backdrop-blur-2xl border-white/10 text-white'
              }`}>
                {/* Nav Links Grid */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Home', href: '#home' },
                    { label: 'Services', href: '#services' },
                    { label: 'Projects', href: '#projects' },
                    { label: 'Estimator', href: '#estimator', accent: true },
                    { label: 'Why Us', href: '#why-us' },
                    { label: 'About', href: '#about' },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`p-3 rounded-xl text-sm font-semibold text-center transition-all ${
                        item.accent
                          ? isScrolled
                            ? 'bg-black text-white'
                            : 'bg-white text-black'
                          : isScrolled
                            ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                            : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12]'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className={`col-span-2 p-3 rounded-xl text-sm font-semibold text-center transition-all ${
                      isScrolled
                        ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                        : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12]'
                    }`}
                  >
                    Contact & Workshop
                  </a>
                </div>

                {/* Mobile Actions */}
                <div className={`pt-3 border-t flex flex-col space-y-2.5 ${
                  isScrolled ? 'border-zinc-200' : 'border-white/10'
                }`}>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className={`flex items-center justify-center p-3.5 rounded-xl font-bold text-sm transition-all ${
                      isScrolled
                        ? 'bg-zinc-100 text-black border border-zinc-200'
                        : 'bg-white/[0.06] text-white border border-white/[0.1]'
                    }`}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call {COMPANY_INFO.phoneDisplay}
                  </a>
                  <button
                    onClick={() => { setMobileMenuOpen(false); onOpenQuote(); }}
                    className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider flex items-center justify-center transition-all cursor-pointer ${
                      isScrolled
                        ? 'bg-black text-white shadow-lg'
                        : 'bg-white text-black shadow-lg'
                    }`}
                  >
                    Request Free Quote & Site Survey
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
