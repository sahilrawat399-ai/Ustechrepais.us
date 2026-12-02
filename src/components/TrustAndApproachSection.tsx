import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileCheck2, ArrowRight, Quote, Briefcase } from 'lucide-react';
import {
  CLIENT_TESTIMONIALS,
  ENGAGEMENT_STANDARDS,
  VERIFIED_CASE_STUDIES,
  BUSINESS_IDENTITY
} from '../data/content';
import { AppRoute } from '../types';

interface TrustAndApproachSectionProps {
  onNavigateRoute: (path: AppRoute) => void;
}

export const TrustAndApproachSection: React.FC<TrustAndApproachSectionProps> = ({
  onNavigateRoute
}) => {
  const hasRealTestimonials = CLIENT_TESTIMONIALS.length > 0;
  const hasRealCaseStudies = VERIFIED_CASE_STUDIES.length > 0;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <section id="approach" className="py-24 bg-[#101522] border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="text-xs font-semibold text-[#39D5FF] tracking-wider uppercase mb-3">
            Client Accountability & Approach
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 [text-wrap:balance]">
            Our Approach to Verified Client Growth
          </h2>
          <p className="text-base sm:text-lg text-[#A1AABD] leading-relaxed">
            Operating remotely under {BUSINESS_IDENTITY.legalName} (d/b/a {BUSINESS_IDENTITY.tradeName}), we prioritize transparent account ownership, documented deliverables, and verifiable metrics over hype.
          </p>
        </motion.div>

        {/* 4 Engagement Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ENGAGEMENT_STANDARDS.map((item) => (
            <div
              key={item.number}
              className="bg-[#141B2A] rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono font-bold text-[#39D5FF] mb-3">
                  Standard {item.number}
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Verified Case Studies (only renders real items if populated) */}
        {hasRealCaseStudies && (
          <div className="mb-12">
            <h3 className="text-xl font-bold text-white mb-6">Verified Client Engagements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {VERIFIED_CASE_STUDIES.map((cs) => (
                <div
                  key={cs.id}
                  className="bg-[#141B2A] rounded-2xl p-6 border border-white/10 space-y-3"
                >
                  <div className="text-xs font-semibold text-[#39D5FF]">{cs.clientIndustry}</div>
                  <h4 className="text-base font-bold text-white">{cs.title}</h4>
                  <p className="text-xs text-[#A1AABD] leading-relaxed">{cs.challenge}</p>
                  <p className="text-xs text-[#A1AABD] leading-relaxed">{cs.execution}</p>
                  <div className="pt-2 border-t border-white/10 text-xs font-semibold text-emerald-400">
                    {cs.outcome}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Verified Testimonials (only renders real items if populated) */}
        {hasRealTestimonials && (
          <div className="mb-12">
            <h3 className="text-xl font-bold text-white mb-6">Client Feedback</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLIENT_TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="bg-[#141B2A] rounded-2xl p-6 border border-white/10 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <Quote className="w-5 h-5 text-[#39D5FF]" />
                    <p className="text-xs sm:text-sm text-[#F8FAFC] leading-relaxed">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 text-xs">
                    <div className="font-bold text-white">{t.clientName}</div>
                    <div className="text-[#A1AABD]">
                      {t.roleOrCompany} · {t.industry}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Authentic Portfolio / Engagement Documentation Notice (when no published case studies yet) */}
        {!hasRealCaseStudies && !hasRealTestimonials && (
          <div className="bg-[#141B2A] rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF] shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white mb-1">
                  Client Confidentiality & Portfolio Samples Upon Request
                </h3>
                <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                  To protect client campaign data and non-disclosure agreements, we do not publish unverified testimonials or synthetic metrics. Verified campaign walkthroughs and tailored strategy examples are shared directly during scheduled consultations.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/about-us"
                onClick={(e) => handleLinkClick(e, '/about-us')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-semibold transition-colors"
              >
                <FileCheck2 className="w-4 h-4 text-[#39D5FF]" />
                <span>About Our Agency</span>
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-blue-cyan text-[#080B14] text-xs font-bold transition-opacity hover:opacity-95"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Request Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
