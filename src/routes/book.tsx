import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";

import { BookingWidget } from "@/components/site/BookingWidget";
import { TrustBanner } from "@/components/site/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { useVertical } from "@/lib/subdomain-context";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book Free Consultation — One World Solutions" },
      {
        name: "description",
        content:
          "Schedule a 30-minute consultation with our Chicago specialists for expedited passport renewal, custom software scoping, or digital marketing growth.",
      },
      { property: "og:title", content: "Book Free Consultation — One World Solutions" },
      {
        property: "og:description",
        content: "Choose a date and time slot for your 30-minute strategy call.",
      },
      { property: "og:url", content: "https://www.oneworldsolutionsusa.com/book" },
    ],
    links: [{ rel: "canonical", href: "https://www.oneworldsolutionsusa.com/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  const { isPassport, isSoftware, isMarketing } = useVertical();

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pt-24 sm:pt-32 pb-12 sm:pb-16 sm:px-6">
      <header className="space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30">
            {isPassport
              ? "PASSPORT & CONSULAR PRE-AUDIT CALL"
              : isSoftware
                ? "TECH ARCHITECTURE & SCOPE CALL"
                : "MARKETING GROWTH STRATEGY CALL"}
          </Badge>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-600" /> Direct Chicago Specialist • Free 30-Min Consultation
          </div>
        </div>

        <h1 className="text-3xl font-black sm:text-5xl text-foreground tracking-tight">
          {isPassport ? (
            <>
              Book Your Consular Consultation —{" "}
              <span className="text-primary underline decoration-primary/30 underline-offset-4">
                Passport &amp; OCI Pre-Audit.
              </span>
            </>
          ) : isSoftware ? (
            <>
              Book Your Technical Scoping Call —{" "}
              <span className="text-indigo-600 underline decoration-indigo-300 underline-offset-4">
                SaaS &amp; Custom Software.
              </span>
            </>
          ) : (
            <>
              Book Your Growth Strategy Call —{" "}
              <span className="text-rose-600 underline decoration-rose-300 underline-offset-4">
                SEO &amp; High-ROI Ads.
              </span>
            </>
          )}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {isPassport
            ? "Connect with our Chicago consular specialists for a 30-minute session to verify your passport renewal, OCI documentation, or 24-hour emergency rush filing before embassy dispatch."
            : isSoftware
              ? "Connect with our lead software architects to review your technical scope, system architecture, database design, and project roadmap."
              : "Connect with our growth strategists to review your current keyword rankings, ad campaign ROI, and conversion funnels."}
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            100% Free &amp; No Obligation
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Direct 1-on-1 Specialist Attention
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Same-Day Confirmation by Email/SMS
          </span>
        </div>
      </header>

      <TrustBanner />
      <BookingWidget />
    </main>
  );
}
