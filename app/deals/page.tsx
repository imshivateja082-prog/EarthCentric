"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Clock, Tag, ArrowRight, Leaf, ShoppingCart, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const deals = [
  { id: 1, name: "Organic Bamboo Toothbrush Set", original: 499, price: 299, discount: 40, category: "Green Home", seller: "EcoSmile", ecoScore: 98, emoji: "🎋", endsIn: "05:12:30", stock: 12 },
  { id: 2, name: "Hemp Cotton Blend T-Shirt", original: 1299, price: 899, discount: 30, category: "Eco Fashion", seller: "TerraThreads", ecoScore: 95, emoji: "👕", endsIn: "11:45:00", stock: 8 },
  { id: 3, name: "Reusable Silicone Food Bags (4 Pack)", original: 899, price: 549, discount: 38, category: "Zero Waste", seller: "ZeroWaste Hub", ecoScore: 92, emoji: "🛍️", endsIn: "02:18:45", stock: 24 },
  { id: 4, name: "Solar Powered Power Bank 10000mAh", original: 2499, price: 1499, discount: 40, category: "Renewable Energy", seller: "SunCharge", ecoScore: 88, emoji: "🔋", endsIn: "08:30:15", stock: 5 },
  { id: 5, name: "Organic Cold Pressed Coconut Oil", original: 650, price: 450, discount: 30, category: "Organic & Natural", seller: "PureNaturals", ecoScore: 96, emoji: "🥥", endsIn: "21:10:00", stock: 45 },
  { id: 6, name: "Upcycled Denim Tote Bag", original: 1499, price: 999, discount: 33, category: "Eco Fashion", seller: "DenimRevive", ecoScore: 94, emoji: "👜", endsIn: "14:20:00", stock: 3 },
  { id: 7, name: "Compostable Trash Bags (100 pcs)", original: 599, price: 399, discount: 33, category: "Zero Waste", seller: "GreenCycle", ecoScore: 91, emoji: "🗑️", endsIn: "04:55:00", stock: 100 },
  { id: 8, name: "Terracotta Water Dispenser", original: 1899, price: 1299, discount: 31, category: "Green Home", seller: "MittiCool", ecoScore: 99, emoji: "🏺", endsIn: "18:40:00", stock: 7 },
];

export default function DealsPage() {
  const [filter, setFilter] = useState("All Deals");
  const categories = ["All Deals", "Green Home", "Eco Fashion", "Zero Waste", "Organic & Natural", "Renewable Energy"];

  const filteredDeals = deals.filter(d => filter === "All Deals" || d.category === filter);

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 120 }}>
      {/* Hero Banner */}
      <div style={{ background: "linear-gradient(135deg, #7F1D1D 0%, #EF4444 100%)", padding: "48px 0 64px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: 10, fontSize: 240, opacity: 0.1, transform: "rotate(15deg)" }}>🔥</div>
        <div className="container-custom" style={{ position: "relative", zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.2)", color: "white", padding: "6px 16px", borderRadius: 50, fontSize: 13, fontWeight: 700, marginBottom: 16 }}>
              <Flame size={16} color="#FDE047" /> Deal of the Day
            </div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, color: "white", marginBottom: 16, lineHeight: 1.1 }}>
              Sustainable Mega Sale
            </h1>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 18, marginBottom: 32, maxWidth: 500 }}>
              Up to 60% off on verified eco-friendly products. Limited time offers to kickstart your green journey.
            </p>
            
            {/* Countdown timer */}
            <div style={{ display: "flex", gap: 16 }}>
              {[
                { label: "Hours", value: "14" },
                { label: "Minutes", value: "32" },
                { label: "Seconds", value: "59" },
              ].map((time, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: "12px 16px", textAlign: "center", minWidth: 80, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#EF4444", lineHeight: 1 }}>{time.value}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", textTransform: "uppercase", marginTop: 4 }}>{time.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        {/* Curved bottom */}
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40L1440 40L1440 0C1200 30 960 40 720 40C480 40 240 30 0 0L0 40Z" fill="#F8F9FA" /></svg>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: 24, paddingBottom: 80 }}>
        {/* Category Filter */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 32 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "8px 20px",
                borderRadius: 50,
                border: `2px solid ${filter === cat ? "#EF4444" : "#E2E8F0"}`,
                background: filter === cat ? "#EF4444" : "white",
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

        {/* Deals Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }} className="deals-grid">
          {filteredDeals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card"
              style={{ padding: 20, position: "relative", display: "flex", flexDirection: "column" }}
            >
              {/* Discount Badge */}
              <div style={{ position: "absolute", top: -12, left: -12, background: "#EF4444", color: "white", width: 56, height: 56, borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, boxShadow: "0 4px 12px rgba(239, 68, 68, 0.4)", zIndex: 10, transform: "rotate(-10deg)" }}>
                <div>{deal.discount}%</div>
                <div style={{ fontSize: 10, marginTop: -4 }}>OFF</div>
              </div>

              {/* Wishlist Button */}
              <button style={{ position: "absolute", top: 16, right: 16, width: 36, height: 36, background: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #E2E8F0", cursor: "pointer", zIndex: 10, transition: "all 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = "#EF4444"} onMouseLeave={(e) => e.currentTarget.style.borderColor = "#E2E8F0"}>
                <Heart size={18} color="#94A3B8" />
              </button>

              {/* Image Placeholder */}
              <Link href={`/products/${deal.id}`} style={{ background: "#F1F5F9", borderRadius: 12, height: 200, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, marginBottom: 16, textDecoration: "none" }}>
                {deal.emoji}
              </Link>

              {/* Eco Score & Seller */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: "#64748B" }}>By {deal.seller}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4, background: "#DFF5E5", color: "#0F5D3E", padding: "2px 8px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                  <Leaf size={12} /> {deal.ecoScore}
                </span>
              </div>

              {/* Title */}
              <Link href={`/products/${deal.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.4 }}>{deal.name}</h3>
              </Link>

              {/* Pricing */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16, marginTop: "auto" }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: "#1E293B" }}>₹{deal.price}</span>
                <span style={{ fontSize: 14, color: "#94A3B8", textDecoration: "line-through" }}>₹{deal.original}</span>
              </div>

              {/* Timer & Stock */}
              <div style={{ background: "#FEF2F2", borderRadius: 8, padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, border: "1px solid #FEE2E2" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#EF4444", fontSize: 12, fontWeight: 600 }}>
                  <Clock size={14} /> Ends in {deal.endsIn}
                </div>
                <div style={{ fontSize: 11, color: "#B91C1C", fontWeight: 700 }}>
                  Only {deal.stock} left!
                </div>
              </div>

              {/* Add to Cart */}
              <button style={{ width: "100%", background: "#1E293B", color: "white", border: "none", padding: "12px", borderRadius: 10, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "#EF4444"} onMouseLeave={(e) => e.currentTarget.style.background = "#1E293B"}>
                <ShoppingCart size={16} /> Add to Cart
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
