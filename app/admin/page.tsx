"use client";
import React from "react";
import { DollarSign, Users, ShoppingBag, Clock, TrendingUp, BarChart2 } from "lucide-react";

const monthlyRevenue = [
  { month: "Jan", revenue: 2.4, height: "30%" },
  { month: "Feb", revenue: 3.8, height: "48%" },
  { month: "Mar", revenue: 3.2, height: "40%" },
  { month: "Apr", revenue: 5.6, height: "70%" },
  { month: "May", revenue: 7.2, height: "90%" },
  { month: "Jun", revenue: 8.0, height: "100%" },
];

const healthMetrics = [
  { label: "Order Success Rate", value: "97.2%", percentage: 97.2, color: "#16A34A" },
  { label: "Seller Approval Rate", value: "84.5%", percentage: 84.5, color: "#22C55E" },
  { label: "Customer Satisfaction", value: "4.9 / 5", percentage: 98, color: "#CA8A04" },
  { label: "Eco Certified Products", value: "92.4%", percentage: 92.4, color: "#9333EA" },
];

export default function AdminDashboardPage() {
  return (
    <div>
      {/* Title Breadcrumbs */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", display: "flex", alignItems: "center", gap: 8 }}>
          Admin Dashboard 📊
        </h1>
        <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 4, fontWeight: 500 }}>
          EarthCentric &gt; Super Admin &gt; <span style={{ color: "#0F5D3E", fontWeight: 600 }}>Dashboard</span>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 32 }} className="admin-stats-row">
        
        {/* Total Revenue */}
        <div className="card" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#DCFCE7", display: "flex", alignItems: "center", justifyContent: "center", color: "#16A34A" }}>
              <DollarSign size={20} />
            </div>
            <span style={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}>Total Revenue</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>₹10,24,832</div>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 700, color: "#16A34A", background: "#DCFCE7", padding: "3px 8px", borderRadius: 50 }}>
              ↑ 18.4%
            </span>
          </div>
        </div>

        {/* Total Buyers */}
        <div className="card" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", color: "#1D4ED8" }}>
              <Users size={20} />
            </div>
            <span style={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}>Total Buyers</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>84,320</div>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 700, color: "#16A34A", background: "#DCFCE7", padding: "3px 8px", borderRadius: 50 }}>
              ↑ 12.1%
            </span>
          </div>
        </div>

        {/* Total Sellers */}
        <div className="card" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#FEF3C7", display: "flex", alignItems: "center", justifyContent: "center", color: "#D97706" }}>
              <Users size={20} />
            </div>
            <span style={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}>Total Sellers</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>2,418</div>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 700, color: "#16A34A", background: "#DCFCE7", padding: "3px 8px", borderRadius: 50 }}>
              ↑ 8.3%
            </span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="card" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#F3E8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#9333EA" }}>
              <ShoppingBag size={20} />
            </div>
            <span style={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}>Total Orders</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>3,18,420</div>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 700, color: "#16A34A", background: "#DCFCE7", padding: "3px 8px", borderRadius: 50 }}>
              ↑ 22%
            </span>
          </div>
        </div>

        {/* Pending Sellers */}
        <div className="card" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", color: "#DC2626" }}>
              <Clock size={20} />
            </div>
            <span style={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}>Pending Sellers</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#DC2626" }}>12</div>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 10, fontWeight: 800, color: "#D97706", background: "#FEF3C7", padding: "3px 8px", borderRadius: 50, textTransform: "uppercase" }}>
              Needs Review
            </span>
          </div>
        </div>

      </div>

      {/* Grid: Charts & Platform Health */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }} className="admin-dashboard-grid">
        
        {/* Revenue Overview Chart */}
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F172A" }}>Revenue Overview</h3>
              <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 4 }}>Monthly revenue in ₹ Lakhs</div>
            </div>
            <select style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 13, fontWeight: 600, background: "white", outline: "none" }}>
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>

          <div style={{ height: 260, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: "2px solid #E2E8F0", paddingBottom: 8, position: "relative" }}>
            {monthlyRevenue.map((d) => (
              <div key={d.month} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "10%", height: "100%", justifyContent: "flex-end" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#0F5D3E", marginBottom: 6 }}>{d.revenue}L</div>
                <div
                  style={{
                    width: "100%",
                    height: d.height,
                    background: "linear-gradient(180deg, #0F5D3E, #38BDF8)",
                    borderRadius: "6px 6px 0 0",
                  }}
                />
                <span style={{ position: "absolute", bottom: -28, fontSize: 12, fontWeight: 600, color: "#64748B" }}>{d.month}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 28 }} />
        </div>

        {/* Platform Health Progress */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F172A", marginBottom: 24 }}>Platform Health</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {healthMetrics.map((item) => (
              <div key={item.label}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, fontWeight: 600, color: "#334155", marginBottom: 8 }}>
                  <span>{item.label}</span>
                  <span style={{ color: item.color, fontWeight: 700 }}>{item.value}</span>
                </div>
                <div style={{ height: 6, background: "#E2E8F0", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${item.percentage}%`, height: "100%", background: item.color, borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1100px) {
          .admin-stats-row { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .admin-dashboard-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .admin-stats-row { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .admin-stats-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
