import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Clock,
  FileCheck,
  Headphones,
  Lock,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { ServiceIntakeForm } from "@/components/site/ServiceIntakeForm";
import { TrustBanner } from "@/components/site/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OFFICE_LOCATION, PASSPORT_SERVICES } from "@/data/mock-data";

const SERVICE_HERO_DATA: Record<
  string,
  {
    image: string;
    badge: string;
    speedEstimate: string;
    highlights: string[];
  }
> = {
  "passport-renewal": {
    image: "/images/service-passport-renewal.jpg",
    badge: "Most Popular Renewal Service",
    speedEstimate: "24 Hours to 7 Business Days",
    highlights: [
      "Full Government Form DS-82 / DS-11 preparation",
      "2x2 Biometric photo compliance audit",
      "Prepaid insured FedEx return shipping label",
      "Comprehensive consular pre-screening review",
    ],
  },
  oci: {
    image: "/images/service-oci-application.jpg",
    badge: "Specialized Consular Practice",
    speedEstimate: "Standard Consular Processing Queue",
    highlights: [
      "Government portal online registration assistance",
      "VFS / Embassy document matching & upload pre-check",
      "Indian origin & naturalization paper verification",
      "Family & minor dependent filing guidance",
    ],
  },
  renunciation: {
    image: "/images/service-document-audit.jpg",
    badge: "Mandatory Post-Naturalization",
    speedEstimate: "7 – 10 Business Days",
    highlights: [
      "Surrender certificate application preparation",
      "Legal compliance checks to avoid travel fines",
      "Deemed surrender & penalty calculation assistance",
      "Original booklet return tracking with signature",
    ],
  },
  "emergency-certificate": {
    image: "/images/service-emergency-rush.jpg",
    badge: "Emergency Priority Rush",
    speedEstimate: "Same-Day to 24 Hours",
    highlights: [
      "Direct expedited queue placement for flights within 72 hrs",
      "Urgent one-way travel document consular package",
      "Direct line to your assigned Chicago intake manager",
      "Weekend & after-hours emergency review available",
    ],
  },
  "lost-damaged-passport": {
    image: "/images/service-emergency-rush.jpg",
    badge: "Urgent Replacement Intake",
    speedEstimate: "2 to 5 Business Days",
    highlights: [
      "Police report & Annexure F affidavit preparation",
      "Identity verification & replacement submission guidance",
      "Rapid turnaround coordination with agency courier",
      "Real-time SMS & email status updates",
    ],
  },
  "e-visa": {
    image: "/images/passport-hero-luxury.jpg",
    badge: "Global Travel Clearance",
    speedEstimate: "24 to 48 Hours",
    highlights: [
      "Electronic tourist & business visa applications",
      "Compliant digital photo & passport scan resizing",
      "Direct embassy fee processing & verification",
      "Fast email delivery of official government entry permit",
    ],
  },
};

export const Route = createFileRoute("/passport/$service")({
  loader: ({ params }) => {
    const service = PASSPORT_SERVICES.find((s) => s.slug === params.service);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const { service } = loaderData;
    const url = `https://www.oneworldsolutionsusa.com/passport/${service.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "GovernmentService",
      "name": service.title,
      "description": service.description,
      "provider": {
        "@type": "Organization",
        "name": "One World Solutions",
        "url": "https://www.oneworldsolutionsusa.com",
        "telephone": "+1-773-974-5045",
      },
      "areaServed": "US",
      "serviceType": "Expedited Passport & Consular Services",
    };

    return {
      meta: [
        { title: `${service.title} — Expedited Passport & Consular Desk | One World Solutions` },
        { name: "description", content: `${service.description} Pre-audited by Chicago consular specialists with meticulous document review prior to filing.` },
        { property: "og:title", content: `${service.title} — One World Solutions` },
        { property: "og:description", content: service.description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(serviceSchema),
        },
      ],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const meta = SERVICE_HERO_DATA[service.slug] ?? {
    image: "/images/passport-hero-luxury.jpg",
    badge: "Official Passport Concierge",
    speedEstimate: "24 Hours to 5 Business Days",
    highlights: [
      "Double-verified consular form preparation",
      "Biometric photo pre-audit check",
      "Dedicated Chicago intake specialist",
      "Insured delivery & real-time tracking",
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50/70 pt-20 sm:pt-28 pb-16">
      
      {/* Top Breadcrumb & Quick Hotline */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" /> Return to Passport Services Home
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-slate-500 hidden sm:inline">Have urgent questions?</span>
          <a
            href={`tel:${OFFICE_LOCATION.phone}`}
            className="inline-flex items-center gap-1 font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 hover:bg-blue-100 transition-colors"
          >
            <Phone className="h-3 w-3" /> Call Specialist: {OFFICE_LOCATION.phone}
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Executive Hero Presentation Card */}
        <section className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid lg:grid-cols-[1.15fr_0.85fr]">
          
          <div className="p-6 sm:p-10 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="text-xs font-bold text-blue-700 border-blue-300 bg-blue-50/50">
                  {meta.badge}
                </Badge>
                {service.urgent && (
                  <Badge variant="destructive" className="text-xs font-bold gap-1 shadow-xs">
                    <AlertTriangle className="h-3 w-3" /> Emergency Priority
                  </Badge>
                )}
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  <Clock className="h-3.5 w-3.5 text-blue-600" /> {meta.speedEstimate}
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                {service.title}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-normal">
                {service.description}
              </p>

              {/* Service Highlights */}
              <div className="pt-2 space-y-2 border-t border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Included in our concierge package:
                </p>
                <div className="grid sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                  {meta.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Guarantees Strip */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1.5 text-slate-700">
                <ShieldCheck className="h-4 w-4 text-blue-600" /> Thoroughly Pre-Audited
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <Lock className="h-4 w-4 text-blue-600" /> AES-256 Encrypted
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <Headphones className="h-4 w-4 text-blue-600" /> Chicago Specialists
              </span>
            </div>
          </div>

          {/* Right Column: High-Res Editorial Photography */}
          <div className="relative min-h-[280px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-slate-200">
            <img
              src={meta.image}
              alt={service.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs font-semibold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-0.5 rounded-full w-max mb-1">
                ONE WORLD SOLUTIONS DESK
              </span>
              <p className="text-xs text-slate-200 font-medium">
                Official document preparation and expedited intake desk.
              </p>
            </div>
          </div>

        </section>

        {/* Required Documents Checklist Preview */}
        {service.checklist && service.checklist.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5 text-blue-600" />
                  <h2 className="text-lg font-black text-slate-900">Required Documents Checklist</h2>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Have these items handy. Don't worry if you don't have everything now — submit what you have, and your assigned specialist will help you gather the rest.
                </p>
              </div>
              <Badge variant="secondary" className="text-xs font-bold text-slate-700">
                {service.checklist.length} Standard Requirements
              </Badge>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {service.checklist.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70"
                >
                  <div className="h-5 w-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                    {index + 1}
                  </div>
                  <span className="text-slate-700 font-medium leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Mandatory Official Consultancy Disclaimer */}
        <TrustBanner />

        {/* Step-by-Step Intake Form */}
        <section className="space-y-4">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h2 className="text-2xl font-black text-slate-900">Begin Your {service.title}</h2>
            <p className="text-xs text-slate-500 font-medium">
              Fill out the preliminary intake below. You will receive an instant confirmation reference and an assigned Chicago specialist.
            </p>
          </div>

          <ServiceIntakeForm service={service} />
        </section>

      </div>
    </main>
  );
}
