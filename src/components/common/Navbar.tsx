import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: (service?: string) => void;
  currentRoute?: 'home' | 'projects';
  onNavigate?: (route: 'home' | 'projects' | 'about') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenInquiry,
  currentRoute = 'home',
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'projects' | 'about'>(
    currentRoute === 'projects' ? 'projects' : 'home'
  );

  useEffect(() => {
    setActiveTab(currentRoute === 'projects' ? 'projects' : 'home');
  }, [currentRoute]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (tab: 'home' | 'projects' | 'about') => {
    setActiveTab(tab);

    if (onNavigate) {
      onNavigate(tab);
    } else {
      if (tab === 'projects') {
        window.location.hash = '#/projects';
      } else if (tab === 'about') {
        if (window.location.hash.includes('projects')) {
          window.location.hash = '';
          setTimeout(() => {
            document.getElementById('why-us')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        } else {
          document.getElementById('why-us')?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-white/85 backdrop-blur-md border-b border-neutral-200/80 shadow-xs'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center space-x-2.5 group select-none"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            <img
              src="/Capure.svg"
              alt="Capture Creatives"
              className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
            />
            <span
              className="text-sm sm:text-base text-neutral-900 tracking-tight whitespace-nowrap"
              style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}
            >
              capture creatives
            </span>
          </a>

          {/* Desktop Middle Navigation: Home, Project, About Us */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`relative py-1 text-sm font-semibold text-neutral-950 transition-colors ${
                activeTab === 'home' ? 'font-bold' : 'hover:opacity-75'
              }`}
            >
              <span>Home</span>
              {activeTab === 'home' && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-neutral-950 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              onClick={() => handleNavClick('projects')}
              className={`relative py-1 text-sm font-semibold text-neutral-950 transition-colors ${
                activeTab === 'projects' ? 'font-bold' : 'hover:opacity-75'
              }`}
            >
              <span>Project</span>
              {activeTab === 'projects' && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-neutral-950 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`relative py-1 text-sm font-semibold text-neutral-950 transition-colors ${
                activeTab === 'about' ? 'font-bold' : 'hover:opacity-75'
              }`}
            >
              <span>About Us</span>
              {activeTab === 'about' && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-neutral-950 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </nav>

          {/* Right Action CTA: Start a Project (Desktop/Tablet) & Inquire Only (Mobile) */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => onOpenInquiry()}
              className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-xs hover:shadow flex items-center space-x-1.5"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => onOpenInquiry()}
              className="px-4 py-2 min-h-[40px] bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-xs"
            >
              Inquire
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
