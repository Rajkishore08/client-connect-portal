import { Activity, Clock, Cpu, FileCheck2, Flame, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const ROADMAP = [
  {
    step: "01",
    title: "Discovery & Architecture",
    desc: "We analyze business requirements, map database schemas, and formulate API contract specifications.",
    icon: Layers,
  },
  {
    step: "02",
    title: "UI/UX & Wireframing",
    desc: "Crafting modern glassmorphic design systems, user flow prototypes, and responsive component libraries.",
    icon: FileCheck2,
  },
  {
    step: "03",
    title: "Agile Full-Stack Dev",
    desc: "Sprint-based frontend and backend engineering in TypeScript with real-time progress updates.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Security & QA Testing",
    desc: "Rigorous automated testing, security penetration audits, and cross-browser performance optimization.",
    icon: Activity,
  },
  {
    step: "05",
    title: "Staging & Client Demo",
    desc: "Interactive preview deployment on isolated staging servers for final approval and feedback loops.",
    icon: Clock,
  },
  {
    step: "06",
    title: "Market Launch & Scale",
    desc: "Zero-downtime deployment to production servers with 24/7 telemetry monitoring and automated scaling.",
    icon: Flame,
  },
];

export function WebDevProcessRoadmap() {
  return (
    <section className="rounded-3xl bg-[#0d0d12]/90 text-white p-8 sm:p-12 space-y-8 border border-white/10 shadow-2xl backdrop-blur-xl">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3 py-1">
          DEVELOPMENT ROADMAP
        </Badge>
        <h2 className="text-3xl font-black text-white sm:text-4xl tracking-tight">
          Our 6-Step Development Process
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          From initial strategy formulation to production launch, we maintain complete transparency and rigorous quality checks.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {ROADMAP.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.step} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3 hover:border-purple-500/40 hover:bg-white/[0.06] transition-all">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-purple-400 font-mono">{step.step}</span>
                <div className="h-9 w-9 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/30 grid place-items-center">
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <h3 className="text-base font-extrabold text-white">{step.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400 font-normal">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
