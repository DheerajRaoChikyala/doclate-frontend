import { useState } from "react";
import {
  Shield,
  FileText,
  LayoutTemplate,
  Users,
  Lock,
  Check,
  Puzzle,
  ExternalLink,
  ToggleLeft,
  ToggleRight,
  Mail,
  HardDrive,
  FileSpreadsheet,
  CalendarDays,
  FolderSync,
  CloudUpload,
  CloudDownload,
  Link2,
  Calculator,
  Receipt,
  IndianRupee,
  BookOpen,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface PolicyToggle {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface GoogleScope {
  id: string;
  label: string;
  description: string;
  icon: typeof Mail;
  enabled: boolean;
  required: boolean;
}

export function SettingsPage() {
  const [activeSection, setActiveSection] = useState("templates");

  const [templatePolicies, setTemplatePolicies] = useState<PolicyToggle[]>([
    { id: "tp1", label: "Require approval before publish", description: "Templates must be approved by an Admin or Owner before they can be published.", enabled: true },
    { id: "tp2", label: "GST Compliance Pack enabled", description: "All 6 GST Doclate templates (Tax Invoice, PO, Credit Note, Debit Note, Bill of Supply, Self Invoice RCM).", enabled: true },
    { id: "tp3", label: "Auto-validate Rule 46 fields", description: "Automatically validate mandatory GST fields before Doclate issuance.", enabled: true },
    { id: "tp4", label: "RCM Self-Invoice auto-populate", description: "Auto-fill recipient as taxpayer for Self Invoice (RCM) Doclates.", enabled: true },
    { id: "tp5", label: "SEBI LODR Pack", description: "Enable disclosure format templates. Supports formats aligned to LODR regulations.", enabled: false },
  ]);

  const [docPolicies, setDocPolicies] = useState<PolicyToggle[]>([
    { id: "dp1", label: "Watermark draft exports", description: "Apply a 'DRAFT' watermark on all exported Doclates that haven't been issued.", enabled: true },
    { id: "dp2", label: "Require approval before issuing", description: "Doclates in certain categories must be approved before they can be issued.", enabled: true },
    { id: "dp3", label: "Allow viewer export", description: "Allow users with Viewer role to export PDF Doclates.", enabled: false },
    { id: "dp4", label: "Allow external sharing links", description: "Enable generation of shareable links for Doclates.", enabled: false },
    { id: "dp5", label: "Include audit trail in exports", description: "Append audit trail page to PDF exports by default.", enabled: true },
  ]);

  // Google Integration state
  const [googleConnected, setGoogleConnected] = useState(false);
  const [googleEmail, setGoogleEmail] = useState("");
  const [googleScopes, setGoogleScopes] = useState<GoogleScope[]>([
    { id: "drive_read", label: "Read files from Google Drive", description: "Access and read files stored in your Google Drive. Import invoices, purchase orders, and other GST Doclates directly.", icon: CloudDownload, enabled: true, required: true },
    { id: "drive_write", label: "Save & export to Google Drive", description: "Save Doclate documents, exported PDFs, and generated reports directly to your Google Drive.", icon: CloudUpload, enabled: true, required: true },
    { id: "drive_manage", label: "Manage Drive folder structure", description: "Create and organize Doclate folders in your Drive. Sync folder structure for seamless file management.", icon: FolderSync, enabled: true, required: false },
    { id: "gmail_read", label: "Read Gmail messages", description: "Scan incoming emails for invoices, purchase orders, and GST Doclates. Auto-detect attachments for import.", icon: Mail, enabled: true, required: true },
    { id: "gmail_send", label: "Send emails via Gmail", description: "Send issued Doclates, share Doclates, and dispatch notifications directly through your Gmail account.", icon: Mail, enabled: false, required: false },
    { id: "sheets_read", label: "Read Google Sheets data", description: "Import line items, party details, and bulk data from Google Sheets into Doclate templates.", icon: FileSpreadsheet, enabled: false, required: false },
    { id: "sheets_write", label: "Export data to Google Sheets", description: "Export Doclate summaries, GST reports, and analytics data to Google Sheets for further analysis.", icon: FileSpreadsheet, enabled: false, required: false },
    { id: "calendar", label: "Google Calendar events", description: "Create reminders for GST filing deadlines, Doclate review dates, and compliance due dates.", icon: CalendarDays, enabled: false, required: false },
  ]);

  // Beyondtax integration state
  const [beyondtaxConnected, setBeyondtaxConnected] = useState(false);

  const togglePolicy = (
    policies: PolicyToggle[],
    setPolicies: React.Dispatch<React.SetStateAction<PolicyToggle[]>>,
    id: string
  ) => {
    setPolicies((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newState = !p.enabled;
          toast.success(`${p.label}`, { description: newState ? "Enabled" : "Disabled" });
          return { ...p, enabled: newState };
        }
        return p;
      })
    );
  };

  const toggleGoogleScope = (id: string) => {
    setGoogleScopes((prev) =>
      prev.map((s) => {
        if (s.id === id && !s.required) {
          const newState = !s.enabled;
          toast.success(s.label, { description: newState ? "Permission enabled" : "Permission disabled" });
          return { ...s, enabled: newState };
        }
        return s;
      })
    );
  };

  const handleGoogleConnect = () => {
    // Mock OAuth flow
    setGoogleConnected(true);
    setGoogleEmail("priya@aiyugcorp.com");
    toast.success("Google account connected", { description: "priya@aiyugcorp.com linked successfully" });
  };

  const handleGoogleDisconnect = () => {
    setGoogleConnected(false);
    setGoogleEmail("");
    toast.success("Google account disconnected");
  };

  const handleBeyondtaxConnect = () => {
    setBeyondtaxConnected(true);
    toast.success("Beyondtax connected", { description: "Your Beyondtax account has been linked" });
  };

  const handleBeyondtaxDisconnect = () => {
    setBeyondtaxConnected(false);
    toast.success("Beyondtax disconnected");
  };

  const sections = [
    { key: "templates", label: "Template Governance", icon: LayoutTemplate },
    { key: "documents", label: "Doclate Lifecycle", icon: FileText },
    { key: "signing", label: "Signing Config", icon: Lock },
    { key: "roles", label: "Roles & Permissions", icon: Users },
    { key: "integrations", label: "Integrations", icon: Puzzle },
  ];

  return (
    <div className="p-4 lg:p-8 max-w-[1200px] mx-auto">
      <div className="mb-6">
        <h1 className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>
          Doclate Policies
        </h1>
        <p className="text-[13px] text-muted-foreground mt-0.5">
          Configure template governance, Doclate lifecycle rules, signing integration settings, and third-party integrations.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-[220px] shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 p-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.key}
                  onClick={() => setActiveSection(section.key)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[12px] transition-colors ${
                    activeSection === section.key
                      ? "bg-[#f0f0f5] text-[#030213]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                  style={{ fontWeight: activeSection === section.key ? 500 : 400 }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeSection === "templates" && (
            <PolicySection
              title="Template Governance"
              description="Control which template packs are enabled and require approval workflows."
              policies={templatePolicies}
              onToggle={(id) => togglePolicy(templatePolicies, setTemplatePolicies, id)}
            />
          )}

          {activeSection === "documents" && (
            <PolicySection
              title="Doclate Lifecycle"
              description="Configure rules for exports, approvals, sharing, and audit trail inclusion."
              policies={docPolicies}
              onToggle={(id) => togglePolicy(docPolicies, setDocPolicies, id)}
            />
          )}

          {activeSection === "signing" && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-[14px] text-gray-900 mb-1" style={{ fontWeight: 500 }}>Signing Configuration</h3>
              <p className="text-[12px] text-muted-foreground mb-5">
                Configure allowed signing methods per Doclate category.
              </p>

              <div className="space-y-4">
                {[
                  { category: "Tax Invoice / Debit Note", methods: ["OTP", "eSign"] },
                  { category: "Purchase Order", methods: ["OTP", "eSign"] },
                  { category: "Credit Note", methods: ["eSign", "DSC"] },
                  { category: "Bill of Supply", methods: ["OTP"] },
                  { category: "Self Invoice (RCM)", methods: ["eSign", "DSC"] },
                ].map((item) => (
                  <div key={item.category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{item.category}</span>
                    <div className="flex gap-1.5">
                      {item.methods.map((method) => (
                        <span key={method} className="text-[10px] px-2 py-0.5 bg-white rounded-full border border-gray-200 text-gray-600">
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-muted-foreground mt-4">
                IT Act recognizes electronic signatures when applied per prescribed technique. eSign uses licensed CCA provider services.
              </p>
            </div>
          )}

          {activeSection === "roles" && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-[14px] text-gray-900 mb-1" style={{ fontWeight: 500 }}>Roles & Permissions</h3>
              <p className="text-[12px] text-muted-foreground mb-5">
                Workspace roles and Doclate-level permissions.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-3 text-muted-foreground" style={{ fontWeight: 500 }}>Action</th>
                      <th className="text-center py-2 px-2 text-muted-foreground" style={{ fontWeight: 500 }}>Owner</th>
                      <th className="text-center py-2 px-2 text-muted-foreground" style={{ fontWeight: 500 }}>Admin</th>
                      <th className="text-center py-2 px-2 text-muted-foreground" style={{ fontWeight: 500 }}>Editor</th>
                      <th className="text-center py-2 px-2 text-muted-foreground" style={{ fontWeight: 500 }}>Viewer</th>
                      <th className="text-center py-2 px-2 text-muted-foreground" style={{ fontWeight: 500 }}>Guest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { action: "Create from template", perms: [true, true, true, false, false] },
                      { action: "Edit draft", perms: [true, true, true, false, false] },
                      { action: "Send to review", perms: [true, true, true, false, false] },
                      { action: "Approve", perms: [true, true, true, false, false] },
                      { action: "Issue", perms: [true, true, true, false, false] },
                      { action: "Export PDF", perms: [true, true, true, true, false] },
                      { action: "Create template", perms: [true, true, true, false, false] },
                      { action: "Approve template", perms: [true, true, false, false, false] },
                      { action: "Send to Signing", perms: [true, true, true, false, false] },
                    ].map((row) => (
                      <tr key={row.action} className="border-b border-gray-50">
                        <td className="py-2.5 px-3 text-gray-700">{row.action}</td>
                        {row.perms.map((p, i) => (
                          <td key={i} className="text-center py-2.5 px-2">
                            {p ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 mx-auto" />
                            ) : (
                              <span className="text-gray-300">—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "integrations" && (
            <div className="space-y-6">
              {/* Google Workspace Integration */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                {/* Google Header */}
                <div className="p-5 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #4285F4, #34A853, #FBBC05, #EA4335)" }}>
                        <span className="text-white text-[16px]" style={{ fontWeight: 700 }}>G</span>
                      </div>
                      <div>
                        <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Google Workspace</h3>
                        <p className="text-[12px] text-muted-foreground mt-0.5">
                          Connect Google Drive, Gmail, Sheets & Calendar for seamless Doclate workflows.
                        </p>
                      </div>
                    </div>
                    {googleConnected ? (
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200" style={{ fontWeight: 500 }}>Connected</span>
                        <Button variant="outline" size="sm" className="text-[11px] text-red-500 hover:text-red-600 hover:bg-red-50" onClick={handleGoogleDisconnect}>
                          Disconnect
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" className="text-[12px] bg-[#4285F4] hover:bg-[#3367D6]" onClick={handleGoogleConnect}>
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Connect Google
                      </Button>
                    )}
                  </div>

                  {googleConnected && (
                    <div className="mt-3 flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg">
                      <Mail className="w-3.5 h-3.5 text-blue-500" />
                      <span className="text-[12px] text-blue-700" style={{ fontWeight: 500 }}>{googleEmail}</span>
                      <span className="text-[11px] text-blue-500">· {googleScopes.filter((s) => s.enabled).length} permissions active</span>
                    </div>
                  )}
                </div>

                {/* Google Permissions */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Permissions & Scopes</h4>
                    <span className="text-[10px] text-gray-400">Required scopes cannot be disabled</span>
                  </div>

                  <div className="space-y-2">
                    {googleScopes.map((scope) => {
                      const Icon = scope.icon;
                      return (
                        <div
                          key={scope.id}
                          className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                            scope.enabled ? "bg-blue-50/50" : "bg-gray-50"
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            scope.enabled ? "bg-blue-100" : "bg-gray-100"
                          }`}>
                            <Icon className={`w-4 h-4 ${scope.enabled ? "text-blue-600" : "text-gray-400"}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{scope.label}</p>
                              {scope.required && (
                                <span className="text-[9px] text-blue-600 bg-blue-100 px-1.5 py-px rounded" style={{ fontWeight: 500 }}>Required</span>
                              )}
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-0.5">{scope.description}</p>
                          </div>
                          <button
                            onClick={() => toggleGoogleScope(scope.id)}
                            disabled={scope.required}
                            className={`shrink-0 mt-1 transition-colors ${scope.required ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                          >
                            {scope.enabled ? (
                              <ToggleRight className="w-7 h-7 text-blue-500" />
                            ) : (
                              <ToggleLeft className="w-7 h-7 text-gray-300" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Google Drive Sync Settings */}
                  {googleConnected && (
                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <h4 className="text-[13px] text-gray-900 mb-3" style={{ fontWeight: 500 }}>Drive Sync Settings</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1.5">
                            <HardDrive className="w-3.5 h-3.5 text-gray-500" />
                            <span className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>Default Drive Folder</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground">Doclate Exports / GST Documents</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1.5">
                            <FolderSync className="w-3.5 h-3.5 text-gray-500" />
                            <span className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>Auto-sync</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground">Sync issued Doclates automatically</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* OAuth Info */}
                  <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-100">
                    <p className="text-[11px] text-amber-700">
                      <span style={{ fontWeight: 500 }}>OAuth 2.0 Consent:</span> Doclate requests only the scopes you enable above. You can revoke access anytime from your{" "}
                      <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="underline">Google Account settings</a>.
                      No credentials are stored on our servers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Beyondtax Integration */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shrink-0">
                        <IndianRupee className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-[14px] text-gray-900" style={{ fontWeight: 500 }}>Beyondtax</h3>
                          <a
                            href="https://www.beyondtax.co/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-teal-600 hover:text-teal-700 flex items-center gap-0.5"
                          >
                            beyondtax.co <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                        <p className="text-[12px] text-muted-foreground mt-0.5">
                          India's smart tax filing platform — seamlessly sync GST data, validate returns, and file directly.
                        </p>
                      </div>
                    </div>
                    {beyondtaxConnected ? (
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200" style={{ fontWeight: 500 }}>Connected</span>
                        <Button variant="outline" size="sm" className="text-[11px] text-red-500 hover:text-red-600 hover:bg-red-50" onClick={handleBeyondtaxDisconnect}>
                          Disconnect
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" className="text-[12px] bg-teal-600 hover:bg-teal-700" onClick={handleBeyondtaxConnect}>
                        <Link2 className="w-3.5 h-3.5" /> Connect
                      </Button>
                    )}
                  </div>

                  {/* Beyondtax features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { icon: Receipt, label: "GST Return Filing", desc: "File GSTR-1, GSTR-3B, and GSTR-9 directly from Doclate documents.", active: beyondtaxConnected },
                      { icon: Calculator, label: "Tax Computation", desc: "Auto-compute CGST, SGST, IGST based on supply type and HSN codes.", active: beyondtaxConnected },
                      { icon: Shield, label: "GSTIN Validation", desc: "Real-time GSTIN verification for all party details in your Doclates.", active: beyondtaxConnected },
                      { icon: BookOpen, label: "Compliance Reports", desc: "Generate ITC reconciliation, outward supply summaries, and mismatch reports.", active: beyondtaxConnected },
                    ].map((feature) => {
                      const FIcon = feature.icon;
                      return (
                        <div key={feature.label} className={`p-3 rounded-lg border transition-colors ${feature.active ? "bg-teal-50/50 border-teal-100" : "bg-gray-50 border-gray-100"}`}>
                          <div className="flex items-center gap-2 mb-1.5">
                            <FIcon className={`w-3.5 h-3.5 ${feature.active ? "text-teal-600" : "text-gray-400"}`} />
                            <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{feature.label}</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground">{feature.desc}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Beyondtax link banner */}
                  <div className="mt-4 p-3 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg border border-teal-100 flex items-center justify-between">
                    <div>
                      <p className="text-[12px] text-teal-800" style={{ fontWeight: 500 }}>
                        Powered by Beyondtax
                      </p>
                      <p className="text-[11px] text-teal-600 mt-0.5">
                        India's trusted platform for GST compliance, ITR filing, and tax advisory.
                      </p>
                    </div>
                    <a
                      href="https://www.beyondtax.co/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0"
                    >
                      <Button variant="outline" size="sm" className="text-[11px] border-teal-200 text-teal-700 hover:bg-teal-50">
                        Visit Beyondtax <ExternalLink className="w-3 h-3" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>

              {/* Integration Info */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-[11px] text-muted-foreground">
                  <span style={{ fontWeight: 500 }}>Integration Security:</span> All integrations use secure OAuth 2.0 or API key authentication. Doclate never stores your third-party passwords. Data exchanged with integrations is encrypted in transit.
                  You can manage and revoke integrations at any time from this settings page.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PolicySection({
  title,
  description,
  policies,
  onToggle,
}: {
  title: string;
  description: string;
  policies: PolicyToggle[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-[14px] text-gray-900 mb-1" style={{ fontWeight: 500 }}>{title}</h3>
      <p className="text-[12px] text-muted-foreground mb-5">{description}</p>

      <div className="space-y-3">
        {policies.map((policy) => (
          <div
            key={policy.id}
            className="flex items-start justify-between gap-4 p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex-1">
              <p className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>{policy.label}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{policy.description}</p>
            </div>
            <button
              onClick={() => onToggle(policy.id)}
              className={`w-10 h-5.5 rounded-full relative transition-colors shrink-0 mt-0.5 ${
                policy.enabled ? "bg-emerald-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform ${
                  policy.enabled ? "translate-x-[18px]" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}