"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ShieldCheck, Leaf } from "lucide-react";
import Link from "next/link";

const sellers = [
  { id: 1, name: "GreenLeaf Organics", location: "Bangalore", score: 98, rating: 4.9, reviews: 1240, products: 342, emoji: "🌿", badge: "premium", category: "Organic Food" },
  { id: 2, name: "EcoWeave Textiles", location: "Ahmedabad", score: 95, rating: 4.8, reviews: 876, products: 128, emoji: "🧵", badge: "verified", category: "Sustainable Fashion" },
  { id: 3, name: "SolarBright India", location: "Chennai", score: 97, rating: 4.9, reviews: 543, products: 67, emoji: "☀️", badge: "premium", category: "Renewable Energy" },
  { id: 4, name: "HempHarvest Co.", location: "Pune", score: 92, rating: 4.7, reviews: 432, products: 89, emoji: "🌱", badge: "sustainable", category: "Organic Products" },
  { id: 5, name: "ZeroWaste Hub", location: "Mumbai", score: 94, rating: 4.8, reviews: 654, products: 215, emoji: "♻️", badge: "verified", category: "Recycled Products" },
  { id: 6, name: "TerraCraft Studio", location: "Jaipur", score: 91, rating: 4.6, reviews: 287, products: 156, emoji: "🏺", badge: "verified", category: "Green Home" },
];

const badgeMap = {
  premium: { label: "⭐ Premium Seller", bg: "linear-gradient(135deg, #F59E0B, #FCD34D)", color: "#7C2D12" },
  verified: { label: "✓ Verified Business", bg: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white" },
  sustainable: { label: "🌿 Sustainable Mfr.", bg: "#DFF5E5", color: "#0F5D3E" },
};

export default function VerifiedSellers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" style={{ background: "white" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <span className="section-tag">🏪 Top Brands</span>
          <h2 className="section-title">Verified Sustainable Sellers</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Meet India&apos;s most trusted eco-brands — all rigorously verified for sustainability and business authenticity.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="sellers-grid">
          {sellers.map((seller, i) => {
            const badge = badgeMap[seller.badge as keyof typeof badgeMap];
            return (
              <motion.div
                key={seller.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card"
                style={{ padding: 28, cursor: "default" }}
              >
                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      background: "linear-gradient(135deg, #DFF5E5, #F0FDF4)",
                      borderRadius: 18,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      flexShrink: 0,
                      border: "2px solid #DFF5E5",
                    }}
                  >
                    {seller.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#1E293B", marginBottom: 2 }}>{seller.name}</div>
                    <div style={{ fontSize: 12, color: "#64748B" }}>📍 {seller.location} · {seller.category}</div>
                  </div>
                </div>

                {/* Badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    background: badge.bg,
                    color: badge.color,
                    padding: "4px 12px",
                    borderRadius: 50,
                    fontSize: 11,
                    fontWeight: 700,
                    marginBottom: 16,
                  }}
                >
                  {badge.label}
                </div>

                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
                  {[
                    { label: "Products", value: seller.products },
                    { label: "Reviews", value: seller.reviews },
                    { label: "Rating", value: seller.rating + "★" },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ textAlign: "center", background: "#F8F9FA", borderRadius: 10, padding: "10px 6px" }}>
                      <div style={{ fontWeight: 800, fontSize: 16, color: "#0F5D3E" }}>{value}</div>
                      <div style={{ fontSize: 11, color: "#64748B" }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Sustainability Score */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: "#64748B", display: "flex", alignItems: "center", gap: 4 }}>
                      <Leaf size={12} color="#0F5D3E" /> Sustainability Score
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#0F5D3E" }}>{seller.score}/100</span>
                  </div>
                  <div className="score-bar">
                    <div className="score-fill" style={{ width: `${seller.score}%` }} />
                  </div>
                </div>

                <Link
                  href={`/sellers/${seller.id}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "10px",
                    borderRadius: 12,
                    border: "2px solid #DFF5E5",
                    color: "#0F5D3E",
                    fontWeight: 600,
                    fontSize: 13,
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#0F5D3E"; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = "#0F5D3E"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#0F5D3E"; e.currentTarget.style.borderColor = "#DFF5E5"; }}
                >
                  <ShieldCheck size={14} /> View Seller Profile
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .sellers-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .sellers-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
