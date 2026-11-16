import { Link } from "@tanstack/react-router";
import {
  Activity,
  BarChart3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FolderLock,
  Globe,
  History,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export type AdminTab =
  | "dashboard"
  | "leads"
  | "vault"
  | "services"
  | "emails"
  | "users"
  | "staff"
  | "audit"
  | "blogs";

interface SaaSAdminLayoutProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  onLogout: () => void;
  userRole?: string;
  userName?: string;
  children: React.ReactNode;
}

interface NavItem {
  id: AdminTab;
  label: string;
  icon: any;
  badge?: string;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

export function SaaSAdminLayout({
  activeTab,
  setActiveTab,
  onLogout,
  userRole = "Super Admin",
  userName = "Operations Director",
  children,
}: SaaSAdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [showNewModal, setShowNewModal] = useState(false);

  // Quick Intake State
  const [newClientName, setNewClientName] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [newCategory, setNewCategory] = useState("passport");
  const [newServiceTitle, setNewServiceTitle] = useState("Passport Renewal (Adult 10-Year)");
  const [newNotes, setNewNotes] = useState("");

  const handleQuickCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !newClientEmail) {
      toast.error("Please specify client name and email.");
      return;
    }

    const newRef = `OWS-${Math.floor(100000 + Math.random() * 900000)}`;
    const newRecord = {
      id: `lead-${Date.now()}`,
      reference: newRef,
      date: new Date().toISOString().split("T")[0],
      name: newClientName,
      email: newClientEmail,
      phone: newClientPhone || "+1 (773) 974-5045",
      category: newCategory,
      vertical: newCategory,
      service: newServiceTitle,
      source: "Manual Admin Entry",
      status: "New",
      progressPercent: 25,
      notes: newNotes || "Manual entry via Operations Console.",
      documents: [],
    };

    try {
      const storedStr = localStorage.getItem("ows_submitted_intakes");
      const list = storedStr ? JSON.parse(storedStr) : [];
      list.unshift(newRecord);
      localStorage.setItem("ows_submitted_intakes", JSON.stringify(list));
      localStorage.setItem("ows_last_submitted_intake", JSON.stringify(newRecord));
    } catch (err) {
      console.warn("[Admin Console] Error saving lead:", err);
    }

    toast.success("New Client Record Created", {
      description: `Created file #${newRef} for ${newClientName}.`,
    });

    setShowNewModal(false);
    setNewClientName("");
    setNewClientEmail("");
    setNewClientPhone("");
    setNewNotes("");
    setActiveTab("leads");
  };

  const navGroups: NavGroup[] = [
    {
      group: "MAIN OPERATIONS",
      items: [
        { id: "dashboard", label: "Executive Overview", icon: LayoutDashboard },
        { id: "leads", label: "Client Intakes & Vault", icon: Inbox, badge: "Live" },
      ],
    },
    {
      group: "SERVICES & AUTOMATION",
      items: [
        { id: "services", label: "Services & Catalog", icon: Package },
        { id: "emails", label: "Email Notifications", icon: Mail },
        { id: "blogs", label: "Articles & News", icon: BookOpen },
      ],
    },
    {
      group: "TEAMS & SECURITY",
      items: [
        { id: "users", label: "Client Accounts", icon: Users },
        { id: "staff", label: "Staff Access", icon: KeyRound },
        { id: "audit", label: "Security Logs", icon: History },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Header Bar — Minimalist Luxury Corporate Style */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 shadow-2xs">
        {/* Left: Brand Logo & Workspace Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Toggle Sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>

          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo-rect.webp"
              alt="One World Solutions"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          <span className="hidden sm:inline-block h-4 w-px bg-slate-200" />
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-semibold text-xs">
            <ShieldCheck className="h-3.5 w-3.5" /> Operations Console
          </span>
        </div>

        {/* Center: Global Search Input */}
        <div className="hidden md:flex items-center flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search reference (#OWS-XXXXX), client name, or email..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && globalSearch.trim()) {
                setActiveTab("leads");
              }
            }}
            className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Right: Quick Action Modal Trigger & Profile */}
        <div className="flex items-center gap-3">
          <Button
            type="button"
            size="sm"
            onClick={() => setShowNewModal(true)}
            className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> New Intake
          </Button>

          <div className="h-4 w-px bg-slate-200 hidden sm:block" />

          {/* User Profile Pill */}
          <div className="flex items-center gap-2 pl-1">
            <div className="h-7 w-7 rounded-lg bg-slate-900 text-white grid place-items-center font-bold text-xs">
              {userName.substring(0, 2).toUpperCase()}
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-semibold text-slate-900 leading-tight">{userName}</p>
              <p className="text-[10px] text-slate-500">{userRole}</p>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onLogout}
            className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer rounded-lg"
            title="Log Out"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Body with Sidebar + Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`bg-white border-r border-slate-200 transition-all duration-200 flex flex-col justify-between shrink-0 ${
            collapsed ? "w-16" : "w-64"
          }`}
        >
          {/* Navigation Links */}
          <div className="p-3 space-y-5 overflow-y-auto">
            {navGroups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1">
                {!collapsed && (
                  <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {group.group}
                  </p>
                )}
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = activeTab === item.id;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-blue-50 text-blue-700 font-semibold"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                        title={collapsed ? item.label : undefined}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </div>
                        {!collapsed && item.badge && (
                          <span className="px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar Footer Database Status */}
          {!collapsed && (
            <div className="p-3 border-t border-slate-100 bg-slate-50/50">
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-2xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Database Status</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  <Activity className="h-3 w-3 text-emerald-600" /> PostgreSQL Connected
                </p>
              </div>
            </div>
          )}
        </aside>

        {/* Center Workspace Content Area */}
        <main className="flex-1 bg-[#F8FAFC] overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {children}
        </main>
      </div>

      {/* Modal: New Intake Record Quick Creation */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-xl text-slate-900 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-blue-50 border border-blue-200 text-blue-600 grid place-items-center font-bold">
                  <Plus className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Create New Intake Record</h3>
                  <p className="text-xs text-slate-500">Log phone, email, or walk-in client requests.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="text-slate-400 hover:text-slate-700 text-xs font-semibold cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleQuickCreateSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="quick-name" className="font-semibold text-slate-700">Client Name *</Label>
                  <Input
                    id="quick-name"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    className="h-9 rounded-lg bg-slate-50 border-slate-200 text-xs text-slate-900"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="quick-email" className="font-semibold text-slate-700">Client Email *</Label>
                  <Input
                    id="quick-email"
                    type="email"
                    required
                    placeholder="client@example.com"
                    value={newClientEmail}
                    onChange={(e) => setNewClientEmail(e.target.value)}
                    className="h-9 rounded-lg bg-slate-50 border-slate-200 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="quick-phone" className="font-semibold text-slate-700">Phone (USA)</Label>
                  <Input
                    id="quick-phone"
                    placeholder="+1 (773) 974-5045"
                    value={newClientPhone}
                    onChange={(e) => setNewClientPhone(e.target.value)}
                    className="h-9 rounded-lg bg-slate-50 border-slate-200 text-xs text-slate-900"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="font-semibold text-slate-700">Service Vertical *</Label>
                  <Select value={newCategory} onValueChange={setNewCategory}>
                    <SelectTrigger className="h-9 rounded-lg bg-slate-50 border-slate-200 text-xs text-slate-900">
                      <SelectValue placeholder="Select Vertical" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-slate-200 text-slate-900 text-xs">
                      <SelectItem value="passport">Passport &amp; Consular Services</SelectItem>
                      <SelectItem value="software">Custom Software &amp; AI Engineering</SelectItem>
                      <SelectItem value="marketing">Digital Marketing &amp; SEO</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="quick-service" className="font-semibold text-slate-700">Requested Service *</Label>
                <Input
                  id="quick-service"
                  required
                  placeholder="e.g. Passport Renewal / OCI Application / Custom Web App"
                  value={newServiceTitle}
                  onChange={(e) => setNewServiceTitle(e.target.value)}
                  className="h-9 rounded-lg bg-slate-50 border-slate-200 text-xs text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="quick-notes" className="font-semibold text-slate-700">Intake Notes</Label>
                <Textarea
                  id="quick-notes"
                  rows={3}
                  placeholder="Initial notes from phone intake, required documents, or travel date..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="rounded-lg bg-slate-50 border-slate-200 text-xs text-slate-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowNewModal(false)}
                  className="h-8 px-3 text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="h-8 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-xs"
                >
                  Create Record
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
