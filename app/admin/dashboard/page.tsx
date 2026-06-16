"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Package, ShieldCheck, TrendingUp, CheckCircle, XCircle, Clock, BarChart2, Leaf, DollarSign, Eye } from "lucide-react";

const pendingSellers = [
  { id: 1, name: "BioGrow Farms", location: "Punjab", category: "Organic", submitted: "2024-06-08", docs: 5, emoji: "🌾" },
  { id: 2, name: "EcoThread Studio", location: "Surat", category: "Fashion", submitted: "2024-06-07", docs: 6, emoji: "🧵" },
  { id: 3, name: "SunHarvest Solar", location: "Rajasthan", category: "Energy", submitted: "2024-06-06", docs: 4, emoji: "☀️" },
];

const pendingProducts = [
  { id: 1, name: "Organic Neem Powder 500g", seller: "BioGrow Farms", price: 199, category: "Organic", emoji: "🌿" },
  { id: 2, name: "Recycled Denim Jacket", seller: "EcoThread Studio", price: 1499, category: "Fashion", emoji: "👕" },
  { id: 3, name: "Solar Portable Charger", seller: "SunHarvest Solar", price: 899, category: "Energy", emoji: "🔋" },
];

const stats = [
  { icon: <Users size={22} />, label: "Total Users", value: "2,84,320", sub: "+1,240 today", color: "#0F5D3E" },
  { icon: <Package size={22} />, label: "Products", value: "1,02,540", sub: "+342 this week", color: "#22C55E" },
  { icon: <ShieldCheck size={22} />, label: "Verified Sellers", value: "5,120", sub: "38 pending", color: "#6FCF97" },
  { icon: <DollarSign size={22} />, label: "Platform Revenue", value: "₹84.2L", sub: "+12% MoM", color: "#F59E0B" },
  { icon: <TrendingUp size={22} />, label: "Monthly Orders", value: "42,800", sub: "+8% vs last month", color: "#0F5D3E" },
  { icon: <Leaf size={22} />, label: "CO₂ Offset", value: "1,240 T", sub: "via eco purchases", color: "#22C55E" },
];

export default function AdminDashboard() {
  const [pendingSellersList, setPendingSellersList] = useState(pendingSellers);
  const [pendingProductsList, setPendingProductsList] = useState(pendingProducts);

  const approveSeller = (id: number) => setPendingSellersList((prev) => prev.filter((s) => s.id !== id));
  const approveProduct = (id: number) => setPendingProductsList((prev) => prev.filter((p) => p.id !== id));

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 120 }}>
      <div style={{ display: "flex", maxWidth: 1440, margin: "0 auto" }}>
        {/* Sidebar */}
        <aside style={{ width: 240, flexShrink: 0, background: "#073d29", minHeight: "calc(100vh - 80px)", padding: "32px 16px", position: "sticky", top: 80 }} className="admin-sidebar">
          <div style={{ marginBottom: 32, padding: "0 8px" }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Admin Panel</div>
          </div>
          {[
            { icon: <BarChart2 size={18} />, label: "Overview" },
            { icon: <Users size={18} />, label: "Users" },
            { icon: <ShieldCheck size={18} />, label: "Seller Approvals" },
            { icon: <Package size={18} />, label: "Product Approvals" },
            { icon: <DollarSign size={18} />, label: "Revenue" },
            { icon: <Leaf size={18} />, label: "Sustainability" },
          ].map(({ icon, label }, i) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                borderRadius: 12,
                marginBottom: 4,
                cursor: "pointer",
                background: i === 0 ? "rgba(111,207,151,0.2)" : "transparent",
                color: i === 0 ? "#6FCF97" : "rgba(255,255,255,0.6)",
                fontWeight: 500,
                fontSize: 14,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { if (i !== 0) { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "white"; } }}
              onMouseLeave={(e) => { if (i !== 0) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.6)"; } }}
            >
              {icon}{label}
            </div>
          ))}
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: "32px 32px", minWidth: 0 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Admin Dashboard</h1>
            <p style={{ color: "#64748B" }}>Platform overview and management</p>
          </motion.div>

          {/* Stats Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }} className="admin-stats">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="stat-card"
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, background: `${s.color}15`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: s.color }}>
                    {s.icon}
                  </div>
                  <span style={{ fontSize: 11, color: "#22C55E", fontWeight: 700, background: "#DCFCE7", padding: "3px 8px", borderRadius: 50 }}>↑ Live</span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#64748B" }}>{s.label}</div>
                <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{s.sub}</div>
              </motion.div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="admin-panels">
            {/* Pending Sellers */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, gap: 8 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", flex: 1 }}>Pending Seller Approvals</h3>
                <span style={{ background: "#FEE2E2", color: "#B91C1C", padding: "3px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                  {pendingSellersList.length} pending
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {pendingSellersList.map((seller) => (
                  <div key={seller.id} style={{ padding: "14px 16px", background: "#F8F9FA", borderRadius: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 40, height: 40, background: "#DFF5E5", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{seller.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#1E293B" }}>{seller.name}</div>
                        <div style={{ fontSize: 12, color: "#64748B" }}>📍 {seller.location} · {seller.category} · {seller.docs} docs</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        onClick={() => approveSeller(seller.id)}
                        style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", borderRadius: 10, border: "none", background: "#DCFCE7", color: "#15803D", fontWeight: 700, fontSize: 12, cursor: "pointer" }}
                      >
                        <CheckCircle size={14} /> Approve
                      </button>
                      <button
                        style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", borderRadius: 10, border: "none", background: "#FEE2E2", color: "#B91C1C", fontWeight: 700, fontSize: 12, cursor: "pointer" }}
                      >
                        <XCircle size={14} /> Reject
                      </button>
                      <button
                        style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 10, border: "1px solid #E2E8F0", background: "white", cursor: "pointer" }}
                      >
                        <Eye size={14} color="#64748B" />
                      </button>
                    </div>
                  </div>
                ))}
                {pendingSellersList.length === 0 && (
                  <div style={{ textAlign: "center", padding: "30px 0", color: "#64748B", fontSize: 14 }}>
                    ✅ All sellers reviewed!
                  </div>
                )}
              </div>
            </div>

            {/* Pending Products */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: 20, gap: 8 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", flex: 1 }}>Pending Product Approvals</h3>
                <span style={{ background: "#FEF3C7", color: "#B45309", padding: "3px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                  {pendingProductsList.length} pending
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {pendingProductsList.map((product) => (
                  <div key={product.id} style={{ padding: "14px 16px", background: "#F8F9FA", borderRadius: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 40, height: 40, background: "#DFF5E5", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{product.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 13, color: "#1E293B" }}>{product.name}</div>
                        <div style={{ fontSize: 12, color: "#64748B" }}>{product.seller} · ₹{product.price}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        onClick={() => approveProduct(product.id)}
                        style={{ flex: 1, padding: "8px", borderRadius: 10, border: "none", background: "#DCFCE7", color: "#15803D", fontWeight: 700, fontSize: 12, cursor: "pointer" }}
                      >
                        ✓ Approve
                      </button>
                      <button style={{ flex: 1, padding: "8px", borderRadius: 10, border: "none", background: "#FEE2E2", color: "#B91C1C", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                        ✗ Reject
                      </button>
                    </div>
                  </div>
                ))}
                {pendingProductsList.length === 0 && (
                  <div style={{ textAlign: "center", padding: "30px 0", color: "#64748B", fontSize: 14 }}>
                    ✅ All products reviewed!
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @media (max-width: 1024px) { .admin-stats { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 768px) { .admin-sidebar { display: none !important; } .admin-panels { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { .admin-stats { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
