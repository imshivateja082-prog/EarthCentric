"use client";
import { useWishlist } from "@/context/WishlistContext";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Trash2, ShoppingCart, ArrowRight, Leaf, Star, Package } from "lucide-react";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", paddingTop: 120 }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #073d29, #0F5D3E)", padding: "48px 0 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(111,207,151,0.1)" }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
            <Heart size={32} color="#6FCF97" fill="#6FCF97" />
            <h1 style={{ fontSize: 34, fontWeight: 900, color: "white" }}>My Wishlist</h1>
          </div>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 16 }}>
            {wishlist.length === 0
              ? "You haven't saved any products yet."
              : `${wishlist.length} product${wishlist.length > 1 ? "s" : ""} saved`}
          </p>
        </div>
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40L1440 40L1440 0C1200 30 960 40 720 40C480 40 240 30 0 0L0 40Z" fill="#F8FAFC" /></svg>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: 40, paddingBottom: 80 }}>
        {wishlist.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center", padding: "80px 20px" }}
          >
            <div style={{ width: 120, height: 120, background: "#DFF5E5", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
              <Heart size={56} color="#0F5D3E" />
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: "#1E293B", marginBottom: 12 }}>Your wishlist is empty</h2>
            <p style={{ color: "#64748B", fontSize: 16, marginBottom: 32, maxWidth: 420, margin: "0 auto 32px" }}>
              Browse our eco-friendly packaging products and tap the ❤️ heart to save your favourites here.
            </p>
            <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white", padding: "14px 32px", borderRadius: 50, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
              <Package size={18} /> Browse Products
            </Link>
          </motion.div>
        ) : (
          <div>
            {/* Wishlist grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }} className="wishlist-grid">
              <AnimatePresence>
                {wishlist.map((p) => {
                  const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
                  return (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                      transition={{ duration: 0.35 }}
                      style={{ background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid #E2E8F0", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}
                    >
                      {/* Image */}
                      <div style={{ background: "linear-gradient(145deg, #e8f5e9 0%, #c8e6c9 100%)", padding: "24px 20px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 180, position: "relative" }}>
                        <Image src={p.image} alt={p.name} width={160} height={140} style={{ objectFit: "contain", maxHeight: 140, width: "auto" }} />
                        <div style={{ position: "absolute", top: 12, left: 12, background: "#EF4444", color: "white", padding: "2px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>-{discount}%</div>
                        {/* Remove from wishlist */}
                        <button
                          onClick={() => removeFromWishlist(p.id)}
                          title="Remove from wishlist"
                          style={{ position: "absolute", top: 12, right: 12, width: 34, height: 34, background: "white", borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", transition: "all 0.2s" }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#FEE2E2"; e.currentTarget.style.transform = "scale(1.1)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.transform = ""; }}
                        >
                          <Trash2 size={15} color="#EF4444" />
                        </button>
                      </div>

                      {/* Info */}
                      <div style={{ padding: "16px 18px 20px" }}>
                        <div style={{ fontSize: 11, color: "#6FCF97", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>{p.category}</div>
                        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 6, lineHeight: 1.4 }}>{p.name}</h3>
                        <p style={{ fontSize: 12, color: "#64748B", marginBottom: 12, lineHeight: 1.5 }}>{p.desc}</p>

                        {/* Eco score */}
                        <div style={{ marginBottom: 10 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                            <span style={{ fontSize: 11, color: "#64748B", display: "flex", alignItems: "center", gap: 3 }}><Leaf size={10} color="#0F5D3E" /> Eco Score</span>
                            <span style={{ fontSize: 11, fontWeight: 700, color: "#0F5D3E" }}>{p.sustainability}/100</span>
                          </div>
                          <div style={{ height: 4, background: "#E2E8F0", borderRadius: 2, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${p.sustainability}%`, background: "linear-gradient(90deg, #0F5D3E, #22C55E)", borderRadius: 2 }} />
                          </div>
                        </div>

                        {/* Rating */}
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 14 }}>
                          <Star size={12} fill="#F59E0B" color="#F59E0B" />
                          <span style={{ fontSize: 12, fontWeight: 700 }}>{p.rating}</span>
                          <span style={{ fontSize: 11, color: "#94A3B8" }}>({p.reviews})</span>
                        </div>

                        {/* Price + CTA */}
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <div>
                            <span style={{ fontSize: 18, fontWeight: 800, color: "#0F5D3E" }}>₹{p.price}</span>
                            <span style={{ fontSize: 11, color: "#94A3B8", textDecoration: "line-through", marginLeft: 5 }}>₹{p.originalPrice}</span>
                          </div>
                          <button
                            style={{ display: "flex", alignItems: "center", gap: 6, background: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white", border: "none", padding: "8px 16px", borderRadius: 10, fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all 0.2s" }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
                          >
                            <ShoppingCart size={13} /> Add to Cart
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Continue shopping */}
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid #0F5D3E", color: "#0F5D3E", padding: "12px 28px", borderRadius: 50, fontWeight: 700, fontSize: 14, textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#0F5D3E"; e.currentTarget.style.color = "white"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#0F5D3E"; }}
              >
                Continue Shopping <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 1100px) { .wishlist-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 768px)  { .wishlist-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px)  { .wishlist-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
