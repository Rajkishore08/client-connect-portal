import { Link } from "@tanstack/react-router";
import { ExternalLink, Info, ShieldAlert, ShieldCheck } from "lucide-react";

import { OFFICE_LOCATION, TRUST_COPY } from "@/data/mock-data";
import { useVertical } from "@/lib/subdomain-context";

/** Inline disclaimer banner — prominently highlighted on every service page. */
export function TrustBanner({ className = "" }: { className?: string }) {
  const { isSoftware } = useVertical();

  if (isSoftware) {
    return (
      <div
        className={`rounded-2xl border border-white/10 bg-[#0d0d14]/90 backdrop-blur-xl p-4 sm:p-5 text-sm leading-relaxed text-white shadow-xl ${className}`}
      >
        <div className="flex items-start gap-3.5">
          <div className="h-9 w-9 rounded-xl bg-purple-500/20 text-purple-400 grid place-items-center shrink-0 border border-purple-500/40">
            <ShieldCheck className="h-5 w-5 text-purple-400" />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
                ENTERPRISE SOFTWARE &amp; AI GUARANTEE
              </span>
            </div>
            <p className="font-bold text-white text-xs sm:text-sm leading-snug">
              100% Exclusive Source Code &amp; Intellectual Property Ownership Handover upon project completion.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-medium pt-0.5">
              Protected by mutual non-disclosure agreement (NDA), enterprise cloud sandboxing, and SOC2 / OWASP compliance protocols.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border-2 border-amber-400/80 bg-gradient-to-r from-amber-50/90 via-orange-50/80 to-blue-50/90 backdrop-blur-xl p-4 sm:p-5 text-sm leading-relaxed text-slate-900 shadow-md ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="h-9 w-9 rounded-xl bg-amber-500/20 text-amber-700 grid place-items-center shrink-0 border border-amber-400/40 shadow-2xs">
          <ShieldAlert className="h-5 w-5 text-amber-700" />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/90 px-2 py-0.5 rounded-md border border-amber-300">
              OFFICIAL DISCLAIMER
            </span>
          </div>
          <p className="font-extrabold text-slate-900 text-xs sm:text-sm leading-snug">
            {TRUST_COPY.disclaimer}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed font-medium pt-0.5">
            {TRUST_COPY.fees}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const { isPassport, isSoftware, isMarketing, getDomainUrl } = useVertical();

  return (
    <footer
      className={`transition-colors ${
        isSoftware
          ? "mt-0 border-t border-white/10 bg-[#000000] text-white"
          : "mt-20 border-t border-border bg-card"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1 min-w-0 space-y-2.5">
            <Link to="/" className="inline-block">
              <img
                src={isSoftware ? "/logo-rect-dark.webp" : "/logo-rect.webp"}
                alt="One World Solutions"
                className="h-8.5 w-auto object-contain"
              />
            </Link>
            <p className={`text-xs font-bold ${isSoftware ? "text-purple-300" : "text-primary"}`}>
              {isPassport
                ? "USA's Premier Expedited Passport & Consular Services Concierge."
                : isSoftware
                  ? "Enterprise Software Architecture, SaaS Platforms & AI Agents."
                  : "Performance Digital Marketing, Technical SEO & High-ROI PPC."}
            </p>
            <div className="pt-1">
              <div
                className={`inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-xl text-xs font-medium shadow-2xs ${
                  isSoftware
                    ? "bg-white/[0.04] border border-white/10 text-slate-300"
                    : "bg-slate-100 border border-slate-200 text-slate-800"
                }`}
              >
                <span className={`font-semibold ${isSoftware ? "text-white" : "text-slate-900"}`}>
                  A Division of ABHIPRIYA GROUPS LLC
                </span>
                <span className={`hidden sm:inline ${isSoftware ? "text-slate-600" : "text-slate-300"}`}>•</span>
                <span className={`flex items-center gap-1 font-semibold ${isSoftware ? "text-purple-400" : "text-blue-700"}`}>
                  <ShieldCheck className={`h-3.5 w-3.5 shrink-0 ${isSoftware ? "text-purple-400" : "text-blue-600"}`} /> E-Verified Company
                </span>
              </div>
            </div>
            <p className={`text-xs font-semibold ${isSoftware ? "text-slate-200" : "text-foreground"}`}>
              Direct Desk: {OFFICE_LOCATION.phone} (Chicago, IL)
            </p>
            <p className={`text-xs ${isSoftware ? "text-slate-400" : "text-muted-foreground"}`}>
              Chicago Operations Desk • Nationwide US Processing
            </p>
            <p className={`text-xs ${isSoftware ? "text-slate-400" : "text-muted-foreground"}`}>
              {OFFICE_LOCATION.walkInStatus}
            </p>
          </div>

          {/* Column 2: Vertical-Specific Service Links */}
          <div>
            <h3 className={`text-xs font-mono font-bold uppercase tracking-wider ${isSoftware ? "text-purple-300" : "text-primary"}`}>
              {isPassport ? "Consular Services" : isSoftware ? "Software Services" : "Marketing Services"}
            </h3>
            <ul className={`mt-3.5 space-y-2.5 text-xs font-medium ${isSoftware ? "text-slate-400" : "text-muted-foreground"}`}>
              {isPassport && (
                <>
                  <li>
                    <Link to="/passport/$service" params={{ service: "passport-renewal" }} className="hover:text-foreground">
                      Passport Renewal (24H Rush)
                    </Link>
                  </li>
                  <li>
                    <Link to="/passport/$service" params={{ service: "oci" }} className="hover:text-foreground">
                      OCI Card Application
                    </Link>
                  </li>
                  <li>
                    <Link to="/passport/$service" params={{ service: "renunciation" }} className="hover:text-foreground">
                      Passport Surrender / Renunciation
                    </Link>
                  </li>
                  <li>
                    <Link to="/passport/$service" params={{ service: "emergency-certificate" }} className="hover:text-foreground">
                      Emergency Travel Certificate
                    </Link>
                  </li>
                  <li>
                    <Link to="/passport/$service" params={{ service: "e-visa" }} className="hover:text-foreground">
                      E-Visa &amp; Travel Entry
                    </Link>
                  </li>
                  <li>
                    <Link to="/passport/$service" params={{ service: "lost-damaged-passport" }} className="hover:text-foreground">
                      Lost or Damaged Passport
                    </Link>
                  </li>
                </>
              )}

              {isSoftware && (
                <>
                  <li>
                    <Link to="/web-development" className="hover:text-white transition-colors">
                      Custom Web &amp; SaaS Platforms
                    </Link>
                  </li>
                  <li>
                    <Link to="/agentic-ai-platform" className="hover:text-white transition-colors">
                      Agentic AI Platform
                    </Link>
                  </li>
                  <li>
                    <Link to="/whatsapp-automation-tool" className="hover:text-white transition-colors">
                      WhatsApp Automation Tool
                    </Link>
                  </li>
                </>
              )}

              {isMarketing && (
                <>
                  <li>
                    <Link to="/digital-marketing" className="hover:text-foreground">
                      Technical SEO &amp; Local Rankings
                    </Link>
                  </li>
                  <li>
                    <Link to="/digital-marketing" className="hover:text-foreground">
                      Google Ads &amp; Meta PPC Campaigns
                    </Link>
                  </li>
                  <li>
                    <Link to="/digital-marketing" className="hover:text-foreground">
                      Conversion Rate Optimization (CRO)
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Column 3: Portal & Action Links */}
          <div>
            <h3 className={`text-xs font-mono font-bold uppercase tracking-wider ${isSoftware ? "text-purple-300" : "text-primary"}`}>Client Portal</h3>
            <ul className={`mt-3.5 space-y-2.5 text-xs font-medium ${isSoftware ? "text-slate-400" : "text-muted-foreground"}`}>
              <li>
                <Link to="/account" className={`font-semibold ${isSoftware ? "text-purple-300 hover:text-white" : "text-primary hover:text-foreground"}`}>
                  My Applications
                </Link>
              </li>
              <li>
                <Link to="/track" className={isSoftware ? "hover:text-white transition-colors" : "hover:text-foreground"}>
                  Track Status Live
                </Link>
              </li>
              <li>
                <Link to="/book" className={isSoftware ? "hover:text-white transition-colors" : "hover:text-foreground"}>
                  Book Free Consultation
                </Link>
              </li>
              <li>
                <Link to="/auth/login" className={isSoftware ? "hover:text-white transition-colors" : "hover:text-foreground"}>
                  Sign In / Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Sister Portals & Legal */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className={`text-xs font-mono font-bold uppercase tracking-wider ${isSoftware ? "text-purple-300" : "text-primary"}`}>Sister Verticals</h3>
            <ul className={`mt-3.5 space-y-2.5 text-xs font-medium ${isSoftware ? "text-slate-400" : "text-muted-foreground"}`}>
              {isPassport ? (
                <>
                  <li>
                    <a
                      href={getDomainUrl("software")}
                      className="hover:text-foreground flex items-center justify-between text-indigo-600 font-semibold"
                    >
                      <span>Custom Software &amp; AI</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={getDomainUrl("marketing")}
                      className="hover:text-foreground flex items-center justify-between text-rose-600 font-semibold"
                    >
                      <span>Digital Marketing &amp; SEO</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a
                      href={getDomainUrl("passport")}
                      className={`flex items-center justify-between font-semibold ${
                        isSoftware ? "text-purple-300 hover:text-white" : "text-blue-600 hover:text-foreground"
                      }`}
                    >
                      <span>Passport &amp; Consular Concierge</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  {isSoftware ? (
                    <li>
                      <a
                        href={getDomainUrl("marketing")}
                        className="hover:text-white flex items-center justify-between text-rose-400 font-semibold"
                      >
                        <span>Digital Marketing &amp; SEO</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  ) : (
                    <li>
                      <a
                        href={getDomainUrl("software")}
                        className="hover:text-foreground flex items-center justify-between text-indigo-600 font-semibold"
                      >
                        <span>Custom Software &amp; AI</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  )}
                </>
              )}

              <li className={`pt-2 ${isSoftware ? "border-t border-white/10" : "border-t border-slate-200"}`}>
                <Link to="/privacy" className={isSoftware ? "hover:text-white transition-colors" : "hover:text-foreground"}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={isSoftware ? "hover:text-white transition-colors" : "hover:text-foreground"}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs ${
            isSoftware ? "border-t border-white/10 text-slate-400" : "border-t border-border/60 text-muted-foreground"
          }`}
        >
          <p>© {new Date().getFullYear()} One World Solutions • Operating under <strong className={isSoftware ? "text-white" : ""}>ABHIPRIYA GROUPS LLC</strong> (E-Verified Entity). All rights reserved.</p>
          <p className="text-[11px]">
            {isPassport
              ? "Official Private Passport & Consular Expediting Agency"
              : isSoftware
                ? "Enterprise Software Architecture & Custom Web Platforms"
                : "Performance Growth & Digital Marketing Agency"}
          </p>
        </div>
      </div>
    </footer>
  );
}
