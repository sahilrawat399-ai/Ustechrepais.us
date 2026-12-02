import React from 'react';
import { Building2, MapPin, Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import { BRAND, BUSINESS_IDENTITY, FULL_REGISTERED_ADDRESS } from '../data/content';

interface BusinessIdentityCardProps {
  compact?: boolean;
}

export const BusinessIdentityCard: React.FC<BusinessIdentityCardProps> = ({ compact = false }) => {
  return (
    <div className="bg-[#141B2A] rounded-2xl border border-white/10 p-6 sm:p-7 space-y-5">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#39D5FF] shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white leading-snug">
              Company Identity &amp; Registration
            </h3>
            <p className="text-xs text-[#A1AABD] mt-0.5">
              Verified entity details for {BUSINESS_IDENTITY.legalName} ({BUSINESS_IDENTITY.tradeName})
            </p>
          </div>
        </div>
      </div>

      <dl className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-4 text-xs`}>
        <div>
          <dt className="text-[#A1AABD] mb-1">Legal Business Name</dt>
          <dd className="font-semibold text-white">{BUSINESS_IDENTITY.legalName}</dd>
        </div>

        <div>
          <dt className="text-[#A1AABD] mb-1">Operating Website</dt>
          <dd className="font-semibold text-[#39D5FF]">{BUSINESS_IDENTITY.tradeName}</dd>
        </div>

        <div>
          <dt className="text-[#A1AABD] mb-1">Entity Type &amp; State</dt>
          <dd className="font-semibold text-white">
            {BUSINESS_IDENTITY.entityType} · {BUSINESS_IDENTITY.registrationState}
          </dd>
        </div>

        <div>
          <dt className="text-[#A1AABD] mb-1">Founder &amp; Managing Member</dt>
          <dd className="font-semibold text-white">{BUSINESS_IDENTITY.founderName}</dd>
        </div>

        <div>
          <dt className="text-[#A1AABD] mb-1">Business Activity</dt>
          <dd className="font-semibold text-white">{BRAND.tagline}</dd>
        </div>

        <div>
          <dt className="text-[#A1AABD] mb-1">Service Area &amp; Delivery</dt>
          <dd className="font-semibold text-white">{BRAND.coverageNote}</dd>
        </div>

        {BUSINESS_IDENTITY.registrationNumber ? (
          <div>
            <dt className="text-[#A1AABD] mb-1">Filing ID</dt>
            <dd className="font-semibold text-white">{BUSINESS_IDENTITY.registrationNumber}</dd>
          </div>
        ) : null}

        {BUSINESS_IDENTITY.formationDate ? (
          <div>
            <dt className="text-[#A1AABD] mb-1">Formation Date</dt>
            <dd className="font-semibold text-white">{BUSINESS_IDENTITY.formationDate}</dd>
          </div>
        ) : null}

        <div className={compact ? 'sm:col-span-2' : 'sm:col-span-2 lg:col-span-3'}>
          <dt className="text-[#A1AABD] mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#39D5FF]" />
            <span>Registered Business Address</span>
          </dt>
          <dd className="font-semibold text-white">{FULL_REGISTERED_ADDRESS}</dd>
        </div>
      </dl>

      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A1AABD]">
        <a
          href={`mailto:${BRAND.email}`}
          className="inline-flex items-center gap-2 text-white hover:text-[#39D5FF] transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-[#39D5FF]" />
          <span>{BRAND.email}</span>
        </a>
        <a
          href={BRAND.phoneTel}
          className="inline-flex items-center gap-2 text-white hover:text-[#39D5FF] transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#4F8CFF]" />
          <span>{BRAND.phoneDisplay}</span>
        </a>
        <div className="inline-flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-[#39D5FF]" />
          <span>{BRAND.hours}</span>
        </div>
        <div className="inline-flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>{BRAND.model}</span>
        </div>
      </div>
    </div>
  );
};
