import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Share2,
  FileText,
  Gauge,
  Target,
  Compass,
  CheckCircle2,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { BRAND, BUSINESS_IDENTITY, CORE_SERVICES } from '../data/content';
import { AppRoute, DigitalService } from '../types';

interface ServicesPageProps {
  onNavigateRoute: (path: AppRoute) => void;
  onRequestQuote: (serviceOption: string, note?: string) => void;
  onSelectServiceDeliverables: (service: DigitalService) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateRoute,
  onRequestQuote,
  onSelectServiceDeliverables
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-5 h-5 text-[#39D5FF]" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 text-[#4F8CFF]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#39D5FF]" />;
      case 'Gauge':
        return <Gauge className="w-5 h-5 text-[#4F8CFF]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#39D5FF]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#39D5FF]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#39D5FF]" />;
    }
  };

  return (
    <div className="bg-[#080B14] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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

        {/* Page Hero */}
        <header className="bg-[#101522] border border-white/10 rounded-3xl p-8 sm:p-12 space-y-5">
          <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider">
            Our Services · {BUSINESS_IDENTITY.legalName} ({BUSINESS_IDENTITY.tradeName})
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl [text-wrap:balance]">
            Digital Marketing &amp; Online Business Solutions
          </h1>
          <p className="text-base sm:text-lg text-[#A1AABD] leading-relaxed max-w-3xl">
            Every engagement from {BUSINESS_IDENTITY.legalName} is delivered remotely and
            electronically across the United States. Explore our core service areas below, review
            what is included, or request a tailored quote for your business.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onRequestQuote('Other');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs sm:text-sm"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/pricing"
              onClick={(e) => handleLinkClick(e, '/pricing')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>View Pricing Packages</span>
            </a>
          </div>
        </header>

        {/* 6 Core Service Cards */}
        <section aria-label="Digital Marketing Services" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SERVICES.map((service) => (
            <motion.article
              key={service.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-[11px] font-mono text-[#39D5FF] bg-[#39D5FF]/10 px-2.5 py-1 rounded-md border border-[#39D5FF]/20">
                    Electronic Delivery
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white mb-2 leading-snug">
                    {service.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* USD Pricing Info */}
                <div className="p-4 rounded-xl bg-[#141B2A] border border-white/10">
                  <div className="text-[11px] text-[#A1AABD]">Standard USD Investment</div>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-2xl font-bold font-mono text-white">
                      {service.price}
                    </span>
                    <span className="text-xs text-[#A1AABD]">
                      USD / {service.billingType}
                    </span>
                  </div>
                  {service.additional && (
                    <div className="text-[11px] text-[#39D5FF] mt-1">{service.additional}</div>
                  )}
                  {service.importantNote && (
                    <div className="text-[11px] text-amber-300/85 mt-1">{service.importantNote}</div>
                  )}
                </div>

                {/* Benefits */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Key Benefits
                  </h3>
                  <ul className="space-y-1.5">
                    {service.keyOutcomes.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#F8FAFC]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#39D5FF] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables Preview */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <h3 className="text-xs font-bold text-[#A1AABD] uppercase tracking-wider">
                    Included Deliverables
                  </h3>
                  <ul className="space-y-1.5">
                    {service.deliverables.slice(0, 3).map((deliv, idx) => (
                      <li key={idx} className="text-xs text-[#A1AABD] leading-snug flex items-start gap-2">
                        <span className="text-[#4F8CFF]">•</span>
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectServiceDeliverables(service)}
                  className="text-xs font-semibold text-[#A1AABD] hover:text-white transition-colors cursor-pointer py-1"
                >
                  Full Deliverables
                </button>
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    onRequestQuote(
                      service.contactServiceOption,
                      `Requesting a quote for ${service.title}.`
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs hover:opacity-95 transition-opacity"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </section>

        {/* Remote Delivery & Custom Scope Note */}
        <section className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white">
                Need a Custom Digital Marketing Package?
              </h2>
              <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                Custom service pricing can be discussed directly with our team before purchase.
                Reach {BUSINESS_IDENTITY.legalName} at {BRAND.email} or {BRAND.phoneDisplay} for
                a written scope proposal.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onRequestQuote('Other');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs whitespace-nowrap shrink-0"
          >
            <span>Request Custom Quote</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>
      </div>
    </div>
  );
};
