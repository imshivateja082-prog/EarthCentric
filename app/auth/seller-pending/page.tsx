"use client";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function SellerPendingPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F8F9FA", padding: 20 }}>
      <div style={{ background: "white", padding: 40, borderRadius: 20, maxWidth: 500, textAlign: "center", boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#F0FDF4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CheckCircle size={32} color="#0F5D3E" />
          </div>
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1E293B", marginBottom: 12 }}>Application Submitted!</h1>
        <p style={{ color: "#64748B", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
          Thank you for applying to be a seller on EarthCentric! Our Super Admin will review your application shortly. You will be notified via email once approved.
        </p>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0F5D3E", color: "white", padding: "12px 24px", borderRadius: 12, textDecoration: "none", fontWeight: 600 }}>
          Back to Home <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
