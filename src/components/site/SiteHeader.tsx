import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  FileText,
  Globe,
  LogOut,
  Menu,
  Phone,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { OFFICE_LOCATION } from "@/data/mock-data";
import { useAuth } from "@/lib/auth-context";
import { useVertical } from "@/lib/subdomain-context";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { isPassport, isSoftware, isMarketing, getDomainUrl } = useVertical();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-2 sm:top-3.5 left-0 right-0 z-50 w-full max-w-7xl mx-auto px-3 sm:px-6 pointer-events-none transition-all duration-300">
      {/* Floating Modern Capsule Navbar */}
      <div
        className={`pointer-events-auto w-full rounded-full transition-all duration-300 px-3 sm:px-4 xl:px-5 py-2 flex items-center justify-between gap-2 xl:gap-3 ${
          isSoftware
            ? scrolled
              ? "bg-black/85 backdrop-blur-xl border border-white/15 text-white shadow-2xl shadow-purple-950/30"
              : "bg-black/65 backdrop-blur-lg border border-white/10 text-white shadow-lg"
            : scrolled
              ? "bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-xl shadow-slate-900/5"
              : "bg-white/90 backdrop-blur-lg border border-slate-200/80 shadow-lg shadow-slate-900/5"
        }`}
        style={{
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "blur(16px)",
          backdropFilter: scrolled ? "blur(24px)" : "blur(16px)",
        }}
      >
        {/* Brand Logo & Subtle Domain Identifier */}
        <div className="flex items-center gap-2 xl:gap-2.5 shrink-0">
          <Link to="/" className="flex items-center gap-2 group py-0.5">
            <img
              src={isSoftware ? "/logo-rect-dark.webp" : "/logo-rect.webp"}
              alt="One World Solutions"
              className="h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {isPassport && (
            <span className="hidden lg:inline-block pl-2 xl:pl-2.5 border-l border-slate-200 text-[10px] xl:text-[11px] font-medium text-slate-500 tracking-tight whitespace-nowrap">
              Expedited Consular Desk
            </span>
          )}
          {isSoftware && (
            <span className="hidden lg:inline-block pl-2 xl:pl-2.5 border-l border-white/20 text-[10px] xl:text-[11px] font-medium text-purple-300 tracking-tight whitespace-nowrap">
              Custom Software &amp; AI
            </span>
          )}
          {isMarketing && (
            <span className="hidden lg:inline-block pl-2 xl:pl-2.5 border-l border-slate-200 text-[10px] xl:text-[11px] font-medium text-rose-600 tracking-tight whitespace-nowrap">
              Growth &amp; PPC Desk
            </span>
          )}
        </div>

        {/* Desktop Navigation Links — Passport Main Domain */}
        {isPassport && (
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            <Link
              to="/"
              preload="intent"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-blue-600 font-semibold" }}
              className="rounded-full px-2.5 xl:px-3 py-1 xl:py-1.5 text-[11px] xl:text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
            >
              Home
            </Link>

            {/* Passport Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full px-2.5 xl:px-3 py-1 xl:py-1.5 text-[11px] xl:text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 flex items-center gap-1 cursor-pointer whitespace-nowrap">
                  <span>Passport Services</span>
                  <ChevronDown className="h-3 w-3 text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-80 p-2 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-slate-200 z-[9999]"
              >
                <DropdownMenuItem asChild>
                  <Link
                    to="/passport/$service"
                    params={{ service: "passport-renewal" }}
                    className="p-2.5 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors block"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">Passport Renewal</span>
                      <span className="text-[10px] font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        24H Rush
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Expiring or expired adult &amp; child passport books
                    </p>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    to="/passport/$service"
                    params={{ service: "oci" }}
                    className="p-2.5 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors block"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">OCI Card Application</span>
                      <span className="text-[10px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                        NRI Specialist
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      New registration, adult renewals &amp; minor cards
                    </p>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    to="/passport/$service"
                    params={{ service: "renunciation" }}
                    className="p-2.5 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors block"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">Surrender / Renunciation</span>
                      <span className="text-[10px] font-medium bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">
                        Mandatory
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Post-naturalization foreign passport surrender
                    </p>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    to="/passport/$service"
                    params={{ service: "emergency-certificate" }}
                    className="p-2.5 rounded-xl cursor-pointer hover:bg-rose-50/50 transition-colors block"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-rose-700">Emergency Travel Pass</span>
                      <span className="text-[10px] font-medium bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full">
                        Same-Day
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Urgent return travel within 24 to 72 hours
                    </p>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    to="/passport/$service"
                    params={{ service: "e-visa" }}
                    className="p-2.5 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors block"
                  >
                    <span className="text-xs font-semibold text-slate-900">Global E-Visas &amp; Permits</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      UK ETA, Brazil, Kenya &amp; entry clearances
                    </p>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    to="/passport/$service"
                    params={{ service: "lost-damaged-passport" }}
                    className="p-2.5 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors block"
                  >
                    <span className="text-xs font-semibold text-slate-900">Lost or Damaged Passport</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Police report guidance &amp; expedited replacement
                    </p>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/passport/$service"
              params={{ service: "emergency-certificate" }}
              preload="intent"
              activeProps={{ className: "bg-rose-50 text-rose-700 font-semibold" }}
              className="rounded-full px-2 xl:px-2.5 py-1 text-[11px] xl:text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50/80 transition-colors flex items-center gap-1"
            >
              <Zap className="h-3 w-3 fill-rose-600 text-rose-600" />
              <span>24H Rush</span>
            </Link>

            <Link
              to="/track"
              preload="intent"
              activeProps={{ className: "text-blue-600 font-semibold" }}
              className="rounded-full px-2 xl:px-2.5 py-1 xl:py-1.5 text-[11px] xl:text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
            >
              Track Status
            </Link>

            <Link
              to="/book"
              preload="intent"
              activeProps={{ className: "text-blue-600 font-semibold" }}
              className="rounded-full px-2 xl:px-2.5 py-1 xl:py-1.5 text-[11px] xl:text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
            >
              Consultation
            </Link>

            {/* Other Services Switcher Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full px-2 xl:px-2.5 py-1 xl:py-1.5 text-[11px] xl:text-xs font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap">
                  <Globe className="h-3 w-3 text-slate-400" />
                  <span>Other Services</span>
                  <ChevronDown className="h-2.5 w-2.5 text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-72 p-2 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-slate-200 z-[9999]"
              >
                <DropdownMenuLabel className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 py-1">
                  ABHIPRIYA GROUPS LLC Services
                </DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <a
                    href={getDomainUrl("software")}
                    className="p-2 rounded-xl cursor-pointer hover:bg-indigo-50 block transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900 group-hover:text-indigo-700">
                        Custom Software &amp; AI
                      </span>
                      <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-indigo-600" />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Web apps, SaaS platforms &amp; workflow automation
                    </p>
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={getDomainUrl("marketing")}
                    className="p-2 rounded-xl cursor-pointer hover:bg-rose-50 block transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900 group-hover:text-rose-700">
                        Digital Marketing &amp; SEO
                      </span>
                      <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-rose-600" />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Google Ads, organic rankings &amp; CRO growth
                    </p>
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        )}

        {/* Desktop Navigation Links — Software Subdomain */}
        {isSoftware && (
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/web-development"
              preload="intent"
              activeProps={{ className: "bg-white/15 text-white font-semibold" }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Web &amp; SaaS
            </Link>
            <Link
              to="/agentic-ai-platform"
              preload="intent"
              activeProps={{ className: "bg-white/15 text-white font-semibold" }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Agentic AI
            </Link>
            <Link
              to="/whatsapp-automation-tool"
              preload="intent"
              activeProps={{ className: "bg-emerald-500/20 text-emerald-300 font-semibold" }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-emerald-300 hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              WhatsApp Engine
            </Link>
            <Link
              to="/track"
              preload="intent"
              activeProps={{ className: "bg-white/15 text-white font-semibold" }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Track Project
            </Link>
            <a
              href={getDomainUrl("passport")}
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-purple-300 hover:text-white hover:bg-white/10 flex items-center gap-1 whitespace-nowrap transition-colors"
            >
              Passport Portal <ExternalLink className="h-3 w-3" />
            </a>
          </nav>
        )}

        {/* Desktop Navigation Links — Marketing Subdomain */}
        {isMarketing && (
          <nav className="hidden lg:flex items-center gap-0.5">
            <Link
              to="/digital-marketing"
              preload="intent"
              activeProps={{ className: "bg-rose-50 text-rose-700 font-semibold" }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-rose-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              SEO &amp; PPC Growth
            </Link>
            <Link
              to="/track"
              preload="intent"
              activeProps={{ className: "bg-rose-50 text-rose-700 font-semibold" }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-rose-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Track Campaign
            </Link>
            <a
              href={getDomainUrl("passport")}
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1 whitespace-nowrap"
            >
              Passport Portal <ExternalLink className="h-3 w-3" />
            </a>
          </nav>
        )}

        {/* Right Desktop Controls & Primary Action Button */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 shrink-0">
          {/* Direct Phone Line Pill — Always visible on desktop */}
          <a
            href={`tel:${OFFICE_LOCATION.phone}`}
            className={`inline-flex items-center gap-1.5 text-[11px] xl:text-xs font-medium px-2.5 xl:px-3 py-1 xl:py-1.5 rounded-full transition-colors whitespace-nowrap ${
              isSoftware
                ? "text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/10"
                : "text-slate-600 hover:text-blue-600 bg-slate-100/90 hover:bg-slate-200/70"
            }`}
          >
            <Phone className={`h-3 w-3 shrink-0 ${isSoftware ? "text-purple-300" : "text-blue-600"}`} />
            <span>{OFFICE_LOCATION.phone}</span>
          </a>

          {/* User Account / Login */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`inline-flex items-center gap-1.5 xl:gap-2 rounded-full px-2 xl:px-2.5 py-1 text-[11px] xl:text-xs font-medium cursor-pointer transition-colors shadow-2xs ${
                    isSoftware
                      ? "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                      : "border border-slate-200 bg-slate-50/80 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <div className="h-4.5 w-4.5 xl:h-5 xl:w-5 rounded-full bg-blue-600 text-white font-bold grid place-items-center text-[9px] xl:text-[10px]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[70px] xl:max-w-[90px] truncate text-[11px] xl:text-xs">{user.name}</span>
                  <ChevronDown className="h-2.5 w-2.5 text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 p-2 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200 z-[9999]"
              >
                <DropdownMenuLabel className="font-normal px-2 py-1.5">
                  <p className="text-xs font-semibold text-slate-900">{user.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/account" className="cursor-pointer text-xs py-2 font-medium flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-blue-600" /> My Applications
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-xs py-2 font-medium text-rose-600 flex items-center gap-2"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              to="/auth/login"
              className={`rounded-full px-2 xl:px-2.5 py-1 xl:py-1.5 text-[11px] xl:text-xs font-medium transition-colors whitespace-nowrap ${
                isSoftware
                  ? "text-slate-300 hover:text-white hover:bg-white/10"
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              Client Login
            </Link>
          )}

          {/* Primary CTA Button */}
          <Button
            asChild
            size="sm"
            className={`rounded-full font-semibold text-[11px] xl:text-xs px-3 xl:px-4 h-7.5 xl:h-8 shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1 whitespace-nowrap ${
              isSoftware
                ? "bg-white hover:bg-slate-200 text-black shadow-purple-950/40"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {isSoftware ? (
              <a href="#intake-form">
                Start Project <ArrowRight className="h-3 w-3 ml-0.5" />
              </a>
            ) : (
              <Link to="/passport/$service" params={{ service: "passport-renewal" }}>
                Start Intake <ArrowRight className="h-3 w-3 ml-0.5" />
              </Link>
            )}
          </Button>
        </div>

        {/* Mobile Controls (< 1024px) */}
        <div className="flex lg:hidden items-center gap-1.5">
          <a
            href={`tel:${OFFICE_LOCATION.phone}`}
            className={`p-1.5 rounded-full transition-colors ${
              isSoftware
                ? "border border-white/15 text-purple-300 hover:bg-white/10"
                : "border border-slate-200 text-blue-600 hover:bg-blue-50"
            }`}
            aria-label="Call Hotline"
          >
            <Phone className="h-3.5 w-3.5" />
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className={`rounded-full font-medium text-xs gap-1 px-3 h-8 cursor-pointer shadow-2xs ${
                  isSoftware
                    ? "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                    : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
                }`}
                aria-label="Open Navigation Menu"
              >
                <Menu className={`h-3.5 w-3.5 ${isSoftware ? "text-white" : "text-slate-800"}`} />
                <span>Menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className={`w-[85vw] max-w-sm overflow-y-auto p-6 z-[9999] ${
                isSoftware ? "bg-[#0d0d12] border-l border-white/10 text-white" : "bg-white text-slate-900"
              }`}
            >
              <div className="flex flex-col gap-5 mt-2">
                {/* Emergency / Support Hotline in Drawer */}
                <div
                  className={`p-3.5 rounded-2xl border ${
                    isSoftware
                      ? "bg-purple-950/40 border-purple-500/30"
                      : "bg-blue-50 border-blue-200/80"
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      isSoftware ? "text-purple-300" : "text-blue-600"
                    }`}
                  >
                    Direct Desk Support
                  </p>
                  <a
                    href={`tel:${OFFICE_LOCATION.phone}`}
                    className={`text-base font-bold block mt-0.5 ${
                      isSoftware ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {OFFICE_LOCATION.phone}
                  </a>
                  <p className={`text-[11px] mt-0.5 ${isSoftware ? "text-slate-400" : "text-slate-500"}`}>
                    Chicago Operations Desk • Available Today
                  </p>
                </div>

                {/* Software Mobile Navigation */}
                {isSoftware ? (
                  <div className="space-y-1">
                    <div className="pb-1">
                      <p className="px-3.5 text-[10px] font-semibold uppercase tracking-wider text-purple-400">
                        Software &amp; AI Capabilities
                      </p>
                    </div>

                    <Link
                      to="/web-development"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white"
                    >
                      Web &amp; SaaS Platforms
                    </Link>
                    <Link
                      to="/agentic-ai-platform"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      Agentic AI Platform
                    </Link>
                    <Link
                      to="/whatsapp-automation-tool"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      WhatsApp Automation Engine
                    </Link>
                    <Link
                      to="/track"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      Track Active Project
                    </Link>
                    <Link
                      to="/book"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      Schedule Technical Scoping Call
                    </Link>
                    <Link
                      to="/auth/login"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                    >
                      Client Portal Login
                    </Link>

                    {/* Return to Passport */}
                    <div className="pt-3 border-t border-white/10">
                      <p className="px-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Other Portals
                      </p>
                      <div className="mt-1 space-y-1">
                        <a
                          href={getDomainUrl("passport")}
                          className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-purple-300 hover:bg-white/10"
                        >
                          <span>Passport &amp; Consular Concierge</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={getDomainUrl("marketing")}
                          className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-rose-400 hover:bg-white/10"
                        >
                          <span>Digital Marketing &amp; SEO</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Passport Mobile Navigation */
                  <div className="space-y-1">
                    <Link
                      to="/"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100"
                    >
                      Home
                    </Link>

                    <div className="pt-2 pb-1">
                      <p className="px-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Passport Services
                      </p>
                    </div>

                    <Link
                      to="/passport/$service"
                      params={{ service: "passport-renewal" }}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-blue-50"
                    >
                      Passport Renewal (Adult &amp; Child)
                    </Link>
                    <Link
                      to="/passport/$service"
                      params={{ service: "oci" }}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-blue-50"
                    >
                      OCI Card Application &amp; Renewal
                    </Link>
                    <Link
                      to="/passport/$service"
                      params={{ service: "renunciation" }}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-blue-50"
                    >
                      Surrender &amp; Renunciation Certificate
                    </Link>
                    <Link
                      to="/passport/$service"
                      params={{ service: "emergency-certificate" }}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      24-Hour Emergency Rush
                    </Link>
                    <Link
                      to="/passport/$service"
                      params={{ service: "e-visa" }}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-blue-50"
                    >
                      Global E-Visas
                    </Link>
                    <Link
                      to="/passport/$service"
                      params={{ service: "lost-damaged-passport" }}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-blue-50"
                    >
                      Lost or Damaged Passport
                    </Link>

                    <div className="pt-3 pb-1 border-t border-slate-100">
                      <p className="px-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Client Tools
                      </p>
                    </div>

                    <Link
                      to="/track"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                    >
                      Track Active Application
                    </Link>
                    <Link
                      to="/book"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                    >
                      Schedule Specialist Call
                    </Link>
                    <Link
                      to="/auth/login"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                    >
                      Client Portal Sign In
                    </Link>

                    {/* Sister Divisions */}
                    <div className="pt-3 border-t border-slate-100">
                      <p className="px-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Other Divisions
                      </p>
                      <div className="mt-1 space-y-1">
                        <a
                          href={getDomainUrl("software")}
                          className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
                        >
                          <span>Custom Software &amp; AI</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={getDomainUrl("marketing")}
                          className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                        >
                          <span>Digital Marketing &amp; SEO</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <Button
                    asChild
                    className={`w-full h-10 font-semibold text-xs rounded-full cursor-pointer ${
                      isSoftware
                        ? "bg-white text-black hover:bg-slate-200 shadow-md"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                    }`}
                  >
                    {isSoftware ? (
                      <a href="#intake-form" onClick={() => setOpen(false)}>
                        Start Project Intake <ArrowRight className="h-3 w-3 ml-1" />
                      </a>
                    ) : (
                      <Link
                        to="/passport/$service"
                        params={{ service: "passport-renewal" }}
                        onClick={() => setOpen(false)}
                      >
                        Start Passport Intake
                      </Link>
                    )}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
