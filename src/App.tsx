import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { MarketingDashboardSection } from './components/MarketingDashboardSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { TrustAndApproachSection } from './components/TrustAndApproachSection';
import { MarketingAuditSection } from './components/MarketingAuditSection';
import { StrategyBookingSection } from './components/StrategyBookingSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';
import { DeliverablesModal } from './components/DeliverablesModal';
import { ConsultationModal } from './components/ConsultationModal';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';
import { BRAND, PAGE_METADATA } from './data/content';
import { AppRoute, DigitalService } from './types';

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about' || clean === '/about-us') {
    return '/about-us';
  }
  if (clean === '/terms' || clean === '/terms-and-conditions') {
    return '/terms-and-conditions';
  }
  if (
    clean === '/services' ||
    clean === '/pricing' ||
    clean === '/contact' ||
    clean === '/privacy-policy' ||
    clean === '/refund-policy'
  ) {
    return clean;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedServiceForDeliverables, setSelectedServiceForDeliverables] =
    useState<DigitalService | null>(null);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // States to pass down prefilled quote/audit selections
  const [quotePrefill, setQuotePrefill] = useState<{ service: string; note: string }>({
    service: '',
    note: ''
  });

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamically update document title, meta description, OpenGraph, and canonical URL per page
  useEffect(() => {
    const meta = PAGE_METADATA[currentRoute];
    document.title = meta.title;

    const fullUrl = `${BRAND.url}${meta.path === '/' ? '/' : meta.path}`;

    const setMetaTag = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attribute, value);
    };

    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('link[rel="canonical"]', 'href', fullUrl);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', fullUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
  }, [currentRoute]);

  const navigateRoute = useCallback((path: AppRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateSection = useCallback(
    (sectionId: string) => {
      if (currentRoute !== '/') {
        window.history.pushState({}, '', `/#${sectionId}`);
        setCurrentRoute('/');
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [currentRoute]
  );

  // Support deep hash links on initial load (e.g. /#services)
  useEffect(() => {
    if (currentRoute === '/' && window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [currentRoute]);

  const handleRequestQuote = (serviceOption: string, note = '') => {
    setQuotePrefill({ service: serviceOption, note });
    navigateRoute('/contact');
  };

  const handleSelectPricingPlan = (planName: string) => {
    setQuotePrefill({
      service: 'Other',
      note: `Requesting a quote for the ${planName} package.`
    });
    navigateRoute('/contact');
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/about-us':
        return (
          <AboutPage
            onNavigateRoute={navigateRoute}
            onRequestQuote={handleRequestQuote}
          />
        );
      case '/services':
        return (
          <ServicesPage
            onNavigateRoute={navigateRoute}
            onRequestQuote={handleRequestQuote}
            onSelectServiceDeliverables={(service) => setSelectedServiceForDeliverables(service)}
          />
        );
      case '/pricing':
        return (
          <PricingPage
            onNavigateRoute={navigateRoute}
            onSelectPlanQuote={handleSelectPricingPlan}
          />
        );
      case '/contact':
        return (
          <ContactPage
            onNavigateRoute={navigateRoute}
            initialService={quotePrefill.service}
            initialNote={quotePrefill.note}
          />
        );
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigateRoute} />;
      case '/terms-and-conditions':
        return <TermsPage onNavigate={navigateRoute} />;
      case '/refund-policy':
        return <RefundPolicyPage onNavigate={navigateRoute} />;
      case '/':
      default:
        return (
          <>
            <Hero
              onRequestAudit={() => navigateSection('contact')}
              onBookConsultation={() => navigateSection('strategy-booking')}
            />

            <TrustStrip />

            <MarketingDashboardSection />

            <ServicesSection
              onSelectServiceDeliverables={(service) => setSelectedServiceForDeliverables(service)}
              onRequestService={(serviceOption) =>
                handleRequestQuote(serviceOption, `Requesting a quote for ${serviceOption}.`)
              }
              onExploreServices={() => navigateRoute('/services')}
            />

            <WhyChooseUs
              onViewPricing={() => navigateRoute('/pricing')}
              onNavigateRoute={navigateRoute}
            />

            <ProcessSection onExplorePlans={() => navigateRoute('/pricing')} />

            <TrustAndApproachSection onNavigateRoute={navigateRoute} />

            <PricingSection onSelectPlan={handleSelectPricingPlan} />

            <MarketingAuditSection />

            <StrategyBookingSection />

            <FAQSection
              onAskDirectly={() => navigateRoute('/contact')}
              onNavigateRoute={navigateRoute}
            />

            <FinalCTASection
              onGetConsultation={() => setConsultationModalOpen(true)}
              onScheduleCall={() => navigateSection('strategy-booking')}
            />
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#080B14] text-[#F8FAFC] selection:bg-[#4F8CFF]/30 selection:text-white">
        <Navbar
          currentRoute={currentRoute}
          onNavigateRoute={navigateRoute}
        />

        <main className="flex-1">{renderPage()}</main>

        <Footer onNavigateRoute={navigateRoute} />

        <DeliverablesModal
          service={selectedServiceForDeliverables}
          onClose={() => setSelectedServiceForDeliverables(null)}
          onRequestService={(serviceOption) => {
            setSelectedServiceForDeliverables(null);
            handleRequestQuote(serviceOption, `Requesting a quote for ${serviceOption}.`);
          }}
        />

        <ConsultationModal
          isOpen={consultationModalOpen}
          onClose={() => setConsultationModalOpen(false)}
          onBookCall={() => {
            setConsultationModalOpen(false);
            navigateSection('strategy-booking');
          }}
        />
      </div>
    </MotionConfig>
  );
}
