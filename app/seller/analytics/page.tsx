"use client";
import { BarChart2, DollarSign, ShoppingBag, Eye, Percent, Leaf, ShieldAlert } from "lucide-react";
import SellerLayout from "../../../components/seller/SellerLayout";

const salesData = [
  { month: "Jan", sales: 12000, height: "30%" },
  { month: "Feb", sales: 19000, height: "45%" },
  { month: "Mar", sales: 15000, height: "38%" },
  { month: "Apr", sales: 26000, height: "65%" },
  { month: "May", sales: 34000, height: "85%" },
  { month: "Jun", sales: 42000, height: "100%" },
];

const categorySales = [
  { name: "Disposables", percentage: 45, color: "#0F5D3E" },
  { name: "Kitchenware", percentage: 30, color: "#22C55E" },
  { name: "Personal Care", percentage: 25, color: "#6FCF97" },
];

export default function AnalyticsPage() {
  return (
    <SellerLayout activeTab="Analytics">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Business Analytics</h1>
        <p style={{ color: "#64748B", fontSize: 15 }}>Monitor revenue trends, analyze product demand, and review your environmental sustainability metrics.</p>
      </div>

      {/* Metrics Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }} className="stats-row">
        {[
          { label: "Total Earnings", value: "₹2,84,320", change: "+18%", icon: <DollarSign size={20} />, color: "#0F5D3E" },
          { label: "Sales Conversion", value: "3.4%", change: "+0.8%", icon: <Percent size={20} />, color: "#22C55E" },
          { label: "Average Order Value", value: "₹525", change: "+4.2%", icon: <ShoppingBag size={20} />, color: "#6FCF97" },
          { label: "Total Store Visits", value: "24,840", change: "+12%", icon: <Eye size={20} />, color: "#F59E0B" },
        ].map((m) => (
          <div key={m.label} className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, background: `${m.color}15`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: m.color }}>
                {m.icon}
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#15803D", background: "#DCFCE7", padding: "3px 8px", borderRadius: 50 }}>
                {m.change}
              </span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: "#64748B" }}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, marginBottom: 24 }} className="dashboard-layout">
        
        {/* Sales Trend Chart */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", marginBottom: 20 }}>Monthly Sales Performance</h3>
          
          <div style={{ height: 220, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: "2px solid #E2E8F0", paddingBottom: 8, position: "relative" }}>
            {salesData.map((d) => (
              <div key={d.month} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "12%", height: "100%", justifyContent: "flex-end" }}>
                
                {/* Value tooltip on hover */}
                <div style={{ fontSize: 10, fontWeight: 700, color: "#0F5D3E", marginBottom: 6 }}>₹{d.sales}</div>
                
                {/* Bar */}
                <div
                  style={{
                    width: "100%",
                    height: d.height,
                    background: "linear-gradient(180deg, #0F5D3E, #6FCF97)",
                    borderRadius: "6px 6px 0 0",
                    transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />
                
                {/* Month label below border */}
                <div style={{ position: "absolute", bottom: -28, fontSize: 12, fontWeight: 600, color: "#64748B" }}>{d.month}</div>

              </div>
            ))}
          </div>
          <div style={{ height: 28 }} /> {/* Spacing spacer for labels */}
        </div>

        {/* Share by Category */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", marginBottom: 20 }}>Category Breakdown</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {categorySales.map((c) => (
              <div key={c.name}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600, color: "#1E293B", marginBottom: 6 }}>
                  <span>{c.name}</span>
                  <span>{c.percentage}%</span>
                </div>
                <div style={{ height: 8, background: "#E2E8F0", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ width: `${c.percentage}%`, height: "100%", background: c.color, borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Environmental Eco Impact Dashboard */}
      <div className="card" style={{ padding: 32, background: "linear-gradient(135deg, #073d29 0%, #0F5D3E 100%)", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <Leaf size={24} color="#6FCF97" />
          <h3 style={{ fontSize: 18, fontWeight: 800 }}>Store Environmental Impact</h3>
        </div>
        <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: 14, marginBottom: 28, maxWidth: 640 }}>
          Earth Centric tracks the ecological savings generated by your organic orders. Here is the cumulative offset your business has enabled this year:
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { metric: "Carbon Offset", value: "1,420 kg", sub: "CO₂ emissions saved", icon: "🌱" },
            { metric: "Plastic Avoided", value: "182 kg", sub: "Single-use plastics replaced", icon: "🥤" },
            { metric: "Eco Tree Points", value: "56 Credits", sub: "Trees funded for reforestation", icon: "🌳" },
          ].map((item) => (
            <div key={item.metric} style={{ background: "rgba(255, 255, 255, 0.08)", borderRadius: 16, padding: "20px 24px", border: "1px solid rgba(255, 255, 255, 0.12)" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#6FCF97" }}>{item.value}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{item.metric}</div>
              <div style={{ fontSize: 11, color: "rgba(255, 255, 255, 0.55)", marginTop: 2 }}>{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SellerLayout>
  );
}
