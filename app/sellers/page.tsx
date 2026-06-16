"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Star, Leaf, Search, Filter, ArrowRight } from "lucide-react";
import Link from "next/link";

const sellers = [
  { id: 1, name: "GreenLeaf Organics", location: "Bangalore, KA", score: 98, rating: 4.9, reviews: 1240, products: 342, emoji: "🌿", badge: "premium", category: "Organic Food", since: "2019", revenue: "₹2.4Cr+" },
  { id: 2, name: "EcoWeave Textiles", location: "Ahmedabad, GJ", score: 95, rating: 4.8, reviews: 876, products: 128, emoji: "🧵", badge: "verified", category: "Sustainable Fashion", since: "2020", revenue: "₹98L+" },
  { id: 3, name: "SolarBright India", location: "Chennai, TN", score: 97, rating: 4.9, reviews: 543, products: 67, emoji: "☀️", badge: "premium", category: "Renewable Energy", since: "2018", revenue: "₹1.8Cr+" },
  { id: 4, name: "HempHarvest Co.", location: "Pune, MH", score: 92, rating: 4.7, reviews: 432, products: 89, emoji: "🌱", badge: "sustainable", category: "Organic Products", since: "2021", revenue: "₹64L+" },
  { id: 5, name: "ZeroWaste Hub", location: "Mumbai, MH", score: 94, rating: 4.8, reviews: 654, products: 215, emoji: "♻️", badge: "verified", category: "Recycled Products", since: "2020", revenue: "₹1.2Cr+" },
  { id: 6, name: "TerraCraft Studio", location: "Jaipur, RJ", score: 91, rating: 4.6, reviews: 287, products: 156, emoji: "🏺", badge: "verified", category: "Green Home", since: "2022", revenue: "₹42L+" },
  { id: 7, name: "BioGrow Farms", location: "Ludhiana, PB", score: 96, rating: 4.9, reviews: 921, products: 74, emoji: "🌾", badge: "premium", category: "Organic Food", since: "2017", revenue: "₹3.1Cr+" },
  { id: 8, name: "AquaPure Systems", location: "Hyderabad, TS", score: 93, rating: 4.7, reviews: 318, products: 28, emoji: "💧", badge: "verified", category: "Clean Water", since: "2021", revenue: "₹56L+" },
  { id: 9, name: "NaturaNest Living", location: "Kochi, KL", score: 90, rating: 4.6, reviews: 204, products: 112, emoji: "🏠", badge: "sustainable", category: "Green Home", since: "2022", revenue: "₹38L+" },
];

const badgeMap: Record<string, { label: string; bg: string; color: string }> = {
  premium: { label: "⭐ Premium Seller", bg: "linear-gradient(135deg, #F59E0B, #FCD34D)", color: "#7C2D12" },
  verified: { label: "✓ Verified Business", bg: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white" },
  sustainable: { label: "🌿 Sustainable Mfr.", bg: "#DFF5E5", color: "#0F5D3E" },
};

export default function SellersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const categories = ["All", "Organic Food", "Sustainable Fashion", "Renewable Energy", "Recycled Products", "Green Home"];

  const filtered = sellers
    .filter((s) => filter === "All" || s.category === filter)
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 120 }}>
      {/* Hero Header */}
      <div style={{ background: "linear-gradient(135deg, #073d29, #0F5D3E)", padding: "56px 0 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", background: "rgba(111,207,151,0.1)" }} />
        <div style={{ position: "absolute", bottom: -40, left: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(34,197,94,0.08)" }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(111,207,151,0.2)", border: "1px solid rgba(111,207,151,0.4)", color: "#6FCF97", padding: "6px 16px", borderRadius: 50, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
              🏪 Verified Sellers
            </div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "white", marginBottom: 12, lineHeight: 1.15 }}>
              India&apos;s Most Trusted<br />
              <span style={{ color: "#6FCF97" }}>Sustainable Brands</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 16, marginBottom: 32, maxWidth: 500 }}>
              Every seller is rigorously verified for business authenticity and sustainability standards before listing on EarthCentric.
            </p>
            {/* Search */}
            <div style={{ position: "relative", maxWidth: 500 }}>
              <Search size={18} color="#94A3B8" style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                placeholder="Search sellers or categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: "100%", padding: "14px 18px 14px 48px", borderRadius: 50, border: "none", fontSize: 15, outline: "none", boxShadow: "0 8px 30px rgba(0,0,0,0.2)", fontFamily: "inherit" }}
              />
            </div>
          </motion.div>
        </div>
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40L1440 40L1440 0C1200 30 960 40 720 40C480 40 240 30 0 0L0 40Z" fill="#F8F9FA" /></svg>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: 32, paddingBottom: 60 }}>
        {/* Trust stats bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }} className="trust-bar">
          {[
            { label: "Verified Sellers", value: "5,000+", icon: "✅" },
            { label: "Avg Eco Score", value: "94/100", icon: "🌿" },
            { label: "Avg Rating", value: "4.8 ★", icon: "⭐" },
            { label: "Successful Orders", value: "5L+", icon: "📦" },
          ].map((s) => (
            <div key={s.label} style={{ background: "white", borderRadius: 16, padding: "16px 20px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", border: "1px solid #F1F5F9" }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 20, color: "#0F5D3E" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "8px 20px",
                borderRadius: 50,
                border: `2px solid ${filter === cat ? "#0F5D3E" : "#E2E8F0"}`,
                background: filter === cat ? "#0F5D3E" : "white",
                color: filter === cat ? "white" : "#64748B",
                fontWeight: 600,
                fontSize: 14,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "inherit",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <p style={{ color: "#64748B", fontSize: 14, marginBottom: 24 }}>
          Showing <strong style={{ color: "#1E293B" }}>{filtered.length}</strong> verified sellers
        </p>

        {/* Sellers Grid */}
        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="sellers-grid">
          {filtered.map((seller, i) => {
            const badge = badgeMap[seller.badge];
            return (
              <motion.div
                key={seller.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="card"
                style={{ padding: 28 }}
              >
                {/* Top */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 60, height: 60, background: "linear-gradient(135deg, #DFF5E5, #F0FDF4)", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0, border: "2px solid #DFF5E5" }}>
                    {seller.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 15, color: "#1E293B", marginBottom: 2 }}>{seller.name}</div>
                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 4 }}>📍 {seller.location}</div>
                    <div style={{ fontSize: 11, color: "#6FCF97", fontWeight: 600, textTransform: "uppercase" }}>{seller.category}</div>
                  </div>
                </div>

                {/* Badge */}
                <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: badge.bg, color: badge.color, padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, marginBottom: 16 }}>
                  {badge.label}
                </div>

                {/* Stats row */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 16 }}>
                  {[
                    { label: "Products", value: seller.products },
                    { label: "Reviews", value: seller.reviews.toLocaleString("en-IN") },
                    { label: "Rating", value: seller.rating + " ★" },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ textAlign: "center", background: "#F8F9FA", borderRadius: 10, padding: "10px 6px" }}>
                      <div style={{ fontWeight: 800, fontSize: 15, color: "#0F5D3E" }}>{value}</div>
                      <div style={{ fontSize: 10, color: "#64748B", marginTop: 2 }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Eco Score */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, color: "#64748B", display: "flex", alignItems: "center", gap: 4 }}>
                      <Leaf size={12} color="#0F5D3E" /> Eco Score
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "#0F5D3E" }}>{seller.score}/100</span>
                  </div>
                  <div className="score-bar">
                    <div className="score-fill" style={{ width: `${seller.score}%` }} />
                  </div>
                </div>

                {/* Extra info */}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 12, color: "#94A3B8" }}>
                  <span>🗓 Since {seller.since}</span>
                  <span style={{ color: "#22C55E", fontWeight: 700 }}>{seller.revenue} sales</span>
                </div>

                {/* CTA */}
                <Link
                  href={`/sellers/${seller.id}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "11px",
                    borderRadius: 12,
                    border: "2px solid #DFF5E5",
                    background: "white",
                    color: "#0F5D3E",
                    fontWeight: 700,
                    fontSize: 13,
                    textDecoration: "none",
                    transition: "all 0.25s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#0F5D3E"; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = "#0F5D3E"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#0F5D3E"; e.currentTarget.style.borderColor = "#DFF5E5"; }}
                >
                  <ShieldCheck size={14} /> View Seller Profile <ArrowRight size={13} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Become a seller CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ marginTop: 56, background: "linear-gradient(135deg, #0F5D3E, #073d29)", borderRadius: 24, padding: "48px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}
        >
          <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(111,207,151,0.1)" }} />
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏪</div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "white", marginBottom: 10 }}>Are You a Sustainable Business?</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, marginBottom: 28, maxWidth: 420, margin: "0 auto 28px" }}>
            Join 5,000+ verified eco-sellers on EarthCentric and reach millions of conscious buyers across India.
          </p>
          <Link href="/auth/signup?role=seller" className="btn-primary" style={{ background: "white", color: "#0F5D3E", fontSize: 15, padding: "13px 36px" }}>
            Apply to Sell <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .sellers-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .sellers-grid { grid-template-columns: 1fr !important; } .trust-bar { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </div>
  );
}
