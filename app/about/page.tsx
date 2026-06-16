"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, Package, Recycle, Flame, Sprout, Award } from "lucide-react";

const features = [
  { icon: <Sprout size={28} color="#0F5D3E" />, title: "Plant Starch Based", desc: "Crafted from sugarcane bagasse and other natural, renewable plant materials.", bg: "#DFF5E5" },
  { icon: <Recycle size={28} color="#22C55E" />, title: "100% Biodegradable", desc: "Our products decompose naturally, leaving zero harmful residue in the environment.", bg: "#DCFCE7" },
  { icon: <Flame size={28} color="#EF4444" />, title: "Hot Food Friendly", desc: "Engineered to handle hot foods without leaking, warping, or releasing chemicals.", bg: "#FEE2E2" },
  { icon: <Package size={28} color="#0284C7" />, title: "Cold Food Friendly", desc: "Keeps cold items at the right temperature while being fully compostable.", bg: "#E0F2FE" },
  { icon: <Leaf size={28} color="#16A34A" />, title: "Microwave Safe", desc: "100% safe for use in microwave ovens, making reheating convenient and eco-friendly.", bg: "#F0FDF4" },
  { icon: <Award size={28} color="#D97706" />, title: "Compostable", desc: "Certified compostable packaging that enriches soil when composted correctly.", bg: "#FEF3C7" },
];

const products = [
  { name: "Bagasse Meal Trays with Lid", desc: "Sustainable solution for all your food-packing needs. Perfect for restaurants and caterers.", image: "/products/bagasse_meal_trays.png", href: "/products?cat=bagasse-meal-trays", badge: "Best Seller", badgeColor: "#0F5D3E" },
  { name: "Bagasse Delivery Containers", desc: "Leak-proof, stackable delivery containers made from sugarcane pulp with secure lids.", image: "/products/bagasse_delivery_containers.png", href: "/products?cat=delivery-containers", badge: "New", badgeColor: "#0284C7" },
  { name: "Clamshells (Sugarcane Pulp)", desc: "Versatile clamshell containers that are both hot and cold food friendly.", image: "/products/bagasse_clamshells.png", href: "/products?cat=clamshells", badge: "", badgeColor: "" },
  { name: "Eco-Friendly Tableware Set", desc: "Complete tableware sets including plates, bowls and serving trays from natural materials.", image: "/products/eco_tableware_set.png", href: "/products?cat=tableware", badge: "Popular", badgeColor: "#D97706" },
  { name: "Compostable Paper Products", desc: "Cups, sheets, and wrapping papers that decompose naturally in any environment.", image: "/products/paper_cups_products.png", href: "/products?cat=paper-products", badge: "", badgeColor: "" },
  { name: "Cutlery", desc: "Plant-starch based forks, spoons, and knives for eco-conscious dining.", image: "/products/eco_cutlery_set.png", href: "/products?cat=cutlery", badge: "", badgeColor: "" },
  { name: "House Keeping Products", desc: "Professional-grade janitorial and housekeeping supplies for commercial use.", image: "/products/housekeeping_products.png", href: "/products?cat=housekeeping", badge: "", badgeColor: "" },
  { name: "Disposable Products", desc: "Eco-friendly tissue, napkins and daily-use disposables for homes and offices.", image: "/products/disposable_products.png", href: "/products?cat=disposable", badge: "", badgeColor: "" },
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "inherit" }}>

      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, #073d29 0%, #0F5D3E 60%, #1a7a52 100%)", padding: "100px 20px 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(111,207,151,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(34,197,94,0.1) 0%, transparent 50%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(111,207,151,0.2)", border: "1px solid rgba(111,207,151,0.4)", color: "#6FCF97", padding: "8px 18px", borderRadius: 50, fontSize: 13, fontWeight: 600, marginBottom: 28 }}>
            🌿 About Earth Centric
          </div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: 24 }}>
            Innovating for a{" "}
            <span style={{ background: "linear-gradient(90deg, #6FCF97, #22C55E)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Sustainable Tomorrow
            </span>
          </h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.82)", lineHeight: 1.75, marginBottom: 40, maxWidth: 640, margin: "0 auto 40px" }}>
            At Earth Centric, we&apos;re redefining the way the world packs, serves, and carries everyday essentials. Our eco-friendly products are thoughtfully crafted from natural, renewable, and biodegradable materials.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#6FCF97", color: "#073d29", padding: "14px 32px", borderRadius: 50, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
              Explore Products <ArrowRight size={18} />
            </Link>
            <a href="tel:+918868882388" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.35)", color: "white", padding: "12px 28px", borderRadius: 50, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
              📞 +91 88688 82388
            </a>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section style={{ background: "white", padding: "80px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <span style={{ display: "inline-block", background: "#DFF5E5", color: "#0F5D3E", padding: "6px 16px", borderRadius: 50, fontSize: 13, fontWeight: 700, marginBottom: 20 }}>Our Mission</span>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, color: "#0F172A", marginBottom: 20, lineHeight: 1.25 }}>
                Sustainable packaging for everyone
              </h2>
              <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.8, marginBottom: 20 }}>
                Our mission is to create thoughtfully designed, eco-friendly packaging and tableware solutions that not only protect the planet but also bring convenience to everyday life.
              </p>
              <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.8, marginBottom: 32 }}>
                Every product we craft reflects our commitment to a greener future — one where responsible choices become a natural part of living. We believe that sustainability should be simple, practical, and accessible for everyone.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {["Bagasse (Sugarcane)", "Paper-Based", "Plant Starch", "Compostable"].map(tag => (
                  <span key={tag} style={{ background: "#F0FDF4", color: "#16A34A", border: "1px solid #BBF7D0", padding: "6px 14px", borderRadius: 50, fontSize: 13, fontWeight: 600 }}>♻ {tag}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {[
                { emoji: "🌾", title: "Bagasse", desc: "Made from sugarcane pulp — a byproduct of sugar production" },
                { emoji: "📄", title: "Paper", desc: "Responsibly sourced paper products with full traceability" },
                { emoji: "🌱", title: "Plant Starch", desc: "Derived from corn and cassava for biodegradable cutlery" },
                { emoji: "♻️", title: "Compostable", desc: "Designed to decompose naturally and enrich the soil" },
              ].map((item) => (
                <div key={item.title} style={{ background: "#F8FAFC", padding: 24, borderRadius: 16, border: "1px solid #E2E8F0" }}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>{item.emoji}</div>
                  <div style={{ fontWeight: 700, color: "#1E293B", fontSize: 15, marginBottom: 6 }}>{item.title}</div>
                  <div style={{ color: "#64748B", fontSize: 13, lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section style={{ background: "#F8FAFC", padding: "80px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", background: "#DFF5E5", color: "#0F5D3E", padding: "6px 16px", borderRadius: 50, fontSize: 13, fontWeight: 700, marginBottom: 16 }}>Product Benefits</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 800, color: "#0F172A", marginBottom: 12 }}>Why Choose Earth Centric?</h2>
            <p style={{ fontSize: 17, color: "#64748B", maxWidth: 600, margin: "0 auto" }}>Our products are designed to match the convenience of traditional packaging, with zero environmental compromise.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {features.map((feat) => (
              <div key={feat.title} style={{ background: "white", padding: 28, borderRadius: 20, border: "1px solid #E2E8F0", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
                <div style={{ width: 56, height: 56, background: feat.bg, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontWeight: 700, color: "#1E293B", fontSize: 17, marginBottom: 8 }}>{feat.title}</h3>
                <p style={{ color: "#64748B", fontSize: 14, lineHeight: 1.7 }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Catalog */}
      <section style={{ background: "white", padding: "80px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", background: "#DFF5E5", color: "#0F5D3E", padding: "6px 16px", borderRadius: 50, fontSize: 13, fontWeight: 700, marginBottom: 16 }}>Our Products</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 800, color: "#0F172A", marginBottom: 12 }}>Complete Eco Packaging Catalog</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {products.map((p) => (
              <Link key={p.name} href={p.href} style={{ textDecoration: "none", background: "#F8FAFC", borderRadius: 18, border: "1px solid #E2E8F0", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative", transition: "all 0.3s" }}>
                {p.badge && (
                  <span style={{ position: "absolute", top: 12, right: 12, background: p.badgeColor, color: "white", padding: "3px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700, zIndex: 2 }}>{p.badge}</span>
                )}
                <div style={{ background: "linear-gradient(145deg, #e8f5e9 0%, #c8e6c9 100%)", padding: "24px 16px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 160 }}>
                  <Image src={p.image} alt={p.name} width={150} height={120} style={{ objectFit: "contain", maxHeight: 120, width: "auto" }} />
                </div>
                <div style={{ padding: "16px 18px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontWeight: 700, color: "#1E293B", fontSize: 14, lineHeight: 1.3 }}>{p.name}</div>
                  <div style={{ color: "#64748B", fontSize: 12, lineHeight: 1.6, flex: 1 }}>{p.desc}</div>
                  <div style={{ marginTop: 10, color: "#0F5D3E", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>View More <ArrowRight size={13} /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={{ background: "linear-gradient(135deg, #073d29 0%, #0F5D3E 100%)", padding: "80px 20px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 800, color: "white", marginBottom: 16 }}>Ready to Go Green?</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", marginBottom: 40, lineHeight: 1.7 }}>Contact us today for bulk orders, custom packaging, and business enquiries. Our team is ready to help you make the sustainable switch.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:Arecoind@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#6FCF97", color: "#073d29", padding: "14px 32px", borderRadius: 50, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
              ✉️ Arecoind@gmail.com
            </a>
            <a href="tel:+916309091693" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.35)", color: "white", padding: "12px 28px", borderRadius: 50, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
              📞 +91 63090 91693
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
