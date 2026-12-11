import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Hero3DCanvas } from './Hero3DCanvas';
import { COMPANY_INFO } from '../../data/content';

interface HeroSectionProps {
  onOpenInquiry: (service?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenInquiry }) => {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100dvh] lg:min-h-[92vh] flex flex-col lg:flex-row items-center justify-center pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16 overflow-hidden bg-[#FAFAF9]">
      {/* Background Architectural Grid & Subtle Radial Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      
      {/* Soft Ambient Light Gradient Orbs (Sophisticated Amber/Gold Glow) */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] sm:w-[700px] h-[340px] sm:h-[400px] bg-gradient-to-b from-amber-200/35 via-amber-100/15 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[340px] sm:w-[450px] h-[340px] sm:h-[450px] bg-gradient-to-bl from-amber-300/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Full-Bleed 3D Object Background Layer on Desktop; Dedicated Below-Fold Stage on Mobile & Tablet */}
      <div className="relative w-full h-[270px] sm:h-[360px] mt-6 order-2 lg:order-none lg:mt-0 lg:h-auto lg:absolute lg:inset-0 z-0 pointer-events-none flex items-center justify-center lg:justify-end overflow-hidden">
        <div className="w-full h-full lg:w-[62vw] xl:w-[58vw] flex items-center justify-center lg:translate-x-12 xl:translate-x-16">
          <Hero3DCanvas />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full order-1 lg:order-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 text-left">
            
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-[clamp(2.25rem,9vw,3rem)] sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-neutral-900 leading-[1.06] font-display">
                We turn ideas <br className="hidden sm:inline" />
                into <span className="text-outline-dark">experiences.</span>
              </h1>
            </motion.div>

            {/* Supporting Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-neutral-800 leading-relaxed max-w-xl"
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}
            >
              {COMPANY_INFO.subheadline}
            </motion.p>

            {/* Dual CTAs & Trust Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 grid grid-cols-5 gap-2.5 w-full sm:flex sm:flex-row sm:items-center sm:gap-3 sm:w-auto"
            >
              <button
                onClick={() => onOpenInquiry()}
                className="col-span-3 sm:col-auto min-h-[48px] px-3 sm:px-6 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-[11px] sm:text-xs font-semibold tracking-wider flex items-center justify-center space-x-2 sm:space-x-2.5 shadow-md hover:shadow-lg transition-all whitespace-nowrap"
              >
                <span>START A PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </button>

              <button
                onClick={scrollToWork}
                className="col-span-2 sm:col-auto min-h-[48px] px-3 sm:px-6 py-3.5 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 rounded-xl text-[11px] sm:text-xs font-semibold tracking-wider flex items-center justify-center space-x-2 transition-all shadow-2xs hover:border-neutral-300 whitespace-nowrap"
              >
                <span className="sm:hidden">WORKS</span>
                <span className="hidden sm:inline">EXPLORE OUR WORK</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Grid Space Preserved */}
          <div className="lg:col-span-5 hidden lg:block pointer-events-none" aria-hidden="true">
            <div className="w-full min-h-[500px] lg:min-h-[640px]" />
          </div>

        </div>
      </div>
    </section>
  );
};
