import React from 'react';
import { ArrowLeft, FileText, Mail, Phone, Building2, AlertCircle } from 'lucide-react';
import { AppRoute, LegalPageContent } from '../types';
import { BRAND, BUSINESS_IDENTITY, FULL_REGISTERED_ADDRESS } from '../data/content';

interface LegalPageLayoutProps {
  content: LegalPageContent;
  currentPath: AppRoute;
  onNavigate: (path: AppRoute) => void;
  bannerNotice?: React.ReactNode;
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  content,
  currentPath,
  onNavigate,
  bannerNotice
}) => {
  const legalLinks: { path: AppRoute; label: string }[] = [
    { path: '/privacy-policy', label: 'Privacy Policy' },
    { path: '/terms-and-conditions', label: 'Terms & Conditions' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#080B14] min-h-screen py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb / Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A1AABD] hover:text-[#39D5FF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            {legalLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`transition-colors ${
                  currentPath === item.path
                    ? 'text-[#39D5FF] font-semibold underline underline-offset-4'
                    : 'text-[#A1AABD] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Clean Document Header */}
        <header className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-10 mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#39D5FF] font-semibold mb-3">
            <FileText className="w-4 h-4" />
            <span>{BUSINESS_IDENTITY.legalName}</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>{BUSINESS_IDENTITY.tradeName}</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>Effective Date: {content.effectiveDate}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3 [text-wrap:balance]">
            {content.title}
          </h1>
          <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed max-w-3xl">
            {content.subtitle}
          </p>

          <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#A1AABD]">
            <div className="flex items-start gap-2">
              <Building2 className="w-4 h-4 text-[#39D5FF] shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-semibold block">Operating Entity</span>
                <span>
                  {BUSINESS_IDENTITY.legalName} ({BUSINESS_IDENTITY.registrationState})
                </span>
              </div>
            </div>
            <div>
              <span className="text-white font-semibold block">Registered Business Address</span>
              <span>{FULL_REGISTERED_ADDRESS}</span>
            </div>
            <div>
              <span className="text-white font-semibold block">Effective Date</span>
              <span>{content.effectiveDate}</span>
            </div>
          </div>
        </header>

        {bannerNotice && <div className="mb-8">{bannerNotice}</div>}

        {/* Two-Column Readable Legal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#101522] border border-white/10 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Document Contents
            </h2>
            <nav aria-label="Policy sections" className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
              {content.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block py-1.5 px-2.5 rounded-lg text-xs text-[#A1AABD] hover:text-white hover:bg-white/5 transition-colors leading-snug"
                >
                  {section.heading}
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs text-[#A1AABD]">
              <p className="font-semibold text-white">Questions about this policy?</p>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 text-[#39D5FF] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneTel}
                className="flex items-center gap-2 text-white hover:text-[#39D5FF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#4F8CFF]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </aside>

          {/* Main Readable Legal Prose */}
          <article className="lg:col-span-8 bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-10 space-y-8">
            {content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 pb-6 border-b border-white/5 last:border-b-0 last:pb-0 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-sm text-[#A1AABD] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#A1AABD] leading-relaxed pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.noteForReview && (
                  <div className="mt-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-start gap-2.5 text-xs text-amber-200">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Policy Note:</strong> {section.noteForReview}
                    </span>
                  </div>
                )}
              </section>
            ))}

            {/* Bottom Contact CTA */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#A1AABD]">
                Need assistance or want to submit a formal inquiry?
              </div>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs whitespace-nowrap"
              >
                Contact {BUSINESS_IDENTITY.legalName}
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
