import React from 'react';
import { motion, type Variants } from 'motion/react';
import {
  LineChart,
  Award,
  FileCheck,
  Zap,
  Palette,
  Headphones,
  ShieldCheck,
  ArrowRight,
  Info
} from 'lucide-react';
import { ADVANTAGES, BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute } from '../types';
import { BusinessIdentityCard } from './BusinessIdentityCard';

interface WhyChooseUsProps {
  onViewPricing: () => void;
  onNavigateRoute: (path: AppRoute) => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  onViewPricing,
  onNavigateRoute
}) => {
  const getAdvantageIcon = (iconName: string) => {
    switch (iconName) {
      case 'LineChart':
        return <LineChart className="w-5 h-5 text-[#39D5FF]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#4F8CFF]" />;
      case 'FileCheck':
        return <FileCheck className="w-5 h-5 text-[#39D5FF]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#4F8CFF]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#39D5FF]" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5 text-[#4F8CFF]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#39D5FF]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#39D5FF]" />;
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: 'easeOut' }
    }
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <section id="why-us" className="py-24 bg-[#080B14] relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#4F8CFF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="text-xs font-semibold text-[#39D5FF] tracking-wider uppercase mb-3">
            About {BUSINESS_IDENTITY.tradeName}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 [text-wrap:balance]">
            Why Businesses Choose Us
          </h2>
          <p className="text-base sm:text-lg text-[#A1AABD] leading-relaxed">
            Operated remotely by {BUSINESS_IDENTITY.legalName}, we combine technical digital
            execution, modern web development, and performance marketing to help US and global
            businesses improve search visibility and customer acquisition.
          </p>
        </motion.div>

        {/* Domain Clarification & Positioning Callout */}
        <div className="max-w-5xl mx-auto mb-12 bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF] shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm sm:text-base font-bold text-white">
                Repairing &amp; Strengthening Digital Presence (Remote Marketing Agency)
              </h3>
              <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                {BRAND.domainExplanation}
              </p>
            </div>
          </div>

          <a
            href="/about-us"
            onClick={(e) => handleRouteClick(e, '/about-us')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Read Full Company Story</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#39D5FF]" />
          </a>
        </div>

        {/* 7 Advantage Cards with Staggered Entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {ADVANTAGES.map((adv, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{
                y: -6,
                borderColor: 'rgba(79, 140, 255, 0.45)',
                boxShadow: '0 20px 40px -15px rgba(0,0,0,0.7), 0 0 25px -4px rgba(79, 140, 255, 0.25)'
              }}
              transition={{ duration: 0.2 }}
              className={`bg-[#141B2A] rounded-2xl p-7 border border-white/10 transition-colors shadow-lg ${
                idx === 6 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                {getAdvantageIcon(adv.icon)}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                {adv.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed">
                {adv.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Corporate Transparency Card */}
        <div className="max-w-5xl mx-auto mb-12">
          <BusinessIdentityCard />
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px -4px rgba(79, 140, 255, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewPricing}
            className="inline-flex items-center gap-2 gradient-blue-cyan text-[#080B14] px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-[#4F8CFF]/20 cursor-pointer"
          >
            <span>View Flexible Pricing</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <a
            href="/about-us"
            onClick={(e) => handleRouteClick(e, '/about-us')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Meet Leadership &amp; Full About Page</span>
          </a>
        </div>
      </div>
    </section>
  );
};
