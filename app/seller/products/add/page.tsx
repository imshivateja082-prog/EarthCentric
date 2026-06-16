"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Upload, CheckCircle } from "lucide-react";
import SellerLayout from "@/components/seller/SellerLayout";

export default function AddProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    category: "Personal Care",
    price: "",
    stock: "",
    emoji: "🌿",
    description: "",
    sustainability: "Plastic-free",
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
      setTimeout(() => {
        router.push("/seller/products");
      }, 1200);
    }, 1500);
  };

  return (
    <SellerLayout activeTab="Products">
      {/* Back Link */}
      <div style={{ marginBottom: 20 }}>
        <Link href="/seller/products" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#64748B", textDecoration: "none", fontWeight: 600, fontSize: 14 }}>
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Add New Product</h1>
        <p style={{ color: "#64748B", fontSize: 15 }}>List a new sustainable product in the catalog. All items are reviewed for eco-compliance.</p>
      </div>

      {/* Form Card */}
      <div className="card" style={{ padding: 36, maxWidth: 800 }}>
        {saved ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ width: 64, height: 64, background: "#DCFCE7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <CheckCircle size={32} color="#15803D" />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1E293B", marginBottom: 8 }}>Product Listed Successfully!</h2>
            <p style={{ color: "#64748B" }}>Redirecting you back to the products catalog...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              
              {/* Product Name */}
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Product Title</label>
                <input
                  name="name"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Biodegradable Bamboo Straws"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Category</label>
                <select
                  name="category"
                  className="input-field"
                  value={form.category}
                  onChange={handleChange}
                  style={{ background: "white" }}
                >
                  <option>Personal Care</option>
                  <option>Bags</option>
                  <option>Kitchenware</option>
                  <option>Stationery</option>
                  <option>Disposables</option>
                </select>
              </div>

              {/* Representing Emoji */}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Icon / Emoji (Preview)</label>
                <select
                  name="emoji"
                  className="input-field"
                  value={form.emoji}
                  onChange={handleChange}
                  style={{ background: "white" }}
                >
                  <option>🌿 (Herbs / Leaves)</option>
                  <option>🎋 (Bamboo / Sticks)</option>
                  <option>👜 (Tote Bag)</option>
                  <option>🍯 (Honey / Beeswax)</option>
                  <option>📓 (Paper / Notebook)</option>
                  <option>🍽️ (Tableware / Plates)</option>
                  <option>🥛 (Cup / Glass)</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Price (INR)</label>
                <input
                  name="price"
                  type="number"
                  className="input-field"
                  placeholder="e.g. 299"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>

              {/* Stock */}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Inventory Stock Level</label>
                <input
                  name="stock"
                  type="number"
                  className="input-field"
                  placeholder="e.g. 150"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min="0"
                />
              </div>

              {/* Sustainability Claims */}
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Primary Eco Highlight</label>
                <select
                  name="sustainability"
                  className="input-field"
                  value={form.sustainability}
                  onChange={handleChange}
                  style={{ background: "white" }}
                >
                  <option>Plastic-free & Biodegradable</option>
                  <option>Organic Certified</option>
                  <option>100% Recycled Material</option>
                  <option>Zero Waste Production</option>
                  <option>Handmade by Local Artisans</option>
                </select>
              </div>

              {/* Description */}
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Product Description</label>
                <textarea
                  name="description"
                  className="input-field"
                  placeholder="Write a descriptive overview of the product, its usage, and eco-friendly properties..."
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  required
                  style={{ resize: "vertical" }}
                />
              </div>

              {/* Product Image Upload */}
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>Product Image</label>
                <div style={{ border: "2px dashed #E2E8F0", borderRadius: 16, padding: "32px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#F8F9FA", cursor: "pointer" }}>
                  <Upload size={32} color="#94A3B8" style={{ marginBottom: 12 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>Click to upload file</span>
                  <span style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>PNG, JPG up to 5MB</span>
                </div>
              </div>

            </div>

            {/* Actions */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginTop: 12, borderTop: "1px solid #F1F5F9", paddingTop: 24 }}>
              <Link href="/seller/products" className="btn-secondary" style={{ padding: "12px 28px", borderRadius: 12, fontSize: 14 }}>
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ padding: "12px 32px", borderRadius: 12, fontSize: 14, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: 8 }}
              >
                <Save size={16} /> {loading ? "Saving..." : "Save Product"}
              </button>
            </div>
          </form>
        )}
      </div>
    </SellerLayout>
  );
}
