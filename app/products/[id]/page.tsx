"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, ShoppingCart, Heart, Leaf, Shield, Truck, RotateCcw,
  ChevronRight, CheckCircle, Minus, Plus, Share2, ArrowLeft, Zap,
  Globe, Award, Info
} from "lucide-react";
import { allProducts, getProductDetails } from "@/lib/products";
import { useWishlist } from "@/context/WishlistContext";

function StarRow({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} fill={i <= Math.round(rating) ? "#F59E0B" : "none"} color="#F59E0B" />
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params?.id);

  const product = allProducts.find((p) => p.id === id);
  const details = product ? getProductDetails(id) : null;
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!product || !details) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <Leaf size={64} color="#0F5D3E" />
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "#1E293B" }}>Product not found</h2>
        <button onClick={() => router.back()} className="btn-primary" style={{ padding: "12px 24px", borderRadius: 50 }}>Go Back</button>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const wishlisted = isWishlisted(product.id);
  const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const images = [product.image, product.image, product.image]; // Mocking multiple images

  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh", paddingBottom: 100 }}>
      {/* Back & Breadcrumbs - Floating Top Bar */}
      <div style={{ position: "fixed", top: 80, left: 0, right: 0, zIndex: 40, background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
        <div className="container-custom" style={{ padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => router.back()} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", color: "#1E293B", fontWeight: 600, fontSize: 14 }}>
            <ArrowLeft size={18} /> Back
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#64748B", fontWeight: 500 }}>
            <Link href="/" style={{ color: "#0F5D3E", textDecoration: "none" }}>Home</Link>
            <ChevronRight size={14} opacity={0.5} />
            <Link href="/products" style={{ color: "#0F5D3E", textDecoration: "none" }}>Store</Link>
            <ChevronRight size={14} opacity={0.5} />
            <span>{product.category}</span>
          </div>
        </div>
      </div>

      <div className="product-layout container-custom" style={{ paddingTop: 140 }}>
        
        {/* LEFT COLUMN: Immersive Image Gallery */}
        <div className="image-column">
          <div className="sticky-gallery">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="main-image-container"
              >
                {product.badge === "bestseller" && (
                  <div style={{ position: "absolute", top: 24, left: 24, background: "#0F172A", color: "white", padding: "8px 16px", borderRadius: 50, fontSize: 12, fontWeight: 700, letterSpacing: 1, zIndex: 10 }}>
                    BEST SELLER
                  </div>
                )}
                <div style={{ position: "absolute", top: 24, right: 24, background: "#EF4444", color: "white", padding: "8px 16px", borderRadius: 50, fontSize: 12, fontWeight: 800, zIndex: 10 }}>
                  -{discount}% OFF
                </div>
                
                <Image 
                  src={images[activeImage]} 
                  alt={product.name} 
                  fill 
                  style={{ objectFit: "contain", padding: 80, transform: "scale(0.85)", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.1))" }} 
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <div className="thumbnail-strip">
              {images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`thumb-btn ${activeImage === idx ? "active" : ""}`}
                >
                  <Image src={img} alt={`View ${idx+1}`} fill style={{ objectFit: "contain", padding: 8 }} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Typography & Content (The Bento Box Approach) */}
        <div className="content-column">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#F0FDF4", color: "#16A34A", padding: "6px 12px", borderRadius: 50, fontSize: 13, fontWeight: 700 }}>
                <Leaf size={14} /> Earth Centric Verified
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="icon-btn" onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}>
                  <Heart size={20} fill={wishlisted ? "#EF4444" : "none"} color={wishlisted ? "#EF4444" : "#1E293B"} />
                </button>
                <button className="icon-btn">
                  <Share2 size={20} color="#1E293B" />
                </button>
              </div>
            </div>

            <h1 className="product-title">{product.name}</h1>
            
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#FFFBEB", padding: "8px 16px", borderRadius: 50, border: "1px solid #FEF3C7" }}>
                <StarRow rating={product.rating} />
                <span style={{ fontWeight: 800, color: "#B45309", fontSize: 14 }}>{product.rating}</span>
                <span style={{ color: "#D97706", fontSize: 14 }}>({product.reviews} reviews)</span>
              </div>
              <div style={{ fontSize: 14, color: "#64748B", fontWeight: 500 }}>
                <Globe size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 4 }} />
                Sustainably Sourced
              </div>
            </div>

            <div className="price-block">
              <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
                <span className="price-main">₹{product.price}</span>
                <span className="price-strike">₹{product.originalPrice}</span>
              </div>
              <div style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>Inclusive of all taxes • Free Shipping available</div>
            </div>

            {/* The Bento Grid for Info */}
            <div className="bento-grid">
              <div className="bento-card eco-card">
                <div className="bento-header">
                  <Leaf size={18} color="#0F5D3E" /> 
                  <span>Eco Score</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: "#0F5D3E", marginBottom: 8 }}>{product.sustainability}<span style={{fontSize: 14, color: "#16A34A"}}>/100</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${product.sustainability}%` }} /></div>
                <p style={{ fontSize: 12, color: "#0F5D3E", marginTop: 12, fontWeight: 600, lineHeight: 1.4 }}>
                  Made from 100% renewable resources. Fully biodegradable in 90 days.
                </p>
              </div>

              <div className="bento-card feature-card">
                 <div className="bento-header">
                  <Award size={18} color="#1E293B" /> 
                  <span>Highlights</span>
                </div>
                <ul className="highlight-list">
                  {details.highlights.slice(0, 3).map((h, i) => (
                    <li key={i}><CheckCircle size={14} color="#10B981" /> {h}</li>
                  ))}
                </ul>
              </div>

              <div className="bento-card delivery-card">
                <Truck size={24} color="#3B82F6" style={{ marginBottom: 12 }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>Fast Delivery</div>
                <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>Order now, ships within 24 hours.</div>
              </div>

              <div className="bento-card guarantee-card">
                <Shield size={24} color="#8B5CF6" style={{ marginBottom: 12 }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>Buyer Protection</div>
                <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>Secure payments & easy returns.</div>
              </div>
            </div>

            {/* Action Area (Inline, before it becomes sticky) */}
            <div className="action-area">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={18} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><Plus size={18} /></button>
              </div>
              
              <button className={`add-to-cart-btn ${addedToCart ? "success" : ""}`} onClick={handleAddToCart}>
                {addedToCart ? (
                  <><CheckCircle size={20} /> Added to Cart</>
                ) : (
                  <><ShoppingCart size={20} /> Add to Cart — ₹{product.price * quantity}</>
                )}
              </button>
            </div>

            {/* Specifications Accordion (Simplified as a beautiful block) */}
            <div className="specs-section">
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20, color: "#1E293B" }}>Technical Specifications</h3>
              <div className="specs-list">
                {details.specs.map((s, i) => (
                  <div key={i} className="spec-item">
                    <span className="spec-label">{s.label}</span>
                    <span className="spec-value">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>

      {/* Modern Floating Bottom Bar (Appears on scroll) */}
      <AnimatePresence>
        {scrolled && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="floating-checkout-bar"
          >
            <div className="container-custom" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 48, height: 48, background: "#F1F5F9", borderRadius: 12, padding: 4, position: "relative" }}>
                  <Image src={product.image} alt="Thumb" fill style={{ objectFit: "contain" }} />
                </div>
                <div className="hide-mobile">
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>{product.name}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#0F5D3E" }}>₹{product.price}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div className="quantity-selector small hide-mobile">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={14} /></button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}><Plus size={14} /></button>
                </div>
                <button className={`add-to-cart-btn ${addedToCart ? "success" : ""}`} style={{ padding: "12px 32px" }} onClick={handleAddToCart}>
                  {addedToCart ? "✓ Added" : `Add to Cart — ₹${product.price * quantity}`}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styled JSX for the custom premium UI */}
      <style>{`
        .product-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        .image-column {
          position: relative;
        }

        .sticky-gallery {
          position: sticky;
          top: 140px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .main-image-container {
          width: 100%;
          aspect-ratio: 1;
          background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%);
          border-radius: 32px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.04);
        }

        .thumbnail-strip {
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        .thumb-btn {
          width: 80px;
          height: 80px;
          border-radius: 16px;
          border: 2px solid transparent;
          background: #F8FAFC;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.2s;
        }

        .thumb-btn.active {
          border-color: #0F5D3E;
          background: #F0FDF4;
        }

        .thumb-btn:hover:not(.active) {
          border-color: #CBD5E1;
        }

        .product-title {
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 800;
          color: #0F172A;
          line-height: 1.2;
          letter-spacing: -0.01em;
          margin-bottom: 20px;
        }

        .price-block {
          margin-bottom: 32px;
        }

        .price-main {
          font-size: 32px;
          font-weight: 800;
          color: #0F172A;
          line-height: 1;
        }

        .price-strike {
          font-size: 18px;
          color: #94A3B8;
          text-decoration: line-through;
          font-weight: 600;
          margin-bottom: 3px;
        }

        .bento-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 40px;
        }

        .bento-card {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
        }

        .eco-card {
          grid-column: span 2;
          background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%);
          border-color: #BBF7D0;
        }

        .bento-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 700;
          color: #1E293B;
          margin-bottom: 16px;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255,255,255,0.6);
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #16A34A, #10B981);
          border-radius: 10px;
        }

        .feature-card {
          grid-column: span 2;
        }

        .highlight-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .highlight-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          color: #374151;
          font-weight: 500;
          line-height: 1.4;
        }

        .action-area {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
          background: white;
          padding: 20px;
          border-radius: 24px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 10px 40px rgba(0,0,0,0.04);
        }

        .quantity-selector {
          display: flex;
          align-items: center;
          background: #F1F5F9;
          border-radius: 16px;
          padding: 4px;
        }

        .quantity-selector button {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: none;
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0F172A;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
          transition: all 0.2s;
        }

        .quantity-selector button:hover {
          background: #F8FAFC;
        }

        .quantity-selector span {
          width: 48px;
          text-align: center;
          font-weight: 800;
          font-size: 18px;
          color: #0F172A;
        }

        .quantity-selector.small button {
          width: 32px;
          height: 32px;
        }
        .quantity-selector.small span {
          width: 32px;
          font-size: 14px;
        }

        .add-to-cart-btn {
          flex: 1;
          border: none;
          border-radius: 16px;
          background: #0F172A;
          color: white;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .add-to-cart-btn:hover {
          background: #1E293B;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.2);
        }

        .add-to-cart-btn.success {
          background: #10B981;
          color: white;
        }

        .icon-btn {
          width: 44px;
          height: 44px;
          border-radius: 50px;
          border: 1px solid #E2E8F0;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .icon-btn:hover {
          background: #F1F5F9;
        }

        .specs-section {
          background: white;
          border-radius: 24px;
          padding: 32px;
          border: 1px solid #E2E8F0;
        }

        .specs-list {
          display: flex;
          flex-direction: column;
        }

        .spec-item {
          display: flex;
          padding: 16px 0;
          border-bottom: 1px solid #F1F5F9;
        }
        .spec-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .spec-label {
          width: 40%;
          font-weight: 600;
          color: #64748B;
          font-size: 14px;
        }

        .spec-value {
          width: 60%;
          font-weight: 600;
          color: #1E293B;
          font-size: 14px;
        }

        .floating-checkout-bar {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) !important;
          width: 90%;
          max-width: 800px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.4);
          border-radius: 24px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05);
          z-index: 50;
        }

        @media (max-width: 1024px) {
          .product-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .sticky-gallery {
            position: relative;
            top: 0;
          }
        }

        @media (max-width: 768px) {
          .bento-grid {
            grid-template-columns: 1fr;
          }
          .delivery-card, .guarantee-card {
            grid-column: span 2;
          }
          .hide-mobile {
            display: none !important;
          }
          .action-area {
            flex-direction: column;
            padding: 16px;
          }
          .add-to-cart-btn {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
}
