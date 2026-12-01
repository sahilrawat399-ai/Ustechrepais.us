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
    <div className="bg-[#141B2A] border border-[#39D5FF]/30 rounded-2xl p-5 flex items-start gap-3.5 text-xs sm:text-sm text-[#A1AABD]">
      <Info className="w-5 h-5 text-[#39D5FF] shrink-0 mt-0.5" />
      <div className="space-y-1">
        <div className="font-bold text-white">
          Standardized Cancellation Notice: {BUSINESS_IDENTITY.cancellationNoticeText} Prior to Renewal
        </div>
        <p className="leading-relaxed">
          All recurring monthly retainers at {BUSINESS_IDENTITY.tradeName} ({BUSINESS_IDENTITY.legalName}) follow a single consistent{' '}
          <strong className="text-white">{BUSINESS_IDENTITY.cancellationNoticeText}</strong> written
          cancellation notice window prior to the next scheduled billing date.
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
