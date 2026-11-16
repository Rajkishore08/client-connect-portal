import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Brain,
  Building,
  CheckCircle2,
  Cpu,
  Database,
  Factory,
  FileCheck,
  Globe,
  HelpCircle,
  Layers,
  Lock,
  MessageSquare,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

import { TrustBanner } from "@/components/site/SiteFooter";
import { DarkHeroVideoBackground } from "@/components/site/DarkHeroVideoBackground";
import { UniversalServiceIntakeForm } from "@/components/site/UniversalServiceIntakeForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { EngagementModels } from "@/components/web-dev/EngagementModels";

export const Route = createFileRoute("/agentic-ai-platform")({
  head: () => ({
    meta: [
      { title: "Agentic AI Platform | Build & Deploy Autonomous AI Agents — One World Solutions" },
      {
        name: "description",
        content:
          "Deploy autonomous AI agents that plan, reason, execute multi-step workflows, and deliver measurable results. Model-agnostic, SOC 2 certified, live in 60 minutes.",
      },
      {
        name: "keywords",
        content:
          "agentic ai platform, autonomous ai agents, multi agent orchestration, enterprise ai platform, ai model builder, ai workflow automation",
      },
      { property: "og:title", content: "Agentic AI Platform | Build & Deploy Autonomous AI Agents" },
      {
        property: "og:description",
        content:
          "Deploy autonomous AI agents that plan, reason, execute multi-step workflows, and deliver measurable business outcomes.",
      },
      { property: "og:url", content: "https://www.oneworldsolutionsusa.com/agentic-ai-platform" },
    ],
    links: [{ rel: "canonical", href: "https://www.oneworldsolutionsusa.com/agentic-ai-platform" }],
  }),
  component: AgenticAIPlatformPage,
});

const LIVE_AGENTS_WORKSPACE = [
  { name: "Research Agent", action: "Scanning 320 competitor pages...", progress: 100, status: "Done", icon: Sparkles },
  { name: "Data Pipeline Agent", action: "Processed 24,810 rows · 2.8s avg", progress: 100, status: "Done", icon: Database },
  { name: "Report Generation Agent", action: "Drafting Q3 executive summary", progress: 100, status: "Done", icon: FileCheck },
  { name: "Compliance Audit Agent", action: "Scheduled · 14:30 IST today", progress: 100, status: "Done", icon: ShieldCheck },
];

const AGENTIC_VS_TRADITIONAL = [
  { dimension: "Mode", traditional: "Reactive", agentic: "Proactive & autonomous" },
  { dimension: "Task Scope", traditional: "Single-step only", agentic: "Multi-step workflows" },
  { dimension: "Human Input", traditional: "Every response", agentic: "Goal-setting only" },
  { dimension: "Tool Usage", traditional: "None", agentic: "APIs, DBs, apps, web" },
  { dimension: "Self-Correction", traditional: "None", agentic: "Real-time adaptation" },
  { dimension: "Deployment", traditional: "Months of ML work", agentic: "No-code · 60 minutes" },
  { dimension: "Security", traditional: "Varies", agentic: "SOC 2 · AES-256 · RBAC" },
];

const FOUR_STEP_WORKFLOW = [
  { step: "1", title: "CONNECT", sub: "Link Your Data Sources", desc: "Connect databases, documents, SharePoint, ERP systems, and APIs. Ingest and unify your data instantly." },
  { step: "2", title: "DEFINE", sub: "Set Your Goal", desc: "Describe what you need in plain language. Set permissions, output format, guardrails, and model choice using the no-code builder." },
  { step: "3", title: "EXECUTE", sub: "Agent Plans & Acts", desc: "Your agent breaks the goal into tasks, selects tools, executes autonomously, and self-corrects in real time with full audit logging." },
  { step: "4", title: "DELIVER", sub: "Results Where You Need", desc: "Outputs land in Slack, dashboards, email, databases, or any connected system, solving real business problems." },
];

const ADMIN_HUB_FEATURES = [
  { title: "No-code Agent Builder", desc: "Drag, drop, and describe — build AI agents without coding on a powerful agentic AI platform." },
  { title: "Role-Based Access Control", desc: "Granular permissions ensure secure access with agentic AI for secure enterprise workflows." },
  { title: "Full Audit Logging", desc: "Every agent decision, action, and output is logged — complete enterprise accountability." },
  { title: "Multi-Agent Orchestration", desc: "Deploy fleets of specialised agents using advanced AI agent orchestration across workflows." },
];

const CHAT_HUB_FEATURES = [
  { title: "Persistent Memory", desc: "Agents remember past conversations and context, getting smarter with every interaction." },
  { title: "Multi-turn Reasoning", desc: "Follow-up questions refine and deepen agent responses — like a conversation with an expert analyst." },
  { title: "File & Data Aware", desc: "Upload documents, paste data, or reference any connected system — agents work with real inputs." },
  { title: "Multilingual Support", desc: "Agents communicate in the language your team works in — supporting global enterprise teams." },
];

const ENTERPRISE_SECURITY = [
  { title: "AES-256 Encryption", desc: "All data encrypted at rest and in transit. Your enterprise data never leaves your control." },
  { title: "Granular RBAC", desc: "Define precise user and role permissions for every agent, dataset, and output channel." },
  { title: "Complete Audit Trails", desc: "Every prompt, decision, tool invocation, and generated output is permanently logged." },
  { title: "Zero Data Training", desc: "Your data is never used to train third-party models. Total isolation guaranteed." },
  { title: "Private Deployment", desc: "Host on your own AWS, Azure, GCP VPC or bare-metal servers for air-gapped security." },
  { title: "Compliance Ready", desc: "Built to comply with SOC 2 Type II, ISO 27001, GDPR, and HIPAA standards." },
];

const TARGET_ROLES = [
  { role: "ANALYSTS", title: "Supercharge Research & Reporting", desc: "Automate complex data pulling, synthesis, competitor tracking, and reporting in minutes." },
  { role: "OPERATIONS", title: "Automate Multi-System Workflows", desc: "Orchestrate data between ERP, CRM, databases, and communication channels without human bottlenecks." },
  { role: "PRODUCT & ENG", title: "Embed Autonomous Intelligence", desc: "Integrate autonomous agents via simple APIs into existing enterprise products and dashboards." },
  { role: "LEADERSHIP", title: "Enterprise-Wide AI Governance", desc: "Full visibility over AI usage, audit trails, and cost attribution across all company departments." },
];

const METRICS = [
  { val: "60m", label: "Average Time to First Live Agent" },
  { val: "10x", label: "Faster Task Execution vs Manual" },
  { val: "99.9%", label: "System Uptime SLA" },
  { val: "0", label: "Lines of Code to Deploy" },
];

const PLATFORM_COMPARISON = [
  { feature: "Autonomous Multi-Step Workflows", other: "Limited (mostly single-turn)", meii: "Full autonomous planning & execution" },
  { feature: "No-Code Agent Builder", other: "Requires Python / LangChain", meii: "100% Visual Drag-and-Drop" },
  { feature: "Enterprise Guardrails & RBAC", other: "Add-on / enterprise custom", meii: "Built-in standard day one" },
  { feature: "Multi-Agent Orchestration", other: "Complex custom coding", meii: "Out-of-the-box fleet coordination" },
  { feature: "Deployment Time", other: "Weeks to months", meii: "Live in under 60 minutes" },
  { feature: "Model Flexibility", other: "Single vendor locked", meii: "Model-agnostic (GPT, Claude, Llama, Gemma)" },
];

const FAQS = [
  { q: "What makes Agentic AI different from chatbots?", a: "Chatbots are reactive — they only answer what you ask one prompt at a time. Agentic AI agents are proactive and autonomous: they break complex goals into tasks, use external tools and APIs, self-correct errors, and execute end-to-end workflows independently." },
  { q: "Can I build AI agents without coding?", a: "Yes! Our platform is 100% no-code. You can drag, drop, describe goals in natural language, and connect data sources in under 60 minutes." },
  { q: "What is multi-agent orchestration?", a: "Multi-agent orchestration allows specialized AI agents (e.g. Research, Data Processing, Compliance, Reporting) to work in parallel or sequence to solve complex enterprise workflows." },
  { q: "Does the platform support private / on-premise deployment?", a: "Yes. You can deploy the platform entirely inside your own private cloud or on-premise infrastructure so sensitive enterprise data never leaves your environment." },
];

function AgenticAIPlatformPage() {
  return (
    <div className="bg-[#000000] text-white min-h-screen relative overflow-hidden font-sans">
      {/* Looping Dot-Matrix Earth Video Background */}
      <DarkHeroVideoBackground
        className="h-[100dvh] max-h-[920px]"
        overlayOpacity="from-black/60 via-black/25 to-[#000000]"
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 pt-24 sm:pt-32 pb-16 space-y-16 sm:space-y-24 relative z-10">
        {/* 1. Hero Header */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/60 px-4 py-1.5 text-xs font-bold text-purple-300 backdrop-blur-xl shadow-lg">
            <Cpu className="h-4 w-4 text-purple-400" />
            AGENTIC AI PLATFORM — BUILD &amp; DEPLOY AUTONOMOUS AGENTS
          </div>

          <h1 className="text-4xl font-black sm:text-6xl text-white tracking-tight leading-none">
            Build &amp; Deploy Autonomous AI Agents —{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Live in 60 Minutes
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium">
            Deploy autonomous AI agents that plan, reason, execute multi-step workflows, and deliver measurable results. A powerful Agentic AI Platform built for real-world scale. No code. No ML team required.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#intake-form"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-slate-200 text-black font-extrabold text-sm shadow-xl shadow-purple-950/40 transition-transform active:scale-95"
            >
              Start For Free — No Credit Card <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-extrabold text-sm backdrop-blur-xl transition-transform active:scale-95"
            >
              Book Strategy Call ↗
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto">
            <div className="p-4 rounded-2xl bg-[#0d0d12]/90 border border-white/10 shadow-lg text-center backdrop-blur-md">
              <p className="text-xl font-black text-purple-400">60 min</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase">To First Live Agent</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d0d12]/90 border border-white/10 shadow-lg text-center backdrop-blur-md">
              <p className="text-xl font-black text-white">100+</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Enterprise Teams</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d0d12]/90 border border-white/10 shadow-lg text-center backdrop-blur-md">
              <p className="text-xl font-black text-emerald-400">SOC 2</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Certified Security</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0d0d12]/90 border border-white/10 shadow-lg text-center backdrop-blur-md">
              <p className="text-xl font-black text-white">99.9%</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Uptime SLA</p>
            </div>
          </div>
        </section>

        {/* 1.5 Flexible Partnership Engagement Models */}
        <section className="pt-4">
          <EngagementModels />
        </section>

        {/* 2. Interactive Workspace Simulator */}
        <section className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 text-white p-6 sm:p-10 shadow-2xl space-y-6 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs font-mono font-bold text-slate-300">AGENTIC WORKSPACE — 4 AGENTS LIVE</p>
            </div>
            <span className="text-[10px] font-mono font-bold bg-purple-950/80 text-purple-300 px-3 py-1 rounded-full border border-purple-500/40">
              MODEL-AGNOSTIC · NO LOCK-IN
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LIVE_AGENTS_WORKSPACE.map((ag) => {
              const Icon = ag.icon;
              return (
                <div key={ag.name} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3 hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="p-2 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/30">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800">
                      ✓ {ag.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">{ag.name}</h4>
                  <p className="text-[11px] text-slate-400">{ag.action}</p>
                  <div className="w-full bg-white/10 rounded-full h-1.5">
                    <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${ag.progress}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-[11px] font-mono text-slate-400">
            <span>Supported LLMs:</span>
            {["GPT-4", "DeepSeek", "Google Gemma", "Meta Llama", "Mistral AI", "NVIDIA NIM", "Qwen"].map((m) => (
              <span key={m} className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300">
                {m}
              </span>
            ))}
          </div>
        </section>

        {/* 3. What is Agentic AI & At a Glance Comparison Table */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3.5 py-1">
              WHAT IS AGENTIC AI?
            </Badge>
            <h2 className="text-3xl font-black sm:text-4xl text-white">
              Autonomous Planning, Reasoning &amp; Execution
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
              Agentic AI refers to artificial intelligence systems that autonomously plan, reason, make decisions, and execute multi-step tasks to achieve goals without requiring human approval at every single step. Unlike traditional AI assistants, this platform formulates plans, selects tools, executes workflows, and self-corrects in real time.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-6 sm:p-8 shadow-2xl overflow-x-auto backdrop-blur-xl">
            <h3 className="text-base font-extrabold text-white mb-4">Agentic AI vs. Traditional AI — At a Glance</h3>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="p-3 font-extrabold text-slate-300">DIMENSION</th>
                  <th className="p-3 font-extrabold text-slate-500">TRADITIONAL AI</th>
                  <th className="p-3 font-black text-purple-300 bg-purple-950/40">✦ AGENTIC AI PLATFORM</th>
                </tr>
              </thead>
              <tbody>
                {AGENTIC_VS_TRADITIONAL.map((row) => (
                  <tr key={row.dimension} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="p-3 font-bold text-white">{row.dimension}</td>
                    <td className="p-3 text-slate-400">{row.traditional}</td>
                    <td className="p-3 font-extrabold text-purple-300 bg-purple-950/20">{row.agentic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. How It Works — 4-Step Process */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3.5 py-1">
              HOW IT WORKS
            </Badge>
            <h2 className="text-3xl font-black sm:text-4xl text-white">From Goal to Live Agent in Four Steps</h2>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              No ML expertise needed. Deploy, test, and run your first AI agent in production in under one hour.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEP_WORKFLOW.map((s) => (
              <div key={s.step} className="p-6 rounded-3xl bg-[#0d0d12]/90 border border-white/10 shadow-xl space-y-3 relative group hover:border-purple-500/50 transition-colors backdrop-blur-xl">
                <span className="h-10 w-10 rounded-2xl bg-purple-600 text-white grid place-items-center font-black font-mono text-sm">
                  {s.step}
                </span>
                <p className="text-[10px] font-mono font-bold text-purple-400 uppercase">{s.title}</p>
                <h4 className="text-base font-black text-white">{s.sub}</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Platform Capabilities: Admin Hub & Chat Hub */}
        <section className="grid gap-8 lg:grid-cols-2">
          {/* Admin Hub */}
          <div className="p-8 rounded-3xl bg-[#0d0d12]/90 text-white space-y-6 border border-white/10 shadow-2xl backdrop-blur-xl">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-extrabold uppercase text-purple-300 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-500/30 inline-block">
                🗂️ ADMIN HUB
              </span>
              <h3 className="text-2xl font-black text-white">Build, Deploy &amp; Govern Agents — No Code</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Command centre for the entire agentic lifecycle. Configure agents, manage knowledge bases, set guardrails, and monitor every action.
              </p>
            </div>

            <div className="space-y-4">
              {ADMIN_HUB_FEATURES.map((f) => (
                <div key={f.title} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                  <h4 className="text-xs font-extrabold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-400" /> {f.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 pl-6">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Hub */}
          <div className="p-8 rounded-3xl bg-[#0d0d12]/90 text-white space-y-6 border border-white/10 shadow-2xl backdrop-blur-xl">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-extrabold uppercase text-purple-300 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-500/30 inline-block">
                💬 CHAT HUB
              </span>
              <h3 className="text-2xl font-black text-white">Talk to Your Agents in Plain English</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Conversational interface to all agents. Ask questions, delegate tasks, review outputs, and guide agent behavior through natural conversation.
              </p>
            </div>

            <div className="space-y-4">
              {CHAT_HUB_FEATURES.map((f) => (
                <div key={f.title} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                  <h4 className="text-xs font-extrabold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-400" /> {f.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 pl-6">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Enterprise Security */}
        <section className="rounded-3xl bg-[#0d0d12]/90 text-white p-8 sm:p-12 space-y-8 border border-white/10 shadow-2xl backdrop-blur-xl">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3.5 py-1 uppercase">
              ENTERPRISE SECURITY
            </Badge>
            <h2 className="text-3xl font-black sm:text-4xl text-white">Enterprise-Grade AI Governance Built-In Day One</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ENTERPRISE_SECURITY.map((sec) => (
              <div key={sec.title} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 hover:border-purple-500/40 transition-colors">
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-purple-400" /> {sec.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{sec.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3 pt-4 text-xs font-extrabold text-slate-300">
            <span className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">SOC 2 Type II</span>
            <span className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">ISO 27001</span>
            <span className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">GDPR Compliant</span>
            <span className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">AES-256 Encrypted</span>
            <span className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10">Private Deployment</span>
          </div>
        </section>

        {/* 7. Who It's Built For */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3.5 py-1">
              WHO IT'S BUILT FOR
            </Badge>
            <h2 className="text-3xl font-black sm:text-4xl text-white">Every Role. One Platform.</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_ROLES.map((r) => (
              <div key={r.role} className="p-5 rounded-2xl bg-[#0d0d12]/90 border border-white/10 space-y-2 shadow-lg hover:border-purple-500/50 transition-colors backdrop-blur-xl">
                <span className="text-[10px] font-mono font-bold text-purple-300 uppercase bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                  {r.role}
                </span>
                <h4 className="text-sm font-extrabold text-white">{r.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {METRICS.map((m) => (
              <div key={m.val} className="p-6 rounded-3xl bg-[#0d0d12]/90 border border-white/10 text-center space-y-1 backdrop-blur-xl shadow-lg">
                <p className="text-3xl font-black text-purple-400">{m.val}</p>
                <p className="text-[11px] font-semibold text-slate-300 leading-tight">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Platform Comparison Table */}
        <section className="space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3.5 py-1">
              PLATFORM COMPARISON
            </Badge>
            <h2 className="text-3xl font-black sm:text-4xl text-white">How Our Platform Compares</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-6 sm:p-8 shadow-2xl overflow-x-auto backdrop-blur-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="p-3 font-extrabold text-slate-300">CAPABILITY</th>
                  <th className="p-3 font-extrabold text-slate-500">OTHER AI PLATFORMS</th>
                  <th className="p-3 font-black text-purple-300 bg-purple-950/40">✦ AGENTIC AI PLATFORM</th>
                </tr>
              </thead>
              <tbody>
                {PLATFORM_COMPARISON.map((comp) => (
                  <tr key={comp.feature} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="p-3 font-bold text-white">{comp.feature}</td>
                    <td className="p-3 text-slate-400">{comp.other}</td>
                    <td className="p-3 font-extrabold text-purple-300 bg-purple-950/20">{comp.meii}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 9. FAQs */}
        <section className="space-y-6 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3 py-1">
              FREQUENTLY ASKED QUESTIONS
            </Badge>
            <h2 className="text-2xl font-black text-white sm:text-3xl">Everything You Need to Know About Agentic AI</h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {FAQS.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="border-b border-white/10 last:border-none pb-3">
                  <AccordionTrigger className="text-left font-extrabold text-white hover:text-purple-300 text-sm sm:text-base">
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

        {/* 10. Intake Form */}
        <section id="intake-form" className="scroll-mt-24">
          <UniversalServiceIntakeForm category="web-development" />
        </section>

        <TrustBanner className="bg-[#0d0d10]/90 border border-white/10 text-white" />
      </main>
    </div>
  );
}
