"use client";
import React, { useState } from "react";
import { Save, CheckCircle, Shield, Sliders } from "lucide-react";

export default function AdminSettingsPage() {
  const [commission, setCommission] = useState(10);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>System Settings</h1>
        <p style={{ color: "#64748B" }}>Manage global system settings, commission cuts, payment thresholds, and security rules.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }} className="admin-dashboard-grid">
        
        {/* Settings Form */}
        <div className="card" style={{ padding: 36 }}>
          <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            
            {/* Platform Parameters */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #F1F5F9", paddingBottom: 8, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <Sliders size={16} color="#0F5D3E" /> Commission Rates
              </h3>
              
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Marketplace Commission Cut (%)</label>
                <input
                  type="number"
                  className="input-field"
                  value={commission}
                  onChange={(e) => setCommission(Number(e.target.value))}
                  required
                  min="0"
                  max="100"
                />
                <span style={{ fontSize: 11, color: "#94A3B8", marginTop: 4, display: "block" }}>The percentage deducted automatically from every transaction. Default is 10%.</span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #F1F5F9", paddingTop: 24 }}>
              {saved ? (
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#16A34A", fontSize: 13, fontWeight: 600 }}>
                  <CheckCircle size={15} /> System settings saved!
                </div>
              ) : <div />}
              
              <button type="submit" className="btn-primary" style={{ padding: "12px 28px", borderRadius: 10, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
                <Save size={16} /> Save Settings
              </button>
            </div>

          </form>
        </div>

        {/* Info panel side */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="card" style={{ padding: 24 }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <Shield size={16} color="#0F5D3E" /> Security Audit
            </h4>
            <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>
              The system database is backed up automatically every 24 hours. The last backup occurred at **04:12 AM**.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
