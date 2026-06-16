"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ShieldCheck, Leaf, Tag } from "lucide-react";

const initialCart = [
  { id: 1, name: "Organic Bamboo Toothbrush Set", price: 299, qty: 2, emoji: "🪥", seller: "GreenLeaf Organics", sustainability: 95 },
  { id: 2, name: "Hemp Canvas Tote Bag", price: 599, qty: 1, emoji: "👜", seller: "EcoWeave Textiles", sustainability: 92 },
  { id: 3, name: "Beeswax Food Wrap Pack", price: 449, qty: 1, emoji: "🍯", seller: "HempHarvest Co.", sustainability: 94 },
];

export default function CartPage() {
  const [items, setItems] = useState(initialCart);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQty = (id: number, delta: number) =>
    setItems((prev) =>
      prev.map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item)
    );

  const removeItem = (id: number) => setItems((prev) => prev.filter((item) => item.id !== id));

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 999 ? 0 : 49;
  const total = subtotal - discount + shipping;

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 120, paddingBottom: 60 }}>
      <div className="container-custom">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 30, fontWeight: 800, color: "#1E293B", marginBottom: 8 }}>
          Your Cart 🛒
        </motion.h1>
        <p style={{ color: "#64748B", marginBottom: 32 }}>{items.length} items · All from verified eco-sellers</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 28, alignItems: "start" }} className="cart-layout">
          {/* Items */}
          <div>
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="card"
                  style={{ padding: 24, marginBottom: 16, display: "flex", gap: 20, alignItems: "center" }}
                >
                  {/* Product image */}
                  <div style={{ width: 80, height: 80, background: "#DFF5E5", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, flexShrink: 0 }}>
                    {item.emoji}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>{item.name}</h3>
                    <div style={{ fontSize: 12, color: "#6FCF97", fontWeight: 600, marginBottom: 8 }}>by {item.seller}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Leaf size={11} color="#0F5D3E" />
                      <span style={{ fontSize: 11, color: "#0F5D3E", fontWeight: 600 }}>Eco Score: {item.sustainability}/100</span>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                    <button onClick={() => updateQty(item.id, -1)} style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid #E2E8F0", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Minus size={14} />
                    </button>
                    <span style={{ fontWeight: 700, fontSize: 16, minWidth: 24, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid #E2E8F0", background: "#DFF5E5", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#0F5D3E" }}>
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Price */}
                  <div style={{ textAlign: "right", flexShrink: 0, minWidth: 80 }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: "#0F5D3E" }}>₹{item.price * item.qty}</div>
                    <div style={{ fontSize: 12, color: "#94A3B8" }}>₹{item.price} each</div>
                  </div>

                  {/* Remove */}
                  <button onClick={() => removeItem(item.id)} style={{ width: 36, height: 36, borderRadius: 10, border: "1px solid #FEE2E2", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "#FEE2E2"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "white"; }}
                  >
                    <Trash2 size={16} color="#EF4444" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {items.length === 0 && (
              <div style={{ textAlign: "center", padding: 80, background: "white", borderRadius: 20 }}>
                <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#1E293B", marginBottom: 8 }}>Your cart is empty</h3>
                <p style={{ color: "#64748B", marginBottom: 20 }}>Add some eco-friendly products!</p>
                <Link href="/products" className="btn-primary">Explore Products →</Link>
              </div>
            )}
          </div>

          {/* Summary */}
          <div>
            <div className="card" style={{ padding: 28, marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1E293B", marginBottom: 20 }}>Order Summary</h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                  <span style={{ color: "#64748B" }}>Subtotal ({items.length} items)</span>
                  <span style={{ fontWeight: 600 }}>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                    <span style={{ color: "#22C55E" }}>Coupon Discount</span>
                    <span style={{ fontWeight: 600, color: "#22C55E" }}>-₹{discount}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                  <span style={{ color: "#64748B" }}>Shipping</span>
                  <span style={{ fontWeight: 600, color: shipping === 0 ? "#22C55E" : "#1E293B" }}>{shipping === 0 ? "FREE 🎉" : `₹${shipping}`}</span>
                </div>
                <div style={{ height: 1, background: "#F1F5F9" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 800 }}>
                  <span>Total</span>
                  <span style={{ color: "#0F5D3E" }}>₹{total}</span>
                </div>
              </div>

              {/* Coupon */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ position: "relative", flex: 1 }}>
                    <Tag size={15} color="#94A3B8" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
                    <input
                      className="input-field"
                      placeholder="Coupon code"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                      style={{ paddingLeft: 36, padding: "10px 12px 10px 36px" }}
                    />
                  </div>
                  <button
                    onClick={() => { if (coupon === "ECO10") setCouponApplied(true); }}
                    style={{ padding: "0 16px", background: "#DFF5E5", color: "#0F5D3E", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer", fontSize: 13 }}
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && <div style={{ color: "#22C55E", fontSize: 12, marginTop: 6, fontWeight: 600 }}>✓ Coupon ECO10 applied! 10% off</div>}
                <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>Try: ECO10</div>
              </div>

              <Link href="/checkout" className="btn-primary" style={{ display: "flex", justifyContent: "center", gap: 8, padding: "15px", fontSize: 15, width: "100%", textAlign: "center" }}>
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
            </div>

            {/* Trust signals */}
            <div className="card" style={{ padding: 20 }}>
              {[
                { icon: <ShieldCheck size={16} color="#0F5D3E" />, text: "100% Secure Payment" },
                { icon: <Leaf size={16} color="#22C55E" />, text: "All sellers eco-verified" },
                { icon: <ArrowRight size={16} color="#6FCF97" />, text: "Easy 7-day returns" },
              ].map((t) => (
                <div key={t.text} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", fontSize: 13, color: "#64748B" }}>
                  {t.icon} {t.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .cart-layout { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
