"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    label: "Bagasse Meal Trays with Lid",
    desc: "Sustainable solution for all your food-packing needs",
    href: "/products?cat=bagasse-meal-trays",
    image: "/products/bagasse_meal_trays.png",
    badge: "Best Seller",
    badgeColor: "#0F5D3E",
  },
  {
    label: "Bagasse Delivery Containers",
    desc: "Leak-proof & biodegradable takeout containers with secure lids",
    href: "/products?cat=delivery-containers",
    image: "/products/bagasse_delivery_containers.png",
    badge: "New",
    badgeColor: "#0284C7",
  },
  {
    label: "Clamshells (Sugarcane Pulp)",
    desc: "Hot & cold food friendly hinged containers",
    href: "/products?cat=clamshells",
    image: "/products/bagasse_clamshells.png",
    badge: "",
    badgeColor: "",
  },
  {
    label: "Eco-Friendly Tableware Set",
    desc: "Biodegradable plates, bowls and cups for every occasion",
    href: "/products?cat=tableware",
    image: "/products/eco_tableware_set.png",
    badge: "Popular",
    badgeColor: "#D97706",
  },
  {
    label: "Compostable Paper Products",
    desc: "Ripple wall cups, sheets and wrapping — 100% compostable",
    href: "/products?cat=paper-products",
    image: "/products/paper_cups_products.png",
    badge: "",
    badgeColor: "",
  },
  {
    label: "Cutlery",
    desc: "Plant starch-based forks, spoons and knives",
    href: "/products?cat=cutlery",
    image: "/products/eco_cutlery_set.png",
    badge: "",
    badgeColor: "",
  },
  {
    label: "House Keeping Products",
    desc: "Professional-grade janitorial and housekeeping supplies",
    href: "/products?cat=housekeeping",
    image: "/products/housekeeping_products.png",
    badge: "",
    badgeColor: "",
  },
  {
    label: "Disposable Products",
    desc: "Tissue rolls, paper napkins and daily-use disposables",
    href: "/products?cat=disposable",
    image: "/products/disposable_products.png",
    badge: "",
    badgeColor: "",
  },
];

export default function ProductCategories() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" style={{ background: "#F8FAFC" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <span className="section-tag">🛍️ Our Products</span>
          <h2 className="section-title">Eco-Friendly Packaging Solutions</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Made from sugarcane bagasse, paper, and plant-based materials — designed to protect the planet without compromising on quality.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}
          className="categories-grid"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <Link
                href={cat.href}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 20,
                  background: "white",
                  border: "1px solid #E2E8F0",
                  textDecoration: "none",
                  overflow: "hidden",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  position: "relative",
                  height: "100%",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 16px 40px rgba(15,93,62,0.15)";
                  e.currentTarget.style.borderColor = "#0F5D3E";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.04)";
                  e.currentTarget.style.borderColor = "#E2E8F0";
                }}
              >
                {/* Badge */}
                {cat.badge && (
                  <span style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    background: cat.badgeColor,
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: 50,
                    fontSize: 11,
                    fontWeight: 700,
                    zIndex: 2,
                  }}>{cat.badge}</span>
                )}

                {/* Image area with green gradient background */}
                <div style={{
                  background: "linear-gradient(145deg, #e8f5e9 0%, #c8e6c9 100%)",
                  padding: "28px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 200,
                }}>
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    width={200}
                    height={160}
                    style={{ objectFit: "contain", maxHeight: 160, width: "auto" }}
                  />
                </div>

                {/* Text area */}
                <div style={{ padding: "20px 20px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#1E293B", lineHeight: 1.3 }}>{cat.label}</div>
                  <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6, flex: 1 }}>{cat.desc}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#0F5D3E", fontSize: 13, fontWeight: 700, marginTop: 8 }}>
                    View More <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) { .categories-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 768px)  { .categories-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px)  { .categories-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
