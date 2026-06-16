"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, Heart, Star, Bell, Settings, LogOut, ShoppingBag,
  TrendingUp, Clock, CheckCircle, User, ChevronRight, Leaf, Search
} from "lucide-react";

const sidebarLinks = [
  { icon: <LayoutDashboard size={19} />, label: "Dashboard", href: "/buyer/dashboard", active: true },
  { icon: <Package size={19} />, label: "My Orders", href: "/buyer/orders" },
  { icon: <Heart size={19} />, label: "Wishlist", href: "/buyer/wishlist" },
  { icon: <Star size={19} />, label: "My Reviews", href: "/buyer/reviews" },
  { icon: <Bell size={19} />, label: "Notifications", href: "/buyer/notifications", badge: 3 },
  { icon: <Settings size={19} />, label: "Settings", href: "/buyer/settings" },
];

const recentOrders = [
  { id: "#EC-1092", product: "Organic Bamboo Toothbrush Set", amount: 299, status: "Delivered", emoji: "🪥", date: "Jun 8, 2024" },
  { id: "#EC-1087", product: "Hemp Canvas Tote Bag", amount: 599, status: "In Transit", emoji: "👜", date: "Jun 5, 2024" },
  { id: "#EC-1071", product: "Solar LED Garden Lights", amount: 1299, status: "Processing", emoji: "💡", date: "Jun 1, 2024" },
  { id: "#EC-1058", product: "Beeswax Food Wrap Pack", amount: 449, status: "Delivered", emoji: "🍯", date: "May 28, 2024" },
];

const statusColors: Record<string, { bg: string; color: string }> = {
  Delivered: { bg: "#DCFCE7", color: "#15803D" },
  "In Transit": { bg: "#FEF3C7", color: "#B45309" },
  Processing: { bg: "#DBEAFE", color: "#1D4ED8" },
};

export default function BuyerDashboard() {
  const [activeLink, setActiveLink] = useState("Dashboard");

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 120 }}>
      <div style={{ display: "flex", maxWidth: 1280, margin: "0 auto", padding: "32px 24px", gap: 32 }} className="dashboard-layout">
        {/* Sidebar */}
        <aside style={{ width: 260, flexShrink: 0 }} className="dashboard-sidebar">
          {/* Profile card */}
          <div className="card" style={{ padding: 24, marginBottom: 12, textAlign: "center" }}>
            <div style={{ width: 72, height: 72, background: "linear-gradient(135deg, #DFF5E5, #6FCF97)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 32 }}>
              👩‍💼
            </div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#1E293B" }}>Priya Sharma</div>
            <div style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>Eco Member since Jan 2024</div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#DFF5E5", color: "#0F5D3E", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, marginTop: 8 }}>
              <Leaf size={11} /> Eco Champion
            </div>
          </div>

          <nav className="card" style={{ padding: 8, overflow: "hidden" }}>
            {sidebarLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`sidebar-link ${activeLink === link.label ? "active" : ""}`}
                style={{ justifyContent: "space-between" }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {link.icon}
                  {link.label}
                </span>
                {link.badge && (
                  <span style={{ background: "#EF4444", color: "white", borderRadius: 50, width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            <button
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", width: "100%", borderRadius: 12, border: "none", background: "none", cursor: "pointer", color: "#EF4444", fontWeight: 500, fontSize: 14, marginTop: 8 }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#FEF2F2"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
            >
              <LogOut size={19} /> Logout
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, minWidth: 0 }}>
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Good morning, Priya! 🌿</h1>
            <p style={{ color: "#64748B", fontSize: 15 }}>You&apos;ve made 12 eco-friendly purchases — saving 8.4 kg of CO₂ this month! 🌍</p>
          </motion.div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }} className="stats-row">
            {[
              { icon: <ShoppingBag size={22} />, label: "Total Orders", value: "47", sub: "+3 this month", color: "#0F5D3E" },
              { icon: <Heart size={22} />, label: "Wishlist", value: "23", sub: "items saved", color: "#EF4444" },
              { icon: <TrendingUp size={22} />, label: "Total Spent", value: "₹18,430", sub: "lifetime", color: "#6FCF97" },
              { icon: <Leaf size={22} />, label: "CO₂ Saved", value: "34 kg", sub: "great impact!", color: "#22C55E" },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, background: `${s.color}15`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: s.color }}>
                    {s.icon}
                  </div>
                  <span style={{ fontSize: 12, color: "#64748B", fontWeight: 500 }}>{s.label}</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#94A3B8" }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="card" style={{ padding: 28, marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1E293B" }}>Recent Orders</h3>
              <Link href="/buyer/orders" style={{ color: "#0F5D3E", fontSize: 13, fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                View All <ChevronRight size={14} />
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {recentOrders.map((order) => {
                const s = statusColors[order.status];
                return (
                  <div key={order.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 16px", background: "#F8F9FA", borderRadius: 14 }}>
                    <div style={{ width: 44, height: 44, background: "#DFF5E5", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                      {order.emoji}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#1E293B", marginBottom: 2 }}>{order.product}</div>
                      <div style={{ fontSize: 12, color: "#94A3B8" }}>{order.id} · {order.date}</div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#1E293B", flexShrink: 0 }}>₹{order.amount}</div>
                    <div style={{ background: s.bg, color: s.color, padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                      {order.status}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Eco Impact Card */}
          <div style={{ background: "linear-gradient(135deg, #0F5D3E, #1a7a52)", borderRadius: 20, padding: "28px 32px", color: "white", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -20, top: -20, fontSize: 120, opacity: 0.08 }}>🌍</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Your Green Impact</h3>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginBottom: 20 }}>
              Your purchases on EarthCentric have made a real environmental difference.
            </p>
            <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
              {[{ value: "34 kg", label: "CO₂ Saved" }, { value: "47 🌳", label: "Trees Equivalent" }, { value: "12 L", label: "Water Saved" }].map((i) => (
                <div key={i.label}>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{i.value}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: 2 }}>{i.label}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .dashboard-layout { flex-direction: column !important; }
          .dashboard-sidebar { width: 100% !important; }
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .stats-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
