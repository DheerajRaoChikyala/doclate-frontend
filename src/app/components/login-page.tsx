import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { FileText, Eye, EyeOff, Mail, Lock, ArrowRight, ArrowLeft, RefreshCw, Shield, Fingerprint, PenTool, LayoutTemplate, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { authApi, ApiError } from "../services/api-client";

type Mode = "login" | "signup" | "verify-otp" | "forgot-password";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

const LEFT_FEATURES = {
  login: [
    { icon: Shield, label: "Tamper-Proof", desc: "SHA-256 fingerprinted documents" },
    { icon: PenTool, label: "e-Signatures", desc: "Aadhaar OTP & DSC signing" },
    { icon: LayoutTemplate, label: "GST Templates", desc: "Rule 46 compliant invoices" },
    { icon: Fingerprint, label: "Verify Anywhere", desc: "QR code public verification" },
  ],
  signup: [
    { icon: CheckCircle2, label: "Free to Start", desc: "No credit card required" },
    { icon: LayoutTemplate, label: "6 Templates", desc: "Tax Invoice, Credit Note & more" },
    { icon: Shield, label: "Immutable Audit", desc: "Complete document history" },
    { icon: PenTool, label: "Signing Built-in", desc: "Send for signatures instantly" },
  ],
};

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  // OTP state
  const [otpEmail, setOtpEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Handle Google OAuth redirect callback
  useEffect(() => {
    const code = searchParams.get("code");
    if (code) {
      setLoading(true);
      setError("");
      window.history.replaceState({}, "", "/login");
      authApi
        .googleCallback(code, window.location.origin + "/login")
        .then(() => {
          toast.success("Signed in with Google");
          navigate("/app");
        })
        .catch((err) => {
          setError(err instanceof ApiError
            ? String((err.data as Record<string, unknown>)?.detail || "Google sign-in failed")
            : "Server is starting up. Please try again in a moment.");
          setLoading(false);
        });
    }
  }, [searchParams, navigate]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const handleGoogleLogin = () => {
    if (!GOOGLE_CLIENT_ID) {
      toast.info("Google sign-in coming soon", { description: "Use email and password for now." });
      return;
    }
    const params = new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: window.location.origin + "/login",
      response_type: "code",
      scope: "openid email profile https://www.googleapis.com/auth/drive.file",
      access_type: "offline",
      prompt: "consent",
    });
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "signup") {
        const result = await authApi.register({ email, password });
        toast.success("Verification code sent", { description: `Check ${result.email}` });
        setOtpEmail(result.email);
        setMode("verify-otp");
        setResendCooldown(60);
      } else {
        await authApi.login(email, password);
        toast.success("Welcome to Doclate");
        navigate("/app");
      }
    } catch (err) {
      if (err instanceof ApiError) {
        const data = err.data as Record<string, unknown>;
        const detail = data?.detail || data?.non_field_errors || data?.email || data?.password;
        setError(Array.isArray(detail) ? detail.join(", ") : String(detail || "Invalid email or password"));
      } else {
        setError("Server is starting up. Please try again in a moment.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError("Enter your email address"); return; }
    setLoading(true);
    setError("");
    try {
      await authApi.requestPasswordReset(email);
      setForgotSent(true);
    } catch (err) {
      if (err instanceof ApiError) {
        // Don't reveal if email exists
        setForgotSent(true);
      } else {
        setError("Server is starting up. Please try again in a moment.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOTPInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
    const code = newDigits.join("");
    if (code.length === 6) verifyOTP(code);
  };

  const handleOTPKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOTPPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setOtpDigits(pasted.split(""));
      otpRefs.current[5]?.focus();
      verifyOTP(pasted);
    }
  };

  const verifyOTP = async (code: string) => {
    setLoading(true);
    setError("");
    try {
      await authApi.verifyOTP(otpEmail, code);
      toast.success("Email verified — welcome to Doclate!");
      navigate("/app");
    } catch (err) {
      if (err instanceof ApiError) {
        const data = err.data as Record<string, unknown>;
        const detail = data?.detail || data?.non_field_errors;
        setError(Array.isArray(detail) ? detail.join(", ") : String(detail || "Invalid code"));
      } else {
        setError("Server is starting up. Please try again.");
      }
      setOtpDigits(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;
    try {
      await authApi.resendOTP(otpEmail);
      toast.success("New code sent", { description: `Check ${otpEmail}` });
      setResendCooldown(60);
      setOtpDigits(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } catch {
      toast.error("Failed to resend code");
    }
  };

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    setError("");
    setForgotSent(false);
  };

  const leftFeatures = mode === "signup" ? LEFT_FEATURES.signup : LEFT_FEATURES.login;
  const leftHeading = mode === "signup"
    ? "Start issuing trusted documents today"
    : mode === "verify-otp"
    ? "Almost there"
    : mode === "forgot-password"
    ? "Reset your password"
    : "Your documents, trusted by default";

  const leftSubtext = mode === "signup"
    ? "Join businesses across India using Doclate for compliant, tamper-proof invoicing."
    : mode === "verify-otp"
    ? "We just need to verify your email to secure your workspace."
    : mode === "forgot-password"
    ? "We'll send you a link to reset your password."
    : "Draft, approve, issue, and sign — with immutable audit trails and SHA-256 fingerprints.";

  return (
    <div className="min-h-full flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#030213] flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="relative z-10 text-center max-w-md">
          <div className="flex items-center justify-center mx-auto mb-8">
            <img src="/brand/doclate-mark-color-dark.svg" alt="Doclate" className="w-16 h-16" />
          </div>
          <h1 className="text-[28px] text-white mb-3 leading-tight" style={{ fontWeight: 700 }}>{leftHeading}</h1>
          <p className="text-[14px] text-white/60 mb-10 leading-relaxed">{leftSubtext}</p>

          <div className="grid grid-cols-2 gap-3">
            {leftFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="text-left p-3.5 bg-white/5 rounded-xl backdrop-blur-sm border border-white/5">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-3.5 h-3.5 text-indigo-400" />
                    <p className="text-[12px] text-white" style={{ fontWeight: 500 }}>{item.label}</p>
                  </div>
                  <p className="text-[11px] text-white/40">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <img src="/brand/doclate-by-aiyug-color-dark.svg" alt="Doclate by Aiyug" className="h-6 mt-10 mx-auto" />
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-12 bg-white">
        <div className="w-full max-w-[380px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center mb-8">
            <img src="/brand/doclate-lockup-color-light.svg" alt="Doclate" className="h-8" />
          </div>

          {/* ═══ OTP VERIFICATION ═══ */}
          {mode === "verify-otp" ? (
            <>
              <button onClick={() => switchMode("signup")} className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 mb-4">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <h2 className="text-[22px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Check your email</h2>
              <p className="text-[13px] text-muted-foreground mb-6">
                We sent a 6-digit code to <span className="text-gray-900" style={{ fontWeight: 500 }}>{otpEmail}</span>
              </p>

              {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-[12px] text-red-700">{error}</div>}

              <div className="flex gap-2.5 justify-center mb-6" onPaste={handleOTPPaste}>
                {otpDigits.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { otpRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOTPInput(i, e.target.value)}
                    onKeyDown={(e) => handleOTPKeyDown(i, e)}
                    className="w-11 h-12 text-center text-[18px] border border-gray-200 rounded-lg bg-[#f8f9fb] outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
                    style={{ fontWeight: 600 }}
                    disabled={loading}
                  />
                ))}
              </div>

              {loading && <p className="text-[12px] text-indigo-600 text-center mb-4">Verifying...</p>}

              <div className="text-center">
                <p className="text-[12px] text-muted-foreground mb-1">Didn't receive the code?</p>
                <button
                  onClick={handleResendOTP}
                  disabled={resendCooldown > 0}
                  className="text-[12px] text-indigo-600 hover:underline disabled:text-gray-400 disabled:no-underline flex items-center gap-1.5 mx-auto"
                >
                  <RefreshCw className="w-3 h-3" />
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                </button>
              </div>
            </>

          /* ═══ FORGOT PASSWORD ═══ */
          ) : mode === "forgot-password" ? (
            <>
              <button onClick={() => switchMode("login")} className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 mb-4">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to sign in
              </button>

              {forgotSent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-7 h-7 text-green-600" />
                  </div>
                  <h2 className="text-[20px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>Check your inbox</h2>
                  <p className="text-[13px] text-muted-foreground mb-6">
                    If an account exists for <span className="text-gray-900" style={{ fontWeight: 500 }}>{email}</span>, we've sent a password reset link.
                  </p>
                  <button
                    onClick={() => switchMode("login")}
                    className="text-[13px] text-indigo-600 hover:underline"
                    style={{ fontWeight: 500 }}
                  >
                    Return to sign in
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-[22px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>Forgot password?</h2>
                  <p className="text-[13px] text-muted-foreground mb-6">
                    Enter your email and we'll send you a reset link.
                  </p>

                  {error && <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-lg text-[12px] text-red-700">{error}</div>}

                  <form onSubmit={handleForgotPassword} className="space-y-3">
                    <div>
                      <label className="text-[12px] text-gray-700 mb-1 block" style={{ fontWeight: 500 }}>Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          required
                          className="w-full h-10 pl-10 pr-4 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 focus:border-gray-300"
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-10 text-[13px]" disabled={loading}>
                      {loading ? "Sending..." : "Send reset link"}
                    </Button>
                  </form>
                </>
              )}
            </>

          /* ═══ LOGIN / SIGNUP ═══ */
          ) : (
            <>
              <h2 className="text-[22px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h2>
              <p className="text-[13px] text-muted-foreground mb-6">
                {mode === "login" ? "Sign in to access your workspace." : "Get started with Doclate in seconds."}
              </p>

              {/* Google Button */}
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 h-10 bg-white border border-gray-200 rounded-lg text-[13px] text-gray-700 hover:bg-gray-50 transition-colors mb-4 disabled:opacity-50"
              >
                <GoogleIcon />
                Continue with Google
              </button>

              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-[11px] text-muted-foreground">or</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {error && <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-lg text-[12px] text-red-700">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="text-[12px] text-gray-700 mb-1 block" style={{ fontWeight: 500 }}>Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full h-10 pl-10 pr-4 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 focus:border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[12px] text-gray-700" style={{ fontWeight: 500 }}>Password</label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => switchMode("forgot-password")}
                        className="text-[11px] text-indigo-600 hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={mode === "signup" ? 8 : undefined}
                      className="w-full h-10 pl-10 pr-10 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 focus:border-gray-300"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                      {showPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                    </button>
                  </div>
                  {mode === "signup" && <p className="text-[10px] text-muted-foreground mt-1">Minimum 8 characters</p>}
                </div>

                {mode === "signup" && (
                  <div className="flex items-start gap-2 pt-1">
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 rounded border-gray-300" required />
                    <p className="text-[11px] text-gray-600 leading-relaxed">
                      I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms</a> and acknowledge the{" "}
                      <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
                    </p>
                  </div>
                )}

                <Button type="submit" className="w-full h-10 text-[13px]" disabled={loading}>
                  {loading ? (
                    mode === "signup" ? "Creating account..." : "Signing in..."
                  ) : (
                    <>
                      {mode === "signup" ? "Create account" : "Sign in"}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-[12px] text-muted-foreground">
                  {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button onClick={() => switchMode(mode === "login" ? "signup" : "login")} className="text-indigo-600 hover:underline" style={{ fontWeight: 500 }}>
                    {mode === "login" ? "Sign up" : "Log in"}
                  </button>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
