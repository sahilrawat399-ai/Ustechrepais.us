import React from 'react';
import { Info } from 'lucide-react';
import { BUSINESS_IDENTITY, REFUND_POLICY_PAGE } from '../data/content';
import { AppRoute } from '../types';
import { LegalPageLayout } from '../components/LegalPageLayout';

interface RefundPolicyPageProps {
  onNavigate: (path: AppRoute) => void;
}

export const RefundPolicyPage: React.FC<RefundPolicyPageProps> = ({ onNavigate }) => {
  const noticeBanner = (
    <div className="bg-[#141B2A] border border-amber-400/30 rounded-2xl p-5 flex items-start gap-3.5 text-xs sm:text-sm text-[#A1AABD]">
      <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <div className="font-bold text-white">
          Written Cancellation &amp; Refund Policy Guidelines ({BUSINESS_IDENTITY.legalName})
        </div>
        <p className="leading-relaxed">
          All cancellation timelines and refund eligibility rules are confirmed in each client&apos;s
          written service agreement before purchase. Notice periods and specific refund eligibility
          terms are subject to confirmation by {BUSINESS_IDENTITY.legalName}.
        </p>
      </div>
    </div>
  );

  return (
    <LegalPageLayout
      content={REFUND_POLICY_PAGE}
      currentPath="/refund-policy"
      onNavigate={onNavigate}
      bannerNotice={noticeBanner}
    />
  );
};
