import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";

export function EngagementModels() {
  return (
    <section className="space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs font-bold text-purple-300 border-purple-500/30 bg-purple-950/40 px-3.5 py-1 uppercase tracking-wider">
          SIMPLE PARTNERSHIP PLANS
        </Badge>
        <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl text-white tracking-tight">
          FLEXIBLE ENGAGEMENT MODELS
        </h2>
        <p className="text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
          Choose the plan that fits your business stage. Investment quotes are tailored transparently after our initial discovery call.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3 items-stretch">
        {/* Plan 1 */}
        <div className="p-8 rounded-3xl bg-[#0d0d12]/90 border border-white/10 shadow-xl hover:shadow-2xl hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-6 relative backdrop-blur-xl">
          <div className="space-y-4">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider text-purple-300 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-500/30 inline-block">
              Fixed Scope &amp; Timeline
            </span>
            <h3 className="text-2xl font-black text-white">One-Time Project</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Ideal when you have a clear feature list, fixed budget, and set launch date.
            </p>
            
            <div className="pt-2 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-purple-300 bg-purple-950/40 px-3 py-1 rounded-lg border border-purple-500/30">
                FIXED PRICE BASED ON YOUR SCOPE
              </span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300 font-semibold pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Clear feature roadmap &amp; milestone plan
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Guaranteed launch timeline
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Fixed budget quote after discovery call
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Full quality testing &amp; cloud deployment
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> 30 days of free post-launch support
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href="#intake-form?plan=One-Time+Project"
              onClick={() => {
                const el = document.getElementById("intake-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                window.location.hash = "intake-form?plan=One-Time+Project";
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-white text-black hover:bg-slate-200 font-extrabold text-xs shadow-md transition-transform active:scale-95"
            >
              Submit Project Scope <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/book"
              className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
            >
              Prefer a live call? Schedule meeting ↗
            </Link>
          </div>
        </div>

        {/* Plan 2: MOST POPULAR */}
        <div className="p-8 rounded-3xl bg-[#120d20]/95 text-white border-2 border-purple-500 shadow-2xl flex flex-col justify-between space-y-6 relative transform lg:-translate-y-2 backdrop-blur-xl">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full border border-purple-400 shadow-lg shadow-purple-950/50">
            MOST POPULAR
          </div>

          <div className="space-y-4">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider text-purple-300 bg-purple-950/80 px-3 py-1 rounded-full border border-purple-500/40 inline-block">
              Monthly Squad Hire
            </span>
            <h3 className="text-2xl font-black text-white">Dedicated Developer Team</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Your own full-time developer &amp; designer team working exclusively on your product every week.
            </p>

            <div className="pt-2 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-purple-300 bg-purple-950/90 px-3 py-1 rounded-lg border border-purple-500/40">
                FLEXIBLE MONTHLY RATE
              </span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-200 font-semibold pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Full-time developers &amp; UI/UX designers
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Flexible 2-week work sprints
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Direct WhatsApp &amp; Slack communication
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> 100% code &amp; IP ownership transferred
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Dedicated senior technical project lead
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href="#intake-form?plan=Dedicated+Developer+Team"
              onClick={() => {
                const el = document.getElementById("intake-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                window.location.hash = "intake-form?plan=Dedicated+Developer+Team";
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition-transform active:scale-95"
            >
              Request Developer Squad <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/book"
              className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-slate-400 hover:text-purple-300 transition-colors"
            >
              Prefer a live call? Schedule meeting ↗
            </Link>
          </div>
        </div>

        {/* Plan 3 */}
        <div className="p-8 rounded-3xl bg-[#0d0d12]/90 border border-white/10 shadow-xl hover:shadow-2xl hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-6 relative backdrop-blur-xl">
          <div className="space-y-4">
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider text-purple-300 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-500/30 inline-block">
              Long-Term Collaboration
            </span>
            <h3 className="text-2xl font-black text-white">Enterprise Tech Partner</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Long-term partnership for companies needing CTO advisory, system modernization, and custom AI integration.
            </p>

            <div className="pt-2 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-purple-300 bg-purple-950/40 px-3 py-1 rounded-lg border border-purple-500/30">
                TAILORED ENTERPRISE PLAN
              </span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-300 font-semibold pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> CTO-level technical advisory &amp; leadership
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> System architecture &amp; code security review
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Legacy database &amp; app modernization
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Cloud infrastructure &amp; security hardening
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" /> Priority 24/7 technical support &amp; SLA
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href="#intake-form?plan=Enterprise+Tech+Partner"
              onClick={() => {
                const el = document.getElementById("intake-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                window.location.hash = "intake-form?plan=Enterprise+Tech+Partner";
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-white text-black hover:bg-slate-200 font-extrabold text-xs shadow-md transition-transform active:scale-95"
            >
              Request Enterprise Plan <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/book"
              className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
            >
              Prefer a live call? Schedule meeting ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
