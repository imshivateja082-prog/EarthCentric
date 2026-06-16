"use client";
import React, { useState } from "react";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

const initialPendingProducts = [
  {
    id: "PROD-8321",
    name: "Biodegradable Bamboo Straws Pack",
    seller: "GreenLeaf Organics",
    price: 199,
    category: "Disposables",
    ecoHighlights: "100% organic bamboo, zero-plastic packaging, chemical-free processing",
    status: "Pending",
    emoji: "🎋"
  },
  {
    id: "PROD-7910",
    name: "Recycled Waste Paper Notebook Set",
    seller: "EcoKraft India",
    price: 249,
    category: "Stationery",
    ecoHighlights: "Made from 100% post-consumer waste paper, organic soy-based inks",
    status: "Pending",
    emoji: "📓"
  },
  {
    id: "PROD-6812",
    name: "Organic Jute Wine Tote Bags",
    seller: "Bangalore Jute Crafts",
    price: 399,
    category: "Bags",
    ecoHighlights: "Sustainable plant fiber, natural vegetable dyes, heavy-duty stitching",
    status: "Pending",
    emoji: "👜"
  },
  {
    id: "PROD-5439",
    name: "Handcrafted Coconut Shell Planters",
    seller: "CoirPots India",
    price: 149,
    category: "Home Decor",
    ecoHighlights: "Upcycled natural coconut shells, handmade, naturally mold-resistant",
    status: "Pending",
    emoji: "🥥"
  }
];

export default function ProductApprovalPage() {
  const [products, setProducts] = useState(initialPendingProducts);

  const handleApprove = (id: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, status: "Approved" } : p));
    alert(`Product ${id} has been Approved for listing!`);
  };

  const handleReject = (id: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, status: "Rejected" } : p));
    alert(`Product ${id} has been Rejected.`);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Product Approvals</h1>
        <p style={{ color: "#64748B" }}>Review newly submitted catalog items for sustainable verification compliance.</p>
      </div>

      {/* Summary Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        <div className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: "#64748B", textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>Pending Review</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#D97706", marginTop: 4 }}>{products.filter(p => p.status === "Pending").length} items</div>
          </div>
          <div style={{ width: 44, height: 44, background: "#FEF3C7", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#D97706" }}>
            <Clock size={20} />
          </div>
        </div>

        <div className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: "#64748B", textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>Approved Today</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#16A34A", marginTop: 4 }}>{products.filter(p => p.status === "Approved").length} items</div>
          </div>
          <div style={{ width: 44, height: 44, background: "#DCFCE7", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#16A34A" }}>
            <CheckCircle2 size={20} />
          </div>
        </div>

        <div className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: "#64748B", textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>Rejected Today</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#DC2626", marginTop: 4 }}>{products.filter(p => p.status === "Rejected").length} items</div>
          </div>
          <div style={{ width: 44, height: 44, background: "#FEE2E2", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#DC2626" }}>
            <XCircle size={20} />
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="card" style={{ padding: 28 }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #F1F5F9" }}>
                {["Product Details", "Seller / Brand", "Category", "Retail Price", "Sustainability Claims", "Compliance Status", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "0 12px 12px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                  
                  {/* Name/ID */}
                  <td style={{ padding: "18px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, background: "#F1F5F9", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{p.emoji}</div>
                      <div>
                        <div style={{ fontWeight: 700, color: "#1E293B", fontSize: 14 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>SKU: {p.id}</div>
                      </div>
                    </div>
                  </td>

                  {/* Seller */}
                  <td style={{ padding: "18px 12px", fontSize: 14, fontWeight: 600, color: "#475569" }}>{p.seller}</td>
                  
                  {/* Category */}
                  <td style={{ padding: "18px 12px", fontSize: 14, color: "#64748B", fontWeight: 500 }}>{p.category}</td>

                  {/* Price */}
                  <td style={{ padding: "18px 12px", fontSize: 14, fontWeight: 800, color: "#0F5D3E" }}>₹{p.price}</td>

                  {/* Eco Claims */}
                  <td style={{ padding: "18px 12px", maxWidth: 220 }}>
                    <div style={{ fontSize: 12, color: "#166534", lineHeight: 1.5, background: "#F0FDF4", padding: "6px 10px", borderRadius: 8, border: "1px solid #DCFCE7" }}>
                      {p.ecoHighlights}
                    </div>
                  </td>

                  {/* Status */}
                  <td style={{ padding: "18px 12px" }}>
                    {p.status === "Pending" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#FEF3C7", color: "#B45309", padding: "4px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                        <Clock size={12} /> Pending review
                      </span>
                    )}
                    {p.status === "Approved" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#DCFCE7", color: "#15803D", padding: "4px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                        <CheckCircle2 size={12} /> Approved
                      </span>
                    )}
                    {p.status === "Rejected" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#FEE2E2", color: "#B91C1C", padding: "4px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                        <XCircle size={12} /> Rejected
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td style={{ padding: "18px 12px" }}>
                    {p.status === "Pending" ? (
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          onClick={() => handleApprove(p.id)}
                          style={{ padding: "6px 12px", borderRadius: 8, background: "#0F5D3E", border: "none", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(p.id)}
                          style={{ padding: "6px 12px", borderRadius: 8, background: "white", border: "1px solid #FEE2E2", color: "#EF4444", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 500 }}>Audited</span>
                    )}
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
