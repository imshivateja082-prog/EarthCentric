"use client";
import React from "react";
import { Award, CheckCircle } from "lucide-react";

const certRegistry = [
  { name: "USDA Organic Seal", type: "Organic Food & Packaging", status: "Active", issuer: "US Dept of Agriculture", code: "US-ORG-83" },
  { name: "Fair Trade Certified", type: "Ethical Sourcing & Wages", status: "Active", issuer: "Fair Trade USA", code: "FT-USA-29" },
  { name: "FSC Wood Recycled", type: "Forest Stewardship Council", status: "Active", issuer: "FSC International", code: "FSC-REC-01" },
  { name: "GOTS Textile standard", type: "Organic Cotton Textiles", status: "Active", issuer: "Global Organic Textile Standard", code: "GOTS-TX-99" },
];

export default function AdminCertificationsPage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Eco Certifications Registry</h1>
        <p style={{ color: "#64748B" }}>Manage recognized organic, bio, zero-waste, and fair-trade certification seals on the platform.</p>
      </div>

      <div className="card" style={{ padding: 28 }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #F1F5F9", background: "#F8FAFC" }}>
                {["Seal / Certification", "Type", "Compliance Code", "Issuing Authority", "Status"].map((h) => (
                  <th key={h} style={{ padding: "16px 24px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {certRegistry.map((c) => (
                <tr key={c.name} style={{ borderBottom: "1px solid #F1F5F9" }}>
                  <td style={{ padding: "16px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, background: "#E6F4EA", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#0F5D3E" }}>
                        <Award size={20} />
                      </div>
                      <span style={{ fontWeight: 700, color: "#0F172A", fontSize: 14 }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "16px 24px", color: "#475569", fontWeight: 500 }}>{c.type}</td>
                  <td style={{ padding: "16px 24px", fontWeight: 700, color: "#64748B" }}>{c.code}</td>
                  <td style={{ padding: "16px 24px", color: "#64748B" }}>{c.issuer}</td>
                  <td style={{ padding: "16px 24px" }}>
                    <span style={{ background: "#DCFCE7", color: "#15803D", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle size={10} /> {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
