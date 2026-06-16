"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Eye, Leaf } from "lucide-react";

const products = [
  { id: 1, name: "3-Compartment Bagasse Meal Tray with Lid", price: 299, originalPrice: 450, rating: 4.9, reviews: 312, category: "Bagasse Trays", sustainability: 98, image: "/products/bagasse_meal_trays.png", badge: "bestseller", desc: "Microwave safe, hot & cold food friendly" },
  { id: 2, name: "Bagasse Delivery Container with Lid - Large", price: 349, originalPrice: 520, rating: 4.9, reviews: 289, category: "Delivery Containers", sustainability: 98, image: "/products/bagasse_delivery_containers.png", badge: "verified", desc: "Perfect for restaurant deliveries" },
  { id: 3, name: "Large Bagasse Clamshell Container", price: 319, originalPrice: 480, rating: 4.9, reviews: 267, category: "Clamshells", sustainability: 98, image: "/products/bagasse_clamshells.png", badge: "bestseller", desc: "Hinged design, hot & cold food safe" },
  { id: 4, name: "Eco-Friendly Tableware Set - 50 pieces", price: 599, originalPrice: 899, rating: 4.9, reviews: 345, category: "Tableware", sustainability: 99, image: "/products/eco_tableware_set.png", badge: "premium", desc: "Plates, bowls & cups in one set" },
  { id: 5, name: "Ripple Wall Paper Coffee Cups (Pack of 50)", price: 449, originalPrice: 680, rating: 4.8, reviews: 298, category: "Paper Products", sustainability: 95, image: "/products/paper_cups_products.png", badge: "verified", desc: "Double-wall insulated, leak-proof lids" },
  { id: 6, name: "Wooden Cutlery Set - 100 Sets", price: 499, originalPrice: 750, rating: 4.9, reviews: 376, category: "Cutlery", sustainability: 99, image: "/products/eco_cutlery_set.png", badge: "bestseller", desc: "Natural birchwood, fully biodegradable" },
  { id: 7, name: "Tissue Paper Rolls (Pack of 12)", price: 399, originalPrice: 599, rating: 4.8, reviews: 289, category: "Disposable", sustainability: 92, image: "/products/disposable_products.png", badge: "verified", desc: "Soft, strong & eco-certified" },
  { id: 8, name: "Professional Housekeeping Starter Kit", price: 1999, originalPrice: 2999, rating: 4.8, reviews: 124, category: "Housekeeping", sustainability: 90, image: "/products/housekeeping_products.png", badge: "premium", desc: "Complete janitorial setup for hotels" },
];

const badgeConfig = {
  bestseller: { label: "★ Best Seller", bg: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white" },
  verified: { label: "✓ Verified", bg: "linear-gradient(135deg, #0284C7, #38BDF8)", color: "white" },
  premium: { label: "⭐ Premium", bg: "linear-gradient(135deg, #F59E0B, #FCD34D)", color: "#7C2D12" },
};

function ProductCard({ product }: { product: typeof products[0] }) {
  const badge = badgeConfig[product.badge as keyof typeof badgeConfig];
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="product-card" style={{ minWidth: 260, maxWidth: 280, flexShrink: 0 }}>
      {/* Image area */}
      <Link href={`/products/${product.id}`} style={{ display: "block", textDecoration: "none" }}>
        <div style={{ height: 200, background: "linear-gradient(145deg, #e8f5e9 0%, #c8e6c9 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "16px" }}>
          <Image
            src={product.image}
            alt={product.name}
            width={180}
            height={160}
            style={{ objectFit: "contain", maxHeight: 160, width: "auto", transition: "transform 0.5s ease" }}
            className="product-image"
          />
          <div style={{ position: "absolute", top: 12, left: 12, background: "#EF4444", color: "white", padding: "3px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>-{discount}%</div>
          <div style={{ position: "absolute", top: 12, right: 12, background: badge.bg, color: badge.color, padding: "3px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700 }}>{badge.label}</div>
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: "16px 18px" }}>
        <div style={{ fontSize: 11, color: "#6FCF97", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>{product.category}</div>
        <Link href={`/products/${product.id}`} style={{ textDecoration: "none" }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 4, lineHeight: 1.4, cursor: "pointer", transition: "color 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0F5D3E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#1E293B"; }}
          >
            {product.name}
          </h4>
        </Link>
        <p style={{ fontSize: 12, color: "#64748B", marginBottom: 10, lineHeight: 1.5 }}>{product.desc}</p>

        {/* Eco Score */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: "#64748B", display: "flex", alignItems: "center", gap: 3 }}>
              <Leaf size={11} color="#0F5D3E" /> Eco Score
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#0F5D3E" }}>{product.sustainability}/100</span>
          </div>
          <div className="score-bar"><div className="score-fill" style={{ width: `${product.sustainability}%` }} /></div>
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
          <Star size={13} fill="#F59E0B" color="#F59E0B" />
          <span style={{ fontSize: 13, fontWeight: 700, color: "#1E293B" }}>{product.rating}</span>
          <span style={{ fontSize: 12, color: "#94A3B8" }}>({product.reviews})</span>
        </div>

        {/* Price + Actions */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#0F5D3E" }}>₹{product.price}</span>
            <span style={{ fontSize: 12, color: "#94A3B8", textDecoration: "line-through", marginLeft: 6 }}>₹{product.originalPrice}</span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <Link href={`/products/${product.id}`} style={{ width: 34, height: 34, borderRadius: 10, border: "1px solid #e2e8f0", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", textDecoration: "none" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#DFF5E5"; e.currentTarget.style.borderColor = "#0F5D3E"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e2e8f0"; }}>
              <Eye size={15} color="#64748B" />
            </Link>
            <button style={{ width: 34, height: 34, borderRadius: 10, border: "none", background: "linear-gradient(135deg, #0F5D3E, #22C55E)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}>
              <ShoppingCart size={15} color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
    }
  };

  return (
    <section className="section-padding" style={{ background: "#F8F9FA" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}
        >
          <div>
            <span className="section-tag">⭐ Featured</span>
            <h2 className="section-title" style={{ marginBottom: 8 }}>Our Best-Selling Products</h2>
            <p className="section-subtitle">Biodegradable, compostable packaging trusted by restaurants, hotels and caterers across India.</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => scroll("left")} style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #0F5D3E", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", fontSize: 18 }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#0F5D3E"; e.currentTarget.style.color = "white"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = ""; }}
            >←</button>
            <button onClick={() => scroll("right")} style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #0F5D3E", background: "#0F5D3E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", fontSize: 18, color: "white" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#073d29"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#0F5D3E"; }}
            >→</button>
          </div>
        </motion.div>

        <motion.div
          ref={sliderRef}
          className="slider-container"
          style={{ display: "flex", gap: 20, paddingBottom: 12 }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
