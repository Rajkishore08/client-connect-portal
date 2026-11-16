import { Link, createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  FileText,
  Globe,
  HelpCircle,
  Lock,
  Mail,
  MapPin,
  Phone,
  Plane,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Truck,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

import { FaqSection } from "@/components/site/FaqSection";
import { ServiceIntakeWizardModal } from "@/components/site/ServiceIntakeWizardModal";
import { TrustBanner } from "@/components/site/SiteFooter";
import { UniversalServiceIntakeForm } from "@/components/site/UniversalServiceIntakeForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OFFICE_LOCATION } from "@/data/mock-data";
import { useVertical } from "@/lib/subdomain-context";
import { WebDevelopmentView } from "@/components/views/WebDevelopmentView";
import { DigitalMarketingView } from "@/components/views/DigitalMarketingView";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Expedited Passport Services & Consular Concierge USA | One World Solutions" },
      {
        name: "description",
        content:
          "USA's trusted expedited passport and consular expediting service. Fast passport renewals, OCI card registration, surrendered passport certificates & 24-hour emergency rush. Guaranteed error-free pre-audit.",
      },
      {
        name: "keywords",
        content:
          "expedited passport services usa, passport renewal expedited, 24 hour passport rush, oci card application usa, passport surrender certificate, emergency passport appointment chicago",
      },
      { property: "og:title", content: "Expedited Passport Services & Consular Concierge USA | One World Solutions" },
      {
        property: "og:description",
        content:
          "Get your passport renewed or OCI card processed quickly without government delays. Chicago headquarters with nationwide express courier service.",
      },
      { property: "og:url", content: "https://www.oneworldsolutionsusa.com" },
      { property: "og:image", content: "https://www.oneworldsolutionsusa.com/images/passport-hero-luxury.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.oneworldsolutionsusa.com" }],
  }),
  component: RootHomePage,
});

function RootHomePage() {
  const { isSoftware, isMarketing } = useVertical();

  // Subdomain routing for software and marketing
  if (isSoftware) return <WebDevelopmentView />;
  if (isMarketing) return <DigitalMarketingView />;

  // Primary Domain: 100% Dedicated Real USA Passport Agency
  return <PassportAgencyHome />;
}

const PASSPORT_SERVICES_GRID = [
  {
    id: "passport-renewal",
    title: "Passport Renewal",
    subtitle: "Adult 10-Year & Minor Passports",
    badge: "Most Common",
    badgeColor: "bg-blue-100 text-blue-800",
    image: "/images/service-passport-renewal.jpg",
    description: "Renew an expiring or expired passport. We pre-audit your forms and photos to ensure full consular compliance and avoid delays.",
    speed: "24 Hours to 7 Days",
    link: "/passport/$service",
    params: { service: "passport-renewal" },
    checklist: ["Original passport booklet", "2x2 Color passport photo", "Proof of legal US status", "Current US address proof"],
  },
  {
    id: "oci",
    title: "OCI Card Application",
    subtitle: "Overseas Citizenship of India",
    badge: "NRI Specialist",
    badgeColor: "bg-emerald-100 text-emerald-800",
    image: "/images/service-oci-application.jpg",
    description: "Complete filing for new OCI registration, adult renewals, and minor cards. Government portal filing and VFS document pre-audit.",
    speed: "Standard Consular Queue",
    link: "/passport/$service",
    params: { service: "oci" },
    checklist: ["Current US Passport booklet", "Naturalization Certificate", "Surrender Certificate", "Indian Origin Proof Documents"],
  },
  {
    id: "renunciation",
    title: "Passport Surrender & Renunciation",
    subtitle: "Mandatory Post-Naturalization",
    badge: "Mandatory Compliance",
    badgeColor: "bg-amber-100 text-amber-800",
    image: "/images/service-document-audit.jpg",
    description: "Surrender your former nationality passport after acquiring US citizenship. Avoid legal travel penalties and obtain official certificate.",
    speed: "7 – 10 Business Days",
    link: "/passport/$service",
    params: { service: "renunciation" },
    checklist: ["Original foreign passport", "Naturalization Certificate", "US Passport Bio copy", "Signed declaration form"],
  },
  {
    id: "emergency-certificate",
    title: "24-Hour Emergency Travel Pass",
    subtitle: "Urgent Same-Day Departures",
    badge: "Emergency Rush",
    badgeColor: "bg-rose-100 text-rose-800",
    image: "/images/service-emergency-rush.jpg",
    description: "One-way emergency travel document issued for travelers with lost or expired passports who have flights within 24 to 72 hours.",
    speed: "Same-Day / 24 Hours",
    link: "/passport/$service",
    params: { service: "emergency-certificate" },
    checklist: ["Urgent flight itinerary", "Government photo ID", "Emergency declaration form", "2 Recent passport photos"],
  },
  {
    id: "lost-damaged-passport",
    title: "Lost or Stolen Passport Replacement",
    subtitle: "Urgent Expedited Re-issuance",
    badge: "Urgent Replacement",
    badgeColor: "bg-orange-100 text-orange-800",
    image: "/images/passport-hero-luxury.jpg",
    description: "Step-by-step assistance with mandatory police reports, Annexure F affidavits, and priority replacement queue bypass.",
    speed: "2 – 5 Business Days",
    link: "/passport/$service",
    params: { service: "lost-damaged-passport" },
    checklist: ["Police report documentation", "Notarized affidavit Form F", "Birth certificate or photo ID", "Proof of US address"],
  },
  {
    id: "e-visa",
    title: "Global E-Visas & Entry Permits",
    subtitle: "100% Digital Travel Clearance",
    badge: "Fast Delivery",
    badgeColor: "bg-indigo-100 text-indigo-800",
    image: "/images/service-emergency-rush.jpg",
    description: "Fast-track electronic visas for international business and vacations (UK ETA, Brazil, Kenya, Vietnam, China, and more).",
    speed: "24 – 48 Hours",
    link: "/passport/$service",
    params: { service: "e-visa" },
    checklist: ["Passport scan (6 mo valid)", "Digital photo file", "Travel flight itinerary", "Accommodation confirmation"],
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Average Turnaround Time",
    diy: "8 to 12 weeks with standard postal delays",
    ows: "24 Hours to 7 Days with dedicated rush options",
  },
  {
    feature: "Document & Photo Pre-Audit",
    diy: "None. Many applications delayed due to minor photo or form discrepancies",
    ows: "Pre-screened by consular document specialists before submission",
  },
  {
    feature: "Government Portal Form Preparation",
    diy: "You must navigate complex, buggy government portals alone",
    ows: "We prepare all online forms & generate your clean package",
  },
  {
    feature: "Live Human Phone Support",
    diy: "Busy automated government hotlines with 2+ hour holds",
    ows: "Direct phone line to your assigned Chicago specialist",
  },
  {
    feature: "Correction & Filing Support",
    diy: "Application returned by courier, fees non-refundable",
    ows: "Comprehensive compliance review — guided adjustments without extra service fees",
  },
];

function PassportAgencyHome() {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");

  return (
    <main className="bg-[#F5F9FF]/60 min-h-screen text-[#101C35] font-sans">
      
      {/* Hero Section: Minimalist Luxury Corporate Blue Layout starting from top edge behind floating navbar */}
      <section className="relative overflow-hidden bg-[#F5F9FF] border-b border-slate-200/80 pt-22 sm:pt-26 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-8">
        
        {/* Generated Corporate Luxury Background with Right-Aligned Artwork & Soft Left Fade */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/images/hero-corporate-luxury.jpg"
            alt="One World Solutions Expedited U.S. Passport & Consular Services"
            className="w-full h-full object-cover object-right-top lg:object-right"
          />
          {/* Subtle gradient blending into the left content area */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F9FF] via-[#F5F9FF]/88 via-38% to-transparent lg:w-[58%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F9FF] via-transparent to-[#F5F9FF]/20 lg:hidden" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            
            {/* Left Content Area — Occupies ~54% of Desktop Width */}
            <div className="w-full lg:max-w-[54%] space-y-5">
              
              {/* Trust Badge Bar */}
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFF] text-[11px] font-semibold text-[#101C35] shadow-2xs backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2463EB] shrink-0" />
                <span>Independent U.S. Passport &amp; Consular Service</span>
                <span className="text-[#DCEBFF]">•</span>
                <span className="text-slate-600 font-normal">Chicago Desk</span>
              </div>

              {/* Refined Proportional Headline */}
              <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#101C35] tracking-tight leading-tight">
                Expedited U.S. Passport &amp; Consular Services.{" "}
                <span className="text-lg sm:text-xl lg:text-[1.5rem] font-semibold text-[#2463EB] block mt-1.5 leading-snug">
                  Your Documents. Prepared Right. Without the Hassle.
                </span>
              </h1>

              {/* Proportional Smaller Description */}
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-xl">
                From passport renewals and OCI applications to emergency travel documentation, our specialists help prepare, review and coordinate your paperwork with care and precision.
              </p>

              {/* Primary and Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Button
                  size="sm"
                  onClick={() => setWizardOpen(true)}
                  className="h-10 sm:h-11 px-6 rounded-full bg-[#2463EB] hover:bg-blue-700 text-white font-medium text-xs sm:text-sm shadow-md shadow-[#2463EB]/20 transition-all cursor-pointer"
                >
                  Start Passport Intake <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Button>

                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="h-10 sm:h-11 px-5 rounded-full border-slate-300 bg-white/95 hover:bg-white text-slate-700 font-medium text-xs sm:text-sm shadow-2xs transition-all cursor-pointer"
                >
                  <Link to="/book">
                    <CalendarCheck className="h-4 w-4 mr-1.5 text-[#2463EB]" /> Book a Consultation
                  </Link>
                </Button>
              </div>

              {/* Key Trust Indicators Below CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs font-medium text-slate-700 border-t border-slate-200/90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>24-Hour Emergency Rush</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>27-Point Pre-Audit Check</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Insured FedEx Overnight</span>
                </div>
              </div>

              {/* Dedicated File Tracking Card Below Main CTA */}
              <div className="pt-2 max-w-md">
                <div className="p-3 bg-white/95 backdrop-blur-xs rounded-xl border border-slate-200/90 shadow-xs space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Client File Reference Tracking:
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="Enter Reference (e.g. OWS-88231)"
                      className="flex-1 h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2463EB]"
                    />
                    <Button asChild size="sm" className="h-9 px-4 bg-[#101C35] hover:bg-slate-800 text-white font-semibold text-xs rounded-lg shrink-0">
                      <Link to="/track" search={{ reference: trackingNumber }}>
                        Track Status
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Clean Visual Space allowing background artwork to breathe, with Compact Floating Hotline */}
            <div className="w-full lg:w-[42%] flex flex-col items-end justify-center pt-6 lg:pt-0">
              
              {/* Compact White Floating Emergency Hotline Card */}
              <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-lg w-full max-w-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-rose-50 text-rose-600 grid place-items-center shrink-0">
                      <Zap className="h-4.5 w-4.5 fill-rose-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Emergency Travel Hotline</p>
                      <p className="text-[11px] text-slate-500">Departures within 24 to 72 hours</p>
                    </div>
                  </div>

                  <a
                    href={`tel:${OFFICE_LOCATION.phone}`}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs shadow-xs transition-colors flex items-center gap-1 shrink-0"
                  >
                    <Phone className="h-3 w-3" /> Call
                  </a>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#2463EB]" /> Mon–Fri 8:30 AM – 5:00 PM CST
                  </span>
                  <a href={`tel:${OFFICE_LOCATION.phone}`} className="font-bold text-[#2463EB] hover:underline">
                    {OFFICE_LOCATION.phone}
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Main Section: 6 Clear Passport & Consular Offerings with Photos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="outline" className="text-xs font-semibold text-blue-700 border-blue-200 bg-blue-50/50">
            OUR PASSPORT SERVICES
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Choose What You Need Done
          </h2>
          <p className="text-sm text-slate-600">
            Select a service below for clear document checklists, processing speeds, and straightforward online intake.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PASSPORT_SERVICES_GRID.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-400 transition-all flex flex-col justify-between group"
            >
              {/* Photo Thumbnail */}
              <div className="relative h-44 overflow-hidden border-b border-slate-100">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full shadow-2xs ${svc.badgeColor}`}>
                    {svc.badge}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-medium px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="h-3 w-3 text-blue-400" /> {svc.speed}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs font-medium text-blue-600">{svc.subtitle}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {svc.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-1.5">Checklist preview:</p>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {svc.checklist.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3">
                  <Button
                    asChild
                    className="w-full h-10 bg-slate-900 hover:bg-blue-600 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    <Link to={svc.link} params={svc.params}>
                      View Requirements &amp; Start <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works: 3 Simple, Clear Steps */}
      <section className="bg-white border-y border-slate-200 py-14 sm:py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="outline" className="text-xs font-semibold text-blue-700 border-blue-200 bg-blue-50/50">
              SIMPLE 3-STEP PROCESS
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              How Our Expediting Service Works
            </h2>
            <p className="text-sm text-slate-600">
              We make passport paperwork completely hassle-free from start to finish.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            
            {/* Step 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2.5">
              <div className="h-8 w-8 rounded-lg bg-blue-600 text-white font-bold text-sm grid place-items-center">
                1
              </div>
              <h3 className="text-sm font-bold text-slate-900">Fill Out Easy Online Intake</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Complete our guided 5-minute online questionnaire from your phone or computer. No confusing embassy government websites to navigate.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2.5">
              <div className="h-8 w-8 rounded-lg bg-blue-600 text-white font-bold text-sm grid place-items-center">
                2
              </div>
              <h3 className="text-sm font-bold text-slate-900">Pre-Audit &amp; Express Shipping</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Our licensed consular specialists check your photos, dates, and annexures to prevent common filing errors before mailing with an insured FedEx label.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2.5">
              <div className="h-8 w-8 rounded-lg bg-blue-600 text-white font-bold text-sm grid place-items-center">
                3
              </div>
              <h3 className="text-sm font-bold text-slate-900">Fast Delivery To Your Doorstep</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Follow your application in real time with our tracking portal. Your official passport is returned securely to your home address via insured FedEx.
              </p>
            </div>

          </div>

          <div className="text-center pt-2">
            <Button
              size="lg"
              onClick={() => setWizardOpen(true)}
              className="h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg cursor-pointer shadow-xs"
            >
              Start Your Application Online <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>

        </div>
      </section>

      {/* Pre-Audit Inspection Safeguard with Real Editorial Photo */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs grid lg:grid-cols-[1.1fr_0.9fr] items-center">
          
          <div className="p-6 sm:p-10 space-y-5">
            <div className="flex items-center gap-2 text-blue-700 font-semibold text-xs">
              <ShieldCheck className="h-4 w-4" /> 27-POINT CONSULAR PRE-AUDIT
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Over 40% of Self-Filed Passports Get Delayed
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Consulates enforce strict, zero-tolerance rules. A shadow behind your ears in the photo, a mismatched middle name on your green card, or an unnotarized annexure will get your application rejected and sent back after weeks of waiting.
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">2x2 Biometric Photo Inspection:</span> Verified with official State Dept criteria to ensure zero glare and precise dimensions.
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Name &amp; Status Cross-Check:</span> Every letter verified across foreign passports, naturalization papers, and legal US status.
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Notary &amp; Annexure Certification:</span> We supply compliant, pre-formatted declarations ready for signing.
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button asChild className="h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs">
                <Link to="/passport/$service" params={{ service: "passport-renewal" }}>
                  Learn More About Pre-Audit <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="h-full min-h-[300px] relative border-t lg:border-t-0 lg:border-l border-slate-100">
            <img
              src="/images/service-document-audit.jpg"
              alt="Consular Document Pre-Audit and Verification Inspection"
              className="w-full h-full object-cover object-center"
            />
          </div>

        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-14 space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">Self-Filing vs. One World Solutions Concierge</h3>
          <p className="text-xs sm:text-sm text-slate-600">See the difference our dedicated Chicago expediting concierge makes for your trip:</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-900 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">Standard Requirement</th>
                  <th className="py-3 px-4 font-semibold text-rose-700">Filing Alone (Post Office / Embassy)</th>
                  <th className="py-3 px-4 font-semibold text-blue-700 bg-blue-50/50">One World Solutions Concierge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-semibold text-slate-900">{row.feature}</td>
                    <td className="py-3 px-4 text-slate-600">{row.diy}</td>
                    <td className="py-3 px-4 font-medium text-blue-900 bg-blue-50/30">{row.ows}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Official Consultancy Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <TrustBanner />
      </div>

      {/* Direct Embedded Universal Passport Intake Form */}
      <section id="intake" className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
        <UniversalServiceIntakeForm category="passport" />
      </section>

      {/* Real Frequently Asked Questions */}
      <section className="bg-white border-t border-slate-200 py-16 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <FaqSection />
        </div>
      </section>

      {/* Direct Assistance Callout */}
      <section className="bg-slate-900 text-white py-12 px-4 sm:px-8 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Have Questions About Your Passport or OCI Filing?</h2>
        <p className="text-sm text-slate-300 max-w-xl mx-auto font-normal">
          Our Chicago consular team is available today. Call our direct desk or schedule a free phone review.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href={`tel:${OFFICE_LOCATION.phone}`}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs"
          >
            <Phone className="h-3.5 w-3.5" /> Call {OFFICE_LOCATION.phone}
          </a>
          <Button asChild variant="outline" className="h-10 px-5 rounded-lg border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-semibold">
            <Link to="/book">
              <CalendarCheck className="h-3.5 w-3.5 mr-1.5 text-blue-400" /> Book Phone Call
            </Link>
          </Button>
        </div>
      </section>

      {/* Modal */}
      <ServiceIntakeWizardModal open={wizardOpen} onOpenChange={setWizardOpen} defaultCategory="passport" />
    </main>
  );
}
