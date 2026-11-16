import { FileCheck2, KeyRound, Lock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function EngineeringGuarantees() {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#0d0d12]/90 p-8 sm:p-10 space-y-6 text-white backdrop-blur-xl shadow-2xl">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <Badge className="bg-purple-600 text-white text-xs font-extrabold px-3 py-1">GUARANTEED OWNERSHIP</Badge>
        <h2 className="text-2xl font-black text-white sm:text-3xl">Our Engineering Guarantees</h2>
        <p className="text-xs text-slate-400 font-medium">We deliver enterprise transparency with 100% intellectual property protection.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 pt-2">
        <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 shadow-sm flex items-center gap-4 hover:border-purple-500/40 transition-colors">
          <div className="h-10 w-10 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/30 grid place-items-center shrink-0">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-white">Strict Non-Disclosure (NDA)</p>
            <p className="text-[11px] text-slate-400 font-medium">100% Confidentiality</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 shadow-sm flex items-center gap-4 hover:border-purple-500/40 transition-colors">
          <div className="h-10 w-10 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/30 grid place-items-center shrink-0">
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-white">Complete GitHub Access</p>
            <p className="text-[11px] text-slate-400 font-medium">Master Repository Control</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 shadow-sm flex items-center gap-4 hover:border-purple-500/40 transition-colors">
          <div className="h-10 w-10 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/30 grid place-items-center shrink-0">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-white">Transfer Of Code Ownership</p>
            <p className="text-[11px] text-slate-400 font-medium">Source Code Buyout Available (2x Project Total)</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-purple-950/50 border border-purple-500/30 text-purple-200 p-4.5 text-xs flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-purple-300 shrink-0" />
          <span>
            <strong>Commercial Source Code Buyout Policy:</strong> Standard plans include managed cloud hosting &amp; deployment. Complete source code delivery &amp; master IP transfer is charged at <strong>2x (double)</strong> the project base estimate.
          </span>
        </div>
      </div>
    </section>
  );
}
