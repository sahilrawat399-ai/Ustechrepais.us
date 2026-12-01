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
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateRoute,
  onNavigateSection
}) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateSection(sectionId);
  };

  return (
    <footer className="bg-[#080B14] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Business Identity & Registered Address (Col span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-blue-cyan flex items-center justify-center text-[#080B14] shadow-md shadow-[#4F8CFF]/20">
                <TrendingUp className="w-5 h-5 text-[#080B14]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-none">
                  {BUSINESS_IDENTITY.tradeName}
                </span>
                <span className="text-[11px] font-medium text-[#A1AABD] tracking-wide mt-1">
                  {BUSINESS_IDENTITY.legalName} d/b/a {BUSINESS_IDENTITY.tradeName}
                </span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#A1AABD] leading-relaxed">
              <div className="flex items-center gap-2 text-white font-medium">
                <Building2 className="w-3.5 h-3.5 text-[#39D5FF] shrink-0" />
                <span>
                  A {BUSINESS_IDENTITY.registrationState} {BUSINESS_IDENTITY.entityType}
                </span>
              </div>
              <p className="max-w-sm">
                Remote digital marketing, website development, advertising, branding, and customer
                acquisition solutions for growing businesses.
              </p>
            </div>

            <div className="pt-2 space-y-1 text-xs text-[#A1AABD]">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#39D5FF]" />
                <span>Registered Business Address</span>
              </div>
              <div>{BUSINESS_IDENTITY.streetAddress}</div>
              <div>
                {BUSINESS_IDENTITY.city}, {BUSINESS_IDENTITY.state} {BUSINESS_IDENTITY.zip}
              </div>
            </div>

            <SocialLinks className="pt-1" />
          </div>

          {/* Column 2: Navigation (Col span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navigation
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
                  href="/about"
                  onClick={(e) => handleRouteClick(e, '/about')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => handleSectionClick(e, 'services')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/#pricing"
                  onClick={(e) => handleSectionClick(e, 'pricing')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Pricing Plans
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleRouteClick(e, '/contact')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Policies (Col span 3) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Legal &amp; Policies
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
                  href="/terms"
                  onClick={(e) => handleRouteClick(e, '/terms')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy"
                  onClick={(e) => handleRouteClick(e, '/refund-policy')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Refund &amp; Cancellation Policy
                </a>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-white/10 text-[11px] text-[#A1AABD]/90 space-y-1">
              <div>Formation Date: {BUSINESS_IDENTITY.formationDate}</div>
              <div>Tax ID: {BUSINESS_IDENTITY.einReference}</div>
            </div>
          </div>

          {/* Column 4: Contact & Hours (Col span 3) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Contact &amp; Hours
            </h4>
            <div className="space-y-2.5 text-xs text-[#A1AABD]">
              <div className="flex items-center gap-2 text-white">
                <Mail className="w-3.5 h-3.5 text-[#39D5FF] shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#39D5FF] transition-colors">
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Phone className="w-3.5 h-3.5 text-[#4F8CFF] shrink-0" />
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

        {/* Footer Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1AABD]">
          <div className="text-center sm:text-left">
            © {currentYear} {BUSINESS_IDENTITY.legalName} d/b/a {BUSINESS_IDENTITY.tradeName}. All
            Rights Reserved. {BUSINESS_IDENTITY.registrationState} {BUSINESS_IDENTITY.entityType}.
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
