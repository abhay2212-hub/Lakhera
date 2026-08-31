import React, { useState, useEffect } from 'react';
import { PROJECTS, COMPANY_INFO } from '../data/content';
import { MapPin, Eye, X, ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Sparkles, MessageSquare, Maximize2, Calendar, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DriftWall from './DriftWall';

// Real project images mapped for the DriftWall backdrop
const DRIFT_ITEMS = [
  { image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=75', title: 'Industrial Shed' },
  { image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=75', title: 'Rolling Shutter' },
  { image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=75', title: 'Laser Gate' },
  { image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=75', title: 'CNC Screen' },
  { image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=75', title: 'Pipe Gate' },
  { image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=75', title: 'Automation' },
  { image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=75', title: 'Perforated Shutter' },
  { image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=75', title: 'Steel Structure' },
  { image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=75', title: 'GI Door Frame' },
  { image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=75', title: 'Maxwell Motor' },
  { image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=75', title: 'Villa Gate' },
  { image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=75', title: 'CNC Jali' },
];

export default function ProjectsGallery({ onOpenQuote }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);

  const categories = [
    { key: 'all', label: 'All Portfolios' },
    { key: 'laser-gates', label: 'CNC Laser Gates' },
    { key: 'shutters', label: 'Motorized Shutters' },
    { key: 'gi-frames', label: 'GI Door Frames' },
    { key: 'pipe-gates', label: 'Pipe Gates & Grills' },
    { key: 'fabrication', label: 'PEB Steel Structures' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.categoryKey === activeCategory);

  const selectedProject = selectedProjectIndex !== null ? filteredProjects[selectedProjectIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProjectIndex === null) return;
      if (e.key === 'Escape') setSelectedProjectIndex(null);
      if (e.key === 'ArrowRight') setSelectedProjectIndex((prev) => (prev + 1) % filteredProjects.length);
      if (e.key === 'ArrowLeft') setSelectedProjectIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectIndex, filteredProjects]);

  const handleNextProject = () => {
    if (selectedProjectIndex !== null) setSelectedProjectIndex((prev) => (prev + 1) % filteredProjects.length);
  };
  const handlePrevProject = () => {
    if (selectedProjectIndex !== null) setSelectedProjectIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleProjectWhatsApp = (project) => {
    const text = `*PROJECT INQUIRY - LAKHERA ENTERPRISES (BHOPAL)*\n` +
      `----------------------------------------\n` +
      `🏛️ *Project Reference:* ${project.title}\n` +
      `🏷️ *Category:* ${project.category}\n` +
      `📍 *Location:* ${project.location}\n` +
      `📐 *Dimensions:* ${project.dimensions || 'Custom Opening'}\n` +
      `🧱 *Specifications:* ${project.specs}\n` +
      `----------------------------------------\n` +
      `Hello, I would like to get a similar architectural design and quotation for my property.`;
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="projects" className="bg-black text-white relative overflow-hidden">

      {/* ─── DriftWall Hero Banner ─── */}
      <div className="relative w-full" style={{ height: '560px' }}>
        <DriftWall
          items={DRIFT_ITEMS}
          columns={5}
          tileWidth={210}
          tileHeight={138}
          gap={16}
          radius={16}
          tilt={14}
          turn={-12}
          perspective={1100}
          depth={100}
          speed={38}
          direction="up"
          variance={0.45}
          parallax={0.55}
          lift={70}
          fade={0.65}
          dim={0.5}
          grayscale={true}
          overlayColor="#000000"
        />

        {/* Overlay: Section header centred over the DriftWall */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4 max-w-3xl"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-md shadow-sm">
              <Sparkles className="w-4 h-4 text-zinc-300" />
              <span className="text-xs font-bold uppercase tracking-widest text-white">
                Architectural & Industrial Showcase
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-2xl">
              Mastercrafted Projects<br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-zinc-300"> in Bhopal</span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto drop-shadow-lg">
              Explore our curated portfolio of bespoke CNC laser cut villa gates, automated
              Maxwell motor rolling shutters, and heavy steel structures.
            </p>
          </motion.div>
        </div>

        {/* Bottom fade to seamless black section below */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"></div>
      </div>

      {/* ─── Project Grid Section ─── */}
      <div className="relative z-10 py-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-14">
            {categories.map((cat) => {
              const count = cat.key === 'all'
                ? PROJECTS.length
                : PROJECTS.filter(p => p.categoryKey === cat.key).length;
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center space-x-1.5 cursor-pointer ${
                    isActive
                      ? 'text-black shadow-md'
                      : 'text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-white rounded-full -z-10 shadow-xl"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-black text-white' : 'bg-white/10 text-zinc-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Masonry Grid */}
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {filteredProjects.map((project, index) => {
                const isTall = project.aspect === 'tall';
                const isWide = project.aspect === 'wide';
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className="break-inside-avoid group relative rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl hover:shadow-black/50 transition-all duration-500 cursor-pointer border border-white/10 hover:border-white/25"
                    onClick={() => setSelectedProjectIndex(index)}
                  >
                    <div className={`relative w-full overflow-hidden ${
                      isTall ? 'h-96' : isWide ? 'h-64 sm:h-72' : 'h-80'
                    }`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85";
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:via-black/20 transition-all duration-300"></div>

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/80 backdrop-blur-md text-white border border-white/20 shadow-md">
                          {project.category}
                        </span>
                        <div className="flex items-center space-x-2">
                          {project.year && (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/70 backdrop-blur-md text-zinc-300 border border-white/15">
                              {project.year}
                            </span>
                          )}
                          <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom Content Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <div className="flex items-center text-xs text-zinc-400 font-medium mb-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-400 mr-1 shrink-0" />
                          <span>{project.location}</span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                        <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-[11px]">
                          <span className="text-zinc-300 font-semibold truncate max-w-[170px]">
                            {project.client}
                          </span>
                          <span className="inline-flex items-center font-bold text-white group-hover:text-zinc-200 transition-colors">
                            View Specs
                            <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* ─── Fullscreen Lightbox Modal ─── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl"
            onClick={(e) => { if (e.target === e.currentTarget) setSelectedProjectIndex(null); }}
          >
            <div className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-zinc-950 text-white border border-white/15 shadow-2xl overflow-hidden flex flex-col lg:flex-row">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProjectIndex(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/10 text-white hover:text-white border border-white/20 backdrop-blur-md shadow-lg transition-transform active:scale-95 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left: Image */}
              <div className="relative lg:w-3/5 h-72 sm:h-96 lg:h-auto min-h-[320px] bg-black flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedProject.id}
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85";
                    }}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/80 via-transparent to-transparent pointer-events-none"></div>

                <button onClick={handlePrevProject} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/70 text-white hover:text-white border border-white/20 backdrop-blur-md shadow-lg hover:scale-105 transition-all cursor-pointer" aria-label="Previous project">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={handleNextProject} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/70 text-white hover:text-white border border-white/20 backdrop-blur-md shadow-lg hover:scale-105 transition-all cursor-pointer" aria-label="Next project">
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[11px] font-mono text-zinc-300 border border-white/15">
                  {selectedProjectIndex + 1} of {filteredProjects.length}
                </div>
              </div>

              {/* Right: Details */}
              <div className="lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white text-black shadow-sm">
                      {selectedProject.category}
                    </span>
                    {selectedProject.year && (
                      <span className="text-xs text-zinc-400 font-medium">
                        Completed {selectedProject.year}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {selectedProject.title}
                  </h3>

                  <div className="flex items-center text-xs text-zinc-400 font-medium">
                    <MapPin className="w-4 h-4 text-zinc-400 mr-1.5 shrink-0" />
                    <span>{selectedProject.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-1">
                    {selectedProject.description}
                  </p>

                  {/* Specs Box */}
                  <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/15 space-y-2.5 text-xs">
                    <div className="font-serif text-xs font-bold uppercase tracking-wider text-white border-b border-white/15 pb-2 flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                      Engineering Specifications
                    </div>
                    {selectedProject.dimensions && (
                      <div className="flex justify-between text-zinc-300">
                        <span className="text-zinc-500">Dimensions:</span>
                        <span className="font-bold text-white">{selectedProject.dimensions}</span>
                      </div>
                    )}
                    {selectedProject.materials && (
                      <div className="flex justify-between text-zinc-300">
                        <span className="text-zinc-500">Materials:</span>
                        <span className="font-bold text-white text-right truncate max-w-[170px]">{selectedProject.materials}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-500">Hardware & Motor:</span>
                      <span className="font-bold text-white text-right">{selectedProject.specs}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-500">Client Scope:</span>
                      <span className="font-bold text-white">{selectedProject.client}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-white/15 space-y-2.5">
                  <button
                    onClick={() => handleProjectWhatsApp(selectedProject)}
                    className="w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Enquire For Similar Design (WhatsApp)</span>
                  </button>
                  <button
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProjectIndex(null);
                      onOpenQuote(title);
                    }}
                    className="w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-center cursor-pointer"
                  >
                    Book Free Bhopal Laser Measurement
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
