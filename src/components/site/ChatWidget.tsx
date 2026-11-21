import { Bot, Code2, MessageCircle, RotateCcw, Send, ShieldCheck, Sparkles, TrendingUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sendChatMessage } from "@/lib/backend-stubs";
import { useVertical, type VerticalType } from "@/lib/subdomain-context";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const VERTICAL_CONFIG: Record<
  VerticalType,
  {
    title: string;
    subtitle: string;
    badge: string;
    greeting: string;
    placeholder: string;
    quickPrompts: string[];
  }
> = {
  passport: {
    title: "Passport & Consular Desk",
    subtitle: "Chicago Concierge Operations",
    badge: "Passport & Consular Services",
    greeting:
      "Hello! I am your **One World Passport & Consular Assistant**.\n\nHow can I help with your documents today?\n• **24-Hour Emergency Rush Filing**\n• **Expedited Passport Renewal** (Adult & Minor)\n• **OCI Registration & Surrender Certificates**\n• **Live Application Tracking** (Enter your OWS reference #)",
    placeholder: "Ask about passport renewal, rush filing, or track application...",
    quickPrompts: [
      "24-Hour Emergency Rush Filing",
      "Passport Renewal Checklist",
      "OCI Card Requirements",
      "Track My Application Status",
    ],
  },
  software: {
    title: "Software & AI Engineering",
    subtitle: "Enterprise Technical Architecture",
    badge: "Software, SaaS & AI Agents",
    greeting:
      "Hello! I am your **One World Software & AI Architecture Specialist**.\n\nWhat can we engineer for you?\n• **Custom Web Apps & Enterprise SaaS Platforms**\n• **Autonomous Agentic AI & RAG Vector Search**\n• **WhatsApp Workflow Automation Tool**\n• **100% Full IP & Source Code Ownership**",
    placeholder: "Ask about web apps, SaaS scoping, or AI agents...",
    quickPrompts: [
      "Custom SaaS & Web App Scoping",
      "Autonomous AI Agents & RAG",
      "WhatsApp Automation Engine",
      "Track Engineering Project Status",
    ],
  },
  marketing: {
    title: "Growth & Performance Desk",
    subtitle: "SEO & Digital Performance",
    badge: "Digital Growth & SEO",
    greeting:
      "Hello! I am your **One World Growth & Digital Marketing Strategist**.\n\nHow can we help scale your business?\n• **Technical SEO & Commercial Keyword Rankings**\n• **High-ROI Google & Meta PPC Campaigns**\n• **Conversion Rate Optimization (CRO)**\n• **Complimentary Search Performance Audits**",
    placeholder: "Ask about SEO audit, PPC ads, or lead generation...",
    quickPrompts: [
      "Request Free Technical SEO Audit",
      "High-ROI Google & Meta PPC Ads",
      "Conversion Rate Optimization (CRO)",
      "Track Marketing Campaign Status",
    ],
  },
};

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split("\n");

  return (
    <div className="space-y-1.5 font-sans leading-relaxed text-xs">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={lineIdx} className="h-1" />;

        // Helper to format inline **bold** text
        const parts = line.split(/(\*\*.*?\*\*)/g);
        const formattedContent = parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-bold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={pIdx}>{part}</span>;
        });

        // Bullet point format (• or -)
        if (trimmed.startsWith("•") || trimmed.startsWith("-")) {
          const bulletContent = trimmed.replace(/^[•-]\s*/, "");
          const bulletParts = bulletContent.split(/(\*\*.*?\*\*)/g);
          const formattedBullet = bulletParts.map((part, pIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={pIdx} className="font-bold text-slate-900">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return <span key={pIdx}>{part}</span>;
          });

          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-1 py-0.5 text-slate-800">
              <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <div className="flex-1">{formattedBullet}</div>
            </div>
          );
        }

        // Numbered list format (e.g. 1., 2.)
        if (/^\d+\.\s/.test(trimmed)) {
          const match = trimmed.match(/^(\d+\.)\s*(.*)$/);
          if (match) {
            const num = match[1];
            const content = match[2] ?? "";
            const numParts = content.split(/(\*\*.*?\*\*)/g);
            const formattedNum = numParts.map((part, pIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={pIdx} className="font-bold text-slate-900">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={pIdx}>{part}</span>;
            });

            return (
              <div key={lineIdx} className="flex items-start gap-2 pl-0.5 py-0.5 text-slate-800">
                <span className="font-bold text-primary font-mono text-[11px] shrink-0">{num}</span>
                <div className="flex-1">{formattedNum}</div>
              </div>
            );
          }
        }

        return <div key={lineIdx}>{formattedContent}</div>;
      })}
    </div>
  );
}

export function ChatWidget() {
  const { vertical } = useVertical();
  const config = VERTICAL_CONFIG[vertical] || VERTICAL_CONFIG.passport;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: `greeting-${vertical}`,
      role: "assistant",
      text: config.greeting,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync greeting when navigating between vertical pages/subdomains
  useEffect(() => {
    const currentConfig = VERTICAL_CONFIG[vertical] || VERTICAL_CONFIG.passport;
    setMessages((prev) => {
      // If user hasn't typed anything yet, switch greeting cleanly to match current vertical
      if (prev.length <= 1) {
        return [
          {
            id: `greeting-${vertical}`,
            role: "assistant",
            text: currentConfig.greeting,
          },
        ];
      }
      return prev;
    });
  }, [vertical]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const history = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    try {
      const reply = await sendChatMessage(trimmed, history, vertical);
      setTyping(false);
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "assistant", text: reply }]);
    } catch {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: "I apologize, but I am having trouble connecting right now. Please try again or reach out directly on WhatsApp at +1 (773) 974-5045.",
        },
      ]);
    }
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Floating Chat Trigger */}
      <div
        className={`fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.25,0.64,1)] ${
          open ? "opacity-0 pointer-events-none scale-75 translate-y-4" : "opacity-100 scale-100 translate-y-0 pointer-events-auto"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden sm:flex relative items-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-950/95 px-3.5 py-2 text-left shadow-2xl hover:bg-slate-900 transition-all hover:scale-[1.02] cursor-pointer group backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <div className="leading-tight">
            <p className="font-bold text-xs text-white">How can One World AI</p>
            <p className="text-[10px] text-blue-300 font-medium flex items-center gap-1">
              assist you today? <Sparkles className="h-3 w-3 text-blue-400 inline shrink-0" />
            </p>
          </div>
          <div className="absolute -bottom-1.5 right-5 h-3 w-3 rotate-45 border-r border-b border-slate-800 bg-slate-950/95" />
        </button>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open One World AI Assistant"
          className="group relative flex h-11 w-11 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-white p-2 sm:p-2.5 border-2 border-primary shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
        >
          <img
            src="/logo-symbol.webp"
            alt="One World AI"
            className="h-full w-full object-contain transition-transform group-hover:scale-110"
          />
          <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3 sm:h-3.5 sm:w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 sm:h-3.5 sm:w-3.5 bg-emerald-500 border-2 border-white"></span>
          </span>
        </button>
      </div>

      {/* Solid Opaque Chat Screen Dialog */}
      <div
        className={`fixed z-50 flex flex-col bg-white overflow-hidden text-slate-900 font-sans transition-all duration-500 ease-[cubic-bezier(0.34,1.25,0.64,1)] origin-bottom-right ${
          open
            ? "inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[580px] sm:max-h-[85vh] sm:w-[390px] sm:rounded-3xl border border-slate-200 shadow-2xl scale-100 opacity-100 translate-y-0 pointer-events-auto"
            : "bottom-6 right-6 h-[580px] w-[390px] rounded-3xl border border-slate-200 shadow-2xl scale-0 opacity-0 translate-y-12 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-white px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 rounded-2xl bg-primary-soft p-1.5 border border-primary/20 grid place-items-center">
              <img src="/logo-symbol.webp" alt="One World AI" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">{config.title}</p>
              <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block"></span>
                {config.subtitle} • Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Reset chat history"
              title="Reset Conversation"
              onClick={() => {
                const currentConfig = VERTICAL_CONFIG[vertical] || VERTICAL_CONFIG.passport;
                setMessages([
                  {
                    id: `greeting-${Date.now()}`,
                    role: "assistant",
                    text: currentConfig.greeting,
                  },
                ]);
              }}
              className="h-8 w-8 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Minimize chat"
              onClick={() => setOpen(false)}
              className="h-8 w-8 rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </Button>
          </div>
        </div>

        {/* Messages Body */}
        <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto bg-slate-50/80 px-4 py-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary text-white font-medium shadow-xs"
                    : "bg-white text-slate-800 font-normal border border-slate-200/90 shadow-2xs"
                }`}
              >
                {m.role === "user" ? m.text : <FormattedMessageText text={m.text} />}
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-white border border-slate-200 px-4 py-2.5 text-xs text-slate-500 italic shadow-2xs flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary animate-spin" />
                Specialist is checking database...
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestions & Input Bar */}
        <div className="space-y-3 border-t border-slate-100 bg-white p-3.5">
          <a
            href="https://wa.me/17739745045"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-bold transition-all shadow-sm group"
          >
            <span className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 fill-white text-emerald-600 group-hover:scale-110 transition-transform" />
              <span>Chat on WhatsApp Business</span>
            </span>
            <span className="text-[10px] bg-emerald-800/60 px-2 py-0.5 rounded-md font-mono">+1 (773) 974-5045</span>
          </a>

          {/* Vertical Scope Indicator Badge */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-800">
              {vertical === "passport" && <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />}
              {vertical === "software" && <Code2 className="h-3.5 w-3.5 text-blue-600" />}
              {vertical === "marketing" && <TrendingUp className="h-3.5 w-3.5 text-purple-600" />}
              {config.badge}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Chicago Desk</span>
          </div>

          {/* Quick Prompt Chips Scoped Exclusively to Active Vertical */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {config.quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer text-left"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2"
          >
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={config.placeholder}
              className="h-10 text-xs rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-primary"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || typing}
              className="h-10 w-10 shrink-0 rounded-xl font-bold bg-primary text-white hover:bg-blue-700 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}
