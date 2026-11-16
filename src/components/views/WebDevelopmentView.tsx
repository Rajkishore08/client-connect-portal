import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Database,
  HardDrive,
  HelpCircle,
  Plane,
  Stethoscope,
  Truck,
} from "lucide-react";

import {
  InteractiveCapabilitiesGallery,
  type CapabilityItem,
} from "@/components/site/InteractiveCapabilitiesGallery";
import { TrustBanner } from "@/components/site/SiteFooter";
import { UniversalServiceIntakeForm } from "@/components/site/UniversalServiceIntakeForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useVertical } from "@/lib/subdomain-context";

import { EngineeringGuarantees } from "@/components/web-dev/EngineeringGuarantees";
import { EngineeringStandards } from "@/components/web-dev/EngineeringStandards";
import { EngagementModels } from "@/components/web-dev/EngagementModels";
import { TechStackMatrix } from "@/components/web-dev/TechStackMatrix";
import { WebDevCoreBenefits } from "@/components/web-dev/WebDevCoreBenefits";
import { WebDevHero } from "@/components/web-dev/WebDevHero";
import { WebDevOfferings } from "@/components/web-dev/WebDevOfferings";
import { WebDevProcessRoadmap } from "@/components/web-dev/WebDevProcessRoadmap";

const WEB_CAPABILITIES: CapabilityItem[] = [
  {
    id: "01",
    title: "Website Designing (UI/UX)",
    subtitle: "Stunning & Brand-Aligned Interfaces",
    description:
      "Stunning, intuitive, and brand-aligned website interfaces that captivate users. We combine visual excellence with user experience principles to create memorable digital journeys.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200",
    link: "#intake-form",
    tag: "UI/UX Design",
    deliverables: [
      "Figma design system & interactive prototype",
      "Responsive layout for mobile, tablet & desktop",
      "Custom typography & color palette tokens",
      "Micro-animations & interactive component states",
      "Conversion-focused landing page layouts",
      "Asset export & developer handover package",
    ],
    processSteps: [
      { step: "Phase 1", title: "Brand & Audience Discovery", desc: "Define target audience persona, design preferences, and competitive positioning." },
      { step: "Phase 2", title: "Wireframing & UX Architecture", desc: "Build low-fidelity site structure, content hierarchy, and navigation flow." },
      { step: "Phase 3", title: "High-Fidelity Visual Design", desc: "Craft pixel-perfect UI screens with brand styling and micro-interactions." },
      { step: "Phase 4", title: "Client Review & Design Handover", desc: "Interactive prototype walk-through and developer design system export." },
    ],
  },
  {
    id: "02",
    title: "Web Applications",
    subtitle: "Scalable Full-Stack SaaS Platforms",
    description:
      "High-performance full-stack web applications built with Next.js, React, Node, and real-time database architecture designed for rapid growth.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200",
    link: "#intake-form",
    deliverables: [
      "Next.js / React full-stack application",
      "Role-based authentication & user permissions",
      "PostgreSQL / Supabase database integration",
      "RESTful API & GraphQL webhooks",
      "Real-time data synchronization & dashboards",
      "Automated Vercel / AWS cloud deployment",
    ],
    processSteps: [
      { step: "Phase 1", title: "Scope & Schema Architecture", desc: "Define database schemas, API endpoints, and system architecture." },
      { step: "Phase 2", title: "Frontend & Backend Development", desc: "Sprint development of UI components, server functions, and state management." },
      { step: "Phase 3", title: "Security & QA Testing", desc: "Penetration audit, load testing, and edge-case verification." },
      { step: "Phase 4", title: "Production Staging & Launch", desc: "CI/CD automated pipeline setup and production release." },
    ],
  },
  {
    id: "03",
    title: "AI Agents & Systems",
    subtitle: "Autonomous LLM Workflows",
    description:
      "Custom AI agents, RAG document search engines, and multi-agent orchestrations that automate complex business processes and client intake.",
    image: "/ai_agent_futuristic.png",
    link: "/agentic-ai-platform",
    tag: "AI & ML",
  },
  {
    id: "04",
    title: "Custom Software Dev",
    subtitle: "Enterprise ERP & Portal Systems",
    description:
      "Bespoke internal portals, client intake dashboards, payment gateway integrations, and cloud infrastructure engineered for zero downtime.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200",
    link: "#intake-form",
    deliverables: [
      "Custom enterprise admin portal & CRM",
      "Stripe & payment gateway integration",
      "Automated invoice & document generation",
      "Audit logging & compliance security",
      "Role-based access control (RBAC)",
      "Multi-tenant database tenancy setup",
    ],
    processSteps: [
      { step: "Phase 1", title: "Workflow Audit & Requirements", desc: "Map existing back-office operations and bottleneck automation requirements." },
      { step: "Phase 2", title: "Custom Module Architecture", desc: "Design data pipelines, payment triggers, and user access levels." },
      { step: "Phase 3", title: "Enterprise Build & Integration", desc: "Engineer custom internal tools with real-time analytics." },
      { step: "Phase 4", title: "Staff Training & Cloud Launch", desc: "Onboard operational staff and launch dedicated tenant instance." },
    ],
  },
  {
    id: "05",
    title: "Mobile Applications",
    subtitle: "iOS & Android Cross-Platform",
    description:
      "Native and cross-platform mobile apps for iOS and Android delivering fluid 60fps animations, offline capabilities, and secure push notifications.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200",
    link: "/whatsapp-automation-tool",
    tag: "Workflow Automation",
  },
];

const INDUSTRIES = [
  { name: "Healthcare & MedTech", icon: Stethoscope, count: "24+ Portals Built" },
  { name: "Logistics & Fleet", icon: Truck, count: "18+ SaaS Platforms" },
  { name: "Public Sector & Defense", icon: Building2, count: "12+ Government Sites" },
  { name: "Consular & Immigration", icon: Plane, count: "40+ Intake Portals" },
  { name: "Data Analytics & ML", icon: Database, count: "15+ AI Dashboards" },
  { name: "FinTech & Banking", icon: HardDrive, count: "10+ Payment Apps" },
];

const FAQS = [
  {
    q: "Are custom web applications scalable for enterprise workloads?",
    a: "Yes! Our web applications are built on modern cloud-native architectures (Next.js, Node, PostgreSQL, serverless edge networks) designed to auto-scale from thousands to millions of concurrent active users without performance degradation.",
  },
  {
    q: "What is the difference between a standard website and a web application?",
    a: "A standard website is primarily informational. A web application is an interactive software platform (like a portal, SaaS tool, or intake dashboard) where users log in, manage data, execute transactions, and trigger real-time backend workflows.",
  },
  {
    q: "What is the fee policy for acquiring complete source code & master IP?",
    a: "Standard development packages include fully managed cloud hosting, automated deployments, and software access. Clients requiring complete source code transfer, repository ownership, and master commercial IP buyout can add source code acquisition at 2x (double) the project base estimate.",
  },
  {
    q: "How long does it take to develop a custom web application?",
    a: "Typical development timelines range from 3 to 6 weeks for MVP web applications and 8 to 12 weeks for complex enterprise SaaS platforms, depending on feature scope.",
  },
];

export function WebDevelopmentView() {
  const { isSoftware, getDomainUrl } = useVertical();

  return (
    <div className="bg-[#000000] text-white min-h-screen relative overflow-hidden font-sans">
      {/* 1. Full-Bleed 100dvh Video Hero Section */}
      <WebDevHero />

      <main className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 relative z-10">
        {!isSoftware && (
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-purple-200 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
            <div className="text-xs">
              <span className="font-extrabold uppercase tracking-wider text-purple-300 bg-purple-900/60 px-2 py-0.5 rounded mr-2 border border-purple-500/30">
                Dedicated Portal
              </span>
              <span className="font-bold">This division lives at its own dedicated domain:</span>{" "}
              <code className="font-mono text-purple-300 font-bold">software.oneworldsolutionsusa.com</code>
            </div>
            <a
              href={getDomainUrl("software")}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-black font-extrabold text-xs shadow-md hover:bg-slate-200 transition-colors shrink-0"
            >
              Go to Software Portal <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* 2. Core Fact / Benefit Cards */}
        <WebDevCoreBenefits />

        {/* 3. Interactive Capabilities Gallery */}
        <InteractiveCapabilitiesGallery
          items={WEB_CAPABILITIES}
          badgeText="SOFTWARE &amp; UI/UX EXCELLENCE"
          mainHeading="Core Engineering Capabilities"
          mainSubheading="Explore our custom web applications, SaaS platforms, and UI/UX design systems engineered for scale."
        />

        {/* 4. Featured Software Solutions Grid */}
        <div id="offerings" className="grid gap-6 lg:grid-cols-2 scroll-mt-24">
          {/* Agentic AI Platform Banner */}
          <div className="rounded-3xl bg-[#0d0d10]/90 text-white p-7 border border-white/10 shadow-2xl flex flex-col justify-between space-y-5 hover:border-purple-500/40 transition-colors backdrop-blur-xl">
            <div className="space-y-2.5">
              <Badge variant="outline" className="text-xs font-semibold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3 py-0.5 uppercase">
                AUTONOMOUS AI PLATFORM
              </Badge>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Agentic AI Platform — Autonomous AI Agents
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Deploy autonomous AI agents that plan, reason, execute multi-step workflows, and deliver measurable results. Model-agnostic, SOC 2 certified, live in 60 minutes.
              </p>
            </div>
            <Link
              to="/agentic-ai-platform"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-slate-200 font-semibold text-xs shadow-lg transition-all w-full sm:w-auto"
            >
              Explore Agentic AI Platform <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* WhatsApp Automation Tool Banner */}
          <div className="rounded-3xl bg-[#0d0d10]/90 text-white p-7 border border-white/10 shadow-2xl flex flex-col justify-between space-y-5 hover:border-purple-500/40 transition-colors backdrop-blur-xl">
            <div className="space-y-2.5">
              <Badge variant="outline" className="text-xs font-semibold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3 py-0.5 uppercase">
                WORKFLOW AUTOMATION
              </Badge>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                WhatsApp Automation Tool — AI Workflows &amp; CRM Sync
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                WhatsApp is no longer just a chat channel. With AI and smart integrations, transform it into your interface for triggering workflows, closing deals, and completing transactions from one conversation.
              </p>
            </div>
            <Link
              to="/whatsapp-automation-tool"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-slate-200 font-semibold text-xs shadow-lg transition-all w-full sm:w-auto"
            >
              Explore WhatsApp Automation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 5. Offerings Grid Section */}
        <WebDevOfferings />

        {/* 6. Enterprise Technology Stack Matrix */}
        <TechStackMatrix />

        {/* 7. Industries We Serve Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <Badge variant="outline" className="text-xs font-semibold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3 py-0.5">
              VERTICALS &amp; DOMAINS
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              We have helped clients across diverse sectors bring their business vision to life through scalable web applications.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="p-5 rounded-2xl bg-[#0d0d10]/90 border border-white/10 shadow-lg hover:border-purple-500/40 transition-all flex items-center gap-3.5 group backdrop-blur-md"
                >
                  <div className="h-10 w-10 rounded-xl bg-purple-950/60 text-purple-300 border border-purple-500/30 grid place-items-center shrink-0 transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{ind.name}</p>
                    <p className="text-[11px] font-medium text-slate-400">{ind.count}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Development Process Roadmap */}
        <WebDevProcessRoadmap />

        {/* 9. Quality Guarantee — Engineering Standards */}
        <EngineeringStandards />

        {/* 10. Simple Partnership Plans — Engagement Models */}
        <EngagementModels />

        {/* 11. Engineering Ownership & Security Commitments */}
        <EngineeringGuarantees />

        {/* 12. Dedicated Interactive Web Development Intake Form Section */}
        <section id="intake-form" className="scroll-mt-24">
          <UniversalServiceIntakeForm category="web-development" />
        </section>

        {/* 13. Interactive FAQ Accordion */}
        <section className="space-y-6 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3 py-1">
              FREQUENTLY ASKED QUESTIONS
            </Badge>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Web App Development FAQs</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0d0d10]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {FAQS.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="border-b border-white/10 last:border-none pb-3">
                  <AccordionTrigger className="text-left font-bold text-white hover:text-purple-300 text-sm sm:text-base">
                    <span className="flex items-center gap-2">
                      <HelpCircle className="h-4 w-4 text-purple-400 shrink-0" />
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6 pt-2">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 14. Bottom Disclaimer Banner */}
        <TrustBanner className="bg-[#0d0d10]/90 border border-white/10 text-white" />
      </main>
    </div>
  );
}

