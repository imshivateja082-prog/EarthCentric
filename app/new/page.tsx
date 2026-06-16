"use client";
import Link from "next/link";
import { TrendingUp, ArrowRight } from "lucide-react";

export default function NewArrivalsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", fontFamily: "inherit" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 80, height: 80, borderRadius: "50%", background: "#E6F4EA", marginBottom: 24 }}>
          <TrendingUp size={40} color="#0F5D3E" />
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: "#1E293B", marginBottom: 16 }}>New Arrivals Coming Soon</h1>
        <p style={{ fontSize: 18, color: "#64748B", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.6 }}>
          We are currently curating the latest eco-friendly products from our verified sustainability sellers. Check back shortly to see what's new!
        </p>
        <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0F5D3E", color: "white", padding: "16px 32px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>
          Shop Existing Products <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
