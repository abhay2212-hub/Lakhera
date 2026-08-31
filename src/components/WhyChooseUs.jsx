import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, Zap, Clock, ShieldCheck, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/content';

const iconMap = {
  Award: Award,
  Cpu: Cpu,
  Zap: Zap,
  Clock: Clock
};

export default function WhyChooseUs({ onOpenQuote }) {
  return (
    <section id="why-us" className="py-28 sm:py-32 bg-white text-black relative overflow-hidden border-t border-black/10">
      
      {/* Subtle architectural grid */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      ></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-black/5 border border-black/10 shadow-sm mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-black" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">
              Engineering Excellence Standards
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-black tracking-tight leading-[1.08]">
            Why Architects & Builders <br className="hidden sm:inline" />
            <span className="font-serif italic font-normal text-zinc-500">Choose Lakhera Enterprises</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-zinc-500 font-normal">
            We bridge the gap between architectural elegance and industrial-grade structural resilience.
          </p>
        </div>

        {/* 4 Elegant Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-black text-white border border-black shadow-2xl hover:shadow-black/30 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Minimalist Icon Badge */}
                  <div className="w-13 h-13 rounded-2xl bg-white/15 text-white flex items-center justify-center p-3">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Feature Title */}
                  <h3 className="font-serif text-2xl font-extrabold text-white tracking-tight">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center text-xs font-bold text-white uppercase tracking-wider">
                  <span>Guaranteed Standard</span>
                  <CheckCircle2 className="w-3.5 h-3.5 ml-1.5 text-zinc-300" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certified Quality Assurance Bottom Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 p-6 sm:p-7 rounded-3xl bg-black/5 border border-black/10 shadow-sm flex flex-wrap items-center justify-between gap-4 text-left"
        >
          <div className="flex items-center space-x-3">
            <Sparkles className="w-5 h-5 text-black shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-black">
              All fabrication strictly adheres to <strong>IS 4351 (GI Frames)</strong> & <strong>IS 2062 (Structural Steel)</strong> quality standards.
            </span>
          </div>

          <button
            onClick={onOpenQuote}
            className="px-6 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider text-white bg-black hover:bg-zinc-800 shadow-lg transition-all flex items-center cursor-pointer"
          >
            Consult Our Senior Engineer
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
