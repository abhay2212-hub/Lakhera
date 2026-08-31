import React, { useState } from 'react';
import { ShieldCheck, Cpu, Sparkles, CheckCircle2, ArrowRight, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CAPABILITIES = [
  {
    id: "laser",
    tab: "01. CNC Laser Cutting",
    title: "High-Power German Fiber Laser Processing",
    subtitle: "Tolerances within ±0.05 mm across Mild Steel, Corten & SS 304 up to 12mm thickness",
    desc: "Our Govindpura workshop houses high-precision CNC fiber lasers capable of cutting intricate geometric patterns, architectural lattice jalis, and heavy industrial plates with zero edge burrs and flawless repeatability.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Laser Accuracy", val: "±0.05 mm" },
      { label: "Max Cutting Thickness", val: "Up to 12 mm" },
      { label: "Material Support", val: "MS, GI, SS 304, Corten" },
      { label: "Input Formats", val: "AutoCAD DWG, DXF, PDF" }
    ],
    features: [
      "Computerized nesting software minimizing raw steel scrap",
      "Clean bevel-free cutting ready for direct TIG/MIG welding",
      "Custom decorative motifs, calligraphy & geometric screens",
      "Rapid prototype delivery within 24 hours in Bhopal"
    ]
  },
  {
    id: "shutters",
    tab: "02. Shutter Slat Profiling",
    title: "Automated Roll Forming & Heavy Guide Channels",
    subtitle: "Precision roll-formed Tata/Jindal prime galvanized slats from 18 to 22 gauge",
    desc: "Each rolling shutter curtain is roll-formed with uniform interlocking curls that distribute load evenly across heavy-duty side guide channels equipped with noise-dampening PVC brush strips and anti-drop safety brackets.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Available Gauges", val: "18G, 20G, 22G Prime GI" },
      { label: "Max Span Width", val: "Up to 40 ft Single Bay" },
      { label: "Zinc Coating", val: "Min 120 GSM Hot-Dip" },
      { label: "Wind Load Rating", val: "Class 3 Certified" }
    ],
    features: [
      "Perforated vision slats for ventilation and commercial display",
      "High-tensile oil-tempered helical counterbalance springs",
      "Heavy-gauge bottom rail with integrated dual-lock brackets",
      "Protective GI hood box with anti-dust weather seals"
    ]
  },
  {
    id: "maxwell",
    tab: "03. Maxwell Automation",
    title: "European-Grade High-Torque Motor Rigging",
    subtitle: "300kg to 2,000kg side & tubular drives with emergency manual chain overrides",
    desc: "As certified Maxwell installation partners, we wire each motor with thermal overload cutoff sensors, dual micro-limit switches, 50-meter wireless RF remotes, and manual clutch releases that ensure seamless operation during power blackouts.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Lifting Capacities", val: "300 kg – 2,000 kg" },
      { label: "Motor Warranty", val: "2-Year Full Replacement" },
      { label: "Control Options", val: "RF Remotes, Keypad, Wi-Fi" },
      { label: "Operating Noise", val: "< 55 dB Whisper Quiet" }
    ],
    features: [
      "100% pure copper winding for continuous industrial duty cycle",
      "Mechanical manual release chain for emergency power outages",
      "Optional infrared anti-crush safety sensors & flashing warning lights",
      "Smartphone IoT integration with real-time open/close alerts"
    ]
  },
  {
    id: "surface",
    tab: "04. Multi-Stage Coating",
    title: "Zinc Phosphating & Polyurethane PU Finishes",
    subtitle: "Corrosion resistance exceeding 1,000 hours salt spray test for central Indian climates",
    desc: "Before finishing, every fabricated gate and shutter component undergoes multi-stage chemical degreasing and zinc phosphating pre-treatment, followed by electrostatic powder coating or marine-grade polyurethane metallic coatings.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Salt Spray Test", val: "> 1,000 Hours Certified" },
      { label: "Film Thickness", val: "80 – 120 Microns" },
      { label: "Finish Palette", val: "Antique Bronze, Charcoal, Red" },
      { label: "UV Resistance", val: "Non-Fading Exterior Grade" }
    ],
    features: [
      "Chemical degreasing and rust-inhibiting zinc phosphate bath",
      "AkzoNobel architectural-grade pure polyester powder coat",
      "Matte, satin, metallic bronze, and gloss textured options",
      "10-year surface warranty against chalking and peeling"
    ]
  }
];

export default function IndustrialCapability({ onOpenQuote }) {
  const [activeTabId, setActiveTabId] = useState(CAPABILITIES[0].id);
  const activeCap = CAPABILITIES.find(c => c.id === activeTabId) || CAPABILITIES[0];

  return (
    <section className="py-28 bg-black text-white relative overflow-hidden border-b border-white/10">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/3 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 shadow-sm mb-4">
            <Settings className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Precision Manufacturing Standards
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Advanced Workshop Capabilities
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-light">
            Step inside our Govindpura engineering plant to see how German CNC fiber lasers, hydraulic press brakes, and Maxwell automation drives come together.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {CAPABILITIES.map((cap) => {
            const isActive = activeTabId === cap.id;
            return (
              <button
                key={cap.id}
                onClick={() => setActiveTabId(cap.id)}
                className={`px-4 sm:px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-white text-black border-white shadow-xl scale-105'
                    : 'bg-white/10 text-zinc-300 border-white/15 hover:border-white/40 hover:text-white'
                }`}
              >
                {cap.tab}
              </button>
            );
          })}
        </div>

        {/* Active Capability Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCap.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="p-6 sm:p-10 rounded-3xl bg-white/5 border border-white/15 shadow-2xl backdrop-blur-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Technical Description & Feature Points */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                    {activeCap.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2 leading-tight">
                    {activeCap.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {activeCap.desc}
                </p>

                {/* 4 Technical Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {activeCap.stats.map((s, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-black border border-white/15">
                      <div className="text-[10px] text-zinc-500 font-semibold">{s.label}</div>
                      <div className="text-xs font-bold text-white mt-1">{s.val}</div>
                    </div>
                  ))}
                </div>

                {/* Bullet Features */}
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  {activeCap.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start text-xs text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-white mr-2 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="pt-3">
                  <button
                    onClick={onOpenQuote}
                    className="px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-black bg-white hover:bg-zinc-200 shadow-xl transition-all flex items-center cursor-pointer"
                  >
                    Request Technical CAD Consultation
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>

              {/* Right Column: High-Res Machinery Photo */}
              <div className="lg:col-span-5">
                <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden border border-white/15 shadow-luxury-dark bg-black p-1">
                  <img
                    src={activeCap.image}
                    alt={activeCap.title}
                    className="w-full h-full object-cover rounded-[22px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent rounded-[22px]"></div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="px-3 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider bg-white text-black shadow-sm">
                      Govindpura Plant
                    </span>
                    <p className="text-xs font-bold text-white mt-1.5">
                      IS 4351 & IS 2062 Certified Quality Compliance
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
