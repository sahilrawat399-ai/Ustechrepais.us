import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Globe2,
  Target,
  User,
  CheckCircle2,
  Info
} from 'lucide-react';
import { ABOUT_SERVICES, BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute } from '../types';
import { BusinessIdentityCard } from '../components/BusinessIdentityCard';

interface AboutPageProps {
  onNavigateRoute: (path: AppRoute) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateRoute,
  onNavigateSection
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <div className="bg-[#080B14] min-h-screen py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Back Link */}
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

        {/* Hero Header */}
        <header className="bg-[#101522] border border-white/10 rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider">
            About {BUSINESS_IDENTITY.tradeName} · {BUSINESS_IDENTITY.legalName}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl [text-wrap:balance]">
            Repairing and Strengthening Digital Presence for Growing Businesses
          </h1>

          <p className="text-base sm:text-lg text-[#A1AABD] leading-relaxed max-w-3xl">
            {BRAND.subheadline}
          </p>

          {/* Domain & Business Positioning Explanation (Critical Wise Verification Clarity) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#141B2A] border border-white/10 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#39D5FF] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-sm font-bold text-white">
                Why the Name {BUSINESS_IDENTITY.tradeName}?
              </h2>
              <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                {BRAND.domainExplanation}
              </p>
            </div>
          </div>
        </header>

        {/* Who We Are & Our Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF]">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Who We Are</h2>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              {BUSINESS_IDENTITY.tradeName} is an operating trade name of{' '}
              <strong className="text-white">{BUSINESS_IDENTITY.legalName}</strong>, a{' '}
              {BUSINESS_IDENTITY.registrationState} {BUSINESS_IDENTITY.entityType}. We are a
              remote digital marketing and web growth agency focused on turning fragmented or
              underperforming online channels into structured customer acquisition systems.
            </p>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              Every engagement is delivered remotely with transparent deliverables, client-owned
              advertising accounts, and measurable reporting rather than opaque retainers or
              long-term lock-ins.
            </p>
          </div>

          <div className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4F8CFF]">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Our Mission</h2>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              Our mission is to help businesses grow sustainably through practical digital
              marketing, modern websites, paid advertising, branding, marketing automation, and
              online customer acquisition.
            </p>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              Instead of chasing vanity impressions, we align website conversion architecture,
              search intent, and campaign creative around qualified leads, ecommerce sales, and
              clear unit economics.
            </p>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-10 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF]">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Who We Serve</h2>
              <p className="text-xs text-[#A1AABD]">
                100% Remote Delivery Across the United States & International Markets
              </p>
            </div>
          </div>

          <p className="text-sm text-[#A1AABD] leading-relaxed max-w-4xl">
            We collaborate remotely with small and mid-sized businesses, entrepreneurs,
            e-commerce brands, Shopify merchants, and B2B/B2C service providers—with a primary
            focus on organizations operating in the United States. All strategy sessions,
            website updates, campaign builds, and analytics reviews are conducted online via
            video calls, email, and shared digital workspaces.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              'Service Providers & Local Businesses',
              'E-Commerce & Shopify Brands',
              'Growing B2B Companies',
              'Founders & Entrepreneurs'
            ].map((segment) => (
              <div
                key={segment}
                className="p-4 rounded-xl bg-[#141B2A] border border-white/10 flex items-center gap-2.5 text-xs font-semibold text-white"
              >
                <CheckCircle2 className="w-4 h-4 text-[#39D5FF] shrink-0" />
                <span>{segment}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Our Services (All 12 Areas) */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider mb-2">
                Full-Service Capabilities
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Our Digital Growth Services
              </h2>
            </div>
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('services');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#39D5FF] hover:underline"
            >
              <span>View Detailed Packages & Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-[#101522] border border-white/10 rounded-2xl p-5 space-y-2"
              >
                <h3 className="text-sm font-bold text-white">{srv.title}</h3>
                <p className="text-xs text-[#A1AABD] leading-relaxed">{srv.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Founder & Leadership */}
        <section className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-10 space-y-6">
          <div>
            <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider mb-2">
              Leadership & Ownership
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Founder & Leadership
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-6 bg-[#141B2A] rounded-2xl p-6 border border-white/10">
            {BUSINESS_IDENTITY.founderPhoto ? (
              <img
                src={BUSINESS_IDENTITY.founderPhoto}
                alt={`${BUSINESS_IDENTITY.founderName}, ${BUSINESS_IDENTITY.founderRole}`}
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-2xl object-cover border border-white/15 shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-[#39D5FF] shrink-0">
                <User className="w-9 h-9" />
              </div>
            )}

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg font-bold text-white">
                  {BUSINESS_IDENTITY.founderName}
                </h3>
                <span className="text-xs font-semibold text-[#39D5FF]">
                  {BUSINESS_IDENTITY.founderRole} · {BUSINESS_IDENTITY.legalName}
                </span>
              </div>
              <p className="text-sm text-[#A1AABD] leading-relaxed max-w-3xl">
                {BUSINESS_IDENTITY.founderBio}
              </p>
            </div>
          </div>
        </section>

        {/* Registered Business Identity Summary */}
        <section className="space-y-6">
          <BusinessIdentityCard />

          <div className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Ready to discuss your digital growth roadmap?
              </h3>
              <p className="text-xs text-[#A1AABD] mt-1">
                Connect directly with our team at {BRAND.email} or {BRAND.phoneDisplay}.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
