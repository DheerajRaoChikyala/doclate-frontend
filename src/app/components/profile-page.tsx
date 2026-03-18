import { useState } from "react";
import { User, Mail, Phone, Shield, BadgeCheck, Camera, Pencil, Save, X, Key, Fingerprint, Info } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { mockProfile, type UserProfile } from "../data/signing-data";

export function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({ ...mockProfile });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<UserProfile>({ ...mockProfile });
  const [showMfaSetup, setShowMfaSetup] = useState(false);

  const handleSave = () => {
    setProfile({ ...draft });
    setEditing(false);
    toast.success("Profile updated", { description: "Your identity details have been saved." });
  };

  const handleCancel = () => {
    setDraft({ ...profile });
    setEditing(false);
  };

  const handleToggleMfa = () => {
    if (profile.mfaEnabled) {
      setProfile((p) => ({ ...p, mfaEnabled: false }));
      setDraft((d) => ({ ...d, mfaEnabled: false }));
      toast.info("MFA disabled");
    } else {
      setShowMfaSetup(true);
    }
  };

  const confirmMfa = () => {
    setProfile((p) => ({ ...p, mfaEnabled: true }));
    setDraft((d) => ({ ...d, mfaEnabled: true }));
    setShowMfaSetup(false);
    toast.success("MFA enabled", { description: "Your account is now protected with two-factor authentication." });
  };

  return (
    <div className="p-4 lg:p-8 max-w-[900px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[20px] lg:text-[24px] text-gray-900" style={{ fontWeight: 600 }}>Profile</h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            Your identity appears in audit evidence, signing records, and signature stamps.
          </p>
        </div>
        {!editing ? (
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
            <Pencil className="w-3.5 h-3.5 mr-1.5" /> Edit
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={handleCancel}>
              <X className="w-3.5 h-3.5 mr-1" /> Cancel
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Save className="w-3.5 h-3.5 mr-1" /> Save
            </Button>
          </div>
        )}
      </div>

      {/* DPDP Notice */}
      <div className="flex items-start gap-3 bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6">
        <Info className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
        <p className="text-[12px] text-indigo-800 leading-relaxed">
          We collect contact details to deliver signing verification and notifications. Your designation may appear in audit evidence as part of the signing record.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar & Signature */}
        <div className="lg:col-span-1 space-y-4">
          {/* Avatar Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[28px] mx-auto" style={{ fontWeight: 600 }}>
                {profile.avatarInitials}
              </div>
              {editing && (
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50">
                  <Camera className="w-3.5 h-3.5 text-gray-600" />
                </button>
              )}
            </div>
            <h3 className="text-[16px] text-gray-900 mt-3" style={{ fontWeight: 600 }}>{profile.fullName}</h3>
            <p className="text-[12px] text-muted-foreground">{profile.designation || "No designation set"}</p>
            <p className="text-[11px] text-muted-foreground mt-1">Member since {new Date(profile.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</p>
          </div>

          {/* Signature Appearance */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h4 className="text-[13px] text-gray-900 mb-2" style={{ fontWeight: 500 }}>Signature Appearance</h4>
            <p className="text-[11px] text-muted-foreground mb-3">
              Signature image is for visual display; legal signature is cryptographic.
            </p>
            <div className="h-20 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center">
              {profile.signatureImageUrl ? (
                <img src={profile.signatureImageUrl} alt="Signature" className="max-h-16 object-contain" />
              ) : (
                <div className="text-center">
                  <Fingerprint className="w-5 h-5 text-gray-300 mx-auto" />
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {editing ? "Click to upload" : "No signature image"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Identity Details */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Identity Details</h3>
            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="text-[12px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>
                  <User className="w-3.5 h-3.5 inline mr-1.5 text-gray-400" />
                  Full Name <span className="text-red-500">*</span>
                </label>
                {editing ? (
                  <input
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                    required
                  />
                ) : (
                  <p className="text-[13px] text-gray-900 py-1.5">{profile.fullName}</p>
                )}
              </div>

              {/* Designation */}
              <div>
                <label className="text-[12px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>
                  <BadgeCheck className="w-3.5 h-3.5 inline mr-1.5 text-gray-400" />
                  Role / Designation
                </label>
                {editing ? (
                  <input
                    value={draft.designation || ""}
                    onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                    placeholder="e.g. Finance Manager"
                    className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                  />
                ) : (
                  <p className="text-[13px] text-gray-900 py-1.5">{profile.designation || "Not set"}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-[12px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>
                  <Mail className="w-3.5 h-3.5 inline mr-1.5 text-gray-400" />
                  Email
                </label>
                <div className="flex items-center gap-2">
                  <p className="text-[13px] text-gray-900 py-1.5">{profile.email}</p>
                  {profile.emailVerified && (
                    <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
                      <BadgeCheck className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="text-[12px] text-gray-600 mb-1 block" style={{ fontWeight: 500 }}>
                  <Phone className="w-3.5 h-3.5 inline mr-1.5 text-gray-400" />
                  Phone {editing && <span className="text-[10px] text-muted-foreground">(required if SMS OTP enforced)</span>}
                </label>
                {editing ? (
                  <input
                    value={draft.phone || ""}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full h-9 px-3 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] text-gray-900 py-1.5">{profile.phone || "Not set"}</p>
                    {profile.phone && profile.phoneVerified && (
                      <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>
                        <BadgeCheck className="w-3 h-3" /> Verified
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Security</h3>

            {/* MFA */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${profile.mfaEnabled ? "bg-emerald-50" : "bg-gray-100"}`}>
                  <Shield className={`w-4 h-4 ${profile.mfaEnabled ? "text-emerald-600" : "text-gray-400"}`} />
                </div>
                <div>
                  <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Two-Factor Authentication</p>
                  <p className="text-[11px] text-muted-foreground">
                    {profile.mfaEnabled ? "Enabled - your account has an extra layer of security" : "Not enabled - add extra security to your account"}
                  </p>
                </div>
              </div>
              <Button variant={profile.mfaEnabled ? "outline" : "default"} size="sm" onClick={handleToggleMfa}>
                {profile.mfaEnabled ? "Disable" : "Enable"}
              </Button>
            </div>

            {/* Change Password */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Key className="w-4 h-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Password</p>
                  <p className="text-[11px] text-muted-foreground">Last changed 45 days ago</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => toast.info("Password change", { description: "Password change flow would open here. (Demo mode)" })}>
                Change
              </Button>
            </div>
          </div>

          {/* Signing Activity Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-[14px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Signing Activity</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-indigo-50/50 rounded-lg">
                <p className="text-[20px] text-indigo-700" style={{ fontWeight: 700 }}>12</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Signed</p>
              </div>
              <div className="text-center p-3 bg-amber-50/50 rounded-lg">
                <p className="text-[20px] text-amber-700" style={{ fontWeight: 700 }}>3</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Pending</p>
              </div>
              <div className="text-center p-3 bg-emerald-50/50 rounded-lg">
                <p className="text-[20px] text-emerald-700" style={{ fontWeight: 700 }}>8</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Sent</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MFA Setup Dialog */}
      {showMfaSetup && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-[16px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Enable Two-Factor Authentication</h3>
            <p className="text-[13px] text-muted-foreground mb-4">
              Scan the QR code with your authenticator app, then enter the 6-digit code to verify.
            </p>
            <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <div className="text-center">
                <Shield className="w-8 h-8 text-gray-300 mx-auto" />
                <p className="text-[11px] text-muted-foreground mt-2">QR Code placeholder (Demo)</p>
              </div>
            </div>
            <div className="flex gap-4 mb-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <input
                  key={`mfa-${i}`}
                  type="text"
                  maxLength={1}
                  className="w-10 h-12 text-center text-[18px] border border-gray-200 rounded-lg bg-[#f8f9fb] outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                  style={{ fontWeight: 600 }}
                />
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowMfaSetup(false)}>Cancel</Button>
              <Button onClick={confirmMfa}>Verify & Enable</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
