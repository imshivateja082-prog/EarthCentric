"use client";
import { useState } from "react";
import { ShoppingBag, CheckCircle, Clock, Truck, ChevronRight, Eye, AlertCircle } from "lucide-react";
import SellerLayout from "../../../components/seller/SellerLayout";

const initialOrders = [
  { id: "EC-ORD-4729", customer: "Aditi Rao", date: "June 12, 2026", product: "Organic Bamboo Kit (x2)", total: 598, status: "Pending", items: 2 },
  { id: "EC-ORD-4610", customer: "Vikram Malhotra", date: "June 11, 2026", product: "Hemp Tote Collection (x1)", total: 599, status: "Shipped", items: 1 },
  { id: "EC-ORD-4521", customer: "Rajesh Kumar", date: "June 10, 2026", product: "Beeswax Wraps Bundle (x3)", total: 1347, status: "Delivered", items: 3 },
  { id: "EC-ORD-4498", customer: "Neha Gupta", date: "June 08, 2026", product: "Recycled Paper Set (x5)", total: 745, status: "Delivered", items: 5 },
  { id: "EC-ORD-4412", customer: "Siddharth Sen", date: "June 07, 2026", product: "Organic Bamboo Kit (x1), Beeswax Wraps (x1)", total: 748, status: "Pending", items: 2 },
];

const statusColors: Record<string, { bg: string; color: string; icon: any }> = {
  Pending: { bg: "#FEF3C7", color: "#B45309", icon: <Clock size={14} /> },
  Shipped: { bg: "#DBEAFE", color: "#1D4ED8", icon: <Truck size={14} /> },
  Delivered: { bg: "#DCFCE7", color: "#15803D", icon: <CheckCircle size={14} /> },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState("All");

  const handleShip = (id: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: "Shipped" } : o));
    alert(`Order ${id} marked as Shipped!`);
  };

  const handleDeliver = (id: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: "Delivered" } : o));
    alert(`Order ${id} marked as Delivered!`);
  };

  const filteredOrders = orders.filter(o => filter === "All" || o.status === filter);

  return (
    <SellerLayout activeTab="Orders">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Orders Fulfillment</h1>
        <p style={{ color: "#64748B", fontSize: 15 }}>Track order requests, fulfill pending shipments, and review sales receipts.</p>
      </div>

      {/* Filter Tabs */}
      <div className="card" style={{ padding: "6px 12px", display: "inline-flex", gap: 8, marginBottom: 24, background: "white" }}>
        {["All", "Pending", "Shipped", "Delivered"].map((tab) => {
          const count = tab === "All" ? orders.length : orders.filter(o => o.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                border: "none",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s ease",
                background: filter === tab ? "linear-gradient(135deg, #0F5D3E, #22C55E)" : "transparent",
                color: filter === tab ? "white" : "#64748B",
              }}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="card" style={{ padding: 28 }}>
        {filteredOrders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 0", color: "#64748B" }}>
            <ShoppingBag size={48} color="#9CA3AF" style={{ margin: "0 auto 12px", opacity: 0.5 }} />
            <div style={{ fontWeight: 600, fontSize: 16 }}>No orders found</div>
            <div style={{ fontSize: 13, marginTop: 4 }}>There are no {filter.toLowerCase()} orders at this time.</div>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F1F5F9" }}>
                  {["Order ID", "Customer Details", "Order Date", "Items / Description", "Amount", "Fulfillment", "Action Steps"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "0 12px 12px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => {
                  const s = statusColors[o.status];
                  return (
                    <tr key={o.id} style={{ borderBottom: "1px solid #F8F9FA" }}>
                      {/* ID */}
                      <td style={{ padding: "18px 12px", fontSize: 14, fontWeight: 700, color: "#1E293B" }}>{o.id}</td>
                      {/* Customer */}
                      <td style={{ padding: "18px 12px" }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#1E293B" }}>{o.customer}</div>
                        <span style={{ fontSize: 11, color: "#94A3B8" }}>Retail Buyer</span>
                      </td>
                      {/* Date */}
                      <td style={{ padding: "18px 12px", fontSize: 14, color: "#64748B" }}>{o.date}</td>
                      {/* Items */}
                      <td style={{ padding: "18px 12px" }}>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "#1E293B" }}>{o.product}</div>
                        <span style={{ fontSize: 11, color: "#94A3B8" }}>{o.items} package units</span>
                      </td>
                      {/* Total */}
                      <td style={{ padding: "18px 12px", fontSize: 14, fontWeight: 800, color: "#0F5D3E" }}>₹{o.total}</td>
                      {/* Status */}
                      <td style={{ padding: "18px 12px" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: s.bg, color: s.color, padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
                          {s.icon} {o.status}
                        </span>
                      </td>
                      {/* Actions */}
                      <td style={{ padding: "18px 12px" }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          {o.status === "Pending" && (
                            <button
                              onClick={() => handleShip(o.id)}
                              style={{ padding: "6px 12px", borderRadius: 8, background: "linear-gradient(135deg, #0F5D3E, #22C55E)", border: "none", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer", boxShadow: "0 2px 6px rgba(15,93,62,0.2)" }}
                            >
                              Ship Package
                            </button>
                          )}
                          {o.status === "Shipped" && (
                            <button
                              onClick={() => handleDeliver(o.id)}
                              style={{ padding: "6px 12px", borderRadius: 8, background: "#22C55E", border: "none", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                            >
                              Deliver Package
                            </button>
                          )}
                          {o.status === "Delivered" && (
                            <div style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "#15803D", fontSize: 12, fontWeight: 600 }}>
                              <CheckCircle size={14} /> Complete
                            </div>
                          )}
                          <button
                            onClick={() => alert(`Viewing invoice details for ${o.id}`)}
                            style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #E2E8F0", background: "white", color: "#64748B", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                          >
                            <Eye size={12} /> Invoice
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SellerLayout>
  );
}
