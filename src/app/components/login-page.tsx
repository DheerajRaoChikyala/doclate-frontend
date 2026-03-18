import { useState } from "react";
import { useNavigate } from "react-router";
import { FileText, Eye, EyeOff, Mail, Lock, ArrowRight, User } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { authApi, ApiError } from "../services/api-client";

type Mode = "login" | "signup";

export function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "signup") {
        await authApi.register({
          username: username || email.split("@")[0],
          email,
          password,
        });
        toast.success("Account created", { description: "Signing you in..." });
        // Auto-login after registration
        await authApi.login(username || email.split("@")[0], password);
      } else {
        // Django JWT accepts username — user can type username or email
        await authApi.login(email, password);
      }
      toast.success("Welcome to Doclate");
      navigate("/");
    } catch (err) {
      if (err instanceof ApiError) {
        const data = err.data as Record<string, unknown>;
        const detail = data?.detail || data?.non_field_errors || data?.username || data?.email || data?.password;
        setError(Array.isArray(detail) ? detail.join(", ") : String(detail || "Authentication failed"));
      } else {
        setError("Cannot connect to server. Is the backend running?");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#030213] flex-col items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-md">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[32px] text-white mb-3" style={{ fontWeight: 700 }}>Doclate</h1>
          <p className="text-[14px] text-white/60 mb-8">
            by Aiyug Workspace
          </p>
          <p className="text-[16px] text-white/80 leading-relaxed">
            Templates-first Doclate system of record. Draft, approve, issue, and sign — with immutable audit trails.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4">
            {[
              { label: "Immutable Issuance", desc: "SHA-256 fingerprints" },
              { label: "Signing & SignIDed", desc: "Audit-ready e-signatures" },
              { label: "Templates-First", desc: "Smart fields & blueprints" },
              { label: "Automation", desc: "Rules & workflow triggers" },
            ].map((item) => (
              <div key={item.label} className="text-left p-3 bg-white/5 rounded-xl backdrop-blur-sm">
                <p className="text-[12px] text-white" style={{ fontWeight: 500 }}>{item.label}</p>
                <p className="text-[11px] text-white/50 mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-12 bg-white">
        <div className="w-full max-w-[380px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 bg-[#030213] rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-[17px] text-gray-900" style={{ fontWeight: 600 }}>Doclate</span>
          </div>

          <h2 className="text-[22px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-[13px] text-muted-foreground mb-6">
            {mode === "login"
              ? "Sign in to access your workspace."
              : "Get started with Doclate in seconds."}
          </p>

          {/* Google Button */}
          <button
            onClick={() => {
              setLoading(true);
              setTimeout(() => { setLoading(false); toast.success("Signed in with Google"); navigate("/"); }, 1200);
            }}
            className="w-full flex items-center justify-center gap-2.5 h-10 bg-white border border-gray-200 rounded-lg text-[13px] text-gray-700 hover:bg-gray-50 transition-colors mb-4"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[11px] text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-lg text-[12px] text-red-700">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === "signup" && (
              <div>
                <label className="text-[12px] text-gray-700 mb-1 block" style={{ fontWeight: 500 }}>Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="johndoe"
                    className="w-full h-10 pl-10 pr-4 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 focus:border-gray-300"
                  />
                </div>
              </div>
            )}
            <div>
              <label className="text-[12px] text-gray-700 mb-1 block" style={{ fontWeight: 500 }}>
                {mode === "login" ? "Username or email" : "Work email"}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={mode === "signup" ? "email" : "text"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={mode === "login" ? "admin or you@company.com" : "you@company.com"}
                  required
                  className="w-full h-10 pl-10 pr-4 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 focus:border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="text-[12px] text-gray-700 mb-1 block" style={{ fontWeight: 500 }}>Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full h-10 pl-10 pr-10 bg-[#f8f9fb] rounded-lg text-[13px] border border-gray-200 outline-none focus:ring-2 focus:ring-[#030213]/10 focus:border-gray-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Eye className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {mode === "signup" && (
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 rounded border-gray-300"
                  required
                />
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms</a> and acknowledge the{" "}
                  <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
                </p>
              </div>
            )}

            {mode === "signup" && (
              <p className="text-[10px] text-muted-foreground">
                We use your email to secure your workspace and deliver signing notifications.
              </p>
            )}

            <Button
              type="submit"
              className="w-full h-10 text-[13px]"
              disabled={loading}
            >
              {loading ? (
                mode === "signup" ? "Creating your account..." : "Signing in..."
              ) : (
                <>
                  {mode === "signup" ? "Create account" : "Sign in"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          {mode === "login" && (
            <button
              onClick={() => toast.info("OTP login", { description: "Enter your email above and we'll send a one-time code. (Demo mode)" })}
              className="w-full text-[12px] text-indigo-600 hover:underline mt-3 text-center"
            >
              Sign in with OTP instead
            </button>
          )}

          <div className="mt-6 text-center">
            <p className="text-[12px] text-muted-foreground">
              {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="text-indigo-600 hover:underline"
                style={{ fontWeight: 500 }}
              >
                {mode === "login" ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}