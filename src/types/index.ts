export type AppRoute =
  | '/'
  | '/about-us'
  | '/services'
  | '/pricing'
  | '/contact'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/refund-policy';

export interface BusinessIdentity {
  legalName: string;
  tradeName: string;
  entityType: string;
  registrationState: string;
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  founderName: string;
  founderRole: string;
  founderBio: string;
  founderPhoto: string;
  /** Optional fields left blank unless confirmed by owner; never fabricated */
  registrationNumber?: string;
  formationDate?: string;
  cancellationNoticeText: string;
  governingLawState: string;
}

export interface SocialProfile {
  id: 'linkedin' | 'instagram' | 'facebook';
  label: string;
  url: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  noteForReview?: string;
}

export interface LegalPageContent {
  title: string;
  subtitle: string;
  lastUpdated: string;
  effectiveDate: string;
  sections: LegalSection[];
}

export interface PageMetadata {
  title: string;
  description: string;
  path: AppRoute;
}

export interface DigitalService {
  id: string;
  title: string;
  shortDescription: string;
  price: string;
  billingType: string;
  additional?: string;
  importantNote?: string;
  icon: string;
  deliverables: string[];
  keyOutcomes: string[];
  contactServiceOption: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  label: string;
  badge?: string;
  description: string;
  price: string;
  billing: string;
  includedServices: string[];
  deliverables: string[];
  popular?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ValueAdvantage {
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface ContactFormData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}

export interface ContactReceipt {
  referenceId: string;
  submittedAt: string;
  deliveryMode?: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  serviceRequired: string;
}

export interface AuditFormData {
  fullName: string;
  businessName: string;
  businessWebsite: string;
  email: string;
  phone: string;
  primaryGoal: string;
  servicesInterested: string[];
  monthlyBudget: string;
  additionalInfo: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  businessWebsite: string;
  preferredDate: string;
  preferredTime: string;
  consultationTopic: string;
  additionalDetails: string;
}

export interface AuditReceipt {
  ticketNumber: string;
  submittedAt: string;
  businessName: string;
  businessWebsite: string;
  contactName: string;
  email: string;
  phone: string;
  primaryGoal: string;
  monthlyBudget: string;
  reviewWindow: string;
}

export interface BookingReceipt {
  bookingId: string;
  bookedAt: string;
  clientName: string;
  businessWebsite: string;
  email: string;
  sessionDate: string;
  sessionTime: string;
  topic: string;
  advisor: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  roleOrCompany: string;
  industry: string;
  quote: string;
}

export interface CaseStudyItem {
  id: string;
  clientIndustry: string;
  title: string;
  challenge: string;
  execution: string;
  outcome: string;
}
