import { TrendingUp, Users, Zap } from "lucide-react";

export function WebDevCoreBenefits() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-7 shadow-xl space-y-3 hover:border-purple-500/40 transition-colors backdrop-blur-xl">
        <div className="h-12 w-12 rounded-2xl bg-blue-500/20 text-blue-400 grid place-items-center font-black border border-blue-500/30">
          <Users className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-extrabold text-white">100+ Happy Clients &amp; Apps</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Delivered over 100+ dynamic web applications and enterprise portals for clients across global healthcare, logistics, e-commerce, and FinTech verticals.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-7 shadow-xl space-y-3 hover:border-purple-500/40 transition-colors backdrop-blur-xl">
        <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-400 grid place-items-center font-black border border-emerald-500/30">
          <Zap className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-extrabold text-white">Light On Your Pocket</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Serverless cloud architectures and modern component libraries provide maximum operational efficiency at minimum infrastructure disposal costs.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-7 shadow-xl space-y-3 hover:border-purple-500/40 transition-colors backdrop-blur-xl">
        <div className="h-12 w-12 rounded-2xl bg-purple-500/20 text-purple-400 grid place-items-center font-black border border-purple-500/30">
          <TrendingUp className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-extrabold text-white">Maximum Customer Engagement</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Progressive web applications featuring instant push notifications, real-time analytics models, and interactive glassmorphism UI/UX designs.
        </p>
      </div>
    </section>
  );
}
