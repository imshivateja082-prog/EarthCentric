"use client";
import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";

export default function OffersPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", fontFamily: "inherit" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 80, height: 80, borderRadius: "50%", background: "#FEF3C7", marginBottom: 24 }}>
          <Tag size={40} color="#D97706" />
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: "#1E293B", marginBottom: 16 }}>Exclusive Offers</h1>
        <p style={{ fontSize: 18, color: "#64748B", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Get ready for incredible discounts on sustainable products. Our sellers are preparing exclusive offers just for you. Stay tuned!
        </p>
        <Link href="/deals" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0F5D3E", color: "white", padding: "16px 32px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>
          View Today's Deals <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
