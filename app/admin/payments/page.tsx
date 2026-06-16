"use client";
import React, { useState, useEffect } from "react";
import { CheckCircle, Clock, AlertTriangle, Check, X, CreditCard, DollarSign } from "lucide-react";

const transactions = [
  { id: "TXN-93284", orderId: "EC-ORD-4729", amount: 598, method: "UPI / Razorpay", status: "Success", date: "12/06/2026", commission: 59.8 },
  { id: "TXN-93212", orderId: "EC-ORD-4610", amount: 599, method: "NetBanking", status: "Success", date: "11/06/2026", commission: 59.9 },
  { id: "TXN-93041", orderId: "EC-ORD-4521", amount: 1347, method: "Credit Card", status: "Success", date: "10/06/2026", commission: 134.7 },
];

interface PayoutRequest {
  id: string;
  amount: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  date: string;
}

interface PaymentData {
  totalEarnings: number;
  requests: PayoutRequest[];
}

const DEFAULT_PAYMENT_DATA: PaymentData = {
  totalEarnings: 284320,
  requests: [
    { id: "PAY-9321", amount: 45000, status: "APPROVED", date: "10/06/2026" },
    { id: "PAY-9322", amount: 12000, status: "REJECTED", date: "11/06/2026" },
    { id: "PAY-9323", amount: 20000, status: "PENDING", date: "14/06/2026" }
  ]
};

export default function AdminPaymentsPage() {
  const [activeTab, setActiveTab] = useState<"transactions" | "payouts">("transactions");
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("earthcentric_payment_data");
    if (saved) {
      try {
        setPaymentData(JSON.parse(saved));
      } catch (e) {
        setPaymentData(DEFAULT_PAYMENT_DATA);
      }
    } else {
      setPaymentData(DEFAULT_PAYMENT_DATA);
      localStorage.setItem("earthcentric_payment_data", JSON.stringify(DEFAULT_PAYMENT_DATA));
    }
  }, []);

  const handleApprove = (requestId: string) => {
    if (!paymentData) return;
    const updatedRequests = paymentData.requests.map((r) => {
      if (r.id === requestId) {
        return { ...r, status: "APPROVED" as const };
      }
      return r;
    });
    const newData = { ...paymentData, requests: updatedRequests };
    setPaymentData(newData);
    localStorage.setItem("earthcentric_payment_data", JSON.stringify(newData));
  };

  const handleReject = (requestId: string) => {
    if (!paymentData) return;
    const updatedRequests = paymentData.requests.map((r) => {
      if (r.id === requestId) {
        return { ...r, status: "REJECTED" as const };
      }
      return r;
    });
    const newData = { ...paymentData, requests: updatedRequests };
    setPaymentData(newData);
    localStorage.setItem("earthcentric_payment_data", JSON.stringify(newData));
  };

  const pendingCount = paymentData?.requests.filter((r) => r.status === "PENDING").length || 0;

  const statusBadges: Record<string, React.ReactNode> = {
    APPROVED: (
      <span style={{ background: "#DCFCE7", color: "#15803D", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
        <CheckCircle size={10} /> Approved
      </span>
    ),
    PENDING: (
      <span style={{ background: "#FEF3C7", color: "#D97706", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
        <Clock size={10} /> Pending Approval
      </span>
    ),
    REJECTED: (
      <span style={{ background: "#FEE2E2", color: "#B91C1C", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
        <AlertTriangle size={10} /> Rejected
      </span>
    )
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Payments & Payouts</h1>
        <p style={{ color: "#64748B" }}>Monitor platform revenue collections, commission cuts, and seller payout schedules.</p>
      </div>

      {/* Tab Selectors */}
      <div style={{ display: "flex", gap: 8, borderBottom: "1px solid #E2E8F0", marginBottom: 24 }}>
        <button
          onClick={() => setActiveTab("transactions")}
          style={{
            padding: "12px 16px",
            border: "none",
            background: "none",
            borderBottom: activeTab === "transactions" ? "3px solid #0F5D3E" : "none",
            color: activeTab === "transactions" ? "#0F5D3E" : "#64748B",
            fontWeight: activeTab === "transactions" ? 700 : 500,
            fontSize: 14,
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          Order Transactions
        </button>
        <button
          onClick={() => setActiveTab("payouts")}
          style={{
            padding: "12px 16px",
            border: "none",
            background: "none",
            borderBottom: activeTab === "payouts" ? "3px solid #0F5D3E" : "none",
            color: activeTab === "payouts" ? "#0F5D3E" : "#64748B",
            fontWeight: activeTab === "payouts" ? 700 : 500,
            fontSize: 14,
            cursor: "pointer",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: 6
          }}
        >
          Seller Payout Requests
          {pendingCount > 0 && (
            <span style={{ background: "#EF4444", color: "white", borderRadius: 10, fontSize: 10, padding: "2px 6px", fontWeight: 800 }}>
              {pendingCount}
            </span>
          )}
        </button>
      </div>

      {activeTab === "transactions" ? (
        /* Tab 1: Order Transactions (Existing Mock Data) */
        <div className="card" style={{ padding: 28 }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F1F5F9", background: "#F8FAFC" }}>
                  {["Transaction ID", "Order ID", "Amount", "Method", "Commission (10%)", "Status", "Date"].map((h) => (
                    <th key={h} style={{ padding: "16px 24px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <td style={{ padding: "16px 24px", fontWeight: 700, color: "#0F172A" }}>{t.id}</td>
                    <td style={{ padding: "16px 24px", color: "#64748B" }}>{t.orderId}</td>
                    <td style={{ padding: "16px 24px", fontWeight: 800, color: "#0F5D3E" }}>₹{t.amount}</td>
                    <td style={{ padding: "16px 24px", color: "#475569", fontWeight: 500 }}>{t.method}</td>
                    <td style={{ padding: "16px 24px", fontWeight: 700, color: "#16A34A" }}>₹{t.commission.toFixed(1)}</td>
                    <td style={{ padding: "16px 24px" }}>
                      <span style={{ background: "#DCFCE7", color: "#15803D", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
                        <CheckCircle size={10} /> {t.status}
                      </span>
                    </td>
                    <td style={{ padding: "16px 24px", color: "#64748B" }}>{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Tab 2: Seller Payout Requests (Dynamic localStorage integration) */
        <div className="card" style={{ padding: 28 }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F1F5F9", background: "#F8FAFC" }}>
                  {["Request ID", "Seller / Business", "Amount Requested", "Date Requested", "Payout Status", "Actions"].map((h) => (
                    <th key={h} style={{ padding: "16px 24px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {!paymentData || paymentData.requests.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ padding: "32px 24px", textAlign: "center", color: "#94A3B8" }}>
                      No payout requests found.
                    </td>
                  </tr>
                ) : (
                  paymentData.requests.map((r) => (
                    <tr key={r.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                      <td style={{ padding: "16px 24px", fontWeight: 700, color: "#0F172A" }}>{r.id}</td>
                      <td style={{ padding: "16px 24px" }}>
                        <div style={{ fontWeight: 600, color: "#0F172A" }}>GreenLeaf Organics</div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>Seller ID: GreenLeaf</div>
                      </td>
                      <td style={{ padding: "16px 24px", fontWeight: 800, color: "#0F5D3E", fontSize: 15 }}>₹{r.amount.toLocaleString()}</td>
                      <td style={{ padding: "16px 24px", color: "#64748B" }}>{r.date}</td>
                      <td style={{ padding: "16px 24px" }}>{statusBadges[r.status]}</td>
                      <td style={{ padding: "16px 24px" }}>
                        {r.status === "PENDING" ? (
                          <div style={{ display: "flex", gap: 8 }}>
                            <button
                              onClick={() => handleApprove(r.id)}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                padding: "6px 12px",
                                borderRadius: 8,
                                border: "none",
                                background: "#0F5D3E",
                                color: "white",
                                fontSize: 12,
                                fontWeight: 700,
                                cursor: "pointer",
                                boxShadow: "0 2px 4px rgba(15,93,62,0.15)",
                                transition: "transform 0.2s"
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-1px)"}
                              onMouseLeave={(e) => e.currentTarget.style.transform = ""}
                            >
                              <Check size={13} /> Approve
                            </button>
                            <button
                              onClick={() => handleReject(r.id)}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                padding: "6px 12px",
                                borderRadius: 8,
                                border: "1px solid #FEE2E2",
                                background: "white",
                                color: "#EF4444",
                                fontSize: 12,
                                fontWeight: 700,
                                cursor: "pointer",
                                transition: "background 0.2s"
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.background = "#FEF2F2"}
                              onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                            >
                              <X size={13} /> Reject
                            </button>
                          </div>
                        ) : (
                          <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 500 }}>No actions pending</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
