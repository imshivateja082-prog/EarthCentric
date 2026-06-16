import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";

export default function BuyerWishlistPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", fontFamily: "inherit" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 80, height: 80, borderRadius: "50%", background: "#FEE2E2", marginBottom: 24 }}>
          <Heart size={40} color="#EF4444" fill="#EF4444" />
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: "#1E293B", marginBottom: 16 }}>My Wishlist</h1>
        <p style={{ fontSize: 18, color: "#64748B", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Your wishlist is currently empty. Save your favorite sustainable products here to buy them later.
        </p>
        <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0F5D3E", color: "white", padding: "16px 32px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>
          Explore Marketplace <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
