import React from 'react';
import { ArrowLeft, ArrowRight, Mail, Phone } from 'lucide-react';
import { PricingSection } from '../components/PricingSection';
import { BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute } from '../types';

interface PricingPageProps {
  onNavigateRoute: (path: AppRoute) => void;
  onSelectPlanQuote: (planName: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({
  onNavigateRoute,
  onSelectPlanQuote
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <div className="bg-[#080B14] min-h-screen pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A1AABD] hover:text-[#39D5FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>

        <header className="bg-[#101522] border border-white/10 rounded-3xl p-8 sm:p-12 space-y-4">
          <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider">
            Pricing · {BUSINESS_IDENTITY.legalName} ({BUSINESS_IDENTITY.tradeName})
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            Digital Marketing Packages &amp; Custom Quotes
          </h1>
          <p className="text-base sm:text-lg text-[#A1AABD] leading-relaxed max-w-3xl">
            All packages are quoted in US dollars (USD) with written scope confirmation prior to
            billing. Need a tailored engagement? Custom service pricing can be discussed directly
            with our team.
          </p>
        </header>
      </div>

      <PricingSection onSelectPlan={onSelectPlanQuote} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">
              Discuss Custom Pricing or Service Scope
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1AABD]">
              <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-1.5 text-[#39D5FF] hover:underline">
                <Mail className="w-3.5 h-3.5" />
                <span>{BRAND.email}</span>
              </a>
              <a href={BRAND.phoneTel} className="inline-flex items-center gap-1.5 text-white hover:text-[#39D5FF]">
                <Phone className="w-3.5 h-3.5 text-[#4F8CFF]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onSelectPlanQuote('Custom');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs whitespace-nowrap"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
