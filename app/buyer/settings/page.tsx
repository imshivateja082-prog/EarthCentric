import Link from "next/link";
import { Settings, ArrowRight } from "lucide-react";

export default function BuyerSettingsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", fontFamily: "inherit" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 80, height: 80, borderRadius: "50%", background: "#F1F5F9", marginBottom: 24 }}>
          <Settings size={40} color="#64748B" />
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: "#1E293B", marginBottom: 16 }}>Account Settings</h1>
        <p style={{ fontSize: 18, color: "#64748B", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.6 }}>
          The settings dashboard is currently under construction. You will be able to manage your profile, addresses, and notifications here.
        </p>
        <Link href="/buyer/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0F5D3E", color: "white", padding: "16px 32px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>
          Back to Dashboard <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
