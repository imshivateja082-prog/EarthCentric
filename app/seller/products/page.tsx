"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Filter, Edit, Trash2, ChevronRight, Package, ArrowUpRight } from "lucide-react";
import SellerLayout from "../../../components/seller/SellerLayout";

const initialProducts = [
  { id: 1, name: "Organic Bamboo Kit", category: "Personal Care", stock: 240, price: 299, sold: 142, status: "Active", emoji: "🎋" },
  { id: 2, name: "Hemp Tote Collection", category: "Bags", stock: 85, price: 599, sold: 98, status: "Active", emoji: "👜" },
  { id: 3, name: "Beeswax Wraps Bundle", category: "Kitchenware", stock: 12, price: 449, sold: 67, status: "Low Stock", emoji: "🍯" },
  { id: 4, name: "Recycled Paper Set", category: "Stationery", stock: 0, price: 149, sold: 234, status: "Out of Stock", emoji: "📓" },
  { id: 5, name: "Compostable Tableware", category: "Kitchenware", stock: 180, price: 349, sold: 45, status: "Active", emoji: "🍽️" },
  { id: 6, name: "Biodegradable Paper Cups", category: "Disposables", stock: 500, price: 199, sold: 312, status: "Active", emoji: "🥛" },
];

const statusColors: Record<string, { bg: string; color: string }> = {
  Active: { bg: "#DCFCE7", color: "#15803D" },
  "Low Stock": { bg: "#FEF3C7", color: "#B45309" },
  "Out of Stock": { bg: "#FEE2E2", color: "#B91C1C" },
};

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "Personal Care", "Bags", "Kitchenware", "Stationery", "Disposables"];

  return (
    <SellerLayout activeTab="Products">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 4 }}>Products Directory</h1>
          <p style={{ color: "#64748B", fontSize: 15 }}>Manage your listed items, update stock levels, and monitor sales performance.</p>
        </div>
        <Link href="/seller/products/add" className="btn-primary" style={{ padding: "12px 24px", fontSize: 14 }}>
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* Quick Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Active Products", value: products.filter(p => p.status === "Active").length, color: "#0F5D3E" },
          { label: "Low / Out of Stock", value: products.filter(p => p.stock <= 15).length, color: "#EF4444" },
          { label: "Total Units Sold", value: products.reduce((acc, p) => acc + p.sold, 0), color: "#22C55E" },
        ].map((c) => (
          <div key={c.label} className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 12, color: "#64748B", textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>{c.label}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#1E293B", marginTop: 4 }}>{c.value}</div>
            </div>
            <div style={{ width: 44, height: 44, background: `${c.color}10`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: c.color }}>
              <Package size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          
          {/* Search */}
          <div style={{ position: "relative", flex: 1, minWidth: 260 }}>
            <Search size={18} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              className="input-field"
              placeholder="Search products or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: 44 }}
            />
          </div>

          {/* Category Filter */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Filter size={16} color="#64748B" />
            <span style={{ fontSize: 13, fontWeight: 600, color: "#64748B" }}>Category:</span>
            <div style={{ display: "flex", gap: 6 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 50,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    border: "1px solid #E2E8F0",
                    background: selectedCategory === cat ? "linear-gradient(135deg, #0F5D3E, #22C55E)" : "white",
                    color: selectedCategory === cat ? "white" : "#64748B",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Inventory Table */}
      <div className="card" style={{ padding: 28 }}>
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 0", color: "#64748B" }}>
            <Package size={48} color="#9CA3AF" style={{ margin: "0 auto 12px", opacity: 0.5 }} />
            <div style={{ fontWeight: 600, fontSize: 16 }}>No products found</div>
            <div style={{ fontSize: 13, marginTop: 4 }}>Try clearing search criteria or add new items.</div>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F1F5F9" }}>
                  {["Product Info", "Category", "Stock Level", "Retail Price", "Sold Volume", "Status Status", "Actions"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "0 12px 12px", fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => {
                  const s = statusColors[p.status] || { bg: "#F1F5F9", color: "#64748B" };
                  return (
                    <tr key={p.id} style={{ borderBottom: "1px solid #F8F9FA" }}>
                      {/* Name/Emoji */}
                      <td style={{ padding: "16px 12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 40, height: 40, background: "#DFF5E5", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{p.emoji}</div>
                          <div>
                            <span style={{ fontWeight: 700, fontSize: 14, color: "#1E293B", display: "block" }}>{p.name}</span>
                            <span style={{ fontSize: 11, color: "#94A3B8" }}>ID: EC-{(p.id * 1234)}</span>
                          </div>
                        </div>
                      </td>
                      {/* Category */}
                      <td style={{ padding: "16px 12px", fontSize: 14, color: "#64748B", fontWeight: 500 }}>{p.category}</td>
                      {/* Stock */}
                      <td style={{ padding: "16px 12px", fontSize: 14, color: p.stock === 0 ? "#EF4444" : p.stock < 20 ? "#F59E0B" : "#1E293B", fontWeight: 700 }}>
                        {p.stock === 0 ? "Out of Stock" : `${p.stock} units`}
                      </td>
                      {/* Price */}
                      <td style={{ padding: "16px 12px", fontSize: 14, fontWeight: 800, color: "#0F5D3E" }}>₹{p.price}</td>
                      {/* Sold */}
                      <td style={{ padding: "16px 12px", fontSize: 14, color: "#1E293B", fontWeight: 600 }}>{p.sold} orders</td>
                      {/* Status */}
                      <td style={{ padding: "16px 12px" }}>
                        <span style={{ background: s.bg, color: s.color, padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>{p.status}</span>
                      </td>
                      {/* Actions */}
                      <td style={{ padding: "16px 12px" }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            onClick={() => alert(`Edit feature for ${p.name} is mocked.`)}
                            style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 12px", borderRadius: 8, border: "1px solid #DFF5E5", background: "white", color: "#0F5D3E", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                          >
                            <Edit size={12} /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 12px", borderRadius: 8, border: "1px solid #FEE2E2", background: "white", color: "#EF4444", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                          >
                            <Trash2 size={12} /> Delete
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
