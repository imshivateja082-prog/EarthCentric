"use client";
import { useState } from "react";
import { Settings, Save, CheckCircle, Store, Mail, Phone, MapPin, CreditCard, ShieldCheck } from "lucide-react";
import SellerLayout from "../../../components/seller/SellerLayout";

export default function SettingsPage() {
  const [form, setForm] = useState({
    storeName: "GreenLeaf Organics",
    email: "payouts@greenleaf.com",
    phone: "+91 98765 43210",
    address: "Bannerghatta Road, Bangalore, Karnataka - 560076",
    description: "Handcrafting premium eco-friendly tableware, organic beeswax food wraps, and zero-waste bamboo dining sets.",
    bankName: "State Bank of India",
    accNumber: "************3829",
    ifsc: "SBIN0007812",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <SellerLayout activeTab="Settings">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Store Settings</h1>
        <p style={{ color: "#64748B", fontSize: 15 }}>Configure your public brand profile, contact information, and payment payout settings.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }} className="dashboard-layout">
        
        {/* Settings Form */}
        <div className="card" style={{ padding: 36 }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            
            {/* Store Information */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", borderBottom: "1px solid #F1F5F9", paddingBottom: 8, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <Store size={16} color="#0F5D3E" /> Store Identity
              </h3>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Registered Brand Name</label>
                  <input name="storeName" type="text" className="input-field" value={form.storeName} onChange={handleChange} required />
                </div>
                
                <div style={{ gridColumn: "span 2" }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Eco Bio / Store Description</label>
                  <textarea name="description" className="input-field" value={form.description} onChange={handleChange} rows={3} style={{ resize: "vertical" }} required />
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", borderBottom: "1px solid #F1F5F9", paddingBottom: 8, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={16} color="#0F5D3E" /> Contact & Location
              </h3>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Business Email</label>
                  <input name="email" type="email" className="input-field" value={form.email} onChange={handleChange} required />
                </div>
                
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Contact Phone</label>
                  <input name="phone" type="text" className="input-field" value={form.phone} onChange={handleChange} required />
                </div>

                <div style={{ gridColumn: "span 2" }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Warehouse Address</label>
                  <input name="address" type="text" className="input-field" value={form.address} onChange={handleChange} required />
                </div>
              </div>
            </div>

            {/* Bank Details */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", borderBottom: "1px solid #F1F5F9", paddingBottom: 8, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <CreditCard size={16} color="#0F5D3E" /> Payout Banking Details
              </h3>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Bank Name</label>
                  <input name="bankName" type="text" className="input-field" value={form.bankName} onChange={handleChange} required />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>Account Number</label>
                  <input name="accNumber" type="text" className="input-field" value={form.accNumber} onChange={handleChange} required />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 6 }}>IFSC Code</label>
                  <input name="ifsc" type="text" className="input-field" value={form.ifsc} onChange={handleChange} required style={{ textTransform: "uppercase" }} />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8, borderTop: "1px solid #F1F5F9", paddingTop: 24 }}>
              {saved ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#15803D", fontSize: 14, fontWeight: 600 }}>
                  <CheckCircle size={16} /> Changes saved successfully!
                </div>
              ) : <div />}
              
              <button
                type="submit"
                className="btn-primary"
                style={{ padding: "12px 32px", borderRadius: 12, fontSize: 14 }}
              >
                <Save size={16} /> Save Profiles
              </button>
            </div>

          </form>
        </div>

        {/* Info card side */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          
          <div className="card" style={{ padding: 24 }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <ShieldCheck size={16} color="#0F5D3E" /> Security Status
            </h4>
            <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>
              Two-Factor Authentication is currently <strong style={{ color: "#0F5D3E" }}>Enabled</strong> for GreenLeaf Organics. Payout details can only be edited via authenticated sessions.
            </div>
          </div>

          <div className="card" style={{ padding: 24, background: "#F0FDF4", borderColor: "#DCFCE7" }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#15803D", marginBottom: 12 }}>Eco Seller Badge</h4>
            <div style={{ fontSize: 13, color: "#166534", lineHeight: 1.6, marginBottom: 16 }}>
              Your brand holds the **Gold Eco Rating** for zero-waste packaging compliance. Keep list descriptions updated to maintain rating points.
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#15803D", color: "white", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>
              ★ Gold Eco Brand
            </div>
          </div>

        </div>

      </div>
    </SellerLayout>
  );
}
