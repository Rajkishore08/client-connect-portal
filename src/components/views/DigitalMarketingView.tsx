import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Megaphone,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

import { TrustBanner } from "@/components/site/SiteFooter";
import { StepsBanner } from "@/components/site/StepsBanner";
import { UniversalServiceIntakeForm } from "@/components/site/UniversalServiceIntakeForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useVertical } from "@/lib/subdomain-context";

const MARKETING_OFFERINGS = [
  {
    id: "google-meta-ppc",
    icon: Target,
    title: "Google Ads & High-Intent PPC",
    subtitle: "Immediate Qualified Lead Acquisition",
    desc: "Target high-intent searchers at the exact moment they need your service. Granular negative keyword audits, localized radius targeting, and strict ad budget pacing to prevent wasted spend.",
    tag: "High Intent",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    deliverables: [
      "Custom keyword intent mapping & negative list",
      "Compelling, high-CTR copy & ad extension setup",
      "Conversion tracking & call recording analytics",
      "Bid optimization & weekly ROAS pacing",
    ],
  },
  {
    id: "seo-authority",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    subtitle: "Sustainable Organic Market Dominance",
    desc: "Comprehensive technical SEO audits, site speed optimization, schema structured data, and high-quality editorial content designed to rank your business at the top of organic search results.",
    tag: "Organic Growth",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    deliverables: [
      "Technical crawl & Core Web Vitals audit",
      "On-page metadata & semantic heading structuring",
      "Local Google Business Profile optimization",
      "High-authority topical content architecture",
    ],
  },
  {
    id: "cro-funnels",
    icon: TrendingUp,
    title: "Conversion Rate Optimization (CRO)",
    subtitle: "Turn Existing Visitors Into Revenue",
    desc: "Double your lead volume without spending more on traffic. We deploy behavioral heatmaps, user journey recordings, and friction-free intake forms that maximize visitor-to-client conversion.",
    tag: "Conversion Lift",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    deliverables: [
      "Behavioral session recording & drop-off analysis",
      "High-converting intake form & modal design",
      "Page speed optimization & responsive testing",
      "A/B testing framework & conversion telemetry",
    ],
  },
  {
    id: "social-branding",
    icon: Megaphone,
    title: "Multi-Channel Growth & Funnels",
    subtitle: "Omnichannel Brand Authority",
    desc: "Retargeting campaigns across LinkedIn, Meta, and YouTube to nurture prospective clients who visited your site, building lasting brand trust and repeat business inquiries.",
    tag: "Omnichannel",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    deliverables: [
      "Multi-platform pixel & audience setup",
      "Custom branded visual creative assets",
      "Dynamic retargeting funnel sequences",
      "Cross-channel attribution reporting",
    ],
  },
];

const GROWTH_ROADMAP = [
  {
    phase: "01",
    title: "Audit & Opportunity Mapping",
    desc: "We analyze your past ad spend, competitor search rankings, and website conversion bottlenecks to identify high-leverage growth avenues.",
  },
  {
    phase: "02",
    title: "Campaign & Funnel Architecture",
    desc: "Our strategists build tailored keyword groups, high-converting landing pages, and automated lead tracking before publishing live campaigns.",
  },
  {
    phase: "03",
    title: "Launch & Weekly Telemetry",
    desc: "Campaigns go live with daily negative keyword filtering, bid adjustments, and transparent performance telemetry delivered to your inbox.",
  },
  {
    phase: "04",
    title: "Scale & Revenue Optimization",
    desc: "We double down on top-performing campaigns, eliminate underperforming channels, and scale your customer acquisition profitably.",
  },
];

export function DigitalMarketingView() {
  const { isMarketing, getDomainUrl } = useVertical();

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 pt-24 sm:pt-32 pb-16 sm:px-8">
      {/* Subdomain Notice when on Main Domain */}
      {!isMarketing && (
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
          <div className="text-xs">
            <span className="font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded mr-2">
              Dedicated Subdomain
            </span>
            <span className="font-medium">This division is partitioned to its own dedicated address:</span>{" "}
            <code className="font-mono text-blue-700 font-bold">marketing.oneworldsolutionsusa.com</code>
          </div>
          <a
            href={getDomainUrl("marketing")}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition-colors shrink-0"
          >
            Switch to Marketing Portal <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Hero Section: Light Luxury Corporate Blue */}
      <section className="relative overflow-hidden rounded-3xl bg-[#F8FAFC] p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-sm">
        {/* Generated Luxury Corporate Growth Background with Right-Aligned Artwork & Soft Left Fade */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/images/marketing-hero-luxury.jpg"
            alt="One World Marketing Performance Growth & Analytics Telemetry"
            className="w-full h-full object-cover object-right lg:object-[85%_center]"
          />
          {/* Subtle gradient blending into the left content area */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/95 via-45% to-transparent lg:w-[65%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC] via-transparent to-[#F8FAFC]/40 lg:hidden" />
        </div>

        <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Hero Copy */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[11px] font-semibold text-rose-700 uppercase tracking-wide">
                ONE WORLD MARKETING • PERFORMANCE PPC &amp; SEO
              </span>
              <span className="text-xs font-normal text-slate-500 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-rose-600" /> Chicago Growth Desk
              </span>
            </div>

            <h1 className="text-2xl sm:text-3.5xl lg:text-[2.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.2]">
              Data-Driven Digital Marketing &amp; Performance PPC.{" "}
              <span className="text-rose-600 block mt-1 font-bold">
                Predictable Customer Acquisition. Measurable ROI.
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-normal max-w-xl">
              We architect targeted Google Search &amp; Shopping Ads, high-intent technical SEO, and conversion-optimized funnels designed to acquire qualified customers predictably without wasted ad spend.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                size="sm"
                className="h-10 sm:h-11 px-5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs sm:text-sm shadow-md shadow-rose-600/15 cursor-pointer transition-all"
              >
                <a href="#marketing-intake">
                  Request Free Marketing Audit <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </a>
              </Button>

              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-10 sm:h-11 px-4 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm shadow-2xs transition-all cursor-pointer"
              >
                <Link to="/book">
                  <CalendarCheck className="h-3.5 w-3.5 mr-1 text-rose-600" /> Book Strategy Call
                </Link>
              </Button>
            </div>

            {/* Genuine Performance Safeguards */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Transparent Weekly &amp; Monthly Reporting
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Direct Access to Chicago Strategists
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                Zero Long-Term Lock-in Contracts
              </span>
            </div>
          </div>

          {/* Right Floating Quick Growth Telemetry Card */}
          <div className="lg:col-span-5 relative w-full rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Performance Growth Stack
                </span>
              </div>
              <span className="text-[11px] font-medium bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full">
                Active Telemetry
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-rose-100 text-rose-600 shrink-0 mt-0.5">
                  <Target className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">High-Intent Google Ads</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Exact-match phrase groups, negative keyword sculpting, zero budget leaks
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-600 shrink-0 mt-0.5">
                  <Search className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Technical SEO &amp; Local Maps</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Core Web Vitals compliance, Schema markup, high-intent keyword authority
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600 shrink-0 mt-0.5">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Conversion Funnels &amp; CRO</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Frictionless multi-step lead forms, speed optimization, call tracking
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-100 text-amber-700 shrink-0 mt-0.5">
                  <BarChart3 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">First-Party Lead Attribution</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Custom Looker dashboards and direct CRM sync without third-party data loss
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Sprint Cycles: Bi-Weekly</span>
              <span className="font-semibold text-rose-600">Month-to-Month Agreements</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Marketing Offerings Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="outline" className="text-xs font-semibold text-rose-700 border-rose-200 bg-rose-50/50">
            GROWTH SERVICES
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Growth Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Engineered to attract qualified buyers, minimize acquisition cost, and accelerate revenue growth.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {MARKETING_OFFERINGS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-rose-400 transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="h-10 w-10 rounded-xl bg-rose-50 text-rose-600 grid place-items-center shadow-2xs group-hover:bg-rose-600 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge variant="outline" className={`text-xs font-semibold ${item.badgeColor}`}>
                      {item.tag}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-rose-600 mt-0.5">{item.subtitle}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Included Deliverables:
                    </p>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {item.deliverables.map((d, dIdx) => (
                        <li key={dIdx} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#marketing-intake"
                    className="inline-flex items-center justify-between w-full h-10 px-4 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-xs font-semibold text-slate-800 hover:text-rose-700 transition-all"
                  >
                    <span>Request Custom Growth Scope</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Growth Process Roadmap */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="outline" className="text-xs font-semibold text-rose-700 border-rose-200 bg-rose-50/50">
            OUR PROVEN METHODOLOGY
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How We Engineer Your Growth
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            A systematic, data-backed approach to turning advertising spend into predictable profit.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GROWTH_ROADMAP.map((step) => (
            <div key={step.phase} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <div className="h-8 w-8 rounded-lg bg-rose-600 text-white font-bold text-xs grid place-items-center">
                {step.phase}
              </div>
              <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <StepsBanner compact />

      {/* Interactive Digital Marketing Intake Form Section */}
      <section id="marketing-intake" className="scroll-mt-24 space-y-4">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900">Request Your Marketing Growth Proposal</h2>
          <p className="text-xs text-slate-500 font-medium">
            Fill out the preliminary questionnaire below. We will analyze your website and prepare a tailored strategy proposal.
          </p>
        </div>
        <UniversalServiceIntakeForm category="digital-marketing" />
      </section>

      <TrustBanner />
    </main>
  );
}

