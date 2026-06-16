"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const showcaseGroups = [
  {
    title: "Bagasse Meal Trays",
    subtitle: "Up to 34% off",
    href: "/products?cat=Bagasse Trays",
    color: "#FFF8F0",
    borderColor: "#FED7AA",
    items: [
      { label: "3-Compartment Tray", img: "/products/bagasse_meal_trays.png" },
      { label: "Tray with Lid", img: "/products/bagasse_meal_trays.png" },
      { label: "Single Compartment", img: "/products/bagasse_meal_trays.png" },
      { label: "Bulk Pack of 25", img: "/products/bagasse_meal_trays.png" },
    ],
  },
  {
    title: "Eco Tableware & Clamshells",
    subtitle: "Starting ₹199",
    href: "/products?cat=Tableware",
    color: "#F0FDF4",
    borderColor: "#BBF7D0",
    items: [
      { label: "Tableware Set 50pc", img: "/products/eco_tableware_set.png" },
      { label: "Round Plates", img: "/products/eco_tableware_set.png" },
      { label: "Large Clamshell", img: "/products/bagasse_clamshells.png" },
      { label: "Burger Box", img: "/products/bagasse_clamshells.png" },
    ],
  },
  {
    title: "Cutlery & Paper Products",
    subtitle: "Up to 40% off",
    href: "/products?cat=Cutlery",
    color: "#EFF6FF",
    borderColor: "#BFDBFE",
    items: [
      { label: "Wooden Fork, Spoon & Knife", img: "/products/eco_cutlery_set.png" },
      { label: "Plant-Starch Spoons", img: "/products/eco_cutlery_set.png" },
      { label: "Ripple Wall Cups 50pc", img: "/products/paper_cups_products.png" },
      { label: "Kraft Paper Cups", img: "/products/paper_cups_products.png" },
    ],
  },
  {
    title: "Delivery Containers & Disposables",
    subtitle: "Bulk deals available",
    href: "/products?cat=Delivery Containers",
    color: "#FDF4FF",
    borderColor: "#E9D5FF",
    items: [
      { label: "Delivery Container Large", img: "/products/bagasse_delivery_containers.png" },
      { label: "Container Medium", img: "/products/bagasse_delivery_containers.png" },
      { label: "Tissue Paper Rolls", img: "/products/disposable_products.png" },
      { label: "Paper Napkins 200pc", img: "/products/disposable_products.png" },
    ],
  },
];

export default function ProductShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section style={{ background: "#F8FAFC", padding: "60px 0" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 36, textAlign: "center" }}
        >
          <span className="section-tag">🛍️ Shop by Category</span>
          <h2 className="section-title">Find What You Need</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Browse our full range of eco-friendly packaging products
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
          }}
          className="showcase-grid"
        >
          {showcaseGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: gi * 0.08 }}
              style={{
                background: "white",
                borderRadius: 16,
                border: `1px solid ${group.borderColor}`,
                overflow: "hidden",
                boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                transition: "box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 12px 36px rgba(15,93,62,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 4px 16px rgba(0,0,0,0.04)";
              }}
            >
              {/* Header */}
              <div style={{ padding: "18px 18px 10px", background: group.color }}>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: "#0F172A",
                    marginBottom: 2,
                    lineHeight: 1.3,
                  }}
                >
                  {group.title}
                </h3>
                <p style={{ fontSize: 12, color: "#0F5D3E", fontWeight: 700 }}>
                  {group.subtitle}
                </p>
              </div>

              {/* 2×2 Product Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                  background: group.borderColor,
                }}
              >
                {group.items.map((item, ii) => (
                  <Link
                    key={ii}
                    href={group.href}
                    style={{
                      background: group.color,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "16px 10px 10px",
                      gap: 6,
                      textDecoration: "none",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = group.borderColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = group.color;
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={item.label}
                      width={90}
                      height={70}
                      style={{ objectFit: "contain", maxHeight: 70, width: "auto" }}
                    />
                    <span
                      style={{
                        fontSize: 10,
                        color: "#374151",
                        textAlign: "center",
                        fontWeight: 600,
                        lineHeight: 1.3,
                      }}
                    >
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Footer link */}
              <div style={{ padding: "12px 18px", background: group.color, borderTop: `1px solid ${group.borderColor}` }}>
                <Link
                  href={group.href}
                  style={{
                    fontSize: 13,
                    color: "#0F5D3E",
                    fontWeight: 700,
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.textDecoration = "underline";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.textDecoration = "none";
                  }}
                >
                  See more →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) { .showcase-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px)  { .showcase-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
