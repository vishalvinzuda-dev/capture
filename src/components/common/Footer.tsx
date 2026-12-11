import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { COMPANY_INFO } from '../../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-neutral-200/90 pt-12 sm:pt-16 pb-10 sm:pb-12 text-neutral-600 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-6 md:pb-12 border-b border-neutral-100">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3 md:space-y-4">
            <div className="flex items-center space-x-2.5">
              <img
                src="/Capure.svg"
                alt="Capture Creatives"
                className="w-8 h-8 object-contain"
              />
              <span
                className="text-xl text-neutral-900 tracking-tight"
                style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}
              >
                capture creatives
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold lowercase tracking-wide text-neutral-800">
              {COMPANY_INFO.tagline}
            </p>

            <p className="hidden md:block text-xs text-neutral-500 max-w-sm leading-relaxed">
              End-to-end creative design, corporate printing, high-performance websites and bespoke business software platforms founded in 2025.
            </p>
          </div>

          {/* Nav Links */}
          <div className="hidden md:block md:col-span-3 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              Capabilities
            </p>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#services" className="text-neutral-600 hover:text-neutral-950 transition-colors">Brand Identity & Strategy</a></li>
              <li><a href="#services" className="text-neutral-600 hover:text-neutral-950 transition-colors">Graphic Design & Collaterals</a></li>
              <li><a href="#services" className="text-neutral-600 hover:text-neutral-950 transition-colors">Corporate Printing Solutions</a></li>
              <li><a href="#services" className="text-neutral-600 hover:text-neutral-950 transition-colors">Web Development & UI/UX</a></li>
              <li><a href="#case-study" className="text-neutral-600 hover:text-neutral-950 transition-colors">Custom Software & ERP</a></li>
              <li><a href="#services" className="text-neutral-600 hover:text-neutral-950 transition-colors">Digital Marketing & Campaigns</a></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="hidden md:block md:col-span-4 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              Studio & Philosophy
            </p>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#difference" className="text-neutral-600 hover:text-neutral-950 transition-colors">The Unified Advantage</a></li>
              <li><a href="#case-study" className="text-neutral-600 hover:text-neutral-950 transition-colors">Prabhu Group Case Study</a></li>
              <li><a href="#why-us" className="text-neutral-600 hover:text-neutral-950 transition-colors">Why Businesses Choose CC</a></li>
              <li><a href="#contact" className="text-neutral-600 hover:text-neutral-950 transition-colors">Start Project Inquiry</a></li>
            </ul>
          </div>
        </div>

        {/* Giant Editorial Brand Banner */}
        <div className="py-6 md:py-12 border-b border-neutral-100 flex items-center justify-center">
          <h2 className="text-[13.5vw] scale-x-[1.06] md:scale-x-100 md:text-[11rem] font-extrabold tracking-tighter text-neutral-900 font-display select-none leading-none origin-center">
            capture<span className="text-[#F9BA1D]">.</span>
          </h2>
        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-5 md:pt-8 flex flex-row items-center justify-end md:justify-between gap-4 text-xs text-neutral-400">
          <div className="hidden md:block">
            © {new Date().getFullYear()} Capture Creatives. All rights reserved.
          </div>

          <div className="hidden md:flex items-center space-x-6 text-[11px] font-mono">
            <span>Rajkot · Gujarat · India</span>
            <span>Est. 2025</span>
          </div>

          <button
            onClick={scrollToTop}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors flex items-center space-x-1.5"
            aria-label="Scroll to top"
          >
            <span className="text-[11px] font-medium">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
