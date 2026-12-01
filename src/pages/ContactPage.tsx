import React, { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  Phone,
  Clock,
  MapPin,
  Building2,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { ABOUT_SERVICES, BRAND, BUSINESS_IDENTITY } from '../data/content';
import { AppRoute, ContactFormData, ContactReceipt } from '../types';
import { SocialLinks } from '../components/SocialLinks';

interface ContactPageProps {
  onNavigateRoute: (path: AppRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigateRoute }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    inquiryCategory: 'New Project / Marketing Retainer',
    serviceInterested: 'Digital Marketing',
    message: ''
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ContactReceipt | null>(null);

  const inquiryCategories = [
    'New Project / Marketing Retainer',
    'Website or Shopify Development',
    'Google Ads / Meta Ads Management',
    'SEO & Conversion Optimization',
    'Billing, Account, or Cancellation Inquiry',
    'General Business Inquiry'
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.trim() && formData.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'If provided, please enter a valid phone number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Spam protection
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const refNum = Math.floor(1000 + Math.random() * 9000);
      const nextReceipt: ContactReceipt = {
        referenceId: `MSG-${new Date().getFullYear()}-${refNum}`,
        submittedAt: new Date().toLocaleString('en-US', {
          dateStyle: 'medium',
          timeStyle: 'short'
        }),
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        companyName: formData.companyName.trim() || undefined,
        inquiryCategory: formData.inquiryCategory,
        serviceInterested: formData.serviceInterested
      };

      try {
        const existing = JSON.parse(localStorage.getItem('usrepairs_contact_inquiries') || '[]');
        existing.push(nextReceipt);
        localStorage.setItem('usrepairs_contact_inquiries', JSON.stringify(existing));
      } catch (err) {
        console.error('Unable to persist contact inquiry locally', err);
      }

      setReceipt(nextReceipt);
      setIsSubmitting(false);
    }, 500);
  };

  const fullAddress = `${BUSINESS_IDENTITY.streetAddress}, ${BUSINESS_IDENTITY.city}, ${BUSINESS_IDENTITY.state} ${BUSINESS_IDENTITY.zip}`;

  return (
    <div className="bg-[#080B14] min-h-screen py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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

        {/* Page Header */}
        <header className="max-w-3xl space-y-3">
          <div className="text-xs font-semibold text-[#39D5FF] uppercase tracking-wider">
            Contact {BUSINESS_IDENTITY.tradeName}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            Get in Touch With Our Team
          </h1>
          <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed">
            Reach out for project proposals, digital marketing retainers, billing inquiries, or
            general questions. All services are delivered remotely across the United States and worldwide.
          </p>
        </header>

        {/* Main 2-Column Layout: Entity Details Left, Contact Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact & Registered Entity Details */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-white">Company & Contact Details</h2>
                <p className="text-xs text-[#A1AABD] mt-1">
                  {BUSINESS_IDENTITY.legalName} d/b/a {BUSINESS_IDENTITY.tradeName}
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Legal Entity & Brand</div>
                    <div className="font-semibold text-white">
                      {BUSINESS_IDENTITY.legalName}
                    </div>
                    <div className="text-xs text-[#A1AABD] mt-0.5">
                      d/b/a {BUSINESS_IDENTITY.tradeName} · {BUSINESS_IDENTITY.registrationState}{' '}
                      {BUSINESS_IDENTITY.entityType}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Registered Business Address</div>
                    <div className="font-semibold text-white">{fullAddress}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Business Email</div>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="font-semibold text-[#39D5FF] hover:underline"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#4F8CFF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Business Phone</div>
                    <a
                      href={BRAND.phoneTel}
                      className="font-semibold text-white hover:text-[#39D5FF] transition-colors"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Business Hours</div>
                    <div className="font-semibold text-white">{BRAND.hours}</div>
                    <div className="text-xs text-[#A1AABD] mt-0.5">{BRAND.coverageNote}</div>
                  </div>
                </div>
              </div>

              <SocialLinks showLabel className="pt-2 border-t border-white/10" />
            </div>

            <div className="bg-[#101522] border border-white/10 rounded-2xl p-6 text-xs text-[#A1AABD] space-y-2">
              <div className="font-bold text-white">Policy & Verification Links</div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLinkClick(e, '/privacy-policy')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="/terms"
                  onClick={(e) => handleLinkClick(e, '/terms')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Terms & Conditions
                </a>
                <a
                  href="/refund-policy"
                  onClick={(e) => handleLinkClick(e, '/refund-policy')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Refund & Cancellation Policy
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-10">
            {receipt ? (
              <div className="space-y-6 py-4">
                <div className="p-5 rounded-2xl bg-[#4F8CFF]/15 border border-[#39D5FF]/30 flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#39D5FF] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-lg font-bold text-white">Message Received</h2>
                    <p className="text-xs sm:text-sm text-[#A1AABD] mt-1 leading-relaxed">
                      Thank you, <strong className="text-white">{receipt.fullName}</strong>. Your
                      inquiry has been logged under reference{' '}
                      <strong className="font-mono text-[#39D5FF]">{receipt.referenceId}</strong>.
                      Our team will respond to <strong className="text-white">{receipt.email}</strong>{' '}
                      within one business day.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#141B2A] rounded-xl p-5 border border-white/10 text-xs">
                  <div>
                    <dt className="text-[#A1AABD]">Inquiry Category</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.inquiryCategory}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1AABD]">Service Interested In</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.serviceInterested}</dd>
                  </div>
                  {receipt.companyName && (
                    <div>
                      <dt className="text-[#A1AABD]">Company Name</dt>
                      <dd className="font-semibold text-white mt-0.5">{receipt.companyName}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[#A1AABD]">Submitted At</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.submittedAt}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      companyName: '',
                      inquiryCategory: 'New Project / Marketing Retainer',
                      serviceInterested: 'Digital Marketing',
                      message: ''
                    });
                  }}
                  className="text-xs font-semibold text-[#39D5FF] hover:underline cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="text-xl font-bold text-white">Send Us a Message</h2>
                  <p className="text-xs text-[#A1AABD] mt-1">
                    Fields marked with <span className="text-[#39D5FF]">*</span> are required.
                  </p>
                </div>

                {/* Anti-spam honeypot */}
                <input
                  type="text"
                  name="company_website_verification"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-fullName" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Full Name <span className="text-[#39D5FF]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl border bg-[#141B2A] text-sm text-white placeholder-[#A1AABD]/60 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] ${
                        errors.fullName ? 'border-red-400' : 'border-white/10'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Email Address <span className="text-[#39D5FF]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-[#141B2A] text-sm text-white placeholder-[#A1AABD]/60 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] ${
                        errors.email ? 'border-red-400' : 'border-white/10'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className={`w-full px-4 py-3 rounded-xl border bg-[#141B2A] text-sm text-white placeholder-[#A1AABD]/60 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] ${
                        errors.phone ? 'border-red-400' : 'border-white/10'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Company Name (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="Your company or brand"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#141B2A] text-sm text-white placeholder-[#A1AABD]/60 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      id="contact-category"
                      value={formData.inquiryCategory}
                      onChange={(e) => setFormData({ ...formData, inquiryCategory: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#141B2A] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] cursor-pointer"
                    >
                      {inquiryCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Service Interested In
                    </label>
                    <select
                      id="contact-service"
                      value={formData.serviceInterested}
                      onChange={(e) => setFormData({ ...formData, serviceInterested: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#141B2A] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] cursor-pointer"
                    >
                      {ABOUT_SERVICES.map((srv) => (
                        <option key={srv.title} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="Full-Service Digital Retainer">
                        Full-Service Digital Retainer
                      </option>
                      <option value="Other / General Inquiry">Other / General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                    Message <span className="text-[#39D5FF]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your website, marketing goals, or inquiry..."
                    className={`w-full px-4 py-3 rounded-xl border bg-[#141B2A] text-sm text-white placeholder-[#A1AABD]/60 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] resize-none ${
                      errors.message ? 'border-red-400' : 'border-white/10'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-70 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting Inquiry...' : 'Submit Contact Inquiry'}</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#A1AABD]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#39D5FF]" />
                  <span>Confidential Communication · Response Within 1 Business Day</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
