import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { TrendingUp, Phone, Menu, X, ArrowRight } from 'lucide-react';
import { BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute } from '../types';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigateRoute: (path: AppRoute) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigateRoute,
  onNavigateSection,
  onOpenConsultation
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: {
    id: string;
    label: string;
    href: string;
    route?: AppRoute;
    sectionId?: string;
  }[] = [
    { id: 'home', label: 'Home', href: '/', route: '/' },
    { id: 'services', label: 'Services', href: '/#services', sectionId: 'services' },
    { id: 'pricing', label: 'Pricing', href: '/#pricing', sectionId: 'pricing' },
    { id: 'about', label: 'About Us', href: '/about', route: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact', route: '/contact' }
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof navItems)[number]
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (item.sectionId) {
      onNavigateSection(item.sectionId);
    } else if (item.route) {
      onNavigateRoute(item.route);
    }
  };

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080B14]/95 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/40'
          : 'bg-[#080B14]/80 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] gradient-blue-cyan origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-8">
          {/* Zone 1: Clean Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateRoute('/');
            }}
            className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8CFF] rounded-lg shrink-0 group whitespace-nowrap"
          >
            <div className="w-9 h-9 rounded-xl gradient-blue-cyan flex items-center justify-center shadow-md shadow-[#4F8CFF]/20">
              <TrendingUp className="w-5 h-5 text-[#080B14]" />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight text-white leading-none whitespace-nowrap">
              {BUSINESS_IDENTITY.tradeName}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#A1AABD]"
          >
            {navItems.map((item) => {
              const isActive =
                (item.route === '/' && currentRoute === '/') ||
                (item.route && item.route !== '/' && currentRoute === item.route);
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-white ${
                    isActive ? 'text-white font-semibold' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] gradient-blue-cyan rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 25px -3px rgba(79, 140, 255, 0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 gradient-blue-cyan text-[#080B14] px-5 py-2.5 rounded-xl font-bold text-xs transition-all duration-150 shadow-md shadow-[#4F8CFF]/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BRAND.phoneTel}
              className="p-2.5 text-[#4F8CFF] hover:text-white rounded-lg border border-white/10 bg-white/5"
              aria-label={`Call ${BUSINESS_IDENTITY.tradeName}`}
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-white hover:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-[#101522]/98 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#F8FAFC] hover:bg-white/5 hover:text-[#39D5FF] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full gradient-blue-cyan text-[#080B14] py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
