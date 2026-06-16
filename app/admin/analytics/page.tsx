"use client";
import React from "react";
import { BarChart2, DollarSign, Users, ShoppingBag, ArrowUpRight } from "lucide-react";

const yearlySales = [
  { year: "2022", sales: "₹4.5 Cr", height: "40%" },
  { year: "2023", sales: "₹8.2 Cr", height: "65%" },
  { year: "2024", sales: "₹12.4 Cr", height: "100%" },
];

export default function AdminAnalyticsPage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Platform Analytics</h1>
        <p style={{ color: "#64748B" }}>Monitor platform-wide growth, transaction volumes, and user acquisition metrics.</p>
      </div>

      {/* Grid: Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }} className="admin-dashboard-grid">
        
        {/* Sales Growth */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F172A", marginBottom: 20 }}>Annual Gross Merchandise Value (GMV)</h3>
          
          <div style={{ height: 220, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: "2px solid #E2E8F0", paddingBottom: 8, position: "relative" }}>
            {yearlySales.map((d) => (
              <div key={d.year} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "18%", height: "100%", justifyContent: "flex-end" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0F5D3E", marginBottom: 6 }}>{d.sales}</div>
                <div style={{ width: "100%", height: d.height, background: "linear-gradient(180deg, #0F5D3E, #38BDF8)", borderRadius: "6px 6px 0 0" }} />
                <span style={{ position: "absolute", bottom: -28, fontSize: 12, fontWeight: 600, color: "#64748B" }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 28 }} />
        </div>

        {/* User Acquisition */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F172A", marginBottom: 20 }}>User Ratio Breakdown</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { name: "Active Buyers", count: "84,320", percentage: 97, color: "#0F5D3E" },
              { name: "Active Registered Sellers", count: "2,418", percentage: 3, color: "#38BDF8" },
            ].map((c) => (
              <div key={c.name}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600, color: "#334155", marginBottom: 8 }}>
                  <span>{c.name} ({c.count})</span>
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
    </div>
  );
}
