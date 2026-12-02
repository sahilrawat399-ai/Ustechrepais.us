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
import { CORE_SERVICES, BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute } from '../types';
import { BusinessIdentityCard } from '../components/BusinessIdentityCard';

interface AboutPageProps {
  onNavigateRoute: (path: AppRoute) => void;
  onRequestQuote: (serviceOption: string, note?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateRoute,
  onRequestQuote
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <div className="bg-[#080B14] min-h-screen py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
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

        {/* Page Hero: About US REPAIRS LLC */}
        <header className="bg-[#101522] border border-white/10 rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider">
            {BUSINESS_IDENTITY.legalName} · {BUSINESS_IDENTITY.tradeName}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl [text-wrap:balance]">
            About US REPAIRS LLC
          </h1>

          <p className="text-base sm:text-lg text-[#A1AABD] leading-relaxed max-w-3xl">
            {BRAND.subheadline}
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#141B2A] border border-white/10 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#39D5FF] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-sm font-bold text-white">
                Operating Scope &amp; Brand Clarification ({BUSINESS_IDENTITY.tradeName})
              </h2>
              <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                {BRAND.domainExplanation}
              </p>
            </div>
          </div>
        </header>

        {/* Our Mission & Who We Are */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4F8CFF]">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Our Mission</h2>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              Our mission is to provide reliable, results-focused digital marketing solutions that
              help companies attract customers, build online authority and improve their digital
              performance.
            </p>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              We focus on transparent written scope, client-owned accounts, and structured
              performance reporting rather than opaque retainers or speculative promises.
            </p>
          </div>

          <div className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF]">
              <Globe2 className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Our Business Model</h2>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              All services are delivered remotely and electronically. Clients collaborate with our
              team through email, scheduled online consultations, digital performance reports and
              campaign management platforms.
            </p>
            <p className="text-sm text-[#A1AABD] leading-relaxed">
              We serve businesses across the United States from our Wyoming-registered legal
              entity ({BUSINESS_IDENTITY.legalName}), maintaining clear communication during regular
              business hours ({BRAND.hours}).
            </p>
          </div>
        </section>

        {/* Our Services Summary */}
        <section className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                <Compass className="w-4 h-4" />
                <span>Core Capabilities</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Our Services
              </h2>
            </div>

            <a
              href="/services"
              onClick={(e) => handleLinkClick(e, '/services')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#39D5FF] hover:underline"
            >
              <span>Explore Full Our Services Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="bg-[#141B2A] border border-white/10 rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#39D5FF] shrink-0 mt-0.5" />
                    <h3 className="text-sm font-bold text-white">{srv.title}</h3>
                  </div>
                  <p className="text-xs text-[#A1AABD] leading-relaxed">
                    {srv.shortDescription}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(
                      srv.contactServiceOption,
                      `Requesting a quote for ${srv.title}.`
                    )
                  }
                  className="text-left text-xs font-semibold text-[#39D5FF] hover:underline cursor-pointer"
                >
                  Get a Quote →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Our Leadership */}
        <section className="bg-[#101522] border border-white/10 rounded-2xl p-7 sm:p-10 space-y-6">
          <div>
            <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider mb-2">
              Leadership &amp; Management
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Our Leadership
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-6 bg-[#141B2A] rounded-2xl p-6 border border-white/10">
            <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-[#39D5FF] shrink-0">
              <User className="w-9 h-9" />
            </div>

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

        {/* Company Identity & Registered Address */}
        <section className="space-y-6">
          <BusinessIdentityCard />

          <div className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Ready to discuss your digital marketing goals?
              </h3>
              <p className="text-xs text-[#A1AABD] mt-1">
                Email {BRAND.email} or call {BRAND.phoneDisplay} during business hours ({BRAND.hours}).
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
