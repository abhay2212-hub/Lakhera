import React from 'react';
import { CheckCircle, Building2 } from 'lucide-react';

const PARTNERS = [
  { name: "TATA STEEL", badge: "Prime GI", type: "Raw Material" },
  { name: "JINDAL STEEL", badge: "High Tensile", type: "Raw Material" },
  { name: "MAXWELL MOTORS", badge: "European Drives", type: "Automation" },
  { name: "DILIP BUILDCON", badge: "Infrastructure Projects", type: "Client" },
  { name: "ASNANI BUILDERS", badge: "Townships & Commercial", type: "Client" },
  { name: "APOLLO PIPES", badge: "Structural Steel", type: "Material" },
];

export default function BrandMarquee() {
  return (
    <div className="bg-black py-5 border-b border-white/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Label */}
          <div className="flex items-center space-x-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
              Trusted Materials & Enterprise Clients:
            </span>
          </div>

          {/* Partners Ribbon */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 sm:gap-3.5">
            {PARTNERS.map((partner, idx) => (
              <div
                key={idx}
                className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 transition-all flex items-center space-x-2 group"
              >
                {partner.type === 'Client' ? (
                  <Building2 className="w-3 h-3 text-zinc-400 group-hover:text-white transition-colors" />
                ) : (
                  <CheckCircle className="w-3 h-3 text-zinc-400 group-hover:text-white transition-colors" />
                )}
                <span className="text-xs font-bold text-white transition-colors">
                  {partner.name}
                </span>
                <span className="text-[9px] text-zinc-400 font-medium hidden sm:inline">
                  • {partner.badge}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
