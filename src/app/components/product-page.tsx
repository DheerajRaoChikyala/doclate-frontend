import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router";
import {
  FileText,
  Shield,
  Zap,
  CheckCircle2,
  ArrowRight,
  Play,
  Lock,
  Fingerprint,
  PenTool,
  Layers,
  LayoutTemplate,
  FileCheck,
  Eye,
  Bot,
  Globe,
  ChevronRight,
  Star,
  Users,
  Building2,
  ArrowUpRight,
  Sparkles,
  MousePointerClick,
  Monitor,
  Smartphone,
  Check,
  X,
  Menu,
  CircleDot,
} from "lucide-react";

/* ─── Animated counter hook ─── */
function useCounter(end: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startOnView) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - t, 3);
            setCount(Math.floor(ease * end));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration, startOnView]);

  return { count, ref };
}

/* ─── Scroll-triggered fade-in ─── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Interactive lifecycle demo ─── */
const lifecycleSteps = [
  {
    id: "create",
    label: "Create",
    icon: LayoutTemplate,
    color: "#6366f1",
    bg: "#eef2ff",
    title: "Choose a GST-compliant template",
    description: "Pick from Tax Invoice, Proforma, Credit Note, Debit Note, or Bill of Supply. Every template is pre-structured for GST Rule 46 compliance — just fill in your data.",
    visual: "template-picker",
  },
  {
    id: "edit",
    label: "Edit",
    icon: FileText,
    color: "#8b5cf6",
    bg: "#f5f3ff",
    title: "Structured editor or form-fill wizard",
    description: "Power users get a Figma-like structured editor with canvas mode, drag-and-drop blocks, and inspector panel. Everyone else gets a simple step-by-step form.",
    visual: "editor",
  },
  {
    id: "issue",
    label: "Issue",
    icon: Fingerprint,
    color: "#ec4899",
    bg: "#fdf2f8",
    title: "SHA-256 fingerprinted & immutable",
    description: "One click to issue. Doclate computes a SHA-256 hash over the document bytes, making it tamper-evident. Issued documents are locked — no silent edits.",
    visual: "fingerprint",
  },
  {
    id: "sign",
    label: "Sign",
    icon: PenTool,
    color: "#f59e0b",
    bg: "#fffbeb",
    title: "e-Sign with Aadhaar OTP or DSC",
    description: "Send for legally valid electronic signatures. Signers get a secure link, sign with Aadhaar OTP or Digital Signature Certificate, and you get a signed audit trail.",
    visual: "signing",
  },
  {
    id: "verify",
    label: "Verify",
    icon: Shield,
    color: "#10b981",
    bg: "#ecfdf5",
    title: "Anyone can verify authenticity",
    description: "Share the QR code or verification link. Anyone can verify the document is genuine, unaltered, and properly signed — without needing a Doclate account.",
    visual: "verify",
  },
];

function LifecycleDemo() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const t = setInterval(() => setActive((p) => (p + 1) % lifecycleSteps.length), 4000);
    return () => clearInterval(t);
  }, [autoPlay]);

  const step = lifecycleSteps[active];
  const Icon = step.icon;

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
      {/* Steps nav */}
      <div className="flex lg:flex-col gap-2 lg:gap-1 overflow-x-auto lg:overflow-visible w-full lg:w-[240px] shrink-0 pb-2 lg:pb-0 scrollbar-hide">
        {lifecycleSteps.map((s, i) => {
          const StepIcon = s.icon;
          const isActive = i === active;
          return (
            <button
              key={s.id}
              onClick={() => { setActive(i); setAutoPlay(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 shrink-0 lg:w-full ${
                isActive
                  ? "bg-white shadow-lg shadow-black/5 scale-[1.02]"
                  : "hover:bg-white/60"
              }`}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300"
                style={{ background: isActive ? s.color : "#e5e7eb", color: isActive ? "#fff" : "#9ca3af" }}
              >
                <StepIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] whitespace-nowrap" style={{ fontWeight: isActive ? 600 : 400, color: isActive ? "#111" : "#6b7280" }}>
                  {s.label}
                </p>
                {isActive && (
                  <div className="h-0.5 rounded-full mt-1 overflow-hidden bg-gray-200 w-full">
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: s.color,
                        animation: autoPlay ? "fillBar 4s linear forwards" : "none",
                        width: autoPlay ? undefined : "100%",
                      }}
                    />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active step display */}
      <div className="flex-1 w-full">
        <div
          className="rounded-2xl border border-gray-200/80 p-8 lg:p-10 transition-all duration-500 min-h-[340px] relative overflow-hidden"
          style={{ background: step.bg }}
        >
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-[0.08]" style={{ background: step.color }} />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full opacity-[0.05]" style={{ background: step.color }} />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: step.color }}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider" style={{ color: step.color, fontWeight: 600 }}>
                  Step {active + 1} of {lifecycleSteps.length}
                </p>
                <h3 className="text-xl text-gray-900" style={{ fontWeight: 600 }}>{step.title}</h3>
              </div>
            </div>
            <p className="text-[15px] text-gray-600 leading-relaxed max-w-lg mb-8">{step.description}</p>

            {/* Interactive visual */}
            <LifecycleVisual step={step} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LifecycleVisual({ step }: { step: typeof lifecycleSteps[0] }) {
  if (step.visual === "template-picker") {
    const templates = ["Tax Invoice", "Proforma Invoice", "Credit Note", "Debit Note", "Bill of Supply"];
    return (
      <div className="flex flex-wrap gap-2">
        {templates.map((t, i) => (
          <div
            key={t}
            className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-lg border border-gray-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <FileCheck className="w-4 h-4" style={{ color: step.color }} />
            <span className="text-[13px] text-gray-700" style={{ fontWeight: 500 }}>{t}</span>
            {i === 0 && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700" style={{ fontWeight: 600 }}>Popular</span>}
          </div>
        ))}
      </div>
    );
  }

  if (step.visual === "editor") {
    return (
      <div className="flex gap-3">
        <div className="flex-1 bg-white rounded-lg border border-gray-200/60 shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <Monitor className="w-4 h-4 text-violet-500" />
            <span className="text-[12px] text-gray-800" style={{ fontWeight: 600 }}>Structured Editor</span>
          </div>
          <div className="space-y-1.5">
            {["Structure Panel", "Canvas Mode", "Inspector", "DnD Blocks"].map((f) => (
              <div key={f} className="flex items-center gap-2 text-[11px] text-gray-500">
                <Check className="w-3 h-3 text-violet-500" /> {f}
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-white rounded-lg border border-gray-200/60 shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <Smartphone className="w-4 h-4 text-violet-500" />
            <span className="text-[12px] text-gray-800" style={{ fontWeight: 600 }}>Form-Fill Wizard</span>
          </div>
          <div className="space-y-1.5">
            {["Step-by-step", "Auto-fill", "GST Validation", "Mobile Ready"].map((f) => (
              <div key={f} className="flex items-center gap-2 text-[11px] text-gray-500">
                <Check className="w-3 h-3 text-violet-500" /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step.visual === "fingerprint") {
    return (
      <div className="bg-white rounded-lg border border-gray-200/60 shadow-sm p-4 max-w-md">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
            <Lock className="w-4 h-4 text-pink-600" />
          </div>
          <div>
            <p className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>Document Issued</p>
            <p className="text-[10px] text-gray-500">DOC-2026-001 · Tax Invoice</p>
          </div>
          <div className="ml-auto px-2 py-0.5 bg-green-100 rounded text-[10px] text-green-700" style={{ fontWeight: 600 }}>
            Verified
          </div>
        </div>
        <div className="bg-gray-50 rounded p-3 font-mono text-[10px] text-gray-500 break-all leading-relaxed">
          SHA-256: a3f2b8c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1
        </div>
      </div>
    );
  }

  if (step.visual === "signing") {
    return (
      <div className="flex items-center gap-4 flex-wrap">
        {[
          { method: "Aadhaar OTP", desc: "12-digit identity", icon: Fingerprint },
          { method: "DSC Token", desc: "Digital certificate", icon: Lock },
        ].map((m) => (
          <div key={m.method} className="flex items-center gap-3 bg-white rounded-lg border border-gray-200/60 shadow-sm px-5 py-3 hover:shadow-md transition-shadow cursor-pointer">
            <m.icon className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>{m.method}</p>
              <p className="text-[10px] text-gray-500">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // verify
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="bg-white rounded-lg border border-gray-200/60 shadow-sm p-4 flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <div>
          <p className="text-[13px] text-gray-900" style={{ fontWeight: 600 }}>Verification Complete</p>
          <p className="text-[11px] text-gray-500 mt-0.5">Document is authentic & unaltered</p>
          <div className="flex items-center gap-1.5 mt-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[11px] text-emerald-600" style={{ fontWeight: 500 }}>Signature valid</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Feature comparison ─── */
const comparisonFeatures = [
  { name: "GST Rule 46 compliance built-in", doclate: true, others: false },
  { name: "SHA-256 document fingerprinting", doclate: true, others: false },
  { name: "Structured + canvas editor modes", doclate: true, others: false },
  { name: "e-Signing (Aadhaar OTP / DSC)", doclate: true, others: "partial" },
  { name: "Form-fill wizard for non-tech users", doclate: true, others: false },
  { name: "QR code verification by anyone", doclate: true, others: false },
  { name: "AI-powered via Claude MCP", doclate: true, others: false },
  { name: "Complete audit trail", doclate: true, others: "partial" },
  { name: "Multi-template support (5+ types)", doclate: true, others: true },
  { name: "India-first design & compliance", doclate: true, others: false },
];

/* ─── Main Product Page ─── */
export function ProductPage() {
  const navigate = useNavigate();
  const [mobileNav, setMobileNav] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const docs = useCounter(10000, 2500);
  const templates = useCounter(6, 1800);
  const uptime = useCounter(99, 2200);

  // Parallax for hero
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handle = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const features = [
    {
      icon: LayoutTemplate,
      title: "GST-Compliant Templates",
      description: "Pre-built templates for Tax Invoice, Proforma, Credit Note, Debit Note, and Bill of Supply — all structured for GST Rule 46.",
      color: "#6366f1",
    },
    {
      icon: Layers,
      title: "Dual Editor Modes",
      description: "Power users get a Figma-like structured editor with canvas blocks and inspector. Everyone else uses a simple step-by-step form wizard.",
      color: "#8b5cf6",
    },
    {
      icon: Fingerprint,
      title: "SHA-256 Fingerprinting",
      description: "Every issued document gets a cryptographic hash. If a single character changes, the fingerprint breaks. Tamper-evident by design.",
      color: "#ec4899",
    },
    {
      icon: PenTool,
      title: "Legally Valid e-Signatures",
      description: "Aadhaar OTP and DSC-based signing with complete audit trails. Signers don't need a Doclate account.",
      color: "#f59e0b",
    },
    {
      icon: Shield,
      title: "Public Verification",
      description: "Every issued document carries a QR code. Anyone can scan and verify authenticity — no account required.",
      color: "#10b981",
    },
    {
      icon: Bot,
      title: "AI-Powered with Claude",
      description: "Connect Doclate as an MCP tool for Claude. Say 'Create a tax invoice for Webcraft Solutions' and watch it happen.",
      color: "#3b82f6",
    },
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      {/* CSS for animations */}
      <style>{`
        @keyframes fillBar { from { width: 0% } to { width: 100% } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,.3); } 50% { box-shadow: 0 0 20px 4px rgba(99,102,241,.15); } }
        @keyframes gradient-shift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes slide-in { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 6s ease-in-out 2s infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .gradient-text {
          background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .glass-card {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
      `}</style>

      {/* ─── Sticky Nav ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div className="w-9 h-9 bg-[#030213] rounded-xl flex items-center justify-center">
                <FileText className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <span className="text-[16px] tracking-tight" style={{ fontWeight: 700 }}>Doclate</span>
                <span className="text-[10px] text-gray-400 ml-1.5 bg-gray-100 px-1.5 py-0.5 rounded" style={{ fontWeight: 500 }}>
                  by Aiyug Tech
                </span>
              </div>
            </div>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {["Features", "How it Works", "Templates", "Pricing"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-[13px] text-gray-600 hover:text-gray-900 transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => navigate("/login")}
                className="text-[13px] text-gray-700 hover:text-gray-900 px-4 py-2 transition-colors"
                style={{ fontWeight: 500 }}
              >
                Sign in
              </button>
              <button
                onClick={() => navigate("/")}
                className="text-[13px] text-white bg-[#030213] hover:bg-[#1a1a2e] px-5 py-2.5 rounded-xl transition-colors"
                style={{ fontWeight: 600 }}
              >
                Start Free
              </button>
            </div>

            {/* Mobile hamburger */}
            <button className="md:hidden p-2" onClick={() => setMobileNav(!mobileNav)}>
              {mobileNav ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileNav && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
            {["Features", "How it Works", "Templates", "Pricing"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="block text-[14px] text-gray-700 py-2"
                onClick={() => setMobileNav(false)}
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => { navigate("/"); setMobileNav(false); }}
              className="w-full text-[14px] text-white bg-[#030213] py-3 rounded-xl mt-2"
              style={{ fontWeight: 600 }}
            >
              Start Free
            </button>
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-20 -right-32 w-[600px] h-[600px] rounded-full opacity-[0.04]"
            style={{ background: "radial-gradient(circle, #6366f1 0%, transparent 70%)", transform: `translateY(${scrollY * 0.1}px)` }}
          />
          <div
            className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.04]"
            style={{ background: "radial-gradient(circle, #ec4899 0%, transparent 70%)", transform: `translateY(${scrollY * -0.08}px)` }}
          />
          {/* Dot grid */}
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.3,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full mb-8">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-[12px] text-indigo-700" style={{ fontWeight: 600 }}>Now with Claude AI Integration</span>
                <ArrowRight className="w-3 h-3 text-indigo-400" />
              </div>
            </FadeIn>

            {/* Headline */}
            <FadeIn delay={100}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-6" style={{ fontWeight: 700 }}>
                Business documents that are
                <br />
                <span className="gradient-text">trusted by default</span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg lg:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                Create GST-compliant invoices, sign them with Aadhaar or DSC, and let anyone verify authenticity — all from one platform built for Indian businesses.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => navigate("/")}
                  className="group flex items-center gap-2 px-8 py-4 bg-[#030213] text-white rounded-2xl text-[15px] hover:bg-[#1a1a2e] transition-all shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/15 hover:-translate-y-0.5"
                  style={{ fontWeight: 600 }}
                >
                  Try Doclate Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  className="group flex items-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-2xl text-[15px] border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
                  style={{ fontWeight: 500 }}
                  onClick={() => {
                    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Play className="w-4 h-4 text-indigo-500" />
                  See how it works
                </button>
              </div>
            </FadeIn>

            {/* Social proof */}
            <FadeIn delay={400}>
              <div className="flex items-center justify-center gap-6 mt-12">
                <div className="flex -space-x-2">
                  {["PS", "AM", "RK", "VN", "SJ"].map((initials, i) => (
                    <div
                      key={initials}
                      className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[9px] text-white"
                      style={{
                        fontWeight: 600,
                        background: ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"][i],
                      }}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5">Trusted by finance teams across India</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Hero visual — mock dashboard */}
          <FadeIn delay={500}>
            <div className="mt-16 lg:mt-20 max-w-5xl mx-auto">
              <div className="relative rounded-2xl border border-gray-200/80 shadow-2xl shadow-black/5 overflow-hidden bg-[#f8f9fb] animate-pulse-glow">
                {/* Fake browser chrome */}
                <div className="h-10 bg-white border-b border-gray-200 flex items-center gap-2 px-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="flex items-center gap-2 px-4 py-1 bg-gray-50 rounded-lg text-[11px] text-gray-400">
                      <Lock className="w-3 h-3" />
                      app.doclate.com
                    </div>
                  </div>
                </div>

                {/* Mock UI */}
                <div className="flex h-[380px] lg:h-[480px]">
                  {/* Sidebar mock */}
                  <div className="hidden md:flex flex-col w-[200px] bg-white border-r border-gray-100 p-3 gap-1">
                    <div className="flex items-center gap-2 px-3 py-2 mb-2">
                      <div className="w-6 h-6 bg-[#030213] rounded flex items-center justify-center">
                        <FileText className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-[12px]" style={{ fontWeight: 600 }}>Doclate</span>
                    </div>
                    <div className="bg-[#030213] text-white text-[11px] py-2 px-3 rounded-lg text-center mb-3" style={{ fontWeight: 500 }}>
                      + New Doclate
                    </div>
                    {["Dashboard", "Files", "Templates", "Signing", "Exports"].map((item, i) => (
                      <div
                        key={item}
                        className={`text-[11px] px-3 py-1.5 rounded-md ${i === 0 ? "bg-gray-100 text-gray-900" : "text-gray-500"}`}
                        style={{ fontWeight: i === 0 ? 500 : 400 }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Main content mock */}
                  <div className="flex-1 p-4 lg:p-6 overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="h-5 w-32 bg-gray-200 rounded mb-1" />
                        <div className="h-3 w-48 bg-gray-100 rounded" />
                      </div>
                    </div>

                    {/* Document cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                      {[
                        { title: "Tax Invoice - Webcraft", status: "Issued", color: "#10b981" },
                        { title: "Proforma - TechCorp", status: "Draft", color: "#f59e0b" },
                        { title: "Credit Note - RetailPro", status: "Signed", color: "#6366f1" },
                        { title: "Bill of Supply - FoodHub", status: "In Review", color: "#8b5cf6" },
                        { title: "Debit Note - LogiMax", status: "Draft", color: "#f59e0b" },
                        { title: "Tax Invoice - DataSync", status: "Issued", color: "#10b981" },
                      ].map((doc) => (
                        <div key={doc.title} className="bg-white rounded-xl border border-gray-100 p-3 hover:shadow-md transition-shadow cursor-pointer">
                          <div className="w-full h-16 bg-gray-50 rounded-lg mb-2 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-gray-300" />
                          </div>
                          <p className="text-[11px] text-gray-800 truncate" style={{ fontWeight: 500 }}>{doc.title}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: doc.color }} />
                            <span className="text-[9px] text-gray-500">{doc.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="py-12 border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div ref={docs.ref}>
              <p className="text-3xl lg:text-4xl text-[#030213]" style={{ fontWeight: 700 }}>{docs.count.toLocaleString()}+</p>
              <p className="text-[13px] text-gray-500 mt-1">Documents Created</p>
            </div>
            <div ref={templates.ref}>
              <p className="text-3xl lg:text-4xl text-[#030213]" style={{ fontWeight: 700 }}>{templates.count}</p>
              <p className="text-[13px] text-gray-500 mt-1">GST Templates</p>
            </div>
            <div ref={uptime.ref}>
              <p className="text-3xl lg:text-4xl text-[#030213]" style={{ fontWeight: 700 }}>{uptime.count}.9%</p>
              <p className="text-[13px] text-gray-500 mt-1">Uptime SLA</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl text-[#030213]" style={{ fontWeight: 700 }}>0</p>
              <p className="text-[13px] text-gray-500 mt-1">Tampered Documents</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features Grid ─── */}
      <section id="features" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[12px] text-indigo-600 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
                Capabilities
              </p>
              <h2 className="text-3xl lg:text-4xl tracking-tight" style={{ fontWeight: 700 }}>
                Everything your documents need
              </h2>
              <p className="text-gray-500 mt-4 text-[15px] leading-relaxed">
                From creation to verification, Doclate handles the entire document lifecycle with compliance and trust built into every step.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const FeatureIcon = f.icon;
              return (
                <FadeIn key={f.title} delay={i * 80}>
                  <div className="group relative p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1 bg-white cursor-pointer">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 group-hover:rotate-3"
                      style={{ background: f.color + "12", color: f.color }}
                    >
                      <FeatureIcon className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="text-[16px] text-gray-900 mb-2" style={{ fontWeight: 600 }}>{f.title}</h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed">{f.description}</p>
                    <ArrowUpRight className="absolute top-6 right-6 w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── How It Works — Interactive Lifecycle ─── */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[12px] text-indigo-600 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
                How It Works
              </p>
              <h2 className="text-3xl lg:text-4xl tracking-tight" style={{ fontWeight: 700 }}>
                Five steps to trusted documents
              </h2>
              <p className="text-gray-500 mt-4 text-[15px] leading-relaxed">
                Replace the Word → PDF → email → WhatsApp chain with a single, auditable workflow.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <LifecycleDemo />
          </FadeIn>
        </div>
      </section>

      {/* ─── Templates Showcase ─── */}
      <section id="templates" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[12px] text-indigo-600 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
                Templates
              </p>
              <h2 className="text-3xl lg:text-4xl tracking-tight" style={{ fontWeight: 700 }}>
                Ready-to-use GST templates
              </h2>
              <p className="text-gray-500 mt-4 text-[15px] leading-relaxed">
                Every template is pre-structured for compliance. Auto-fill from your company profile and start issuing in minutes.
              </p>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Tax Invoice", desc: "Standard GST tax invoice with IGST/CGST/SGST breakdown", fields: 28, badge: "Most Used", color: "#6366f1" },
              { name: "Proforma Invoice", desc: "Pre-sale estimate with all GST-compliant fields", fields: 24, badge: "Popular", color: "#8b5cf6" },
              { name: "Credit Note", desc: "Issue credit against a previous invoice with reference", fields: 22, badge: null, color: "#ec4899" },
              { name: "Debit Note", desc: "Supplementary invoice for additional charges", fields: 22, badge: null, color: "#f59e0b" },
              { name: "Bill of Supply", desc: "For exempt goods/services under GST", fields: 20, badge: null, color: "#10b981" },
              { name: "Delivery Challan", desc: "Goods movement without sale — job work, transfers", fields: 18, badge: "Coming", color: "#64748b" },
            ].map((t, i) => (
              <FadeIn key={t.name} delay={i * 80}>
                <div className="group relative bg-white rounded-2xl border border-gray-100 hover:border-gray-200 p-6 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  {t.badge && (
                    <span
                      className="absolute top-4 right-4 text-[9px] px-2 py-0.5 rounded-full text-white"
                      style={{ fontWeight: 600, background: t.color }}
                    >
                      {t.badge}
                    </span>
                  )}
                  <div
                    className="w-full h-32 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden"
                    style={{ background: t.color + "08" }}
                  >
                    {/* Mini document preview */}
                    <div className="w-20 h-28 bg-white rounded shadow-md border border-gray-200/60 p-2 group-hover:scale-105 transition-transform">
                      <div className="h-1.5 w-10 rounded-full mb-1.5" style={{ background: t.color + "40" }} />
                      <div className="h-1 w-14 bg-gray-100 rounded-full mb-1" />
                      <div className="h-1 w-12 bg-gray-100 rounded-full mb-2" />
                      <div className="h-4 w-full bg-gray-50 rounded mb-1" />
                      <div className="h-4 w-full bg-gray-50 rounded mb-1" />
                      <div className="h-4 w-full bg-gray-50 rounded" />
                    </div>
                  </div>
                  <h3 className="text-[15px] text-gray-900 mb-1" style={{ fontWeight: 600 }}>{t.name}</h3>
                  <p className="text-[12px] text-gray-500 leading-relaxed mb-3">{t.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-400">{t.fields} fields</span>
                    <button
                      className="text-[11px] flex items-center gap-1 hover:gap-2 transition-all"
                      style={{ fontWeight: 600, color: t.color }}
                      onClick={() => navigate("/templates")}
                    >
                      Use template <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Comparison Table ─── */}
      <section className="py-20 lg:py-28 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[12px] text-indigo-600 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
                Why Doclate
              </p>
              <h2 className="text-3xl lg:text-4xl tracking-tight" style={{ fontWeight: 700 }}>
                Built different, built for India
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[1fr_100px_100px] items-center px-6 py-4 border-b border-gray-100 bg-gray-50">
                <span className="text-[12px] text-gray-500 uppercase tracking-wider" style={{ fontWeight: 600 }}>Feature</span>
                <span className="text-[12px] text-center" style={{ fontWeight: 700, color: "#6366f1" }}>Doclate</span>
                <span className="text-[12px] text-center text-gray-400" style={{ fontWeight: 600 }}>Others</span>
              </div>
              {comparisonFeatures.map((f, i) => (
                <div
                  key={f.name}
                  className={`grid grid-cols-[1fr_100px_100px] items-center px-6 py-3.5 ${
                    i < comparisonFeatures.length - 1 ? "border-b border-gray-50" : ""
                  } hover:bg-gray-50/50 transition-colors`}
                >
                  <span className="text-[13px] text-gray-700">{f.name}</span>
                  <div className="flex justify-center">
                    {f.doclate ? (
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-green-600" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                        <X className="w-3.5 h-3.5 text-red-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex justify-center">
                    {f.others === true ? (
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-green-600" />
                      </div>
                    ) : f.others === "partial" ? (
                      <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center">
                        <CircleDot className="w-3.5 h-3.5 text-amber-500" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                        <X className="w-3.5 h-3.5 text-red-400" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section id="pricing" className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[12px] text-indigo-600 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>
                Pricing
              </p>
              <h2 className="text-3xl lg:text-4xl tracking-tight" style={{ fontWeight: 700 }}>
                Start free, scale as you grow
              </h2>
              <p className="text-gray-500 mt-4 text-[15px] leading-relaxed">
                No credit card required. Upgrade when your document volume demands it.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "Free",
                period: "forever",
                desc: "For freelancers and sole proprietors",
                features: ["50 documents/month", "3 templates", "SHA-256 fingerprinting", "PDF export", "Email support"],
                cta: "Get Started",
                highlight: false,
              },
              {
                name: "Business",
                price: "₹999",
                period: "/month",
                desc: "For growing businesses and CA firms",
                features: ["Unlimited documents", "All 6+ templates", "e-Signing (Aadhaar + DSC)", "Team collaboration", "Priority support", "API access"],
                cta: "Start Trial",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                desc: "For large organizations and ERPs",
                features: ["Everything in Business", "Custom templates", "SSO & SAML", "Dedicated support", "On-premise option", "Claude MCP integration"],
                cta: "Contact Sales",
                highlight: false,
              },
            ].map((plan, i) => (
              <FadeIn key={plan.name} delay={i * 100}>
                <div
                  className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                    plan.highlight
                      ? "bg-[#030213] text-white shadow-2xl shadow-indigo-500/10 scale-[1.02]"
                      : "bg-white border border-gray-200 hover:shadow-xl hover:shadow-black/5"
                  }`}
                >
                  {plan.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] px-3 py-1 bg-indigo-500 text-white rounded-full" style={{ fontWeight: 600 }}>
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-[14px] mb-2" style={{ fontWeight: 600, color: plan.highlight ? "#a5b4fc" : "#6366f1" }}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl" style={{ fontWeight: 700 }}>{plan.price}</span>
                    {plan.period && <span className={`text-[13px] ${plan.highlight ? "text-gray-400" : "text-gray-500"}`}>{plan.period}</span>}
                  </div>
                  <p className={`text-[13px] mb-6 ${plan.highlight ? "text-gray-400" : "text-gray-500"}`}>{plan.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 ${plan.highlight ? "text-indigo-400" : "text-green-500"}`} />
                        <span className={`text-[13px] ${plan.highlight ? "text-gray-300" : "text-gray-600"}`}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => navigate(plan.highlight ? "/" : "/login")}
                    className={`w-full py-3 rounded-xl text-[14px] transition-all ${
                      plan.highlight
                        ? "bg-white text-[#030213] hover:bg-gray-100"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    {plan.cta}
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative rounded-3xl overflow-hidden p-10 lg:p-16 text-center" style={{ background: "linear-gradient(135deg, #030213 0%, #1e1b4b 50%, #312e81 100%)" }}>
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-pink-500/10 blur-3xl" />

              <div className="relative z-10">
                <h2 className="text-3xl lg:text-4xl text-white mb-4" style={{ fontWeight: 700 }}>
                  Ready to issue your first trusted document?
                </h2>
                <p className="text-gray-400 text-[15px] max-w-xl mx-auto mb-8 leading-relaxed">
                  Join hundreds of Indian businesses creating GST-compliant, verifiable documents with Doclate.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => navigate("/")}
                    className="group flex items-center gap-2 px-8 py-4 bg-white text-[#030213] rounded-2xl text-[15px] hover:bg-gray-100 transition-all shadow-lg"
                    style={{ fontWeight: 600 }}
                  >
                    Start for free
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <a
                    href="https://www.aiyugtech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[14px] text-gray-400 hover:text-white transition-colors"
                    style={{ fontWeight: 500 }}
                  >
                    <Globe className="w-4 h-4" />
                    Visit Aiyug Tech
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-gray-100 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#030213] rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <span className="text-[15px]" style={{ fontWeight: 700 }}>Doclate</span>
              </div>
              <p className="text-[12px] text-gray-500 leading-relaxed max-w-xs">
                A product by Aiyug Technologies Pvt Ltd. Simplifying Indian business operations through intelligent document infrastructure.
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Product</p>
              <div className="space-y-2">
                {["Features", "Templates", "Pricing", "Integrations", "Changelog"].map((item) => (
                  <a key={item} href="#" className="block text-[13px] text-gray-600 hover:text-gray-900 transition-colors">{item}</a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Company</p>
              <div className="space-y-2">
                {["About Aiyug", "Careers", "Blog", "Contact"].map((item) => (
                  <a key={item} href={item === "About Aiyug" ? "https://www.aiyugtech.com" : "#"} className="block text-[13px] text-gray-600 hover:text-gray-900 transition-colors">{item}</a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Legal</p>
              <div className="space-y-2">
                {["Privacy Policy", "Terms of Service", "Cookie Policy", "DPDP Compliance"].map((item) => (
                  <a key={item} href="#" className="block text-[13px] text-gray-600 hover:text-gray-900 transition-colors">{item}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-gray-400">
              © {new Date().getFullYear()} Aiyug Technologies Pvt Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-gray-400">Made with care in India</span>
              <span className="text-[14px]">🇮🇳</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
