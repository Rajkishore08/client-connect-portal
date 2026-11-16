import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Layers, Sparkles, X, CalendarCheck, Zap, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useVertical } from "@/lib/subdomain-context";

export interface CapabilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  tag?: string;
  deliverables?: string[];
  processSteps?: { step: string; title: string; desc: string }[];
}

const DEFAULT_CAPABILITIES: CapabilityItem[] = [
  {
    id: "01",
    title: "Passport Renewal Services",
    subtitle: "24-Hour to 14-Day Speed Tiers",
    description:
      "Fast-track your international passport renewal with error-free application preparation, form validation, and guaranteed expedited queue processing.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200",
    link: "/passport/passport-renewal",
    tag: "Most Popular",
  },
  {
    id: "02",
    title: "OCI Application",
    subtitle: "Overseas Citizenship of India",
    description:
      "Seamless OCI card application processing & renewal guidance. Includes complete document audit, photo compliance check, and end-to-end status tracking.",
    image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1200",
    link: "/passport/oci",
    tag: "Global Specialty",
  },
  {
    id: "03",
    title: "Global E-Visas & Entry Permits",
    subtitle: "UK ETA, Brazil, Kenya & Global Permits",
    description:
      "Guaranteed electronic visa filing for international business & travel. Receive official electronic travel authorizations directly in your email in 24–48 hours.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200",
    link: "/passport/e-visa",
  },
  {
    id: "04",
    title: "Emergency 24H Rush",
    subtitle: "Same-Day Hand Carry Courier",
    description:
      "Immediate emergency appointment booking & hand-carry courier dispatch for urgent flight departures scheduled within 24 to 48 hours.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200",
    link: "/passport/lost-damaged-passport",
    tag: "Emergency Rush",
  },
  {
    id: "05",
    title: "Renunciation & Surrender",
    subtitle: "Former Citizenship Surrender",
    description:
      "Official surrender declaration filing and former passport cancellation following naturalization, fully compliant with consular regulations.",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1200",
    link: "/passport/renunciation",
  },
];

export function InteractiveCapabilitiesGallery({
  items = DEFAULT_CAPABILITIES,
  badgeText = "TAILORED EXPERTISE",
  mainHeading = "Expedited Services & Core Capabilities",
  mainSubheading = "Explore our custom web applications, SaaS platforms, and UI/UX design systems engineered for scale.",
}: {
  items?: CapabilityItem[];
  badgeText?: string;
  mainHeading?: string;
  mainSubheading?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedModalItem, setSelectedModalItem] = useState<CapabilityItem | null>(null);

  useEffect(() => {
    if (activeIdx >= items.length) {
      setActiveIdx(0);
    }
  }, [items, activeIdx]);

  const fallbackItem = DEFAULT_CAPABILITIES[0]!;
  const activeItem: CapabilityItem = items[activeIdx] ?? items[0] ?? fallbackItem;

  const { isSoftware } = useVertical();

  const handleExploreClick = (e: React.MouseEvent, item: CapabilityItem) => {
    if (item.link.startsWith("#") || item.deliverables) {
      e.preventDefault();
      setSelectedModalItem(item);
    }
  };

  return (
    <section className="space-y-8 sm:space-y-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div className="space-y-6">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider",
                isSoftware
                  ? "border border-purple-500/30 bg-purple-950/60 text-purple-300"
                  : "border border-primary/30 bg-primary-soft text-primary"
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {badgeText}
            </span>

            <h2
              className={cn(
                "mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl",
                isSoftware ? "text-white" : "text-foreground"
              )}
            >
              {mainHeading}
            </h2>

            <p
              className={cn(
                "mt-2 text-xs sm:text-sm leading-relaxed",
                isSoftware ? "text-slate-300" : "text-muted-foreground"
              )}
            >
              {mainSubheading}
            </p>
          </div>

          <div
            className={cn(
              "rounded-3xl p-6 backdrop-blur-xl transition-all duration-300 shadow-xl",
              isSoftware
                ? "border border-white/10 bg-[#0d0d12]/90"
                : "rounded-2xl border border-border/90 bg-muted/40 shadow-xs"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={cn(
                  "flex items-center gap-2 font-bold text-base",
                  isSoftware ? "text-white" : "text-primary"
                )}
              >
                <Layers className={cn("h-4.5 w-4.5 shrink-0", isSoftware ? "text-purple-400" : "text-primary")} />
                <span className="truncate">{activeItem.title}</span>
              </div>
              <span
                className={cn(
                  "text-xs font-mono font-bold",
                  isSoftware ? "text-purple-400" : "text-muted-foreground"
                )}
              >
                {activeItem.id} / {String(items.length).padStart(2, "0")}
              </span>
            </div>

            <p
              className={cn(
                "mt-3 text-xs leading-relaxed sm:text-sm",
                isSoftware ? "text-slate-300" : "text-foreground/80"
              )}
            >
              {activeItem.description}
            </p>

            <div className="mt-5 flex items-center gap-3">
              {activeItem.link.startsWith("/") && !activeItem.deliverables ? (
                <Link
                  to={activeItem.link}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-all shadow-md",
                    isSoftware
                      ? "bg-white text-black hover:bg-slate-200 shadow-purple-950/40"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/20"
                  )}
                >
                  Explore Service Details <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={(e) => handleExploreClick(e, activeItem)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-all shadow-md cursor-pointer",
                    isSoftware
                      ? "bg-white text-black hover:bg-slate-200 shadow-purple-950/40"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/20"
                  )}
                >
                  Explore Service Details <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex h-[440px] sm:h-[480px] w-full gap-2 sm:gap-3 overflow-hidden rounded-2xl">
          {items.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "relative h-full cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 ease-out select-none",
                  isActive
                    ? isSoftware
                      ? "flex-[3.5] border-2 border-purple-500 shadow-[0_4px_30px_rgba(168,85,247,0.4)]"
                      : "flex-[3.5] border-2 border-primary shadow-[0_4px_25px_rgba(9,117,138,0.3)]"
                    : isSoftware
                      ? "flex-1 border border-white/10 bg-white/5 opacity-80 hover:opacity-100 hover:border-purple-400/50"
                      : "flex-1 border border-border/80 bg-muted/60 opacity-85 hover:opacity-100 hover:border-primary/50"
                )}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200";
                  }}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-700",
                    isActive ? "scale-105 saturate-120" : "scale-100 saturate-100 opacity-95 group-hover:scale-105"
                  )}
                />

                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-300",
                    isActive
                      ? "bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"
                      : "bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
                  )}
                />

                {isActive ? (
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white animate-fadeIn">
                    {item.tag && (
                      <span
                        className={cn(
                          "mb-2 inline-block rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-xs",
                          isSoftware ? "bg-purple-600 text-white" : "bg-primary text-primary-foreground"
                        )}
                      >
                        {item.tag}
                      </span>
                    )}
                    <h3 className="text-lg font-extrabold sm:text-xl text-white">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-200">{item.description}</p>
                    
                    {item.link.startsWith("/") && !item.deliverables ? (
                      <Link
                        to={item.link}
                        className={cn(
                          "mt-3 inline-flex items-center gap-1.5 text-xs font-bold hover:underline",
                          isSoftware ? "text-purple-300" : "text-blue-300"
                        )}
                      >
                        Explore Service Details <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExploreClick(e, item);
                        }}
                        className={cn(
                          "mt-3 inline-flex items-center gap-1.5 text-xs font-bold hover:underline cursor-pointer",
                          isSoftware ? "text-purple-300" : "text-blue-300"
                        )}
                      >
                        Explore Service Details <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-2">
                    <span className="writing-vertical-rl text-xs font-bold uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] whitespace-nowrap rotate-180">
                      {item.title}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {selectedModalItem && (
        <Dialog open={!!selectedModalItem} onOpenChange={() => setSelectedModalItem(null)}>
          <DialogContent
            className={cn(
              "max-w-2xl w-[95vw] p-0 overflow-hidden shadow-2xl rounded-3xl z-[200]",
              isSoftware
                ? "border border-white/15 bg-[#0d0d12] text-white"
                : "border border-slate-200 bg-white text-slate-900"
            )}
          >
            <div
              className={cn(
                "p-6 relative overflow-hidden flex items-center justify-between border-b",
                isSoftware ? "bg-black/80 text-white border-white/10" : "bg-slate-900 text-white border-slate-800"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "h-10 w-10 rounded-2xl grid place-items-center shrink-0 border",
                    isSoftware
                      ? "bg-purple-950/60 text-purple-300 border-purple-500/40"
                      : "bg-blue-600/20 text-blue-400 border-blue-500/30"
                  )}
                >
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <DialogTitle className="text-lg font-extrabold text-white font-display">
                    {selectedModalItem.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-slate-400 font-medium">
                    {selectedModalItem.subtitle}
                  </DialogDescription>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModalItem(null)}
                className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 grid place-items-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={cn(
                "p-6 max-h-[75vh] overflow-y-auto space-y-6 text-xs",
                isSoftware ? "text-slate-300" : "text-slate-700"
              )}
            >
              <div
                className={cn(
                  "p-4 rounded-2xl space-y-2 border",
                  isSoftware
                    ? "bg-purple-950/30 border-purple-500/30 text-purple-200"
                    : "bg-blue-50/60 border-blue-200/80 text-slate-700"
                )}
              >
                <Badge
                  variant="outline"
                  className={cn(
                    "font-bold text-[10px] uppercase",
                    isSoftware
                      ? "bg-purple-950 text-purple-300 border-purple-400/50"
                      : "bg-blue-100 text-blue-700 border-blue-300"
                  )}
                >
                  OVERVIEW &amp; SCOPE
                </Badge>
                <p className="text-xs leading-relaxed font-medium">
                  {selectedModalItem.description}
                </p>
              </div>

              <div className="space-y-3">
                <h4
                  className={cn(
                    "text-sm font-extrabold flex items-center gap-2 font-display",
                    isSoftware ? "text-white" : "text-slate-900"
                  )}
                >
                  <CheckCircle2 className={cn("h-4 w-4", isSoftware ? "text-purple-400" : "text-blue-600")} /> Key Deliverables &amp; Technical Capabilities
                </h4>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(selectedModalItem.deliverables || [
                    "Bespoke React / Next.js architecture",
                    "Custom responsive UI/UX design system",
                    "API integration & database sync",
                    "SEO, performance & WCAG accessibility",
                    "Security audit & SSL encryption",
                    "Cloud deployment & staging preview",
                  ]).map((item, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold",
                        isSoftware
                          ? "bg-white/[0.04] border-white/10 text-slate-200"
                          : "bg-slate-50 border-slate-200 text-slate-800"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", isSoftware ? "bg-purple-400" : "bg-blue-600")} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4
                  className={cn(
                    "text-sm font-extrabold flex items-center gap-2 font-display",
                    isSoftware ? "text-white" : "text-slate-900"
                  )}
                >
                  <Zap className={cn("h-4 w-4", isSoftware ? "text-purple-400" : "text-blue-600")} /> Step-by-Step Delivery Roadmap
                </h4>
                <div className="space-y-2.5">
                  {(selectedModalItem.processSteps || [
                    { step: "Step 1", title: "Discovery & Architecture Scoping", desc: "30-min technical consultation, wireframe approval, and scope lock." },
                    { step: "Step 2", title: "UI/UX Prototype & Component Design", desc: "Crafting pixel-perfect design tokens, responsive layouts, and interactive demos." },
                    { step: "Step 3", title: "Agile Development Sprint", desc: "Full-stack coding, database setup, API webhooks, and automated testing." },
                    { step: "Step 4", title: "QA Audit & Production Launch", desc: "Vercel/AWS staging deployment, performance optimization, and handover." },
                  ]).map((proc, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "p-3 rounded-2xl border flex items-start gap-3",
                        isSoftware
                          ? "bg-white/[0.04] border-white/10 text-slate-300"
                          : "bg-slate-50 border-slate-200"
                      )}
                    >
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-md font-extrabold text-[10px] shrink-0 text-white",
                          isSoftware ? "bg-purple-600" : "bg-blue-600"
                        )}
                      >
                        {proc.step}
                      </span>
                      <div>
                        <p className={cn("font-extrabold text-xs", isSoftware ? "text-white" : "text-slate-900")}>{proc.title}</p>
                        <p className="text-[11px] text-slate-400 font-medium leading-relaxed mt-0.5">{proc.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={cn("pt-4 border-t flex flex-col sm:flex-row items-center gap-3", isSoftware ? "border-white/10" : "border-slate-200")}>
                <Button
                  asChild
                  className={cn(
                    "w-full sm:flex-1 h-12 font-extrabold text-xs rounded-xl shadow-md cursor-pointer",
                    isSoftware
                      ? "bg-white text-black hover:bg-slate-200"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  )}
                  onClick={() => setSelectedModalItem(null)}
                >
                  <Link to="/book">
                    <CalendarCheck className="h-4 w-4 mr-2" /> Book Strategy Call
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  className={cn(
                    "w-full sm:flex-1 h-12 font-extrabold text-xs rounded-xl cursor-pointer",
                    isSoftware
                      ? "bg-white/10 hover:bg-white/20 text-white border-white/20"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300"
                  )}
                  onClick={() => {
                    setSelectedModalItem(null);
                    const intakeEl = document.getElementById("intake-form");
                    if (intakeEl) intakeEl.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Start Intake Form <ArrowRight className="h-4 w-4 ml-1.5" />
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
