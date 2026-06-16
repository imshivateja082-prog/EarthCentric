"use client";
import React from "react";

export default function AdminImpactPage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Eco Impact Analytics</h1>
        <p style={{ color: "#64748B" }}>Monitor platform-wide environmental savings, carbon offset metrics, and reforestation credits.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 32 }} className="admin-stats-row">
        {[
          { label: "CO₂ Footprint Saved", value: "482.4 Tonnes", sub: "Equivalent to 12k flights", icon: "🌱", color: "#16A34A" },
          { label: "Single-Use Plastic Replaced", value: "32,840 kg", sub: "Replaced with compostables", icon: "🥤", color: "#0284C7" },
          { label: "Trees Planted Credits", value: "12,410 Trees", sub: "Funded via eco checkout", icon: "🌳", color: "#9333EA" },
        ].map((item) => (
          <div key={item.label} className="card" style={{ padding: 24 }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{item.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>{item.value}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#475569" }}>{item.label}</div>
            <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Sustainable Goals progress */}
      <div className="card" style={{ padding: 28 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F172A", marginBottom: 20 }}>SDG Compliance (Sustainable Development Goals)</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { name: "SDG 12: Responsible Consumption & Production", percentage: 94 },
            { name: "SDG 13: Climate Action", percentage: 88 },
            { name: "SDG 15: Life on Land", percentage: 76 },
          ].map((sdg) => (
            <div key={sdg.name}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600, color: "#334155", marginBottom: 6 }}>
                <span>{sdg.name}</span>
                <span>{sdg.percentage}%</span>
              </div>
              <div style={{ height: 8, background: "#E2E8F0", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${sdg.percentage}%`, height: "100%", background: "#0F5D3E", borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
