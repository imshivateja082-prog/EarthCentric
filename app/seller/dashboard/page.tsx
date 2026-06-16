"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, BarChart2, ShoppingBag, Settings, LogOut,
  Plus, TrendingUp, DollarSign, Eye, Star, CheckCircle, Clock, AlertCircle,
  ChevronRight, Leaf, ShieldCheck
} from "lucide-react";

import SellerLayout from "../../../components/seller/SellerLayout";

const products = [
  { name: "Organic Bamboo Kit", stock: 240, price: 299, sold: 142, status: "Active", emoji: "🎋" },
  { name: "Hemp Tote Collection", stock: 85, price: 599, sold: 98, status: "Active", emoji: "👜" },
  { name: "Beeswax Wraps Bundle", stock: 12, price: 449, sold: 67, status: "Low Stock", emoji: "🍯" },
  { name: "Recycled Paper Set", stock: 0, price: 149, sold: 234, status: "Out of Stock", emoji: "📓" },
];

const statusColors: Record<string, { bg: string; color: string }> = {
  Active: { bg: "#DCFCE7", color: "#15803D" },
  "Low Stock": { bg: "#FEF3C7", color: "#B45309" },
  "Out of Stock": { bg: "#FEE2E2", color: "#B91C1C" },
};

export default function SellerDashboard() {
  return (
    <SellerLayout activeTab="Dashboard">
      {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, gap: 16, flexWrap: "wrap" }}>
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Seller Dashboard</h1>
              <p style={{ color: "#64748B", fontSize: 15 }}>Welcome back! Here&apos;s your business overview.</p>
            </div>
            <Link href="/seller/products/add" className="btn-primary" style={{ padding: "12px 24px", fontSize: 14 }}>
              <Plus size={16} /> Add Product
            </Link>
          </motion.div>

          {/* Revenue Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }} className="stats-row">
            {[
              { icon: <DollarSign size={22} />, label: "Total Revenue", value: "₹2,84,320", sub: "+18% this month", color: "#0F5D3E", up: true },
              { icon: <ShoppingBag size={22} />, label: "Total Orders", value: "541", sub: "+43 this week", color: "#22C55E", up: true },
              { icon: <Package size={22} />, label: "Products Listed", value: "128", sub: "3 pending approval", color: "#6FCF97", up: false },
              { icon: <Star size={22} />, label: "Avg Rating", value: "4.9 ★", sub: "1,240 reviews", color: "#F59E0B", up: true },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, background: `${s.color}15`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: s.color }}>
                    {s.icon}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: s.up ? "#22C55E" : "#F59E0B", background: s.up ? "#DCFCE7" : "#FEF3C7", padding: "3px 8px", borderRadius: 50 }}>
                    {s.up ? "↑" : "→"}
                  </span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#64748B" }}>{s.label}</div>
                <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Products Table */}
          <div className="card" style={{ padding: 28, marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1E293B" }}>Product Inventory</h3>
              <Link href="/seller/products" style={{ color: "#0F5D3E", fontSize: 13, fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                Manage All <ChevronRight size={14} />
              </Link>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #F1F5F9" }}>
                    {["Product", "Stock", "Price", "Sold", "Status", "Actions"].map((h) => (
                      <th key={h} style={{ textAlign: "left", padding: "0 12px 12px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => {
                    const s = statusColors[p.status];
                    return (
                      <tr key={p.name} style={{ borderBottom: "1px solid #F8F9FA" }}>
                        <td style={{ padding: "16px 12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 36, height: 36, background: "#DFF5E5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{p.emoji}</div>
                            <span style={{ fontWeight: 600, fontSize: 14, color: "#1E293B" }}>{p.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: "16px 12px", fontSize: 14, color: p.stock === 0 ? "#EF4444" : p.stock < 20 ? "#F59E0B" : "#1E293B", fontWeight: 600 }}>{p.stock}</td>
                        <td style={{ padding: "16px 12px", fontSize: 14, fontWeight: 700, color: "#0F5D3E" }}>₹{p.price}</td>
                        <td style={{ padding: "16px 12px", fontSize: 14, color: "#64748B" }}>{p.sold}</td>
                        <td style={{ padding: "16px 12px" }}>
                          <span style={{ background: s.bg, color: s.color, padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>{p.status}</span>
                        </td>
                        <td style={{ padding: "16px 12px" }}>
                          <div style={{ display: "flex", gap: 8 }}>
                            <button style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #DFF5E5", background: "white", color: "#0F5D3E", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Edit</button>
                            <button style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #FEE2E2", background: "white", color: "#EF4444", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="quick-actions">
            {[
              { icon: "📊", title: "View Analytics", desc: "Revenue trends & insights", href: "/seller/analytics", color: "#0F5D3E" },
              { icon: "📜", title: "Certifications", desc: "Upload sustainability docs", href: "/seller/verification", color: "#22C55E" },
              { icon: "🚚", title: "Manage Orders", desc: "Fulfill pending orders", href: "/seller/orders", color: "#6FCF97" },
            ].map((a) => (
              <Link
                key={a.title}
                href={a.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "20px 20px",
                  background: "white",
                  borderRadius: 16,
                  border: "1px solid #F1F5F9",
                  textDecoration: "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(15,93,62,0.1)"; e.currentTarget.style.borderColor = "#DFF5E5"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#F1F5F9"; }}
              >
                <div style={{ fontSize: 28 }}>{a.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1E293B", marginBottom: 2 }}>{a.title}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>{a.desc}</div>
                </div>
              </Link>
            ))}
          </div>
      <style>{`
        @media (max-width: 900px) {
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
          .quick-actions { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .stats-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </SellerLayout>
  );
}
