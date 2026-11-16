import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  Globe,
  Inbox,
  Mail,
  Package,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type Lead, type LeadStatus } from "@/data/mock-data";
import { fetchLeadsFromSupabase, updateLeadInSupabase } from "@/lib/supabase-db";
import { sendStatusUpdateEmail } from "@/lib/email-service";
import { type AdminTab } from "@/components/admin/SaaSAdminLayout";

interface AdminDashboardProps {
  onNavigateTab?: (tab: AdminTab) => void;
}

export function AdminDashboard({ onNavigateTab }: AdminDashboardProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [verticalFilter, setVerticalFilter] = useState<"all" | "passport" | "software" | "marketing">("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [dbError, setDbError] = useState<string | null>(null);

  const loadRealLeads = async () => {
    setLoading(true);
    setDbError(null);
    try {
      const data = await fetchLeadsFromSupabase();
      setLeads(data);
    } catch (err: any) {
      const errMsg = err?.message || "Database connection error. Unable to fetch records from Supabase.";
      console.error("[Operations Console] Load leads error:", err);
      setDbError(errMsg);
      toast.error("Database Connection Notice", { description: errMsg });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRealLeads();
    const handleUpdate = () => loadRealLeads();
    window.addEventListener("ows_lead_updated", handleUpdate);
    return () => window.removeEventListener("ows_lead_updated", handleUpdate);
  }, []);

  const handleQuickStatusChange = async (leadId: string, leadRef: string, newStatus: LeadStatus) => {
    setUpdatingId(leadId);
    try {
      await updateLeadInSupabase(leadId, { status: newStatus });

      const targetLead = leads.find((l) => l.id === leadId || l.reference === leadRef);
      if (targetLead && targetLead.email) {
        sendStatusUpdateEmail({
          clientName: targetLead.name,
          clientEmail: targetLead.email,
          serviceTitle: targetLead.service,
          trackingId: targetLead.reference,
          newStatus: newStatus,
          statusDetails: `Your application status has been updated to "${newStatus}" by our Chicago operations desk.`,
        }).catch(() => {});
      }

      setLeads((prev) =>
        prev.map((l) => (l.id === leadId || l.reference === leadRef ? { ...l, status: newStatus } : l))
      );
      toast.success(`Record #${leadRef} updated to "${newStatus}"`);
    } catch (e) {
      toast.error("Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCopyRef = (ref: string) => {
    navigator.clipboard.writeText(ref);
    toast.success(`Copied Reference #${ref} to clipboard`);
  };

  const handleExportCSV = () => {
    if (leads.length === 0) {
      toast.error("No lead records available to export.");
      return;
    }
    const csvHeader = "Reference,Date,Name,Email,Phone,Domain/Vertical,Service,Status,Notes\n";
    const rows = leads
      .map(
        (l) =>
          `"${l.reference}","${l.date}","${l.name.replace(/"/g, '""')}","${l.email}","${l.phone}","${l.vertical || l.category}","${l.service}","${l.status}","${(l.notes || "").replace(/"/g, '""')}"`
      )
      .join("\n");
    const blob = new Blob([csvHeader + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `OWS_Intake_Report_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    toast.success("Client Intake Telemetry CSV Exported Successfully");
  };

  // Metrics
  const totalCount = leads.length;
  const newCount = leads.filter((l) => l.status === "New").length;
  const passportCount = leads.filter(
    (l) => l.vertical === "passport" || l.category.toLowerCase().includes("passport") || l.category.toLowerCase().includes("visa") || l.category.toLowerCase().includes("oci")
  ).length;
  const softwareCount = leads.filter(
    (l) => l.vertical === "software" || l.category.toLowerCase().includes("soft") || l.category.toLowerCase().includes("web") || l.category.toLowerCase().includes("ui")
  ).length;
  const marketingCount = leads.filter(
    (l) => l.vertical === "marketing" || l.category.toLowerCase().includes("market") || l.category.toLowerCase().includes("seo") || l.category.toLowerCase().includes("ads")
  ).length;

  // Filtered Leads
  const filteredLeads = leads.filter((l) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      l.name.toLowerCase().includes(query) ||
      l.email.toLowerCase().includes(query) ||
      l.reference.toLowerCase().includes(query) ||
      l.service.toLowerCase().includes(query);

    let matchesVertical = true;
    if (verticalFilter === "passport") {
      matchesVertical =
        l.vertical === "passport" ||
        l.category.toLowerCase().includes("passport") ||
        l.category.toLowerCase().includes("visa") ||
        l.category.toLowerCase().includes("oci");
    } else if (verticalFilter === "software") {
      matchesVertical =
        l.vertical === "software" ||
        l.category.toLowerCase().includes("soft") ||
        l.category.toLowerCase().includes("web") ||
        l.category.toLowerCase().includes("ui");
    } else if (verticalFilter === "marketing") {
      matchesVertical =
        l.vertical === "marketing" ||
        l.category.toLowerCase().includes("market") ||
        l.category.toLowerCase().includes("seo") ||
        l.category.toLowerCase().includes("ads");
    }

    const matchesStatus = statusFilter === "all" ? true : l.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesVertical && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* DB Disconnected Warning if any */}
      {dbError && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 shadow-2xs flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <span className="font-semibold">{dbError}</span>
          </div>
          <Button onClick={loadRealLeads} size="sm" variant="outline" className="h-7 text-xs font-semibold gap-1 bg-white">
            <RefreshCw className="h-3 w-3" /> Retry
          </Button>
        </div>
      )}

      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Operations Overview
            </h1>
            <Badge variant="outline" className="text-xs font-semibold text-emerald-700 bg-emerald-50 border-emerald-200">
              Live Database
            </Badge>
          </div>
          <p className="text-xs text-slate-500">
            Real-time management for Chicago passport processing, custom software development, and digital marketing.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            onClick={loadRealLeads}
            variant="outline"
            size="sm"
            className="h-9 text-xs font-semibold border-slate-200 bg-white hover:bg-slate-50 gap-1.5 cursor-pointer shadow-2xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-blue-600" : "text-slate-500"}`} />
            Refresh
          </Button>

          <Button
            onClick={handleExportCSV}
            size="sm"
            className="h-9 px-4 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </Button>
        </div>
      </div>

      {/* 4 Unified KPI Telemetry Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Leads */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Inquiries</span>
            <Inbox className="h-4 w-4 text-blue-600" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{totalCount}</p>
            {newCount > 0 && (
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {newCount} New
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400">Across all 3 business domains</p>
        </div>

        {/* Passport Desk */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Passport &amp; Consular</span>
            <ShieldCheck className="h-4 w-4 text-[#2463EB]" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#2463EB]">{passportCount}</p>
            <span className="text-[11px] text-slate-500 font-mono">Primary Domain</span>
          </div>
          <p className="text-[11px] text-slate-400">oneworldsolutionsusa.com</p>
        </div>

        {/* Software Desk */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Custom Software &amp; AI</span>
            <Activity className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-extrabold text-indigo-700">{softwareCount}</p>
            <span className="text-[11px] text-slate-500 font-mono">software.</span>
          </div>
          <p className="text-[11px] text-slate-400">Web apps, SaaS &amp; AI tools</p>
        </div>

        {/* Digital Marketing Desk */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Digital Marketing</span>
            <Globe className="h-4 w-4 text-rose-600" />
          </div>
          <div className="flex items-baseline justify-between">
            <p className="text-2xl sm:text-3xl font-extrabold text-rose-700">{marketingCount}</p>
            <span className="text-[11px] text-slate-500 font-mono">marketing.</span>
          </div>
          <p className="text-[11px] text-slate-400">Google Ads PPC &amp; SEO</p>
        </div>
      </div>

      {/* Client Intakes & Management Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-4 p-5 sm:p-6">
        
        {/* Table Controls & Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          
          {/* Vertical Switcher Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => setVerticalFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                verticalFilter === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/80"
              }`}
            >
              All Domains ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setVerticalFilter("passport")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                verticalFilter === "passport"
                  ? "bg-blue-600 text-white"
                  : "bg-blue-50 text-blue-700 hover:bg-blue-100/70"
              }`}
            >
              Passport ({passportCount})
            </button>
            <button
              type="button"
              onClick={() => setVerticalFilter("software")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                verticalFilter === "software"
                  ? "bg-indigo-600 text-white"
                  : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100/70"
              }`}
            >
              Software ({softwareCount})
            </button>
            <button
              type="button"
              onClick={() => setVerticalFilter("marketing")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                verticalFilter === "marketing"
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-700 hover:bg-rose-100/70"
              }`}
            >
              Marketing ({marketingCount})
            </button>
          </div>

          {/* Search & Status Dropdown */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference, client, email..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-8.5 rounded-lg text-xs border-slate-200 bg-slate-50 w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="text-xs bg-white border-slate-200">
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in contact">In Contact</SelectItem>
                <SelectItem value="in progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Leads Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200/80">
              <tr>
                <th className="py-3 px-3.5 font-semibold">Reference</th>
                <th className="py-3 px-3.5 font-semibold">Client Details</th>
                <th className="py-3 px-3.5 font-semibold">Domain &amp; Service</th>
                <th className="py-3 px-3.5 font-semibold">Stage &amp; Status</th>
                <th className="py-3 px-3.5 font-semibold text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                    <RefreshCw className="h-5 w-5 animate-spin mx-auto text-blue-600 mb-2" />
                    Loading client records from database...
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const isPassport =
                    lead.vertical === "passport" ||
                    lead.category.toLowerCase().includes("passport") ||
                    lead.category.toLowerCase().includes("visa") ||
                    lead.category.toLowerCase().includes("oci");
                  const isSoftware =
                    lead.vertical === "software" ||
                    lead.category.toLowerCase().includes("soft") ||
                    lead.category.toLowerCase().includes("web") ||
                    lead.category.toLowerCase().includes("ui");

                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Reference & Date */}
                      <td className="py-3 px-3.5 font-mono">
                        <button
                          type="button"
                          onClick={() => handleCopyRef(lead.reference)}
                          className="font-bold text-slate-900 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
                          title="Click to copy reference"
                        >
                          <span>{lead.reference}</span>
                          <Copy className="h-3 w-3 text-slate-400" />
                        </button>
                        <p className="text-[11px] text-slate-400 font-sans mt-0.5">{lead.date}</p>
                      </td>

                      {/* Client Details */}
                      <td className="py-3 px-3.5">
                        <p className="font-semibold text-slate-900">{lead.name}</p>
                        <a href={`mailto:${lead.email}`} className="text-slate-500 hover:text-blue-600 block text-[11px]">
                          {lead.email}
                        </a>
                        {lead.phone && (
                          <a href={`tel:${lead.phone}`} className="text-slate-400 hover:text-slate-600 block text-[10px] mt-0.5">
                            {lead.phone}
                          </a>
                        )}
                      </td>

                      {/* Domain & Service */}
                      <td className="py-3 px-3.5">
                        <div className="flex items-center gap-1.5 mb-1">
                          {isPassport ? (
                            <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                              Passport Desk
                            </span>
                          ) : isSoftware ? (
                            <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                              Software Desk
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                              Marketing Desk
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-slate-800 text-xs">{lead.service}</p>
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-3 px-3.5">
                        <Select
                          value={lead.status}
                          onValueChange={(val: LeadStatus) => handleQuickStatusChange(lead.id, lead.reference, val)}
                          disabled={updatingId === lead.id}
                        >
                          <SelectTrigger className="h-7 text-[11px] font-semibold border-slate-200 bg-white w-32 shadow-2xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="text-xs bg-white border-slate-200">
                            <SelectItem value="New">New</SelectItem>
                            <SelectItem value="In Contact">In Contact</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                            <SelectItem value="Archived">Archived</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>

                      {/* Quick Actions */}
                      <td className="py-3 px-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            asChild
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                          >
                            <a href={`mailto:${lead.email}?subject=Regarding Your One World Solutions Application ${lead.reference}`}>
                              <Mail className="h-3.5 w-3.5" />
                            </a>
                          </Button>

                          {onNavigateTab && (
                            <Button
                              type="button"
                              onClick={() => onNavigateTab("leads")}
                              variant="outline"
                              size="sm"
                              className="h-7 px-2.5 text-[11px] font-semibold border-slate-200 hover:border-blue-500 hover:text-blue-600 cursor-pointer"
                            >
                              Open Details <ArrowRight className="h-3 w-3 ml-1" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer info */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Showing {filteredLeads.length} of {totalCount} records</span>
          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab("leads")}
              className="font-semibold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
            >
              View Full Pipeline &amp; Document Vault <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
