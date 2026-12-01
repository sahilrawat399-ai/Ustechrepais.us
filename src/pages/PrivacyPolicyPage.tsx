import React from 'react';
import { PRIVACY_POLICY_PAGE } from '../data/content';
import { AppRoute } from '../types';
import { LegalPageLayout } from '../components/LegalPageLayout';

interface PrivacyPolicyPageProps {
  onNavigate: (path: AppRoute) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <LegalPageLayout
      content={PRIVACY_POLICY_PAGE}
      currentPath="/privacy-policy"
      onNavigate={onNavigate}
    />
  );
};
