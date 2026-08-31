import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { COMPANY_INFO, CLIENT_PARTNERS } from '../data/content';

export default function AboutPreview({ onOpenQuote }) {
  return (
    <section id="about" className="py-28 sm:py-32 bg-[#F4F4F6] text-black relative overflow-hidden">
      
      {/* Decorative architectural grid lines */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      ></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Luxury Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Company Story (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-7 text-left"
          >
            {/* Micro Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-black/10 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">
                Bhopal's Architectural Fabrication Atelier
              </span>
            </div>

            {/* Section Heading */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-black tracking-tight leading-[1.08]">
              Precision Metal Craftsmanship <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-zinc-600">for Modern Architecture</span>
            </h2>

            {/* Story Description */}
            <div className="space-y-4 text-base sm:text-lg text-zinc-800 font-normal leading-relaxed">
              <p>
                Established with a commitment to unyielding strength and refined aesthetics, <strong>Lakhera Enterprises</strong> operates from Bhopal, serving luxury villas, commercial towers, and large-scale industrial infrastructure across Madhya Pradesh.
              </p>
              <p>
                From motorized rolling shutters fitted with genuine high-torque <strong>Maxwell European-grade drives</strong> to 100% termite-proof <strong>Dewas GI Door Frames</strong> and bespoke <strong>CNC Fiber Laser Cut Gates</strong>, our team combines 18+ years of structural metalworking experience with computerized precision engineering.
              </p>
            </div>

            {/* Renowned Client Credentials Ribbon */}
            <div className="pt-2 border-t border-black/10">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-600 mb-3">
                Trusted By Renowned Infrastructure & Architecture Leaders:
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CLIENT_PARTNERS.map((client, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-2xl bg-white border border-black/10 text-xs font-bold text-black shadow-sm flex items-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                    <span>{client.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-3">
              <button
                onClick={onOpenQuote}
                className="px-8 py-4 rounded-3xl font-serif text-sm uppercase tracking-wider font-extrabold text-white bg-black hover:bg-zinc-800 shadow-xl transition-all duration-300 flex items-center active:scale-98 cursor-pointer"
              >
                Schedule Free Site Inspection & Measurement
                <ArrowRight className="w-4 h-4 ml-2.5" />
              </button>
            </div>

          </motion.div>

          {/* Right Column: 4 Luxury Metric Cards (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              
              {/* Card 1 */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-black text-white flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div className="font-serif text-3xl font-extrabold text-black">1,400+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-600">Projects Completed</div>
                <div className="text-[11px] text-zinc-500">Commercial & Luxury Villa Portfolios</div>
              </div>

              {/* Card 2 */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-black text-white flex items-center justify-center font-bold font-serif">
                  18+
                </div>
                <div className="font-serif text-3xl font-extrabold text-black">18+ Yrs</div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-600">Master Craftsmanship</div>
                <div className="text-[11px] text-zinc-500">Bhopal Factory & Workshop Works</div>
              </div>

              {/* Card 3 */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-black text-white flex items-center justify-center font-bold font-serif">
                  5.0
                </div>
                <div className="font-serif text-3xl font-extrabold text-black">99.8%</div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-600">Client Satisfaction</div>
                <div className="text-[11px] text-zinc-500">400+ Verified Bhopal Reviews</div>
              </div>

              {/* Card 4 */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-black text-white flex items-center justify-center font-bold font-serif">
                  5Y
                </div>
                <div className="font-serif text-3xl font-extrabold text-black">5 Years</div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-600">Structural Warranty</div>
                <div className="text-[11px] text-zinc-500">Certified Tata Steel Guarantee</div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
