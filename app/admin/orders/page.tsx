"use client";
import React, { useState } from "react";

const initialGlobalOrders = [
  { id: "EC-ORD-4729", buyer: "Aditi Rao", seller: "GreenLeaf Organics", total: 598, status: "Pending", date: "12/06/2026" },
  { id: "EC-ORD-4610", buyer: "Vikram Malhotra", seller: "GreenLeaf Organics", total: 599, status: "Shipped", date: "11/06/2026" },
  { id: "EC-ORD-4521", buyer: "Rajesh Kumar", seller: "Beeswax Crafts", total: 1347, status: "Delivered", date: "10/06/2026" },
  { id: "EC-ORD-4498", buyer: "Neha Gupta", seller: "EcoKraft India", total: 745, status: "Delivered", date: "08/06/2026" },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(initialGlobalOrders);

  const handleCancel = (id: string) => {
    if (confirm(`Are you sure you want to cancel order ${id}?`)) {
      setOrders(orders.map(o => o.id === id ? { ...o, status: "Cancelled" } : o));
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Order Management</h1>
        <p style={{ color: "#64748B" }}>Monitor global transactions and shipping statuses across all sellers.</p>
      </div>

      <div className="card" style={{ padding: 28 }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #F1F5F9", background: "#F8FAFC" }}>
                {["Order ID", "Customer Details", "Merchant Seller", "Order Date", "Amount", "Fulfillment Status", "Action"].map((h) => (
                  <th key={h} style={{ padding: "16px 24px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                  <td style={{ padding: "16px 24px", fontWeight: 700, color: "#0F172A" }}>{o.id}</td>
                  <td style={{ padding: "16px 24px", fontWeight: 600, color: "#1E293B" }}>{o.buyer}</td>
                  <td style={{ padding: "16px 24px", color: "#475569", fontWeight: 500 }}>{o.seller}</td>
                  <td style={{ padding: "16px 24px", color: "#64748B" }}>{o.date}</td>
                  <td style={{ padding: "16px 24px", fontWeight: 800, color: "#0F5D3E" }}>₹{o.total}</td>
                  <td style={{ padding: "16px 24px" }}>
                    {o.status === "Pending" && <span style={{ background: "#FEF3C7", color: "#B45309", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>Pending</span>}
                    {o.status === "Shipped" && <span style={{ background: "#DBEAFE", color: "#1D4ED8", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>Shipped</span>}
                    {o.status === "Delivered" && <span style={{ background: "#DCFCE7", color: "#15803D", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>Delivered</span>}
                    {o.status === "Cancelled" && <span style={{ background: "#FEE2E2", color: "#B91C1C", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>Cancelled</span>}
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => alert(`Order details for ${o.id} is locked.`)} style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #E2E8F0", background: "white", color: "#64748B", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>View</button>
                      {o.status === "Pending" && (
                        <button onClick={() => handleCancel(o.id)} style={{ padding: "4px 10px", borderRadius: 6, border: "none", background: "#EF4444", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                      )}
                    </div>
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
