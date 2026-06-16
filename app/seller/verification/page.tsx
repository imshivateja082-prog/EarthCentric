"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Upload, CheckCircle2, ArrowRight, ArrowLeft, FileText, FileBadge, ShieldCheck, CheckCircle } from "lucide-react";
import SellerLayout from "../../../components/seller/SellerLayout";

type Step = 1 | 2 | 3 | 4 | 5;

export default function VerificationPage() {
  const router = useRouter();
  
  // URL Params states (safe from CSR bails)
  const [sellerId, setSellerId] = useState<string | null>(null);
  const [viewStatus, setViewStatus] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      setSellerId(params.get("sellerId"));
      setViewStatus(params.get("status") === "view");
    }
  }, []);

  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    businessName: "GreenLeaf Organics",
    businessType: "Manufacturer",
    sustainabilityStatement: "We craft zero-waste textiles utilizing organic linen and sustainable bamboo materials.",
    website: "https://greenleaf.com",
    panCode: "ABCDE1234F",
    gstCode: "29GGGGG1234F1Z5",
  });

  // File states (storing the returned URL)
  const [gstFileUrl, setGstFileUrl] = useState("mock_gst.pdf");
  const [panFileUrl, setPanFileUrl] = useState("mock_pan.jpg");
  const [registrationFileUrl, setRegistrationFileUrl] = useState("mock_reg.pdf");
  const [ecoCertUrl, setEcoCertUrl] = useState("mock_eco_cert.pdf");

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formDataUpload });
      const data = await res.json();
      if (data.success) setter(data.url);
      else alert("Upload failed: " + data.error);
    } catch (err) {
      alert("Error uploading file.");
    }
  };

  const handleSubmit = async () => {
    if (!sellerId) return alert("Missing sellerId");
    setLoading(true);

    try {
      const res = await fetch("/api/seller/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sellerId,
          ...formData,
          documents: [
            { type: "GST", url: gstFileUrl },
            { type: "PAN", url: panFileUrl },
            { type: "BUSINESS_REGISTRATION", url: registrationFileUrl },
            { type: "ORGANIC_CERT", url: ecoCertUrl },
          ].filter(doc => doc.url !== "") // Only send uploaded docs
        }),
      });

      const data = await res.json();
      if (data.success) {
        router.push("/auth/seller-pending");
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert("Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  const stepTitles = ["Business Details", "GST File", "PAN Card", "Registration", "Eco Certificates"];

  // ────────── SCENARIO A: Dashboard Verification Status View ──────────
  if (viewStatus) {
    return (
      <SellerLayout activeTab="Verification">
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Seller Verification</h1>
          <p style={{ color: "#64748B", fontSize: 15 }}>Review your eco-compliance documents, certificates, and tax registration credentials.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }} className="dashboard-layout">
          
          {/* Business Info Overview */}
          <div className="card" style={{ padding: 32 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", borderBottom: "1px solid #F1F5F9", paddingBottom: 12, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
              <FileText size={18} color="#0F5D3E" /> Verified Profile Details
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", fontWeight: 700 }}>Company Name</span>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#1E293B", marginTop: 4 }}>{formData.businessName}</div>
              </div>
              <div>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", fontWeight: 700 }}>Business Type</span>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#1E293B", marginTop: 4 }}>{formData.businessType}</div>
              </div>
              
              <div style={{ gridColumn: "span 2" }}>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", fontWeight: 700 }}>Sustainability Statement</span>
                <div style={{ fontSize: 14, color: "#475569", lineHeight: 1.6, marginTop: 4, background: "#F8F9FA", padding: 16, borderRadius: 12, border: "1px solid #E2E8F0" }}>
                  {formData.sustainabilityStatement}
                </div>
              </div>

              <div>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", fontWeight: 700 }}>Website URL</span>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#0F5D3E", marginTop: 4 }}>
                  <a href={formData.website} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>{formData.website}</a>
                </div>
              </div>

              <div>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", fontWeight: 700 }}>GSTIN ID Code</span>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1E293B", marginTop: 4, textTransform: "uppercase" }}>{formData.gstCode}</div>
              </div>

              <div>
                <span style={{ fontSize: 11, color: "#94A3B8", textTransform: "uppercase", fontWeight: 700 }}>Permanent Account Number (PAN)</span>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1E293B", marginTop: 4, textTransform: "uppercase" }}>{formData.panCode}</div>
              </div>
            </div>
          </div>

          {/* Document list side panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            
            <div className="card" style={{ padding: 24, background: "#F0FDF4", borderColor: "#DCFCE7" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <ShieldCheck size={20} color="#15803D" />
                <h4 style={{ fontSize: 14, fontWeight: 700, color: "#15803D" }}>Verification Active</h4>
              </div>
              <p style={{ fontSize: 12, color: "#166534", lineHeight: 1.6 }}>
                All mandatory credentials have been audited and approved. Greenleaf Organics can sell in the marketplace.
              </p>
            </div>

            <div className="card" style={{ padding: 24 }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>Audit Trail Documents</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "GST Certificate", file: "gst_registration.pdf" },
                  { label: "PAN Card Image", file: "pan_card_front.jpg" },
                  { label: "Business Registration", file: "certificate_incorporation.pdf" },
                  { label: "Organic Certificates", file: "usda_organic_cert.pdf" },
                ].map((doc) => (
                  <div key={doc.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#1E293B" }}>{doc.label}</div>
                      <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{doc.file}</div>
                    </div>
                    <span style={{ color: "#15803D", display: "inline-flex", alignItems: "center", gap: 4, background: "#DCFCE7", padding: "2px 8px", borderRadius: 50, fontSize: 10, fontWeight: 700 }}>
                      <CheckCircle size={10} /> Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </SellerLayout>
    );
  }

  // ────────── SCENARIO B: Onboarding Registration Stepper ──────────
  return (
    <div style={{ minHeight: "100vh", background: "#F6F5ED", fontFamily: "inherit", padding: "40px 20px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ color: "#4B5563", fontSize: 14 }}>Fill in your details and upload verification documents. Help us guarantee greenwashing-free commerce.</p>
        </div>

        {/* Stepper */}
        <div style={{ background: "white", padding: "16px 32px", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
          {stepTitles.map((title, index) => {
            const num = index + 1;
            const isActive = step === num;
            const isPast = step > num;
            return (
              <div key={num} style={{ display: "flex", alignItems: "center", gap: 8, opacity: isActive || isPast ? 1 : 0.5 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: isPast ? "#10B981" : isActive ? "#E6F4EA" : "#F3F4F6", color: isPast ? "white" : isActive ? "#0F5D3E" : "#6B7280", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, border: isActive ? "2px solid #0F5D3E" : "none" }}>
                  {isPast ? <CheckCircle2 size={16} /> : num}
                </div>
                <span style={{ fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? "#111827" : "#4B5563" }}>{title}</span>
                {num < 5 && <ArrowRight size={14} color="#D1D5DB" style={{ marginLeft: 8 }} />}
              </div>
            );
          })}
        </div>

        {/* Form Container */}
        <div style={{ background: "white", borderRadius: 24, padding: 48, boxShadow: "0 10px 40px rgba(0,0,0,0.04)" }}>
          
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937", marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
            <FileText size={24} color="#0F5D3E" /> {stepTitles[step - 1]}
          </h2>

          {step === 1 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Company / Brand Name</label>
                <input name="businessName" value={formData.businessName} onChange={handleTextChange} placeholder="Organic Cotton Mills" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #D1D5DB", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Type of Business</label>
                <select name="businessType" value={formData.businessType} onChange={handleTextChange} style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #D1D5DB", outline: "none", background: "white" }}>
                  <option>Manufacturer</option>
                  <option>Retailer</option>
                  <option>Wholesaler</option>
                  <option>Artisan / Handcrafter</option>
                </select>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Sustainability Statement</label>
                <textarea name="sustainabilityStatement" value={formData.sustainabilityStatement} onChange={handleTextChange} placeholder="We craft zero-waste textiles utilizing organic linen..." rows={4} style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #D1D5DB", outline: "none", resize: "vertical" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Corporate Website</label>
                <input name="website" value={formData.website} onChange={handleTextChange} placeholder="https://organicmills.co" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #D1D5DB", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>PAN Code</label>
                <input name="panCode" value={formData.panCode} onChange={handleTextChange} placeholder="ABCDE1234F" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #D1D5DB", outline: "none", textTransform: "uppercase" }} />
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#4B5563", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>GST Identification Code</label>
                <input name="gstCode" value={formData.gstCode} onChange={handleTextChange} placeholder="29GGGGG1234F1Z5" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #D1D5DB", outline: "none", textTransform: "uppercase" }} />
              </div>
            </div>
          )}

          {step > 1 && step < 6 && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "2px dashed #D1D5DB", borderRadius: 20, padding: 60, background: "#F9FAFB" }}>
              <FileBadge size={48} color="#9CA3AF" style={{ marginBottom: 16 }} />
              <p style={{ color: "#4B5563", marginBottom: 24, fontWeight: 500 }}>Upload a clear copy of your {stepTitles[step - 1]}</p>
              
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "white", border: "1px solid #D1D5DB", padding: "12px 24px", borderRadius: 12, cursor: "pointer", fontWeight: 600, color: "#374151", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                <Upload size={18} /> Choose File
                <input 
                  type="file" 
                  style={{ display: "none" }} 
                  onChange={(e) => handleFileUpload(e, step === 2 ? setGstFileUrl : step === 3 ? setPanFileUrl : step === 4 ? setRegistrationFileUrl : setEcoCertUrl)} 
                />
              </label>

              {/* Show uploaded file URL briefly */}
              {((step === 2 && gstFileUrl) || (step === 3 && panFileUrl) || (step === 4 && registrationFileUrl) || (step === 5 && ecoCertUrl)) && (
                <div style={{ marginTop: 24, padding: "8px 16px", background: "#E6F4EA", color: "#0F5D3E", borderRadius: 8, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={16} /> File uploaded successfully
                </div>
              )}
            </div>
          )}

          {/* Footer Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginTop: 48, paddingTop: 32, borderTop: "1px solid #E5E7EB" }}>
            {step > 1 && (
              <button onClick={() => setStep(s => (s - 1) as Step)} style={{ padding: "12px 24px", background: "white", border: "1px solid #D1D5DB", borderRadius: 12, fontWeight: 600, color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <ArrowLeft size={16} /> Back
              </button>
            )}
            
            {step < 5 ? (
              <button onClick={() => setStep(s => (s + 1) as Step)} style={{ padding: "12px 32px", background: "#1F2937", border: "none", borderRadius: 12, fontWeight: 600, color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} style={{ padding: "12px 32px", background: "#0F5D3E", border: "none", borderRadius: 12, fontWeight: 600, color: "white", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.8 : 1, display: "flex", alignItems: "center", gap: 8 }}>
                {loading ? "Submitting..." : "Submit Application"} <CheckCircle2 size={16} />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
