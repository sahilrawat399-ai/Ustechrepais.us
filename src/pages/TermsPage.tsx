import React from 'react';
import { TERMS_PAGE } from '../data/content';
import { AppRoute } from '../types';
import { LegalPageLayout } from '../components/LegalPageLayout';

interface TermsPageProps {
  onNavigate: (path: AppRoute) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <LegalPageLayout
      content={TERMS_PAGE}
      currentPath="/terms-and-conditions"
      onNavigate={onNavigate}
    />
  );
};
