"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, Phone, Building2, ArrowRight, Leaf, ShoppingBag, Store } from "lucide-react";

type Role = "buyer" | "seller";

export default function SignupPage() {
  const [role, setRole] = useState<Role>("buyer");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const r = params.get("role");
      if (r === "seller" || r === "buyer") {
        setRole(r);
      }
    }
  }, []);

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", company: "" });
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to register");

      // Redirect based on role
      if (role === "seller") {
        router.push(`/seller/verification?sellerId=${data.seller.id}`);
      } else {
        router.push("/buyer/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "#F8F9FA" }}>
      {/* Left Panel */}
      <div
        className="auth-left-panel"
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
      >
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
          <h2 style={{ fontSize: 30, fontWeight: 800, color: "white", marginBottom: 12, lineHeight: 1.2 }}>
            Join India&apos;s Greenest<br />
            <span style={{ color: "#6FCF97" }}>Marketplace</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.7, maxWidth: 300 }}>
            Free to join. No hidden charges. Start shopping or selling eco-friendly products today.
          </p>

          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 14, textAlign: "left" }}>
            {["Free account — always", "Verified seller program", "Secure ₹ transactions", "24/7 buyer protection"].map((f) => (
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
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 40px", overflowY: "auto" }}>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ width: "100%", maxWidth: 460 }}
        >
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1E293B", marginBottom: 8 }}>Create Your Account</h1>
            <p style={{ color: "#64748B", fontSize: 15 }}>
              Already have one?{" "}
              <Link href="/auth/login" style={{ color: "#0F5D3E", fontWeight: 600, textDecoration: "none" }}>Sign in →</Link>
            </p>
          </div>

          {/* Role Toggle */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 28,
              background: "white",
              padding: 6,
              borderRadius: 16,
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            {([
              { key: "buyer", label: "I'm a Buyer", icon: <ShoppingBag size={18} /> },
              { key: "seller", label: "I'm a Seller", icon: <Store size={18} /> },
            ] as const).map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setRole(key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "12px",
                  borderRadius: 12,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 14,
                  transition: "all 0.3s ease",
                  background: role === key ? "linear-gradient(135deg, #0F5D3E, #1a7a52)" : "transparent",
                  color: role === key ? "white" : "#64748B",
                  boxShadow: role === key ? "0 4px 12px rgba(15,93,62,0.25)" : "none",
                }}
              >
                {icon} {label}
              </button>
            ))}
          </div>

          {error && <div style={{ color: "#EF4444", fontSize: 14, marginBottom: 16, background: "#FEF2F2", padding: "10px 14px", borderRadius: 8 }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Name */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Full Name</label>
              <div style={{ position: "relative" }}>
                <User size={17} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input name="name" type="text" className="input-field" placeholder="Priya Sharma" value={form.name} onChange={handleChange} required style={{ paddingLeft: 42 }} />
              </div>
            </div>

            {/* Company (seller only) */}
            {role === "seller" && (
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Company / Brand Name</label>
                <div style={{ position: "relative" }}>
                  <Building2 size={17} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                  <input name="company" type="text" className="input-field" placeholder="GreenLeaf Organics" value={form.company} onChange={handleChange} required style={{ paddingLeft: 42 }} />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={17} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input name="email" type="email" className="input-field" placeholder="you@example.com" value={form.email} onChange={handleChange} required style={{ paddingLeft: 42 }} />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Phone Number</label>
              <div style={{ position: "relative" }}>
                <Phone size={17} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input name="phone" type="tel" className="input-field" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} required style={{ paddingLeft: 42 }} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={17} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input name="password" type={showPass ? "text" : "password"} className="input-field" placeholder="Min 8 characters" value={form.password} onChange={handleChange} required style={{ paddingLeft: 42, paddingRight: 42 }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>
                  {showPass ? <EyeOff size={17} color="#94A3B8" /> : <Eye size={17} color="#94A3B8" />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <p style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.5 }}>
              By creating an account, you agree to our{" "}
              <Link href="/terms" style={{ color: "#0F5D3E", fontWeight: 600, textDecoration: "none" }}>Terms of Service</Link>{" "}
              and{" "}
              <Link href="/privacy" style={{ color: "#0F5D3E", fontWeight: 600, textDecoration: "none" }}>Privacy Policy</Link>.
            </p>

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
              {loading ? "Creating account..." : (<>Create {role === "buyer" ? "Buyer" : "Seller"} Account <ArrowRight size={18} /></>)}
            </button>
          </form>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .auth-left-panel { display: none !important; } }
      `}</style>
    </div>
  );
}
