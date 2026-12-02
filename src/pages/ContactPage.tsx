import React, { useState, useEffect } from 'react';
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
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import {
  BRAND,
  BUSINESS_IDENTITY,
  CONTACT_SERVICE_OPTIONS,
  FULL_REGISTERED_ADDRESS
} from '../data/content';
import { AppRoute, ContactFormData, ContactReceipt } from '../types';
import { SocialLinks } from '../components/SocialLinks';

interface ContactPageProps {
  onNavigateRoute: (path: AppRoute) => void;
  initialService?: string;
  initialNote?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateRoute,
  initialService,
  initialNote
}) => {
  const resolveDefaultService = (candidate?: string) => {
    if (candidate && CONTACT_SERVICE_OPTIONS.includes(candidate)) {
      return candidate;
    }
    return CONTACT_SERVICE_OPTIONS[0];
  };

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    serviceRequired: resolveDefaultService(initialService),
    message: initialNote || ''
  });

  useEffect(() => {
    if (initialService || initialNote) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: initialService
          ? resolveDefaultService(initialService)
          : prev.serviceRequired,
        message: initialNote && !prev.message.trim() ? initialNote : prev.message
      }));
    }
  }, [initialService, initialNote]);

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ContactReceipt | null>(null);
  const [submittedMessageText, setSubmittedMessageText] = useState('');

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
    if (!formData.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (honeypot) return;
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          businessName: formData.businessName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          serviceRequired: formData.serviceRequired,
          message: formData.message.trim(),
          website_honeypot: honeypot
        })
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setSubmitError(
          payload?.error || 'Unable to submit inquiry right now. Please try again or email info@usrepairs.us.'
        );
        setIsSubmitting(false);
        return;
      }

      setSubmittedMessageText(formData.message.trim());
      setReceipt({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt,
        deliveryMode: payload.deliveryMode,
        fullName: payload.fullName,
        businessName: payload.businessName,
        email: payload.email,
        phone: payload.phone,
        serviceRequired: payload.serviceRequired
      });
    } catch {
      setSubmitError(
        'Network error submitting your inquiry. Please try again or email info@usrepairs.us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildMailtoHref = () => {
    if (!receipt) return `mailto:${BRAND.email}`;
    const subject = encodeURIComponent(
      `Quote Inquiry (${receipt.referenceId}) — ${receipt.serviceRequired}`
    );
    const body = encodeURIComponent(
      `Reference ID: ${receipt.referenceId}\nFull Name: ${receipt.fullName}\nBusiness Name: ${receipt.businessName}\nEmail: ${receipt.email}\nPhone: ${receipt.phone}\nService Required: ${receipt.serviceRequired}\n\nMessage:\n${submittedMessageText}`
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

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
            {BUSINESS_IDENTITY.legalName} · {BUSINESS_IDENTITY.tradeName}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            Contact US REPAIRS LLC
          </h1>
          <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed">
            Reach out for custom quotes, digital marketing retainers, billing inquiries, or general
            questions. All services are delivered remotely across the United States.
          </p>
        </header>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact & Registered Entity Details */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-white">Company &amp; Contact Information</h2>
                <p className="text-xs text-[#A1AABD] mt-1">
                  {BUSINESS_IDENTITY.legalName} · Operating website: {BUSINESS_IDENTITY.tradeName}
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Legal Business Name</div>
                    <div className="font-semibold text-white">
                      {BUSINESS_IDENTITY.legalName}
                    </div>
                    <div className="text-xs text-[#A1AABD] mt-0.5">
                      {BUSINESS_IDENTITY.entityType} · {BUSINESS_IDENTITY.registrationState}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Registered Business Address</div>
                    <div className="font-semibold text-white">{FULL_REGISTERED_ADDRESS}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#39D5FF] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#A1AABD]">Email Address</div>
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
                    <div className="text-xs text-[#A1AABD]">Phone Number</div>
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
              <div className="font-bold text-white">Legal &amp; Company Pages</div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <a
                  href="/about-us"
                  onClick={(e) => handleLinkClick(e, '/about-us')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  About Us
                </a>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLinkClick(e, '/privacy-policy')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => handleLinkClick(e, '/terms-and-conditions')}
                  className="hover:text-[#39D5FF] transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Validated Backend Contact & Quote Form */}
          <div className="lg:col-span-7 bg-[#101522] border border-white/10 rounded-2xl p-6 sm:p-10">
            {receipt ? (
              <div className="space-y-6 py-4">
                <div className="p-5 rounded-2xl bg-[#4F8CFF]/15 border border-[#39D5FF]/30 flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#39D5FF] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-lg font-bold text-white">Inquiry Recorded</h2>
                    <p className="text-xs sm:text-sm text-[#A1AABD] mt-1 leading-relaxed">
                      Thank you, <strong className="text-white">{receipt.fullName}</strong>. Your
                      inquiry has been validated and recorded on our server under reference{' '}
                      <strong className="font-mono text-[#39D5FF]">{receipt.referenceId}</strong>.
                      {receipt.deliveryMode === 'server-recorded' && (
                        <>
                          {' '}
                          Automated SMTP email relay is not enabled on this preview server; you may
                          also send a copy directly via your email client below.
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#141B2A] rounded-xl p-5 border border-white/10 text-xs">
                  <div>
                    <dt className="text-[#A1AABD]">Business Name</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.businessName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1AABD]">Service Required</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.serviceRequired}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1AABD]">Email Address</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1AABD]">Phone Number</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A1AABD]">Submitted At</dt>
                    <dd className="font-semibold text-white mt-0.5">{receipt.submittedAt}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-blue-cyan text-[#080B14] font-bold text-xs"
                  >
                    <span>Send Copy via Email Client ({BRAND.email})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setSubmitError(null);
                      setFormData({
                        fullName: '',
                        businessName: '',
                        email: '',
                        phone: '',
                        serviceRequired: resolveDefaultService(initialService),
                        message: ''
                      });
                    }}
                    className="text-xs font-semibold text-[#39D5FF] hover:underline cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="text-xl font-bold text-white">Send Us a Message or Request a Quote</h2>
                  <p className="text-xs text-[#A1AABD] mt-1">
                    All fields marked with <span className="text-[#39D5FF]">*</span> are required.
                  </p>
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-400/30 flex items-start gap-2.5 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Anti-spam honeypot */}
                <input
                  type="text"
                  name="website_honeypot"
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
                    <label htmlFor="contact-businessName" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Business Name <span className="text-[#39D5FF]">*</span>
                    </label>
                    <input
                      id="contact-businessName"
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="Your company or brand"
                      className={`w-full px-4 py-3 rounded-xl border bg-[#141B2A] text-sm text-white placeholder-[#A1AABD]/60 focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] ${
                        errors.businessName ? 'border-red-400' : 'border-white/10'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.businessName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                      Phone Number <span className="text-[#39D5FF]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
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
                </div>

                <div>
                  <label htmlFor="contact-serviceRequired" className="block text-xs font-semibold text-[#F8FAFC] mb-1.5">
                    Service Required <span className="text-[#39D5FF]">*</span>
                  </label>
                  <select
                    id="contact-serviceRequired"
                    value={formData.serviceRequired}
                    onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-[#141B2A] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#4F8CFF] cursor-pointer ${
                      errors.serviceRequired ? 'border-red-400' : 'border-white/10'
                    }`}
                  >
                    {CONTACT_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.serviceRequired}</span>
                    </p>
                  )}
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
                    placeholder="Tell us about your website, target goals, or the service quote you need..."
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
                  <span>{isSubmitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#A1AABD]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#39D5FF]" />
                  <span>Confidential Inquiry · Response Within 1 Business Day</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
