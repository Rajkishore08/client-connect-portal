import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { sendAdminIntakeAlert, sendClientIntakeEmail } from "@/lib/email-service";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  FileCheck2,
  FileText,
  Flame,
  Globe,
  Loader2,
  Lock,
  Mail,
  Megaphone,
  MessageSquare,
  PhoneCall,
  Plane,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Upload,
  UserCheck,
  Zap,
} from "lucide-react";

import { FileUploader, type LocalFile } from "@/components/site/FileUploader";
import { TrustBanner } from "@/components/site/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitServiceRequest, uploadDocuments } from "@/lib/backend-stubs";
import { sendIntakeConfirmationEmail } from "@/lib/email-service";
import { saveIntakeToSupabase } from "@/lib/supabase";

export interface UniversalServiceIntakeProps {
  category: "web-development" | "digital-marketing" | "passport";
  defaultService?: string;
  onSuccess?: () => void;
}

const SERVICE_CATALOG = {
  "web-development": {
    title: "Web Development & Custom Software Intake",
    subtitle: "Submit your project requirements for an instant scope analysis & free technical strategy consultation.",
    badge: "SOFTWARE & UI/UX DIVISION",
    options: [
      { id: "custom-web-app", name: "Custom Web Application (Full-Stack)", desc: "React, Next.js, Node, Real-time Database & Authentication" },
      { id: "saas-platform", name: "Enterprise SaaS & Portal System", desc: "Multi-tenant accounts, subscription billing & cloud infrastructure" },
      { id: "ai-agent-rag", name: "AI Agent & RAG Vector Engine", desc: "Custom LLM workflows, automated intake bots & document search" },
      { id: "ui-ux-website", name: "UI/UX Website & Brand Design", desc: "High-converting corporate website, animations & mobile responsiveness" },
      { id: "api-microservices", name: "API Engineering & Microservices", desc: "REST/GraphQL endpoints, payment gateway & ERP integrations" },
      { id: "mobile-app", name: "Mobile Application (iOS/Android)", desc: "Cross-platform React Native / Flutter apps with offline sync" },
    ],
    scopeOptions: ["New Project / MVP Launch", "Redesign & Replatform", "Feature Expansion", "Enterprise Scale Support"],
    budgetTiers: ["$2,500 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000+ Enterprise"],
    timelines: ["1–2 Weeks (Rush Sprint)", "2–4 Weeks (Standard Launch)", "1–2 Months (Full Build)", "Flexible Managed Retainer"],
  },
  "digital-marketing": {
    title: "Digital Marketing & Growth Campaign Intake",
    subtitle: "Request a custom SEO audit, Google Ads PPC roadmap, or conversion-focused growth plan.",
    badge: "DIGITAL GROWTH DIVISION",
    options: [
      { id: "seo-authority", name: "Search Engine Optimization (SEO)", desc: "Technical audit, high-intent keyword ranking & backlink engine" },
      { id: "google-meta-ppc", name: "Google & Meta Paid Ads (PPC)", desc: "High-ROI ad copy, audience targeting & landing page funnels" },
      { id: "cro-funnels", name: "Conversion Rate Optimization (CRO)", desc: "Behavioral heatmaps, A/B testing & intake funnel optimization" },
      { id: "social-branding", name: "Social Media & Brand Positioning", desc: "Strategic content creation, multi-platform brand management" },
      { id: "full-growth-package", name: "360° Omnichannel Growth Sprint", desc: "Combined SEO + PPC + Content strategy for rapid customer acquisition" },
    ],
    scopeOptions: ["Local USA Market", "National B2B Lead Gen", "E-Commerce / Consumer", "Global Expansion"],
    budgetTiers: ["$1,000 – $2,500 / month", "$2,500 – $5,000 / month", "$5,000 – $10,000 / month", "$10,000+ / month"],
    timelines: ["Immediate Start (Next 48 Hours)", "Next 2 Weeks", "Next Month", "Quarterly Planning"],
  },
  passport: {
    title: "Expedited Passport & Visa Intake",
    subtitle: "Fast-track passport renewal, dual residency cards, surrender declarations, or emergency visas.",
    badge: "PASSPORT & VISA CONCIERGE",
    options: [
      { id: "passport-renewal", name: "Passport Renewal", desc: "Expedited passport renewal & replacement guidance" },
      { id: "oci-card", name: "OCI Application", desc: "Overseas Citizenship of India registration & renewal" },
      { id: "renunciation", name: "Renunciation / Surrender", desc: "Passport surrender declaration filing" },
      { id: "emergency-24h", name: "24-Hour Emergency Rush", desc: "Same-day priority dispatch & urgent booking" },
      { id: "evisa", name: "Global E-Visa Permit", desc: "UK ETA, Brazil, Kenya & Global permit filing" },
      { id: "lost-damaged-passport", name: "Lost / Damaged Passport", desc: "Police report guidance & expedited replacement" },
    ],
    scopeOptions: ["Standard Adult", "Minor (Under 18)", "Spouse / Naturalized", "Emergency Hand Carry"],
    budgetTiers: ["Standard Expedited", "2–4 Day Expedited", "24H Emergency Rush (Custom Quote)"],
    timelines: ["24–48 Hours", "3–5 Days", "1–2 Weeks", "Standard Processing"],
  },
};

export function UniversalServiceIntakeForm({
  category,
  defaultService,
  onSuccess,
}: UniversalServiceIntakeProps) {
  const config = SERVICE_CATALOG[category];

  const { user, addApplication } = useAuth();

  const [selectedService, setSelectedService] = useState<string>(
    defaultService || config.options[0]?.id || ""
  );
  const [scopeType, setScopeType] = useState<string>(config.scopeOptions[0] || "");
  const [budget, setBudget] = useState<string>(config.budgetTiers[0] || "");
  const [customBudget, setCustomBudget] = useState<string>("$2,500");
  const [timeline, setTimeline] = useState<string>(config.timelines[0] || "");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (user) {
      if (user.name && !fullName) setFullName(user.name);
      if (user.email && !email) setEmail(user.email);
    }
  }, [user]);
  const [companyName, setCompanyName] = useState("");
  const [projectDetails, setProjectDetails] = useState("");

  const [files, setFiles] = useState<LocalFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    referenceId: string;
    serviceName: string;
  } | null>(null);

  const activeServiceObj =
    config.options.find((opt) => opt.id === selectedService) || config.options[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const referenceId = `REF-${Math.floor(100000 + Math.random() * 900000)}`;
      let uploadedFileUrls: string[] = [];
      if (files.length > 0) {
        uploadedFileUrls = await uploadDocuments(files, referenceId);
      }

      // Compute custom or selected budget with $2,500 base fallback
      const isCustomBudget = budget === "Custom Amount (Enter Manually)";
      const effectiveBudget = isCustomBudget
        ? (customBudget ? (customBudget.includes("$") ? customBudget : `$${customBudget}`) : "$2,500 USD")
        : budget;

      // Detect if user selected a special Engagement Partnership Model
      const hashStr = window.location.hash || "";
      let engagementModel = "";
      if (hashStr.includes("One-Time+Project") || hashStr.includes("One-Time")) {
        engagementModel = "One-Time Project (Fixed Scope & Timeline)";
      } else if (hashStr.includes("Dedicated+Developer+Team") || hashStr.includes("Developer")) {
        engagementModel = "Dedicated Developer Team (Monthly Squad Hire)";
      } else if (hashStr.includes("Enterprise+Tech+Partner") || hashStr.includes("Enterprise")) {
        engagementModel = "Enterprise Tech Partner (Long-Term Collaboration)";
      }

      const isSpecialRequest = !!engagementModel;
      const priority = isSpecialRequest ? "High" : "Normal";
      const serviceName = activeServiceObj?.name || "Custom Service Request";

      const formattedNotes = engagementModel
        ? `🔥 SPECIAL ENGAGEMENT REQUEST: [${engagementModel}]\n\nDetails: ${projectDetails || "No additional notes provided."}`
        : projectDetails;

      await submitServiceRequest({
        reference: referenceId,
        category: config.badge,
        service: serviceName,
        serviceSlug: selectedService,
        serviceTitle: `${config.badge} — ${serviceName}${engagementModel ? ` [${engagementModel}]` : ""}`,
        applicantName: fullName,
        applicantEmail: email,
        phoneUsa: phone,
        fields: {
          companyName: companyName || "",
          scopeType: scopeType || "",
          budget: effectiveBudget || "$2,500",
          timeline: timeline || "",
          projectDetails: formattedNotes,
        },
        speedTierId: timeline || "standard",
        shippingOptionId: "digital-delivery",
        fileUrls: uploadedFileUrls,
      });

      // Persist to Supabase PostgreSQL Database with priority & engagementModel flag
      await saveIntakeToSupabase({
        category: category,
        serviceTitle: serviceName,
        applicantName: fullName,
        email: email,
        phone: phone,
        notes: formattedNotes,
        trackingId: referenceId,
        priority: priority,
        isSpecialRequest: isSpecialRequest,
        engagementModel: engagementModel,
      });

      // Dispatch automated Resend transactional email to client and admin
      const emailPayload = {
        clientName: fullName,
        clientEmail: email,
        clientPhone: phone,
        serviceTitle: serviceName,
        serviceCategory: config.badge,
        trackingId: referenceId,
        details: formattedNotes,
      };
      sendClientIntakeEmail(emailPayload).catch(() => {});
      sendAdminIntakeAlert(emailPayload).catch(() => {});

      // Add to Auth Context state so it renders in client account portal dashboard with 0% initial progress
      addApplication({
        serviceCategory: config.badge,
        serviceTitle: serviceName,
        applicantName: fullName,
        applicantEmail: email,
        phoneUsa: phone,
        status: "In Preparation",
        progressPercent: 0,
        submittedAt: new Date().toISOString().split("T")[0]!,
        lastUpdated: "Just now",
        trackingId: referenceId,
        documents: uploadedFileUrls,
        details: formattedNotes || "Intake request submitted.",
      });

      setSubmittedData({
        referenceId,
        serviceName,
      });

      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Intake submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  const isDark = category === "web-development";

  if (submittedData) {
    return (
      <div
        className={cn(
          "rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl",
          isDark
            ? "border border-purple-500/30 bg-[#0d0d12]/95 text-white backdrop-blur-xl"
            : "border border-emerald-200 bg-emerald-50/70"
        )}
      >
        <div
          className={cn(
            "mx-auto grid h-16 w-16 place-items-center rounded-2xl shadow-lg",
            isDark
              ? "bg-purple-600 text-white shadow-purple-900/40"
              : "bg-emerald-600 text-white shadow-emerald-600/30"
          )}
        >
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <div className="space-y-2 max-w-xl mx-auto">
          <Badge
            className={cn(
              "font-extrabold px-3 py-1 text-xs",
              isDark ? "bg-purple-600 text-white" : "bg-emerald-600 text-white"
            )}
          >
            REQUEST CONFIRMED
          </Badge>
          <h3 className={cn("text-2xl sm:text-3xl font-black tracking-tight", isDark ? "text-white" : "text-slate-900")}>
            Intake Request Submitted Successfully!
          </h3>
          <p className={cn("text-sm", isDark ? "text-slate-300" : "text-slate-600")}>
            Thank you, <strong className={isDark ? "text-white" : "text-slate-900"}>{fullName}</strong>. We have received your project details for{" "}
            <strong className={isDark ? "text-purple-300" : "text-blue-600"}>{submittedData.serviceName}</strong>. A confirmation email has been dispatched to{" "}
            <strong className={isDark ? "text-white" : "text-slate-900"}>{email}</strong>.
          </p>
        </div>

        <div
          className={cn(
            "inline-block rounded-2xl p-5 text-left max-w-md w-full space-y-3 shadow-xs",
            isDark
              ? "bg-white/[0.04] border border-white/10 text-white"
              : "bg-white border border-emerald-200/90"
          )}
        >
          <div className={cn("flex items-center justify-between text-xs pb-2", isDark ? "border-b border-white/10" : "border-b border-slate-100")}>
            <span className={isDark ? "text-slate-400" : "text-slate-500"}>Reference Tracking ID</span>
            <span className={cn("font-mono font-bold text-sm", isDark ? "text-purple-300" : "text-blue-600")}>{submittedData.referenceId}</span>
          </div>
          <div className={cn("flex items-center justify-between text-xs pb-2", isDark ? "border-b border-white/10" : "border-b border-slate-100")}>
            <span className={isDark ? "text-slate-400" : "text-slate-500"}>Division</span>
            <span className={cn("font-semibold", isDark ? "text-white" : "text-slate-800")}>{config.badge}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className={isDark ? "text-slate-400" : "text-slate-500"}>Next Step</span>
            <span className={cn("font-semibold", isDark ? "text-emerald-400" : "text-emerald-700")}>
              Specialist Review &amp; Direct Call Back
            </span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setFullName("");
              setEmail("");
              setPhone("");
              setProjectDetails("");
              setFiles([]);
            }}
            className={cn(
              "rounded-full font-bold text-xs px-6 py-2.5",
              isDark
                ? "bg-white text-black hover:bg-slate-200"
                : "bg-slate-900 hover:bg-slate-800 text-white"
            )}
          >
            Submit Another Intake Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 backdrop-blur-2xl transition-all",
        isDark
          ? "border border-white/15 bg-[#0d0d12]/95 text-white"
          : "border border-slate-200/90 bg-white"
      )}
    >
      {/* Header Banner */}
      <div className={cn("space-y-3 pb-6", isDark ? "border-b border-white/10" : "border-b border-slate-100")}>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant="outline"
            className={cn(
              "text-xs font-semibold px-3 py-0.5",
              isDark
                ? "text-purple-300 border-purple-500/40 bg-purple-950/60"
                : "text-blue-600 border-blue-200"
            )}
          >
            {config.badge}
          </Badge>
          <span
            className={cn(
              "text-[11px] font-medium px-2.5 py-0.5 rounded-full border flex items-center gap-1",
              isDark
                ? "text-emerald-400 bg-emerald-950/60 border-emerald-500/30"
                : "text-emerald-700 bg-emerald-50 border-emerald-200"
            )}
          >
            <PhoneCall className={cn("h-3 w-3", isDark ? "text-emerald-400" : "text-emerald-600")} /> Specialist Document Review &amp; Direct Call Back Included
          </span>
        </div>

        <h2 className={cn("text-xl sm:text-2xl font-bold tracking-tight", isDark ? "text-white" : "text-slate-900")}>
          {config.title}
        </h2>
        <p className={cn("text-xs sm:text-sm max-w-2xl font-normal", isDark ? "text-slate-300" : "text-slate-600")}>
          {config.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Select Specific Service Offering */}
        <div className="space-y-3">
          <Label className={cn("text-xs font-extrabold uppercase tracking-wider", isDark ? "text-slate-400" : "text-slate-500")}>
            1. Select Required Service <span className="text-red-500">*</span>
          </Label>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {config.options.map((opt) => {
              const isSelected = selectedService === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedService(opt.id)}
                  className={cn(
                    "p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2",
                    isSelected
                      ? isDark
                        ? "border-purple-500 bg-purple-950/70 text-white shadow-lg ring-2 ring-purple-500/30"
                        : "border-blue-600 bg-blue-50/70 shadow-md ring-2 ring-blue-500/20"
                      : isDark
                        ? "border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.08] hover:border-white/20"
                        : "border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-slate-300"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "text-xs font-extrabold",
                        isSelected
                          ? isDark
                            ? "text-purple-300"
                            : "text-blue-700"
                          : isDark
                            ? "text-white"
                            : "text-slate-900"
                      )}
                    >
                      {opt.name}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className={cn("h-4 w-4 shrink-0", isDark ? "text-purple-400" : "text-blue-600")} />
                    )}
                  </div>
                  <p className={cn("text-[11px] leading-relaxed font-medium", isDark ? "text-slate-400" : "text-slate-500")}>
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Scope, Budget & Timeline Requirements */}
        <div className="grid gap-4 sm:grid-cols-3 pt-2">
          <div className="space-y-2">
            <Label className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>Project Type / Market Scope</Label>
            <Select value={scopeType} onValueChange={setScopeType}>
              <SelectTrigger
                className={cn(
                  "h-11 rounded-xl text-xs font-semibold",
                  isDark ? "bg-black/60 border-white/15 text-white" : "bg-slate-50 border-slate-200"
                )}
              >
                <SelectValue placeholder="Select Scope" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-[#0d0d12] border-white/15 text-white" : ""}>
                {config.scopeOptions.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-xs">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>Estimated Budget Range</Label>
              {budget === "Custom Amount (Enter Manually)" && (
                <button
                  type="button"
                  onClick={() => setBudget(config.budgetTiers[0] || "$2,500 – $5,000")}
                  className={cn("text-[10px] font-bold hover:underline cursor-pointer", isDark ? "text-purple-400" : "text-blue-600")}
                >
                  Reset to Tiers
                </button>
              )}
            </div>
            <Select value={budget} onValueChange={(val) => {
              setBudget(val);
              if (val === "Custom Amount (Enter Manually)" && !customBudget) {
                setCustomBudget("$2,500");
              }
            }}>
              <SelectTrigger
                className={cn(
                  "h-11 rounded-xl text-xs font-semibold",
                  isDark ? "bg-black/60 border-white/15 text-white" : "bg-slate-50 border-slate-200"
                )}
              >
                <SelectValue placeholder="Select Budget" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-[#0d0d12] border-white/15 text-white" : ""}>
                {config.budgetTiers.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-xs font-medium">
                    {opt}
                  </SelectItem>
                ))}
                <SelectItem value="Custom Amount (Enter Manually)" className={cn("text-xs font-extrabold", isDark ? "text-purple-400" : "text-blue-600")}>
                  ✏️ Custom Amount (Enter Manually)
                </SelectItem>
              </SelectContent>
            </Select>

            {budget === "Custom Amount (Enter Manually)" && (
              <div className="pt-1.5 animate-in fade-in slide-in-from-top-1 duration-200 space-y-1">
                <div className="relative">
                  <span className={cn("absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-extrabold", isDark ? "text-purple-400" : "text-blue-600")}>$</span>
                  <Input
                    type="text"
                    value={customBudget}
                    onChange={(e) => setCustomBudget(e.target.value)}
                    placeholder="2,500"
                    className={cn(
                      "h-11 pl-8 rounded-xl text-xs font-black shadow-2xs",
                      isDark
                        ? "bg-black/70 border-purple-500/50 text-white focus:bg-black/90"
                        : "bg-blue-50/50 border-blue-300 text-blue-900 focus:bg-white"
                    )}
                  />
                </div>
                <p className={cn("text-[10px] font-medium", isDark ? "text-slate-400" : "text-slate-500")}>
                  Base entry tier starts at $2,500 USD. Enter your exact target budget allocation.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>Target Launch Timeline</Label>
            <Select value={timeline} onValueChange={setTimeline}>
              <SelectTrigger
                className={cn(
                  "h-11 rounded-xl text-xs font-semibold",
                  isDark ? "bg-black/60 border-white/15 text-white" : "bg-slate-50 border-slate-200"
                )}
              >
                <SelectValue placeholder="Select Timeline" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-[#0d0d12] border-white/15 text-white" : ""}>
                {config.timelines.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-xs">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Step 3: Contact & Business Information */}
        <div className={cn("space-y-4 pt-4", isDark ? "border-t border-white/10" : "border-t border-slate-100")}>
          <Label className={cn("text-xs font-extrabold uppercase tracking-wider", isDark ? "text-slate-400" : "text-slate-500")}>
            2. Contact &amp; Business Details
          </Label>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="fullName" className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fullName"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Sarah Jenkins"
                className={cn(
                  "h-11 rounded-xl text-xs",
                  isDark ? "bg-black/60 border-white/15 text-white placeholder:text-slate-500" : "bg-slate-50 border-slate-200"
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>
                Work Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={cn(
                  "h-11 rounded-xl text-xs",
                  isDark ? "bg-black/60 border-white/15 text-white placeholder:text-slate-500" : "bg-slate-50 border-slate-200"
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone" className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>
                Phone Number (USA / Int) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className={cn(
                  "h-11 rounded-xl text-xs",
                  isDark ? "bg-black/60 border-white/15 text-white placeholder:text-slate-500" : "bg-slate-50 border-slate-200"
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="companyName" className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>
                Company / Organization Name
              </Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Acme Corp / Brand Name"
                className={cn(
                  "h-11 rounded-xl text-xs",
                  isDark ? "bg-black/60 border-white/15 text-white placeholder:text-slate-500" : "bg-slate-50 border-slate-200"
                )}
              />
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <Label htmlFor="projectDetails" className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>
              Project Description &amp; Specific Goals
            </Label>
            <Textarea
              id="projectDetails"
              rows={3}
              value={projectDetails}
              onChange={(e) => setProjectDetails(e.target.value)}
              placeholder="Describe your current challenge, target deliverables, key features, or reference websites..."
              className={cn(
                "rounded-xl text-xs",
                isDark ? "bg-black/60 border-white/15 text-white placeholder:text-slate-500" : "bg-slate-50 border-slate-200"
              )}
            />
          </div>
        </div>

        {/* Step 4: Attachment Uploader */}
        <div className={cn("space-y-2 pt-2", isDark ? "border-t border-white/10" : "border-t border-slate-100")}>
          <div className="flex items-center justify-between">
            <Label className={cn("text-xs font-bold", isDark ? "text-slate-300" : "text-slate-700")}>
              4. Upload PRD, Design Briefs, or Reference Files (Optional)
            </Label>
            <span className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>PDF, DOCX, PNG, JPG (up to 15MB)</span>
          </div>
          <FileUploader files={files} onChange={setFiles} />
        </div>

        {/* Submit Action Button */}
        <div className={cn("pt-4 flex flex-col sm:flex-row items-center justify-between gap-4", isDark ? "border-t border-white/10" : "border-t border-slate-100")}>
          <div className={cn("flex items-center gap-2 text-xs font-medium", isDark ? "text-slate-400" : "text-slate-500")}>
            <Lock className="h-4 w-4 text-emerald-400" />
            <span>Strict NDA Protection • Specialists will review documents and call you back</span>
          </div>

          <Button
            type="submit"
            disabled={loading}
            size="lg"
            className={cn(
              "w-full sm:w-auto rounded-full font-extrabold text-xs px-8 py-3.5 shadow-lg transition-transform active:scale-95 cursor-pointer",
              isDark
                ? "bg-white text-black hover:bg-slate-200 shadow-purple-950/40"
                : "bg-[#0F52FF] hover:bg-blue-700 text-white shadow-blue-600/30"
            )}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting Request...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Submit Intake Request <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
