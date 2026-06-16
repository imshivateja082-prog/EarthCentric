"use client";
import React, { useState, useEffect } from "react";
import { DollarSign, Wallet, ArrowUpRight, Clock, CheckCircle2, AlertTriangle, Plus, X } from "lucide-react";
import SellerLayout from "@/components/seller/SellerLayout";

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

export default function SellerPaymentsPage() {
  const [data, setData] = useState<PaymentData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("earthcentric_payment_data");
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        setData(DEFAULT_PAYMENT_DATA);
      }
    } else {
      setData(DEFAULT_PAYMENT_DATA);
      localStorage.setItem("earthcentric_payment_data", JSON.stringify(DEFAULT_PAYMENT_DATA));
    }
  }, []);

  // Sync back to localStorage helper
  const updateData = (newData: PaymentData) => {
    setData(newData);
    localStorage.setItem("earthcentric_payment_data", JSON.stringify(newData));
  };

  if (!data) return null;

  // Financial calculations
  const totalWithdrawn = data.requests
    .filter(r => r.status === "APPROVED")
    .reduce((sum, r) => sum + r.amount, 0);

  const totalPending = data.requests
    .filter(r => r.status === "PENDING")
    .reduce((sum, r) => sum + r.amount, 0);

  const availableBalance = data.totalEarnings - totalWithdrawn - totalPending;

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      setErrorMsg("Please enter a valid positive withdrawal amount.");
      return;
    }

    if (amount > availableBalance) {
      setErrorMsg("Withdrawal amount cannot exceed your available balance.");
      return;
    }

    const newRequest: PayoutRequest = {
      id: `PAY-${Math.floor(10000 + Math.random() * 90000)}`,
      amount,
      status: "PENDING",
      date: new Date().toLocaleDateString("en-GB") // Format as DD/MM/YYYY
    };

    const updatedRequests = [newRequest, ...data.requests];
    updateData({
      ...data,
      requests: updatedRequests
    });

    setSuccessMsg(`Withdrawal request ${newRequest.id} for ₹${amount.toLocaleString()} submitted successfully!`);
    setWithdrawAmount("");
    setTimeout(() => {
      setIsModalOpen(false);
      setSuccessMsg("");
    }, 2000);
  };

  const statusBadges: Record<string, React.ReactNode> = {
    APPROVED: (
      <span style={{ background: "#DCFCE7", color: "#15803D", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
        <CheckCircle2 size={12} /> Approved
      </span>
    ),
    PENDING: (
      <span style={{ background: "#FEF3C7", color: "#D97706", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
        <Clock size={12} /> Pending Approval
      </span>
    ),
    REJECTED: (
      <span style={{ background: "#FEE2E2", color: "#B91C1C", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
        <AlertTriangle size={12} /> Rejected
      </span>
    )
  };

  return (
    <SellerLayout activeTab="Payments">
      {/* Title Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, gap: 16, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Payments & Settlements</h1>
          <p style={{ color: "#64748B", fontSize: 15 }}>Manage your earnings, check payout histories, and request settlements.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary"
          style={{ padding: "12px 24px", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}
        >
          <Plus size={16} /> Request Withdrawal
        </button>
      </div>

      {/* Financial Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }} className="payments-stats-row">
        {/* Card 1: Total Revenue */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "rgba(15,93,62,0.08)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#0F5D3E" }}>
              <DollarSign size={22} />
            </div>
            <span style={{ fontSize: 11, color: "#64748B", fontWeight: 600 }}>Lifetime</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>₹{data.totalEarnings.toLocaleString()}</div>
          <div style={{ fontSize: 13, color: "#64748B", fontWeight: 500 }}>Total Earnings</div>
        </div>

        {/* Card 2: Available Balance */}
        <div className="card" style={{ padding: 24, border: "1px solid rgba(34,197,94,0.4)", background: "rgba(240,253,244,0.3)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "rgba(34,197,94,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#16A34A" }}>
              <Wallet size={22} />
            </div>
            <span style={{ fontSize: 11, color: "#16A34A", fontWeight: 700 }}>Withdrawable</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#0F5D3E", marginBottom: 2 }}>₹{availableBalance.toLocaleString()}</div>
          <div style={{ fontSize: 13, color: "#0F5D3E", fontWeight: 600 }}>Available Balance</div>
        </div>

        {/* Card 3: Withdrawn Balance */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "rgba(79,70,229,0.08)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#4F46E5" }}>
              <ArrowUpRight size={22} />
            </div>
            <span style={{ fontSize: 11, color: "#64748B", fontWeight: 600 }}>Settled</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>₹{totalWithdrawn.toLocaleString()}</div>
          <div style={{ fontSize: 13, color: "#64748B", fontWeight: 500 }}>Total Withdrawn</div>
        </div>

        {/* Card 4: Pending Payouts */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "rgba(217,119,6,0.08)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#D97706" }}>
              <Clock size={22} />
            </div>
            <span style={{ fontSize: 11, color: "#D97706", fontWeight: 700 }}>Locked</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#1E293B", marginBottom: 2 }}>₹{totalPending.toLocaleString()}</div>
          <div style={{ fontSize: 13, color: "#64748B", fontWeight: 500 }}>Pending Approval</div>
        </div>
      </div>

      {/* Payout History Table */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1E293B", marginBottom: 20 }}>Settlement & Withdrawal History</h3>
        
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #F1F5F9" }}>
                {["Request ID", "Date Requested", "Amount Requested", "Payout Status"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.requests.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: "32px 16px", textAlign: "center", color: "#94A3B8" }}>
                    No withdrawal history found.
                  </td>
                </tr>
              ) : (
                data.requests.map((r) => (
                  <tr key={r.id} style={{ borderBottom: "1px solid #F8F9FA" }}>
                    <td style={{ padding: "16px 16px", fontWeight: 700, color: "#1E293B" }}>{r.id}</td>
                    <td style={{ padding: "16px 16px", color: "#64748B", fontSize: 14 }}>{r.date}</td>
                    <td style={{ padding: "16px 16px", fontWeight: 800, color: "#0F5D3E", fontSize: 15 }}>₹{r.amount.toLocaleString()}</td>
                    <td style={{ padding: "16px 16px" }}>{statusBadges[r.status]}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Withdrawal Request Modal */}
      {isModalOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(15, 23, 42, 0.6)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
          padding: 16
        }}>
          <div className="card" style={{
            width: "100%",
            maxWidth: 460,
            background: "white",
            borderRadius: 24,
            padding: 32,
            position: "relative",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
          }}>
            {/* Close button */}
            <button
              onClick={() => { setIsModalOpen(false); setErrorMsg(""); setSuccessMsg(""); }}
              style={{
                position: "absolute",
                top: 24,
                right: 24,
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                borderRadius: "50%",
                color: "#64748B"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#F1F5F9"}
              onMouseLeave={(e) => e.currentTarget.style.background = "none"}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: 20, fontWeight: 800, color: "#1E293B", marginBottom: 8 }}>Apply for Payout</h3>
            <p style={{ color: "#64748B", fontSize: 14, marginBottom: 24 }}>
              Apply to withdraw your earned funds. The requested amount will be submitted for Super Admin verification and settlement.
            </p>

            <form onSubmit={handleWithdrawSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Balance display */}
              <div style={{ background: "#F0FDF4", border: "1px solid #DCFCE7", borderRadius: 12, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#15803D", fontWeight: 600 }}>Available Balance:</span>
                <span style={{ fontSize: 16, color: "#0F5D3E", fontWeight: 800 }}>₹{availableBalance.toLocaleString()}</span>
              </div>

              {/* Amount input */}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Withdrawal Amount (₹)</label>
                <input
                  type="number"
                  className="input-field"
                  placeholder="e.g. 50000"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  min="1"
                  max={availableBalance}
                  required
                />
              </div>

              {/* Message displays */}
              {errorMsg && (
                <div style={{ background: "#FEF2F2", border: "1px solid #FEE2E2", color: "#B91C1C", borderRadius: 10, padding: "10px 14px", fontSize: 13, fontWeight: 500 }}>
                  ⚠️ {errorMsg}
                </div>
              )}
              {successMsg && (
                <div style={{ background: "#F0FDF4", border: "1px solid #DCFCE7", color: "#15803D", borderRadius: 10, padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>
                  ✅ {successMsg}
                </div>
              )}

              {/* Actions */}
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); setErrorMsg(""); setSuccessMsg(""); }}
                  style={{
                    flex: 1,
                    padding: "12px 0",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    background: "white",
                    color: "#475569",
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "#F8FAFC"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: "12px 0",
                    borderRadius: 12,
                    border: "none",
                    background: "linear-gradient(135deg, #0F5D3E, #1a7a52)",
                    color: "white",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(15,93,62,0.2)"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-1px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = ""}
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .payments-stats-row {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 540px) {
          .payments-stats-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </SellerLayout>
  );
}
