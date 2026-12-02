import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Mail,
  Phone,
  Clock,
  ArrowUp,
  MapPin,
  Building2
} from 'lucide-react';
import { BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute } from '../types';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onNavigateRoute: (path: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <footer className="bg-[#080B14] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Company Information & Registered Business Address */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-blue-cyan flex items-center justify-center text-[#080B14] shadow-md shadow-[#4F8CFF]/20 shrink-0">
                <TrendingUp className="w-5 h-5 text-[#080B14]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-none">
                  {BUSINESS_IDENTITY.legalName}
                </span>
                <span className="text-[11px] font-medium text-[#A1AABD] tracking-wide mt-1">
                  {BRAND.tagline}.
                </span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#A1AABD] leading-relaxed">
              <div className="flex items-center gap-2 text-white font-medium">
                <Building2 className="w-3.5 h-3.5 text-[#39D5FF] shrink-0" />
                <span>
                  A Wyoming limited liability company operating through {BUSINESS_IDENTITY.tradeName}.
                </span>
              </div>
              <p>{BRAND.tagline}.</p>
            </div>

            <div className="pt-1 space-y-1 text-xs text-[#A1AABD]">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#39D5FF] shrink-0" />
                <span>Registered Business Address</span>
              </div>
              <div>{BUSINESS_IDENTITY.streetAddress}</div>
              <div>
                {BUSINESS_IDENTITY.city}, {BUSINESS_IDENTITY.state} {BUSINESS_IDENTITY.zip}
              </div>
              <div>{BUSINESS_IDENTITY.country}</div>
            </div>

            <SocialLinks className="pt-1" />
          </div>

          {/* Column 2: Footer Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Footer Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A1AABD]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleRouteClick(e, '/')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => handleRouteClick(e, '/about-us')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleRouteClick(e, '/services')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  onClick={(e) => handleRouteClick(e, '/pricing')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleRouteClick(e, '/contact')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Legal Pages
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A1AABD]">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleRouteClick(e, '/privacy-policy')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => handleRouteClick(e, '/terms-and-conditions')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Contact Information
            </h4>
            <div className="space-y-2.5 text-xs text-[#A1AABD]">
              <div className="flex items-center gap-2 text-white">
                <Mail className="w-3.5 h-3.5 text-[#39D5FF] shrink-0" />
                <span>Email: </span>
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#39D5FF] transition-colors">
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Phone className="w-3.5 h-3.5 text-[#4F8CFF] shrink-0" />
                <span>Phone: </span>
                <a href={BRAND.phoneTel} className="hover:text-[#39D5FF] transition-colors">
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#39D5FF] shrink-0" />
                <span>{BRAND.hours}</span>
              </div>
              <p className="text-[11px] text-[#A1AABD]/85 pt-1 leading-relaxed">
                {BRAND.coverageNote}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1AABD]">
          <div className="text-center sm:text-left">
            © 2026 US REPAIRS LLC. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white hover:text-[#39D5FF] hover:border-[#39D5FF]/40 transition-colors cursor-pointer"
              title="Return to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};
