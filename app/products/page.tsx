"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search, SlidersHorizontal, Star, ShoppingCart, Heart, Leaf, X, Phone, Mail, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

const allProducts = [
  // Bagasse Meal Trays
  { id: 1, name: "3-Compartment Bagasse Meal Tray with Lid", price: 299, originalPrice: 450, rating: 4.9, reviews: 312, category: "Bagasse Trays", sustainability: 98, image: "/products/bagasse_meal_trays.png", badge: "bestseller", seller: "Earth Centric", desc: "Microwave safe, hot & cold food friendly" },
  { id: 2, name: "2-Compartment Bagasse Meal Tray", price: 249, originalPrice: 380, rating: 4.8, reviews: 210, category: "Bagasse Trays", sustainability: 97, image: "/products/bagasse_meal_trays.png", badge: "verified", seller: "Earth Centric", desc: "Sturdy, leak-proof sugarcane pulp tray" },
  { id: 3, name: "Single Compartment Bagasse Tray (Pack of 25)", price: 199, originalPrice: 320, rating: 4.7, reviews: 178, category: "Bagasse Trays", sustainability: 96, image: "/products/bagasse_meal_trays.png", badge: "eco", seller: "Earth Centric", desc: "Biodegradable & compostable" },

  // Delivery Containers
  { id: 4, name: "Bagasse Delivery Container with Lid - Large", price: 349, originalPrice: 520, rating: 4.9, reviews: 289, category: "Delivery Containers", sustainability: 98, image: "/products/bagasse_delivery_containers.png", badge: "bestseller", seller: "Earth Centric", desc: "Perfect for restaurant deliveries" },
  { id: 5, name: "Bagasse Delivery Container - Medium", price: 279, originalPrice: 420, rating: 4.8, reviews: 195, category: "Delivery Containers", sustainability: 97, image: "/products/bagasse_delivery_containers.png", badge: "verified", seller: "Earth Centric", desc: "Stackable, leak-proof design" },
  { id: 6, name: "Bagasse Delivery Container - Small (Pack of 50)", price: 399, originalPrice: 590, rating: 4.7, reviews: 143, category: "Delivery Containers", sustainability: 96, image: "/products/bagasse_delivery_containers.png", badge: "eco", seller: "Earth Centric", desc: "Ideal for snacks and sides" },

  // Clamshells
  { id: 7, name: "Large Bagasse Clamshell Container", price: 319, originalPrice: 480, rating: 4.9, reviews: 267, category: "Clamshells", sustainability: 98, image: "/products/bagasse_clamshells.png", badge: "bestseller", seller: "Earth Centric", desc: "Hinged design, hot & cold food safe" },
  { id: 8, name: "Medium Bagasse Clamshell (Pack of 25)", price: 269, originalPrice: 400, rating: 4.8, reviews: 198, category: "Clamshells", sustainability: 97, image: "/products/bagasse_clamshells.png", badge: "verified", seller: "Earth Centric", desc: "Microwave safe, 100% compostable" },
  { id: 9, name: "Small Bagasse Clamshell - Burger Box", price: 229, originalPrice: 350, rating: 4.7, reviews: 156, category: "Clamshells", sustainability: 96, image: "/products/bagasse_clamshells.png", badge: "eco", seller: "Earth Centric", desc: "Perfect for burgers and sandwiches" },

  // Tableware
  { id: 10, name: "Eco-Friendly Tableware Set - 50 pieces", price: 599, originalPrice: 899, rating: 4.9, reviews: 345, category: "Tableware", sustainability: 99, image: "/products/eco_tableware_set.png", badge: "bestseller", seller: "Earth Centric", desc: "Plates, bowls & cups in one set" },
  { id: 11, name: "Bagasse Round Plates Pack of 25", price: 349, originalPrice: 520, rating: 4.8, reviews: 221, category: "Tableware", sustainability: 97, image: "/products/eco_tableware_set.png", badge: "verified", seller: "Earth Centric", desc: "Sturdy, microwave-safe plates" },
  { id: 12, name: "Bagasse Bowl Set - Deep & Shallow", price: 289, originalPrice: 430, rating: 4.7, reviews: 167, category: "Tableware", sustainability: 96, image: "/products/eco_tableware_set.png", badge: "eco", seller: "Earth Centric", desc: "Ideal for curries and soups" },

  // Paper Products
  { id: 13, name: "Ripple Wall Paper Coffee Cups (Pack of 50)", price: 449, originalPrice: 680, rating: 4.8, reviews: 298, category: "Paper Products", sustainability: 95, image: "/products/paper_cups_products.png", badge: "bestseller", seller: "Earth Centric", desc: "Double-wall insulated, leak-proof lids" },
  { id: 14, name: "Kraft Paper Cups with Lids - 250ml", price: 329, originalPrice: 490, rating: 4.7, reviews: 187, category: "Paper Products", sustainability: 94, image: "/products/paper_cups_products.png", badge: "verified", seller: "Earth Centric", desc: "Great for hot beverages" },
  { id: 15, name: "White Disposable Paper Cups - 100pc", price: 249, originalPrice: 370, rating: 4.6, reviews: 134, category: "Paper Products", sustainability: 93, image: "/products/paper_cups_products.png", badge: "eco", seller: "Earth Centric", desc: "Compostable & water-resistant" },

  // Cutlery
  { id: 16, name: "Wooden Cutlery Set - Fork, Spoon & Knife (100 sets)", price: 499, originalPrice: 750, rating: 4.9, reviews: 376, category: "Cutlery", sustainability: 99, image: "/products/eco_cutlery_set.png", badge: "bestseller", seller: "Earth Centric", desc: "Natural birchwood, fully biodegradable" },
  { id: 17, name: "Plant-Starch Spoon Pack of 50", price: 199, originalPrice: 299, rating: 4.8, reviews: 212, category: "Cutlery", sustainability: 98, image: "/products/eco_cutlery_set.png", badge: "verified", seller: "Earth Centric", desc: "Stronger than plastic, compostable" },
  { id: 18, name: "Eco Wooden Fork Pack of 50", price: 179, originalPrice: 270, rating: 4.7, reviews: 145, category: "Cutlery", sustainability: 97, image: "/products/eco_cutlery_set.png", badge: "eco", seller: "Earth Centric", desc: "Smooth finish, heat resistant" },

  // Housekeeping
  { id: 19, name: "Professional Housekeeping Starter Kit", price: 1999, originalPrice: 2999, rating: 4.8, reviews: 124, category: "Housekeeping", sustainability: 90, image: "/products/housekeeping_products.png", badge: "bestseller", seller: "Earth Centric", desc: "Complete janitorial setup for hotels" },
  { id: 20, name: "Commercial Cleaning Trolley with Accessories", price: 2499, originalPrice: 3500, rating: 4.7, reviews: 98, category: "Housekeeping", sustainability: 88, image: "/products/housekeeping_products.png", badge: "verified", seller: "Earth Centric", desc: "Heavy-duty, professional grade" },
  { id: 21, name: "Eco Mop & Bucket Set", price: 799, originalPrice: 1199, rating: 4.6, reviews: 167, category: "Housekeeping", sustainability: 89, image: "/products/housekeeping_products.png", badge: "eco", seller: "Earth Centric", desc: "Reusable, durable construction" },

  // Disposable
  { id: 22, name: "Tissue Paper Rolls (Pack of 12)", price: 399, originalPrice: 599, rating: 4.8, reviews: 289, category: "Disposable", sustainability: 92, image: "/products/disposable_products.png", badge: "bestseller", seller: "Earth Centric", desc: "Soft, strong & eco-certified" },
  { id: 23, name: "Recycled Paper Napkins (Pack of 200)", price: 199, originalPrice: 299, rating: 4.7, reviews: 234, category: "Disposable", sustainability: 94, image: "/products/disposable_products.png", badge: "verified", seller: "Earth Centric", desc: "Biodegradable, restaurant quality" },
  { id: 24, name: "Paper Hand Towels Dispenser Pack", price: 299, originalPrice: 450, rating: 4.6, reviews: 156, category: "Disposable", sustainability: 91, image: "/products/disposable_products.png", badge: "eco", seller: "Earth Centric", desc: "Ideal for washrooms and kitchens" },
];

const categories = ["All", "Bagasse Trays", "Delivery Containers", "Clamshells", "Tableware", "Paper Products", "Cutlery", "Housekeeping", "Disposable"];

const badgeConfig: Record<string, { label: string; bg: string; color: string }> = {
  bestseller: { label: "★ Best Seller", bg: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white" },
  eco: { label: "🌿 Eco", bg: "#DFF5E5", color: "#0F5D3E" },
  verified: { label: "✓ Verified", bg: "linear-gradient(135deg, #0284C7, #38BDF8)", color: "white" },
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sortBy, setSortBy] = useState("popular");
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("cat") || params.get("category");
      const q = params.get("search");
      if (cat) {
        const cleanCat = cat.replace(/-/g, " ").toLowerCase();
        const matched = categories.find(c => {
          const cLower = c.toLowerCase();
          return cLower === cleanCat ||
                 cLower.includes(cleanCat) ||
                 cleanCat.includes(cLower) ||
                 cLower.split(" ")[0] === cleanCat.split(" ")[0];
        });
        if (matched) setActiveCategory(matched);
      }
      if (q) {
        setSearch(q);
      }
    }
  }, []);

  const toggleWishlist = (p: typeof allProducts[0]) => {
    if (isWishlisted(p.id)) {
      removeFromWishlist(p.id);
    } else {
      addToWishlist(p);
    }
  };

  const filtered = allProducts
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => p.price <= maxPrice)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortBy === "price-low" ? a.price - b.price :
      sortBy === "price-high" ? b.price - a.price :
      sortBy === "rating" ? b.rating - a.rating :
      b.reviews - a.reviews
    );


  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 120 }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #073d29, #0F5D3E)", padding: "48px 0 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(111,207,151,0.1)" }} />
        <div className="container-custom" style={{ position: "relative", zIndex: 1 }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, color: "white", marginBottom: 8 }}>Eco-Friendly Packaging</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 16, marginBottom: 28 }}>
            {allProducts.length} products • Sugarcane Bagasse, Paper & Plant-Based Materials
          </p>
          {/* Search bar */}
          <div style={{ position: "relative", maxWidth: 560 }}>
            <Search size={20} color="#94A3B8" style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Search packaging products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: "100%", padding: "15px 18px 15px 50px", borderRadius: 50, border: "none", fontSize: 15, outline: "none", boxShadow: "0 8px 30px rgba(0,0,0,0.2)", fontFamily: "inherit" }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>
                <X size={16} color="#94A3B8" />
              </button>
            )}
          </div>
        </div>
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40L1440 40L1440 0C1200 30 960 40 720 40C480 40 240 30 0 0L0 40Z" fill="#F8F9FA" /></svg>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: 32, paddingBottom: 60 }}>
        {/* Category pills */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24, overflowX: "auto", paddingBottom: 4 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ padding: "8px 18px", borderRadius: 50, border: `2px solid ${activeCategory === cat ? "#0F5D3E" : "#E2E8F0"}`, background: activeCategory === cat ? "#0F5D3E" : "white", color: activeCategory === cat ? "white" : "#64748B", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap" }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 24 }} className="products-layout">
          {/* Filters sidebar */}
          <aside style={{ width: 220, flexShrink: 0 }} className="filters-sidebar">
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, fontWeight: 700, fontSize: 15, color: "#1E293B" }}>
                <SlidersHorizontal size={18} color="#0F5D3E" /> Filters
              </div>

              {/* Sort */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 8 }}>Sort By</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field" style={{ padding: "10px 14px" }}>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Max Price */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 8 }}>
                  Max Price: <span style={{ color: "#0F5D3E" }}>₹{maxPrice}</span>
                </label>
                <input type="range" min={100} max={3000} step={100} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} style={{ width: "100%", accentColor: "#0F5D3E" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94A3B8", marginTop: 4 }}>
                  <span>₹100</span><span>₹3000</span>
                </div>
              </div>

              {/* Contact */}
              <div style={{ background: "#F0FDF4", padding: 16, borderRadius: 12, border: "1px solid #BBF7D0" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0F5D3E", marginBottom: 12 }}>📞 Bulk Orders?</div>
                <a href="tel:+918868882388" style={{ display: "flex", alignItems: "center", gap: 6, color: "#374151", fontSize: 12, textDecoration: "none", marginBottom: 6 }}>
                  <Phone size={12} color="#0F5D3E" /> +91 88688 82388
                </a>
                <a href="mailto:Arecoind@gmail.com" style={{ display: "flex", alignItems: "center", gap: 6, color: "#374151", fontSize: 12, textDecoration: "none" }}>
                  <Mail size={12} color="#0F5D3E" /> Arecoind@gmail.com
                </a>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <p style={{ color: "#64748B", fontSize: 14 }}>Showing <strong style={{ color: "#1E293B" }}>{filtered.length}</strong> products</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="product-grid">
              {filtered.map((p, i) => {
                const badge = badgeConfig[p.badge];
                const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
                const wishlisted = isWishlisted(p.id);
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className="product-card"
                  >
                    {/* Image area */}
                    <Link href={`/products/${p.id}`} style={{ display: "block", textDecoration: "none" }}>
                    <div style={{ height: 200, background: "linear-gradient(145deg, #e8f5e9 0%, #c8e6c9 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "16px" }}>
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={180}
                        height={150}
                        style={{ objectFit: "contain", maxHeight: 150, width: "auto" }}
                      />
                      <div style={{ position: "absolute", top: 10, left: 10, background: "#EF4444", color: "white", padding: "2px 8px", borderRadius: 50, fontSize: 10, fontWeight: 700 }}>-{discount}%</div>
                      <div style={{ position: "absolute", top: 10, right: 10, background: badge.bg, color: badge.color, padding: "3px 10px", borderRadius: 50, fontSize: 10, fontWeight: 700 }}>{badge.label}</div>
                      <button
                        onClick={(e) => { e.preventDefault(); toggleWishlist(p); }}
                        style={{ position: "absolute", bottom: 10, right: 10, width: 32, height: 32, background: "white", borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transition: "transform 0.2s" }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.15)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
                      >
                        <Heart size={16} fill={wishlisted ? "#EF4444" : "none"} color={wishlisted ? "#EF4444" : "#94A3B8"} />
                      </button>
                    </div>
                    </Link>

                    <div style={{ padding: "14px 16px" }}>
                      <div style={{ fontSize: 10, color: "#6FCF97", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>{p.category} · {p.seller}</div>
                      <Link href={`/products/${p.id}`} style={{ textDecoration: "none" }}>
                        <h4 style={{ fontSize: 13, fontWeight: 700, color: "#1E293B", marginBottom: 4, lineHeight: 1.4, cursor: "pointer", transition: "color 0.2s" }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = "#0F5D3E"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = "#1E293B"; }}
                        >{p.name}</h4>
                      </Link>
                      <p style={{ fontSize: 11, color: "#64748B", marginBottom: 10, lineHeight: 1.5 }}>{p.desc}</p>

                      {/* Eco score bar */}
                      <div style={{ marginBottom: 8 }}>
                        <div className="score-bar"><div className="score-fill" style={{ width: `${p.sustainability}%` }} /></div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                          <span style={{ fontSize: 10, color: "#64748B", display: "flex", alignItems: "center", gap: 2 }}><Leaf size={10} color="#0F5D3E" /> Eco Score</span>
                          <span style={{ fontSize: 10, fontWeight: 700, color: "#0F5D3E" }}>{p.sustainability}/100</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 10 }}>
                        <Star size={12} fill="#F59E0B" color="#F59E0B" />
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{p.rating}</span>
                        <span style={{ fontSize: 11, color: "#94A3B8" }}>({p.reviews} reviews)</span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div>
                          <span style={{ fontSize: 16, fontWeight: 800, color: "#0F5D3E" }}>₹{p.price}</span>
                          <span style={{ fontSize: 11, color: "#94A3B8", textDecoration: "line-through", marginLeft: 4 }}>₹{p.originalPrice}</span>
                        </div>
                        <button
                          style={{ width: 34, height: 34, background: "linear-gradient(135deg, #0F5D3E, #22C55E)", borderRadius: 10, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.2s" }}
                          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
                        >
                          <ShoppingCart size={15} color="white" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <div style={{ fontSize: 60, marginBottom: 16 }}>🌿</div>
                <h3 style={{ color: "#1E293B", marginBottom: 8 }}>No products found</h3>
                <p style={{ color: "#64748B" }}>Try adjusting your filters or search term.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .product-card { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.04); border: 1px solid #F1F5F9; transition: all 0.3s ease; }
        .product-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(15,93,62,0.12); border-color: #BBF7D0; }
        .score-bar { height: 4px; background: #E2E8F0; border-radius: 2px; overflow: hidden; }
        .score-fill { height: 100%; background: linear-gradient(90deg, #0F5D3E, #22C55E); border-radius: 2px; }
        .input-field { width: 100%; border: 1px solid #E2E8F0; border-radius: 8px; font-family: inherit; font-size: 13px; color: #374151; outline: none; }
        @media (max-width: 1024px) { .product-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 900px) { .products-layout { flex-direction: column !important; } .filters-sidebar { width: 100% !important; } }
        @media (max-width: 480px) { .product-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
