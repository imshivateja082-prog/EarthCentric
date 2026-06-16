"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Leaf } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "#F8F9FA" }}>
      {/* Left: Branding panel */}
      <div
        style={{
          flex: 1,
          background: "linear-gradient(135deg, #073d29 0%, #0F5D3E 60%, #1a7a52 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 60,
          position: "relative",
          overflow: "hidden",
        }}
        className="auth-left-panel"
      >
        {/* Deco circles */}
        <div style={{ position: "absolute", top: -80, right: -80, width: 280, height: 280, borderRadius: "50%", background: "rgba(111,207,151,0.15)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(34,197,94,0.1)" }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div style={{ background: "white", borderRadius: 20, padding: "16px 28px", display: "inline-block", marginBottom: 40, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
            <Image src="/logo.png" alt="EarthCentric" width={160} height={56} style={{ objectFit: "contain" }} />
          </div>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "white", marginBottom: 16, lineHeight: 1.2 }}>
            Welcome Back to<br />
            <span style={{ color: "#6FCF97" }}>EarthCentric</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.7, maxWidth: 320 }}>
            Your sustainable marketplace. Every purchase makes India greener.
          </p>

          {/* Features list */}
          <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 16, textAlign: "left" }}>
            {["1L+ eco-friendly products", "5000+ verified sellers", "Secure Razorpay payments", "Real-time order tracking"].map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,0.85)", fontSize: 14 }}>
                <div style={{ width: 28, height: 28, background: "rgba(111,207,151,0.25)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Leaf size={14} color="#6FCF97" />
                </div>
                {f}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right: Form */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 40px" }}>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ width: "100%", maxWidth: 440 }}
        >
          <div style={{ marginBottom: 40 }}>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: "#1E293B", marginBottom: 8 }}>Sign In</h1>
            <p style={{ color: "#64748B", fontSize: 15 }}>
              Don&apos;t have an account?{" "}
              <Link href="/auth/signup" style={{ color: "#0F5D3E", fontWeight: 600, textDecoration: "none" }}>
                Create one free →
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={18} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="email"
                  className="input-field"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ paddingLeft: 44 }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={18} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type={showPass ? "text" : "password"}
                  className="input-field"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ paddingLeft: 44, paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}
                >
                  {showPass ? <EyeOff size={18} color="#94A3B8" /> : <Eye size={18} color="#94A3B8" />}
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div style={{ textAlign: "right", marginTop: -8 }}>
              <Link href="/auth/forgot-password" style={{ color: "#0F5D3E", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                background: "linear-gradient(135deg, #0F5D3E, #1a7a52)",
                color: "white",
                padding: "15px",
                borderRadius: 14,
                fontWeight: 700,
                fontSize: 16,
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.8 : 1,
                transition: "all 0.3s ease",
                boxShadow: "0 4px 20px rgba(15,93,62,0.3)",
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
            >
              {loading ? "Signing in..." : (<>Sign In <ArrowRight size={18} /></>)}
            </button>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
              <span style={{ color: "#94A3B8", fontSize: 13 }}>or continue with</span>
              <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
            </div>

            {/* Google */}
            <button
              type="button"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: "13px",
                borderRadius: 14,
                border: "2px solid #e2e8f0",
                background: "white",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 15,
                color: "#1E293B",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#0F5D3E"; e.currentTarget.style.background = "#f8fff9"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "white"; }}
            >
              <span style={{ fontSize: 20 }}>G</span>
              Continue with Google
            </button>

            {/* Quick Demo Links */}
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
                <span style={{ color: "#94A3B8", fontSize: 11, textTransform: "uppercase", fontWeight: 700, letterSpacing: 1 }}>Quick Demo Access</span>
                <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <button
                  type="button"
                  onClick={() => router.push("/seller/dashboard")}
                  style={{ padding: "10px", borderRadius: 10, border: "none", background: "#F1F5F9", color: "#374151", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#E2E8F0"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#F1F5F9"; }}
                >
                  Seller Demo
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/admin")}
                  style={{ padding: "10px", borderRadius: 10, border: "none", background: "#F1F5F9", color: "#374151", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#E2E8F0"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#F1F5F9"; }}
                >
                  Admin Demo
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .auth-left-panel { display: none !important; } }
      `}</style>
    </div>
  );
}
